import React from 'react';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import {
  CAMPAIGN_AUDIT,
  CAMPAIGN_CARD_INFO,
  toPersianDigits,
} from '../motion/campaignTimeline';

export const CampaignAuditPanel: React.FC = () => {
  const missingItems = CAMPAIGN_AUDIT.filter((b) => Boolean(b.missingNote));
  const completedCount = CAMPAIGN_AUDIT.filter((b) => b.status === 'completed').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Summary Header & Missing Items Highlight */}
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display-fa text-3xl sm:text-4xl text-slate-900">
              گزارش بررسی کامل داده‌ها و موارد جاافتاده
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              تمامی تصاویر و فایل متنی ارسالی بررسی و تطبیق داده شد ({toPersianDigits(completedCount)} پویش تکمیل‌شده، {toPersianDigits(CAMPAIGN_AUDIT.length - completedCount)} پویش در جریان یا فاقد گزارش نهایی).
            </p>
          </div>
          <div className="text-left sm:text-right text-sm text-sky-700 font-bold">
            شماره کارت:{' '}
            <span dir="ltr" className="inline-block font-mono-num">
              {toPersianDigits(CAMPAIGN_CARD_INFO.cardNumberFormatted)}
            </span>
          </div>
        </div>

        {/* Explicit Missing Data Findings */}
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-800 font-bold text-base">
            <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600" />
            <span>موارد جاافتاده یا نیازمند تکمیل در فایل‌های ارسالی شما:</span>
          </div>
          <ul className="space-y-2 text-sm text-slate-800 list-disc pr-5">
            {missingItems.map((item) => (
              <li key={item.id}>
                <strong>{item.title}:</strong> {item.missingNote}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Complete 15-Item Inventory */}
      <section className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <h2 className="text-lg font-bold text-slate-900">
            جدول کامل ضربان‌های ۱ تا ۱۴ و سرمشق نیکوکاری ۳
          </h2>
          <span className="text-xs text-slate-500 font-semibold">تطبیق داده‌شده با متن و فاکتورها</span>
        </div>

        <div className="divide-y divide-slate-200">
          {CAMPAIGN_AUDIT.map((record) => (
            <div
              key={record.id}
              className="p-5 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2.5 text-sm font-bold text-slate-900">
                  {record.status === 'completed' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  )}
                  <span>{record.title}</span>
                  <span className="text-xs font-normal text-slate-500">· {record.month}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{record.summary}</p>
                {record.missingNote && (
                  <p className="text-xs text-amber-800 font-medium leading-relaxed">
                    نکته: {record.missingNote}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 shrink-0 text-xs">
                <div>
                  <div className="text-slate-500">مبلغ هدف</div>
                  <div className="font-semibold text-slate-800 mt-0.5 tabular-nums">
                    {record.targetAmount}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">عملکرد / خرید</div>
                  <div className="font-semibold text-sky-700 mt-0.5 tabular-nums">
                    {record.realizedAmount}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500">مستندات</div>
                  <div className="text-slate-700 mt-0.5">
                    {record.hasCallPoster ? 'فراخوان' : '—'} /{' '}
                    {record.hasProgressReport ? 'پیشرفت' : '—'} /{' '}
                    {record.hasCompletionReport ? 'گزارش نهایی' : 'بدون گزارش نهایی'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
