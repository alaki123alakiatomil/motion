import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAMPAIGN_AUDIT,
  CAMPAIGN_SCENES,
  FPS,
  TRANSITION_FRAMES,
  calculateTotalDuration,
  collectGlobalSfxCues,
  ecgWaveformY,
  formatTimecode,
  getCompositionDimensions,
  getSceneAtFrame,
  getSceneSchedule,
  toPersianDigits,
} from './campaignTimeline';

test('calculateTotalDuration matches sum minus transition overlaps', () => {
  const expected =
    CAMPAIGN_SCENES.reduce((acc, s) => acc + s.durationInFrames, 0) -
    (CAMPAIGN_SCENES.length - 1) * TRANSITION_FRAMES;
  assert.equal(calculateTotalDuration(), expected);
  assert.ok(expected > 1400, 'Film should span ~50+ seconds at 30fps');
});

test('getSceneSchedule produces monotonic start frames and valid ranges', () => {
  const schedule = getSceneSchedule();
  assert.equal(schedule.length, CAMPAIGN_SCENES.length);
  assert.equal(schedule[0].startFrame, 0);
  for (let i = 1; i < schedule.length; i++) {
    assert.ok(
      schedule[i].startFrame > schedule[i - 1].startFrame,
      `Scene ${i} startFrame must advance`
    );
    assert.equal(
      schedule[i].startFrame,
      schedule[i - 1].endFrame - TRANSITION_FRAMES
    );
  }
});

test('getSceneAtFrame resolves intro, middle, and finale scenes accurately', () => {
  const schedule = getSceneSchedule();
  assert.equal(getSceneAtFrame(0).scene.id, 'intro');
  assert.equal(getSceneAtFrame(schedule[4].startFrame + 5).scene.id, 'beats-6-7');
  assert.equal(getSceneAtFrame(calculateTotalDuration() + 50).scene.id, 'finale');
});

test('getCompositionDimensions returns 9:16 vertical and 16:9 widescreen', () => {
  assert.deepEqual(getCompositionDimensions('9:16'), { width: 1080, height: 1920 });
  assert.deepEqual(getCompositionDimensions('16:9'), { width: 1920, height: 1080 });
});

test('toPersianDigits and formatTimecode format numbers in Persian', () => {
  assert.equal(toPersianDigits('5022 2913'), '۵۰۲۲ ۲۹۱۳');
  assert.equal(formatTimecode(0, FPS), '۰۰:۰۰.۰۰');
  assert.equal(formatTimecode(95, FPS), '۰۰:۰۳.۰۵');
});

test('ecgWaveformY peaks sharply near R-wave (0.37) and stays near baseline at edges', () => {
  assert.ok(Math.abs(ecgWaveformY(0.02)) < 0.02);
  assert.ok(ecgWaveformY(0.37) > 0.9);
  assert.ok(ecgWaveformY(0.405) < -0.25);
});

test('collectGlobalSfxCues sorts cues chronologically across all scenes', () => {
  const cues = collectGlobalSfxCues();
  assert.ok(cues.length >= 20);
  for (let i = 1; i < cues.length; i++) {
    assert.ok(cues[i].frame >= cues[i - 1].frame);
  }
});

test('CAMPAIGN_AUDIT covers all 14 Beats plus Sarmashgh 3 and flags missing data', () => {
  assert.equal(CAMPAIGN_AUDIT.length, 15);
  const missingFlagged = CAMPAIGN_AUDIT.filter((b) => Boolean(b.missingNote));
  assert.ok(missingFlagged.length >= 4, 'Missing/incomplete items must be explicitly audited');
  assert.ok(
    CAMPAIGN_AUDIT.some((b) => b.id === 'sarmashgh-3' && b.hasCompletionReport && b.status === 'completed')
  );
  assert.ok(CAMPAIGN_AUDIT.some((b) => b.id === 'beat-14' && !b.hasCompletionReport));
});

test('Every scene has explicit Beat tags, timed narration text, and buffered .wav voiceover', () => {
  for (let i = 0; i < CAMPAIGN_SCENES.length; i++) {
    const scene = CAMPAIGN_SCENES[i];
    assert.ok(scene.beatTag.trim().length > 0, `Scene ${scene.id} missing beatTag`);
    assert.ok(scene.narrationText.trim().length > 10, `Scene ${scene.id} missing narrationText`);
    assert.ok(scene.voiceAudioSrc.endsWith('.wav'), `Scene ${scene.id} missing .wav voiceover`);
    const minNeededFrames =
      Math.ceil(scene.voiceDurationSec * FPS) + (i < CAMPAIGN_SCENES.length - 1 ? TRANSITION_FRAMES : 0);
    assert.ok(
      scene.durationInFrames > minNeededFrames,
      `Scene ${scene.id} duration (${scene.durationInFrames}) must exceed voiceover + transition (${minNeededFrames})`
    );
  }
  assert.ok(
    CAMPAIGN_SCENES[0].images.some((src) => src.includes('Untitled_design__9__a6a87143.png')),
    'Intro scene must include the uploaded Jahadi logo'
  );
});

