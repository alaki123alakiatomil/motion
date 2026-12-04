import { SfxCueType } from '../motion/campaignTimeline';

class SoundEffectsEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private padGain: GainNode | null = null;
  private padOscillators: OscillatorNode[] = [];
  private isMuted = false;
  private masterVolume = 0.72;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.padGain && this.ctx) {
      this.padGain.gain.setTargetAtTime(
        muted ? 0 : 0.024 * this.masterVolume,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  public setMasterVolume(vol: number): void {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    if (this.padGain && this.ctx && !this.isMuted) {
      this.padGain.gain.setTargetAtTime(
        0.024 * this.masterVolume,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const length = ctx.sampleRate * 1.2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Deterministic seeded noise so audio buffer creation is reproducible
    let seed = 1337;
    for (let i = 0; i < length; i++) {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      data[i] = (seed / 4294967296) * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  public startAmbientPad(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.padOscillators.length > 0) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    const gain = ctx.createGain();
    gain.gain.value = this.isMuted ? 0 : 0.024 * this.masterVolume;

    filter.connect(gain);
    gain.connect(ctx.destination);

    // Warm D-minor/major hopeful ambient bed (D2, A2, F#3)
    const freqs = [73.42, 110.0, 185.0];
    const oscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = idx === 2 ? 4 : -2;
      osc.connect(filter);
      osc.start();
      return osc;
    });

    this.padGain = gain;
    this.padOscillators = oscs;
  }

  public stopAmbientPad(): void {
    if (!this.ctx || this.padOscillators.length === 0) return;
    const oscs = this.padOscillators;
    const gain = this.padGain;
    this.padOscillators = [];
    this.padGain = null;
    if (gain) {
      gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
    }
    setTimeout(() => {
      for (const o of oscs) {
        try {
          o.stop();
          o.disconnect();
        } catch {
          // Ignore already stopped
        }
      }
    }, 180);
  }

  public trigger(type: SfxCueType, cueVolume = 0.8): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const vol = Math.max(0.05, Math.min(1, cueVolume * this.masterVolume));

    switch (type) {
      case 'heartbeat':
        this.playHeartbeat(ctx, vol);
        break;
      case 'whoosh':
        this.playWhoosh(ctx, vol);
        break;
      case 'whip':
        this.playWhip(ctx, vol);
        break;
      case 'chime':
        this.playChime(ctx, vol);
        break;
      case 'shutter':
        this.playShutter(ctx, vol);
        break;
      case 'impact':
        this.playImpact(ctx, vol);
        break;
    }
  }

  private playHeartbeat(ctx: AudioContext, vol: number): void {
    const now = ctx.currentTime;
    const beats = [
      { offset: 0, startFreq: 68, endFreq: 32, peak: 0.55 * vol, dur: 0.14 },
      { offset: 0.19, startFreq: 82, endFreq: 38, peak: 0.42 * vol, dur: 0.12 },
    ];
    for (const b of beats) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(b.startFreq, now + b.offset);
      osc.frequency.exponentialRampToValueAtTime(b.endFreq, now + b.offset + b.dur);
      g.gain.setValueAtTime(0.001, now + b.offset);
      g.gain.linearRampToValueAtTime(b.peak, now + b.offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + b.offset + b.dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + b.offset);
      osc.stop(now + b.offset + b.dur + 0.02);
    }
  }

  private playWhoosh(ctx: AudioContext, vol: number): void {
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.8;
    filter.frequency.setValueAtTime(220, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.18);
    filter.frequency.exponentialRampToValueAtTime(340, now + 0.42);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.28 * vol, now + 0.14);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.46);
  }

  private playWhip(ctx: AudioContext, vol: number): void {
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 2.6;
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(3600, now + 0.11);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.32 * vol, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.21);
  }

  private playChime(ctx: AudioContext, vol: number): void {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.055;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.14 * vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.68);
    });
  }

  private playShutter(ctx: AudioContext, vol: number): void {
    const now = ctx.currentTime;
    [0, 0.055].forEach((offset, idx) => {
      const src = ctx.createBufferSource();
      src.buffer = this.getNoiseBuffer(ctx);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = idx === 0 ? 1800 : 2400;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + offset);
      g.gain.linearRampToValueAtTime(0.24 * vol, now + offset + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.045);

      src.connect(hp);
      hp.connect(g);
      g.connect(ctx.destination);
      src.start(now + offset);
      src.stop(now + offset + 0.05);
    });
  }

  private playImpact(ctx: AudioContext, vol: number): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.42);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.45 * vol, now + 0.018);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);
  }
}

export const soundEngine = new SoundEffectsEngine();
