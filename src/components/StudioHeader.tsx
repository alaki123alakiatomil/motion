import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CAMPAIGN_CARD_INFO, JAHADI_LOGO_SRC, toPersianDigits } from '../motion/campaignTimeline';

export type StudioTab = 'player' | 'storyboard' | 'audit';

interface StudioHeaderProps {
  activeTab: StudioTab;
  onSelectTab: (tab: StudioTab) => void;
}

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  activeTab,
  onSelectTab,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCard = async () => {
    try {
      await navigator.clipboard.writeText(CAMPAIGN_CARD_INFO.cardNumberRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <header className="border-b border-slate-200/90 bg-white/90 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap md:flex-nowrap items-center justify-between md:h-16 md:gap-8">
        {/* Zone 1: Single-line brand mark with uploaded Jahadi logo */}
        <button
          type="button"
          onClick={() => onSelectTab('player')}
          className="order-1 h-12 md:h-auto flex items-center gap-2.5 sm:gap-3 text-right whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg py-1"
        >
          <img
            src={JAHADI_LOGO_SRC}
            alt="قرارگاه جهادی منتظران صالح"
            referrerPolicy="no-referrer"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
          />
          <span className="font-display-fa text-xl sm:text-2xl tracking-tight text-slate-900">
            نبض امید
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation tabs (wraps cleanly onto row 2 on mobile) */}
        <nav
          aria-label="بخش‌های برنامه"
          className="order-3 md:order-2 w-full md:w-auto border-t border-slate-200 md:border-t-0 flex items-center justify-between md:justify-center gap-1 sm:gap-4 md:gap-7 py-1 md:py-0"
        >
          <button
            type="button"
            onClick={() => onSelectTab('player')}
            className={`px-1 sm:px-2 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              activeTab === 'player'
                ? 'text-sky-700 border-sky-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            نمایشگر موشن‌گرافیک
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('storyboard')}
            className={`px-1 sm:px-2 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              activeTab === 'storyboard'
                ? 'text-sky-700 border-sky-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            گفتار و سکانس‌ها
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('audit')}
            className={`px-1 sm:px-2 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              activeTab === 'audit'
                ? 'text-sky-700 border-sky-600'
                : 'text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            بررسی داده‌ها و نواقص
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={handleCopyCard}
          className="order-2 md:order-3 inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          {copied ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          <span>{copied ? 'شماره کارت کپی شد' : `کپی کارت (${toPersianDigits('۱۷۹۵')})`}</span>
        </button>
      </div>
    </header>
  );
};
