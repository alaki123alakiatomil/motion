import React, { useState } from 'react';
import { Check, Copy, Mic, Play } from 'lucide-react';
import {
  CAMPAIGN_CARD_INFO,
  FPS,
  calculateTotalDuration,
  formatTimecode,
  getSceneSchedule,
  toPersianDigits,
} from '../motion/campaignTimeline';

interface SceneTimelineBoardProps {
  onPlayScene: (startFrame: number) => void;
}

export const SceneTimelineBoard: React.FC<SceneTimelineBoardProps> = ({
  onPlayScene,
}) => {
  const schedule = getSceneSchedule();
  const totalSec = Math.round(calculateTotalDuration() / FPS);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard fallback
    }
    setCopiedId(key);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const fullScriptText = schedule
    .map(({ scene, startFrame, endFrame }) => {
      const startSec = formatTimecode(startFrame, FPS).slice(0, 5);
      const endSec = formatTimecode(endFrame, FPS).slice(0, 5);
      return `سکانس ${toPersianDigits(scene.index + 1)} (${scene.beatTag} | ${startSec} تا ${endSec}):\n${scene.narrationText}`;
    })
    .join('\n\n');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Condensed Editorial Overview in Our Own Voice */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="text-xs text-sky-700 font-bold mb-2">
          روایت فشرده پویش · {CAMPAIGN_CARD_INFO.groupName}
        </div>
        <h1 className="font-display-fa text-3xl sm:text-5xl text-slate-900 leading-tight mb-4">
          از یک اتوسکوپ ساده تا نجات جان و لبخندِ صدها نیازمند
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl">
          «نبض امید» قصهٔ همراهی بچه‌های جهادی علوم پزشکی البرز و خیرینی‌ست که با هر ضربان، تجهیزات
          ماندگار پزشکی و دندانپزشکی ساختند، داروهای رایگان رساندند، پای جراحی ۳۰ میلیونی یک پدر
          ایستادند، ۶۰ پک کیف و دفتر به دست بچه‌های البرز و عشایر اردبیل دادند و سفرهٔ مادران سرپرست خانوار را گرم کردند. هر
          وسایل خریداری‌شده امروز صدقهٔ جاریهٔ اردوهای جهادی‌ست.
        </p>
      </section>

      {/* Complete Timed Voiceover Script Card */}
      <section className="rounded-2xl bg-white border border-sky-200 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-sky-700 font-bold text-sm mb-1">
              <Mic className="w-4 h-4" />
              <span>متن گفتار متصل‌شده به ویدئو (۱۰ فایل صوتی شما)</span>
            </div>
            <h2 className="font-display-fa text-2xl sm:text-3xl text-slate-900">
              اسکریپت زمان‌بندی‌شده ۱۰ سکانس (مجموع {toPersianDigits(totalSec)} ثانیه)
            </h2>
          </div>
          <button
            type="button"
            onClick={() => copyText('full', fullScriptText)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm transition-colors"
          >
            {copiedId === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedId === 'full' ? 'کل متن کپی شد' : 'کپی متن کامل گفتار'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {schedule.map(({ scene, startFrame, endFrame }) => {
            const startSec = formatTimecode(startFrame, FPS).slice(0, 5);
            const endSec = formatTimecode(endFrame, FPS).slice(0, 5);
            const durationSec = (scene.durationInFrames / FPS).toFixed(1).replace('.', '٫');
            return (
              <div
                key={`vo-${scene.id}`}
                className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span className="px-2 py-0.5 rounded bg-sky-600 text-white">
                      {scene.beatTag}
                    </span>
                    <span className="font-mono-num text-slate-600 tabular-nums">
                      {startSec} تا {endSec} ({toPersianDigits(durationSec)} ثانیه)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(scene.id, scene.narrationText)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900"
                  >
                    {copiedId === scene.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === scene.id ? 'کپی شد' : 'کپی'}</span>
                  </button>
                </div>
                <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                  «{scene.narrationText}»
                </p>
                <div className="text-xs text-slate-500">
                  لحن پیشنهادی: {scene.narrationTone}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Storyboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {schedule.map(({ scene, startFrame }) => (
          <article
            key={scene.id}
            className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="p-5 pb-3 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500 font-semibold">
                    سکانس {toPersianDigits(scene.index + 1)} · {scene.beatTag} · {scene.dateTag}
                  </div>
                  <h2 className="font-display-fa text-2xl text-slate-900 mt-1">
                    {scene.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onPlayScene(startFrame)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs whitespace-nowrap shrink-0 transition-colors"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>پخش سکانس</span>
                </button>
              </div>

              <div className="px-5 pb-4">
                <div className="text-lg font-extrabold text-sky-700 mb-1">
                  {scene.metricBig}
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {scene.summaryLine}
                </p>
              </div>
            </div>

            {/* Cropped Visual Strip */}
            <div className="px-5 pb-5 flex items-center gap-2.5 overflow-x-auto">
              {scene.images.map((src) => (
                <div
                  key={src}
                  className="w-24 h-20 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center p-1"
                >
                  <img
                    src={src}
                    alt={scene.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
