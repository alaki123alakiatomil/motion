import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import {
  Maximize2,
  Mic,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import {
  AspectRatioMode,
  CAMPAIGN_SCENES,
  FPS,
  calculateTotalDuration,
  collectGlobalSfxCues,
  formatTimecode,
  getCompositionDimensions,
  getSceneAtFrame,
  getSceneSchedule,
  toPersianDigits,
} from '../motion/campaignTimeline';
import { NabzComposition } from '../motion/components/NabzComposition';

interface CinemaPlayerStageProps {
  aspectRatio: AspectRatioMode;
  onChangeAspectRatio: (mode: AspectRatioMode) => void;
  requestedStartFrame: number | null;
  onClearRequestedStartFrame: () => void;
}

export const CinemaPlayerStage: React.FC<CinemaPlayerStageProps> = ({
  aspectRatio,
  onChangeAspectRatio,
  requestedStartFrame,
  onClearRequestedStartFrame,
}) => {
  const playerRef = useRef<PlayerRef>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);
  const voiceAudioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume] = useState(0.45);
  const [voiceUrl, setVoiceUrl] = useState<string | null>(null);
  const [voiceFileName, setVoiceFileName] = useState<string>('');

  const totalFrames = useMemo(() => calculateTotalDuration(), []);
  const schedule = useMemo(() => getSceneSchedule(), []);
  const globalCues = useMemo(() => collectGlobalSfxCues(), []);
  const dimensions = useMemo(() => getCompositionDimensions(aspectRatio), [aspectRatio]);

  const lastTriggeredFrameRef = useRef<number>(-1);
  const currentFrameRef = useRef<number>(0);
  const resumeAfterAspectSwitchRef = useRef<{ frame: number; play: boolean } | null>(null);
  const activeRange = useMemo(() => getSceneAtFrame(currentFrame), [currentFrame]);

  useEffect(() => {
    return () => {
      if (voiceUrl) {
        URL.revokeObjectURL(voiceUrl);
      }
    };
  }, [voiceUrl]);

  const syncVoiceToFrame = (frame: number, shouldPlay?: boolean) => {
    const audio = voiceAudioRef.current;
    if (!audio) return;
    const targetSec = frame / FPS;
    if (Math.abs(audio.currentTime - targetSec) > 0.25) {
      audio.currentTime = targetSec;
    }
    audio.muted = isMuted;
    if (shouldPlay === true && audio.paused) {
      void audio.play().catch(() => {});
    } else if (shouldPlay === false && !audio.paused) {
      audio.pause();
    }
  };

  const handleVoiceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (voiceUrl) {
      URL.revokeObjectURL(voiceUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setVoiceUrl(nextUrl);
    setVoiceFileName(file.name);
  };

  const clearVoiceTrack = () => {
    if (voiceAudioRef.current) {
      voiceAudioRef.current.pause();
    }
    if (voiceUrl) {
      URL.revokeObjectURL(voiceUrl);
    }
    setVoiceUrl(null);
    setVoiceFileName('');
  };

  const handleAspectRatioChange = (nextMode: AspectRatioMode) => {
    if (nextMode === aspectRatio) return;
    resumeAfterAspectSwitchRef.current = {
      frame: currentFrameRef.current,
      play: isPlaying,
    };
    onChangeAspectRatio(nextMode);
  };

  useEffect(() => {
    const pending = resumeAfterAspectSwitchRef.current;
    if (pending && playerRef.current) {
      resumeAfterAspectSwitchRef.current = null;
      playerRef.current.seekTo(pending.frame);
      if (pending.play) {
        playerRef.current.play();
      }
    }
  }, [aspectRatio]);

  // Handle jump requests from Storyboard tab
  useEffect(() => {
    if (requestedStartFrame !== null && playerRef.current) {
      soundEngine.unlock();
      lastTriggeredFrameRef.current = requestedStartFrame - 1;
      playerRef.current.seekTo(requestedStartFrame);
      syncVoiceToFrame(requestedStartFrame, true);
      playerRef.current.play();
      onClearRequestedStartFrame();
    }
  }, [requestedStartFrame, onClearRequestedStartFrame]);

  // Auto-start if ?autostart=1 is present
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' && playerRef.current) {
      const timer = setTimeout(() => {
        playerRef.current?.play();
      }, 250);
      return () => clearTimeout(timer);
    }
  }, []);

  // Wire Remotion Player events + synchronized Web Audio SFX cues
  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      const frame = e.detail.frame;
      currentFrameRef.current = frame;
      setCurrentFrame(frame);

      if (player.isPlaying()) {
        const prev = lastTriggeredFrameRef.current;
        if (frame >= prev && frame - prev <= 12) {
          for (const cue of globalCues) {
            if (cue.frame > prev && cue.frame <= frame) {
              soundEngine.trigger(cue.type, cue.volume ?? 0.8);
            }
          }
        }
        lastTriggeredFrameRef.current = frame;
      }
    };

    const onPlay = () => {
      setIsPlaying(true);
      soundEngine.unlock();
      soundEngine.setMuted(isMuted);
      soundEngine.setMasterVolume(volume);
      if (!isMuted) {
        soundEngine.startAmbientPad();
      }
      const cur = player.getCurrentFrame();
      lastTriggeredFrameRef.current = cur - 1;
      syncVoiceToFrame(cur, true);
    };

    const onPause = () => {
      setIsPlaying(false);
      soundEngine.stopAmbientPad();
      syncVoiceToFrame(player.getCurrentFrame(), false);
    };

    const onEnded = () => {
      setIsPlaying(false);
      soundEngine.stopAmbientPad();
      syncVoiceToFrame(0, false);
    };

    player.addEventListener('frameupdate', onFrameUpdate);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);
    player.addEventListener('ended', onEnded);

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate);
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
      player.removeEventListener('ended', onEnded);
      soundEngine.stopAmbientPad();
    };
  }, [globalCues, isMuted, volume, aspectRatio]);

  useEffect(() => {
    soundEngine.setMuted(isMuted);
    if (voiceAudioRef.current) {
      voiceAudioRef.current.muted = isMuted;
    }
    if (playerRef.current) {
      if (isMuted) {
        playerRef.current.mute();
      } else {
        playerRef.current.unmute();
      }
    }
    if (!isMuted && isPlaying) {
      soundEngine.startAmbientPad();
    } else if (isMuted) {
      soundEngine.stopAmbientPad();
    }
  }, [isMuted, isPlaying]);

  useEffect(() => {
    soundEngine.setMasterVolume(volume);
  }, [volume]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'KeyM') {
        setIsMuted((m) => !m);
      } else if (e.code === 'ArrowLeft') {
        stepScene(1); // RTL next
      } else if (e.code === 'ArrowRight') {
        stepScene(-1); // RTL prev
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;
    soundEngine.unlock();
    if (player.isPlaying()) {
      player.pause();
    } else {
      if (currentFrame >= totalFrames - 2) {
        player.seekTo(0);
        syncVoiceToFrame(0, true);
      }
      player.play();
    }
  };

  const restartFilm = () => {
    const player = playerRef.current;
    if (!player) return;
    soundEngine.unlock();
    lastTriggeredFrameRef.current = -1;
    currentFrameRef.current = 0;
    if (resumeAfterAspectSwitchRef.current) {
      resumeAfterAspectSwitchRef.current = { frame: 0, play: true };
    }
    player.seekTo(0);
    setCurrentFrame(0);
    syncVoiceToFrame(0, true);
    player.play();
  };

  const jumpToScene = (startFrame: number) => {
    const player = playerRef.current;
    if (!player) return;
    soundEngine.unlock();
    lastTriggeredFrameRef.current = startFrame - 1;
    currentFrameRef.current = startFrame;
    if (resumeAfterAspectSwitchRef.current) {
      resumeAfterAspectSwitchRef.current = { frame: startFrame, play: true };
    }
    player.seekTo(startFrame);
    setCurrentFrame(startFrame);
    syncVoiceToFrame(startFrame, true);
    if (!player.isPlaying()) {
      player.play();
    }
  };

  const stepScene = (delta: number) => {
    const idx = activeRange.scene.index;
    const nextIdx = Math.max(0, Math.min(schedule.length - 1, idx + delta));
    jumpToScene(schedule[nextIdx].startFrame);
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const frame = Number(e.target.value);
    lastTriggeredFrameRef.current = frame;
    currentFrameRef.current = frame;
    if (resumeAfterAspectSwitchRef.current) {
      resumeAfterAspectSwitchRef.current = {
        frame,
        play: resumeAfterAspectSwitchRef.current.play,
      };
    }
    playerRef.current?.seekTo(frame);
    setCurrentFrame(frame);
    syncVoiceToFrame(frame);
  };

  const handleFullscreen = () => {
    if (!stageContainerRef.current) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void stageContainerRef.current.requestFullscreen?.();
    }
  };

  return (
    <div
      data-testid="cinema-player-stage"
      data-current-scene={activeRange.scene.id}
      data-playing={isPlaying ? 'true' : 'false'}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-6"
    >
      {voiceUrl && <audio ref={voiceAudioRef} src={voiceUrl} preload="auto" />}

      <div
        className={`grid gap-6 items-start ${
          aspectRatio === '9:16'
            ? 'grid-cols-1 lg:grid-cols-[420px_1fr]'
            : 'grid-cols-1'
        }`}
      >
        {/* Left/Top: Light-Theme Cinema Viewport Bezel */}
        <div
          ref={stageContainerRef}
          className="rounded-2xl bg-white border border-slate-200 p-3 sm:p-4 shadow-xl shadow-slate-200/70 flex flex-col items-center gap-3"
        >
          {/* Format Switcher + Timecode Header */}
          <div className="w-full flex items-center justify-between gap-3">
            <div
              role="group"
              aria-label="نسبت تصویر موشن‌گرافیک"
              className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200"
            >
              <button
                type="button"
                onClick={() => handleAspectRatioChange('9:16')}
                className={`px-3 py-1.5 text-xs font-bold rounded-md whitespace-nowrap transition-colors ${
                  aspectRatio === '9:16'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ۹:۱۶ ریلز و استوری
              </button>
              <button
                type="button"
                onClick={() => handleAspectRatioChange('16:9')}
                className={`px-3 py-1.5 text-xs font-bold rounded-md whitespace-nowrap transition-colors ${
                  aspectRatio === '16:9'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ۱۶:۹ سینمایی
              </button>
            </div>

            <div className="font-mono-num text-xs sm:text-sm text-slate-600 font-semibold tabular-nums">
              {formatTimecode(currentFrame, FPS)} / {formatTimecode(totalFrames, FPS)}
            </div>
          </div>

          {/* Remotion Player (isolated dir="ltr" so Remotion scaling transforms align strictly inside viewport) */}
          <div
            dir="ltr"
            className={`relative w-full overflow-hidden rounded-xl bg-white border border-slate-200 shadow-inner ${
              aspectRatio === '9:16' ? 'max-w-[300px] mx-auto' : 'max-w-[780px] mx-auto'
            }`}
            style={{
              aspectRatio: aspectRatio === '9:16' ? '9 / 16' : '16 / 9',
            }}
          >
            <Player
              key={aspectRatio}
              ref={playerRef}
              component={NabzComposition}
              inputProps={{ aspectRatio, isMuted, useBuiltInVoice: !voiceUrl }}
              durationInFrames={totalFrames}
              compositionWidth={dimensions.width}
              compositionHeight={dimensions.height}
              fps={FPS}
              controls={false}
              clickToPlay={true}
              loop={false}
              acknowledgeRemotionLicense
              style={{
                width: '100%',
                height: '100%',
              }}
            />
          </div>

          {/* Transport Bar & Scrubber */}
          <div className="w-full space-y-2.5 pt-1">
            <input
              type="range"
              aria-label="خط زمانی موشن‌گرافیک"
              min={0}
              max={totalFrames - 1}
              value={currentFrame}
              onChange={handleScrub}
              className="w-full accent-sky-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
            />

            <div className="flex items-center justify-between gap-2 flex-nowrap">
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'توقف پخش' : 'پخش موشن‌گرافیک'}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'توقف' : 'پخش'}</span>
                </button>

                <button
                  type="button"
                  onClick={restartFilm}
                  aria-label="شروع مجدد از ابتدا"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => stepScene(-1)}
                  aria-label="سکانس قبلی"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => stepScene(1)}
                  aria-label="سکانس بعدی"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'وصل صدای افکت‌ها' : 'قطع صدای افکت‌ها'}
                  className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-sky-600" />}
                  <span>{isMuted ? 'بی‌صدا' : 'صدا'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="نمایش تمام‌صفحه"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Optional Voiceover Sync Uploader */}
            <div className="pt-1 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleVoiceUpload}
                className="hidden"
              />
              {voiceUrl ? (
                <div className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">
                  <span className="truncate font-semibold">
                    فایل دلخواه متصل شد: {voiceFileName}
                  </span>
                  <button
                    type="button"
                    onClick={clearVoiceTrack}
                    aria-label="بازگشت به صوت گفتار پیش‌فرض"
                    className="p-0.5 hover:text-rose-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-sky-50/90 border border-sky-200 text-sky-900">
                  <div className="flex items-center gap-1.5 font-semibold truncate">
                    <Mic className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span className="truncate">صوت گفتار رسمی هر ۱۰ سکانس هماهنگ شد</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 hover:text-sky-900 shrink-0"
                  >
                    <Upload className="w-3 h-3" />
                    <span>جایگزینی صوت</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right/Bottom: Live Scene Navigator, Active Narration Line & Chapter Grid */}
        <div className="space-y-5">
          {/* Active Scene Summary Card */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
              <span className="font-semibold">
                سکانس {toPersianDigits(activeRange.scene.index + 1)} از{' '}
                {toPersianDigits(CAMPAIGN_SCENES.length)} · {activeRange.scene.beatTag} · {activeRange.scene.dateTag}
              </span>
              <span className="font-mono-num">
                فریم {toPersianDigits(currentFrame)} / {toPersianDigits(totalFrames)}
              </span>
            </div>

            <h1 className="font-display-fa text-3xl sm:text-4xl text-slate-900 leading-snug mb-2">
              {activeRange.scene.title}
            </h1>
            <p className="text-slate-600 text-base leading-relaxed mb-4">
              {activeRange.scene.summaryLine}
            </p>

            {/* Active Voiceover Line Box */}
            <div className="rounded-xl bg-sky-50/80 border border-sky-200 p-3.5 mb-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 mb-1">
                <Mic className="w-3.5 h-3.5" />
                <span>متن گفتار (نریشن) این سکانس · لحن: {activeRange.scene.narrationTone}</span>
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                «{activeRange.scene.narrationText}»
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div>
                <div className="text-xs text-slate-500 mb-1">شاخص اصلی این بخش</div>
                <div className="font-display-fa text-2xl text-sky-600 tabular-nums">
                  {activeRange.scene.metricBig}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">جزئیات و شماره‌های نبض</div>
                <div className="text-sm font-semibold text-slate-800">
                  {activeRange.scene.metricLabel}
                </div>
              </div>
            </div>
          </section>

          {/* 10-Scene Interactive Chapter Selector */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">
                سکانس‌های موشن‌گرافیک (برای پرش کلیک کنید)
              </h2>
              <span className="text-xs text-slate-500 font-semibold">
                زمان کل: {toPersianDigits(Math.round(totalFrames / FPS))} ثانیه
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {schedule.map(({ scene, startFrame }) => {
                const isActive = scene.id === activeRange.scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => jumpToScene(startFrame)}
                    className={`flex items-center justify-between gap-3 p-3 rounded-xl border text-right transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      isActive
                        ? 'bg-sky-50 border-sky-500 text-slate-900'
                        : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">
                        {toPersianDigits(scene.index + 1)}. {scene.beatTag} · {scene.dateTag}
                      </div>
                      <div className="text-sm font-bold truncate mt-0.5">
                        {scene.title}
                      </div>
                    </div>
                    <div className="font-mono-num text-xs text-sky-700 font-bold shrink-0 tabular-nums">
                      {formatTimecode(startFrame, FPS).slice(0, 5)}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
