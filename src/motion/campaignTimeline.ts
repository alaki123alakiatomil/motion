export type AspectRatioMode = '9:16' | '16:9';

export type SfxCueType =
  | 'heartbeat'
  | 'whoosh'
  | 'whip'
  | 'chime'
  | 'shutter'
  | 'impact';

export interface SfxCue {
  frame: number;
  type: SfxCueType;
  volume?: number;
}

export const JAHADI_LOGO_SRC = '/assets/aistudio/Untitled_design__9__a6a87143.png';
export const NABZ_LIGHT_LOGO_SRC = '/assets/cropped/logo_nabz_clean.png';

export interface CampaignSceneSpec {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  beatTag: string;
  beatNumbers: string[];
  dateTag: string;
  durationInFrames: number;
  voiceAudioSrc: string;
  voiceDurationSec: number;
  accentHex: string;
  transitionType: 'crossZoom' | 'blurSlide' | 'dreamyZoom' | 'pushCut' | 'filmBurn' | 'linearBlur';
  headline: string;
  metricBig: string;
  metricLabel: string;
  summaryLine: string;
  narrationText: string;
  narrationTone: string;
  status: 'completed' | 'partial' | 'active';
  completionPercent: number;
  images: string[];
  localCues: SfxCue[];
}

export interface AuditBeatRecord {
  id: string;
  title: string;
  month: string;
  targetAmount: string;
  realizedAmount: string;
  status: 'completed' | 'active' | 'call_only';
  progressPercent: number;
  summary: string;
  hasCallPoster: boolean;
  hasProgressReport: boolean;
  hasCompletionReport: boolean;
  missingNote?: string;
}

export const FPS = 30;
export const TRANSITION_FRAMES = 18;

export const CAMPAIGN_CARD_INFO = {
  cardNumberFormatted: '5022 2913 3543 1795',
  cardNumberRaw: '5022291335431795',
  ownerName: 'محمدمهدی سهرابی',
  groupName: 'قرارگاه جهادی منتظران صالح (عج)',
  universityName: 'بسیج دانشجویی دانشگاه علوم پزشکی البرز',
  telegram: '@ordo_jahadi',
  instagram: '@jahadii_abzums',
  bale: 'ble.ir/ordo_jahadi',
  coordinators: ['@kiana_sharaf', '@MatinMojallalSufiani'],
};

export const CAMPAIGN_SCENES: CampaignSceneSpec[] = [
  {
    id: 'intro',
    index: 0,
    title: 'آغاز نبض امید',
    subtitle: 'قرارگاه جهادی منتظران صالح (عج)',
    beatTag: 'ضربان ۱ تا ۱۴',
    beatNumbers: ['۱ تا ۱۴'],
    dateTag: '۱۴۰۴ — ۱۴۰۵',
    durationInFrames: 264,
    voiceAudioSrc: '/assets/aistudio/_____1_6f6be2b4.wav',
    voiceDurationSec: 7.83,
    accentHex: '#0284C7',
    transitionType: 'crossZoom',
    headline: 'هر ضربان، یک جانِ تازه',
    metricBig: '۱۴ ضربان',
    metricLabel: 'روایت همراهی و سلامت محرومان',
    summaryLine: 'با هر تپشِ همدلی شما، تجهیزات ماندگار، دارو و لبخند به مناطق محروم رسید.',
    narrationText: 'هر ضربان، یک جانِ تازه؛ گزارش پویش نبض امید، قرارگاه جهادی منتظران صالح.',
    narrationTone: 'گرم، امیدوارانه و پرصلابت',
    status: 'completed',
    completionPercent: 100,
    images: [NABZ_LIGHT_LOGO_SRC, JAHADI_LOGO_SRC],
    localCues: [
      { frame: 10, type: 'heartbeat', volume: 0.55 },
      { frame: 72, type: 'heartbeat', volume: 0.55 },
      { frame: 165, type: 'chime', volume: 0.45 },
    ],
  },
  {
    id: 'beats-1-3',
    index: 1,
    title: 'ضربان ۱ تا ۳: تجهیزات پایه',
    subtitle: 'بهمن ۱۴۰۴',
    beatTag: 'ضربان ۱ · ۲ · ۳',
    beatNumbers: ['ضربان ۱', 'ضربان ۲', 'ضربان ۳'],
    dateTag: 'بهمن ۱۴۰۴',
    durationInFrames: 416,
    voiceAudioSrc: '/assets/aistudio/_____2_2fbe41b9.wav',
    voiceDurationSec: 12.87,
    accentHex: '#059669',
    transitionType: 'blurSlide',
    headline: 'از نبضِ معاینه تا تشخیص دقیق',
    metricBig: '۱۲.۳ میلیون',
    metricLabel: 'اتوسکوپ · ۲ فشارسنج · تب‌سنج + ۲ گلوکومتر هدیه',
    summaryLine: 'ضربان ۱ تا ۳ کامل شد و با اضافهٔ همت شما، دو دستگاه گلوکومتر هم برای اردوها خریدیم.',
    narrationText:
      'ضربان اول تا سوم، بهمن چهارصد و چهار؛ با دوازده و سه‌دهم میلیون تومان، اتوسکوپ، دو فشارسنج، تب‌سنج و دو گلوکومتر به اردوها رسید.',
    narrationTone: 'پرانرژی و شفاف (شمارش ارقام واضح)',
    status: 'completed',
    completionPercent: 100,
    images: [
      '/assets/cropped/item_otoscope_alpha.png',
      '/assets/cropped/item_bp_alpha.png',
      '/assets/cropped/item_thermometer_alpha.png',
      '/assets/cropped/report_1_3_equip1.jpg',
      '/assets/cropped/report_1_3_equip2.jpg',
    ],
    localCues: [
      { frame: 8, type: 'whoosh', volume: 0.45 },
      { frame: 175, type: 'shutter', volume: 0.55 },
      { frame: 265, type: 'chime', volume: 0.55 },
    ],
  },
  {
    id: 'beat-4',
    index: 2,
    title: 'ضربان ۴: داروی رایگان',
    subtitle: 'اسفند ۱۴۰۴',
    beatTag: 'ضربان ۴',
    beatNumbers: ['ضربان ۴'],
    dateTag: 'اسفند ۱۴۰۴',
    durationInFrames: 302,
    voiceAudioSrc: '/assets/aistudio/_____3_24fedbc3.wav',
    voiceDurationSec: 9.1,
    accentHex: '#0284C7',
    transitionType: 'dreamyZoom',
    headline: 'نسخهٔ امید در مناطق کم‌برخوردار',
    metricBig: '۱۳ قلم دارو',
    metricLabel: '۲.۵۱۰ میلیون تومان خرید مرحله اول',
    summaryLine: 'در ضربان ۴، داروهای حیاتی بیماران از آنتی‌بیوتیک تا فشار و تیروئید رایگان تأمین شد.',
    narrationText:
      'ضربان چهارم، اسفندماه؛ سیزده قلم داروی حیاتی و رایگان، مرهمِ بیماران مناطق کم‌برخوردار شد.',
    narrationTone: 'مطمئن و صمیمی',
    status: 'completed',
    completionPercent: 100,
    images: ['/assets/cropped/item_meds1_alpha.png', '/assets/cropped/report_4_receipt.jpg'],
    localCues: [
      { frame: 6, type: 'whip', volume: 0.45 },
      { frame: 92, type: 'shutter', volume: 0.55 },
      { frame: 205, type: 'chime', volume: 0.5 },
    ],
  },
  {
    id: 'beat-5',
    index: 3,
    title: 'ضربان ۵: نجات و درمان بیماران',
    subtitle: 'فروردین ۱۴۰۵',
    beatTag: 'ضربان ۵',
    beatNumbers: ['ضربان ۵'],
    dateTag: 'فروردین ۱۴۰۵',
    durationInFrames: 458,
    voiceAudioSrc: '/assets/aistudio/______4_5397a54b.wav',
    voiceDurationSec: 14.26,
    accentHex: '#D97706',
    transitionType: 'filmBurn',
    headline: 'وقتی مهربانی، ۲۰ سال درد را تمام کرد',
    metricBig: '۳۵.۸ میلیون',
    metricLabel: 'جراحی ۳۰ میلیونی بدون دستمزد + درمان دندان و دارو',
    summaryLine: 'در ضربان ۵، جراحی پدر ۵۵ ساله پس از ۲۰ سال رنج، درمان دندان و داروی مادران سرپرست انجام شد.',
    narrationText:
      'ضربان پنجم؛ وقتی مهربانی شما، رنجِ بیست‌سالهٔ یک پدر را با جراحی سی‌میلیونی تمام کرد و دندان و داروی دو مادر سرپرست تأمین شد.',
    narrationTone: 'احساسی، عمیق و تأثیرگذار',
    status: 'completed',
    completionPercent: 100,
    images: [
      '/assets/cropped/report_5_dental.jpg',
      '/assets/cropped/report_5_pharmacy.jpg',
    ],
    localCues: [
      { frame: 12, type: 'heartbeat', volume: 0.55 },
      { frame: 155, type: 'shutter', volume: 0.5 },
      { frame: 295, type: 'impact', volume: 0.48 },
    ],
  },
  {
    id: 'beats-6-7',
    index: 4,
    title: 'ضربان ۶ و ۷: دندانپزشکی جهادی',
    subtitle: 'تیر ۱۴۰۵',
    beatTag: 'ضربان ۶ · ۷',
    beatNumbers: ['ضربان ۶', 'ضربان ۷'],
    dateTag: 'تیر ۱۴۰۵',
    durationInFrames: 344,
    voiceAudioSrc: '/assets/aistudio/______5_00a0341e.wav',
    voiceDurationSec: 10.5,
    accentHex: '#0891B2',
    transitionType: 'pushCut',
    headline: 'تجهیز ماندگار؛ صدقهٔ جاریه',
    metricBig: '۱۰ میلیون',
    metricLabel: 'ایرموتور J&M (ضربان ۶) + آنگل NSK (ضربان ۷)',
    summaryLine: 'با تکمیل ضربان ۶ و ۷، دو ابزار تخصصی دندانپزشکی برای همیشه به اردوها اضافه شد.',
    narrationText:
      'ضربان ششم و هفتم؛ با ده میلیون تومان، ایرموتور و آنگل دندانپزشکی، صدقهٔ جاریهٔ اردوهای جهادی شد.',
    narrationTone: 'پرشتاب و افتخارآمیز',
    status: 'completed',
    completionPercent: 100,
    images: [
      '/assets/cropped/item_airmotor_alpha.png',
      '/assets/cropped/item_angle_alpha.png',
      '/assets/cropped/report_6_7_photo.jpg',
      '/assets/cropped/report_6_7_invoice.jpg',
    ],
    localCues: [
      { frame: 6, type: 'whoosh', volume: 0.48 },
      { frame: 152, type: 'shutter', volume: 0.55 },
      { frame: 245, type: 'chime', volume: 0.55 },
    ],
  },
  {
    id: 'sarmashgh-3',
    index: 5,
    title: 'سرمشق نیکوکاری ۳',
    subtitle: 'آغاز سال تحصیلی ۱۴۰۵–۱۴۰۶',
    beatTag: 'سرمشق نیکوکاری ۳',
    beatNumbers: ['سرمشق ۳'],
    dateTag: 'شهریور ۱۴۰۵',
    durationInFrames: 294,
    voiceAudioSrc: '/assets/aistudio/______6_4492933c.wav',
    voiceDurationSec: 8.85,
    accentHex: '#16A34A',
    transitionType: 'crossZoom',
    headline: '۶۰ لبخند، ۶۰ پک کیف و نوشت‌افزار',
    metricBig: '۶۰ پک کامل',
    metricLabel: 'حصارک ۳۱ · نظرآباد ۱۴ · پیشاهنگی ۱۳ · عشایر اردبیل ۲',
    summaryLine: 'با مهر شما ۶۰ پک کامل کیف و نوشت‌افزار برای ۶۰ دانش‌آموز (متوسطه و ابتدایی) در البرز و عشایر اردبیل آماده و توزیع شد.',
    narrationText:
      'پویش سرمشق نیکوکاری سه؛ تا با هر کیف و دفتر، لبخندِ آغاز سال تحصیلی برای بچه‌ها بسازیم.',
    narrationTone: 'شاد، گرم و دلنشین',
    status: 'completed',
    completionPercent: 100,
    images: [
      '/assets/cropped/sarmashgh_packs_photo.jpg',
      '/assets/cropped/sarmashgh_geo_chart.jpg',
      '/assets/cropped/sarmashgh_grade_chart.jpg',
      '/assets/cropped/item_sarmashgh_pack.jpg',
    ],
    localCues: [
      { frame: 8, type: 'whip', volume: 0.45 },
      { frame: 138, type: 'shutter', volume: 0.55 },
      { frame: 215, type: 'chime', volume: 0.5 },
    ],
  },
  {
    id: 'beat-9',
    index: 6,
    title: 'ضربان ۹: لبخند بچه‌های بهزیستی',
    subtitle: 'مهر ۱۴۰۵',
    beatTag: 'ضربان ۹',
    beatNumbers: ['ضربان ۹'],
    dateTag: 'مهر ۱۴۰۵',
    durationInFrames: 276,
    voiceAudioSrc: '/assets/aistudio/______7_e967005d.wav',
    voiceDurationSec: 8.21,
    accentHex: '#2563EB',
    transitionType: 'blurSlide',
    headline: 'مراقبت از لبخند دختربچه‌های بهزیستی',
    metricBig: '۶.۴ میلیون',
    metricLabel: '۲ بسته وارنیش فلوراید · فلورایدتراپی و هدیه',
    summaryLine: 'در ضربان ۹ با همراهی اساتید، بچه‌های ۷ تا ۱۵ سال بهزیستی هم درمان شدند و هم هدیه گرفتند.',
    narrationText:
      'ضربان نهم؛ فلورایدتراپی و هدیه برای فرزندان بهزیستی، با شش و چهاردهُم میلیون تومان همدلی شما.',
    narrationTone: 'مهربان و لبخندآور',
    status: 'completed',
    completionPercent: 100,
    images: [
      '/assets/cropped/item_fluoride_alpha.png',
      '/assets/cropped/report_9_photo1.jpg',
      '/assets/cropped/report_9_photo2.jpg',
      '/assets/cropped/report_9_photo3.jpg',
      '/assets/cropped/report_9_photo4.jpg',
    ],
    localCues: [
      { frame: 8, type: 'whoosh', volume: 0.45 },
      { frame: 75, type: 'shutter', volume: 0.48 },
      { frame: 145, type: 'shutter', volume: 0.48 },
      { frame: 205, type: 'chime', volume: 0.55 },
    ],
  },
  {
    id: 'beats-10-11',
    index: 7,
    title: 'ضربان ۱۰ و ۱۱: هشت فورسپس ماندگار',
    subtitle: 'مهر ۱۴۰۵',
    beatTag: 'ضربان ۱۰ · ۱۱',
    beatNumbers: ['ضربان ۱۰', 'ضربان ۱۱'],
    dateTag: 'مهر ۱۴۰۵',
    durationInFrames: 315,
    voiceAudioSrc: '/assets/aistudio/______8_0017da3f.wav',
    voiceDurationSec: 9.5,
    accentHex: '#059669',
    transitionType: 'linearBlur',
    headline: 'از هدف ۶ عدد تا خرید ۸ فورسپس کامل',
    metricBig: '۲۴ میلیون',
    metricLabel: 'فورسپس پایین (ضربان ۱۰) + فورسپس بالا (ضربان ۱۱)',
    summaryLine: 'در ضربان ۱۰ و ۱۱، با پشتیبانی قرارگاه، ۸ فورسپس تخصصی کامل برای اردوها خریداری شد.',
    narrationText:
      'ضربان دهم و یازدهم؛ از هدفِ شش عدد، به هشت فورسپس تخصصی با بیست‌وچهار میلیون تومان رسیدیم.',
    narrationTone: 'قاطع و پیروزمندانه',
    status: 'completed',
    completionPercent: 100,
    images: [
      '/assets/cropped/item_forceps_lower_alpha.png',
      '/assets/cropped/item_forceps_upper_alpha.png',
      '/assets/cropped/report_10_11_forceps.jpg',
      '/assets/cropped/report_10_11_invoices.jpg',
    ],
    localCues: [
      { frame: 6, type: 'whip', volume: 0.45 },
      { frame: 136, type: 'shutter', volume: 0.55 },
      { frame: 218, type: 'chime', volume: 0.55 },
    ],
  },
  {
    id: 'beats-12-14',
    index: 8,
    title: 'ضربان ۱۲ تا ۱۴ و ضربان ۸',
    subtitle: 'آبان ۱۴۰۵',
    beatTag: 'ضربان ۱۲ · ۱۳ · ۱۴ · ۸',
    beatNumbers: ['ضربان ۱۲', 'ضربان ۱۳', 'ضربان ۱۴', 'ضربان ۸'],
    dateTag: 'آبان ۱۴۰۵',
    durationInFrames: 354,
    voiceAudioSrc: '/assets/aistudio/______9_c10e73ce.wav',
    voiceDurationSec: 10.82,
    accentHex: '#EA580C',
    transitionType: 'dreamyZoom',
    headline: '۲ سبد ارزاق مادرانه رسید؛ راه ادامه دارد',
    metricBig: '۶۹٪ حافظه',
    metricLabel: 'ضربان ۱۲ تکمیل · ضربان ۸، ۱۳ و ۱۴ فعال',
    summaryLine: 'ضربان ۱۲ با دو بسته ارزاق مادرانه تکمیل شد؛ حالا نوبت ضربان ۸ (دارو)، ۱۳ (حافظه) و ۱۴ (کاپشن گرم) است.',
    narrationText:
      'ضربان دوازدهم با دو سبد ارزاق مادرانه تکمیل شد؛ حالا ضربان‌های هشت، سیزده و چهارده منتظر همت شماست.',
    narrationTone: 'دعوت‌گر و صمیمی',
    status: 'partial',
    completionPercent: 69,
    images: [
      '/assets/cropped/report_12_basket1.jpg',
      '/assets/cropped/report_12_basket2.jpg',
      '/assets/cropped/item_sdcard_alpha.png',
      '/assets/cropped/item_jackets_alpha.png',
    ],
    localCues: [
      { frame: 10, type: 'whoosh', volume: 0.45 },
      { frame: 118, type: 'chime', volume: 0.5 },
      { frame: 235, type: 'heartbeat', volume: 0.55 },
    ],
  },
  {
    id: 'finale',
    index: 9,
    title: 'نبض امید هنوز می‌تپد',
    subtitle: 'همراهی شما ادامه دارد',
    beatTag: 'فراخوان پایانی',
    beatNumbers: ['ضربان بعدی'],
    dateTag: 'همیشه جاری',
    durationInFrames: 486,
    voiceAudioSrc: '/assets/aistudio/______10_4247ac5c.wav',
    voiceDurationSec: 15.46,
    accentHex: '#0284C7',
    transitionType: 'crossZoom',
    headline: 'شما ضربانِ بعدی این امید هستید',
    metricBig: '۵۰۲۲ ۲۹۱۳ ۳۵۴۳ ۱۷۹۵',
    metricLabel: 'به نام محمدمهدی سهرابی · قرارگاه جهادی منتظران صالح (عج)',
    summaryLine: 'هر مبلغی، حتی یک سهم کوچک، نبضِ سلامت و لبخند را در محروم‌ترین خانه‌ها زنده نگه می‌دارد.',
    narrationText:
      'نبضِ امید هنوز می‌تپد؛ شماره کارت پنجاه بیست‌ودو بیست‌ونُه سیزده سی‌وپنج چهل‌وسه هفده نودوپنج، به نام محمدمهدی سهرابی؛ شما ضربان بعدی این مهربانی هستید.',
    narrationTone: 'نهایی، محکم و ماندگار',
    status: 'active',
    completionPercent: 100,
    images: [
      NABZ_LIGHT_LOGO_SRC,
      JAHADI_LOGO_SRC,
      '/assets/cropped/logo_kanoon_clean.png',
    ],
    localCues: [
      { frame: 10, type: 'impact', volume: 0.5 },
      { frame: 120, type: 'heartbeat', volume: 0.55 },
      { frame: 260, type: 'heartbeat', volume: 0.55 },
      { frame: 390, type: 'chime', volume: 0.55 },
    ],
  },
];

export const CAMPAIGN_AUDIT: AuditBeatRecord[] = [
  {
    id: 'beat-1',
    title: 'ضربان اول: خرید اتوسکوپ',
    month: 'بهمن ۱۴۰۴',
    targetAmount: '۷.۵ میلیون تومان',
    realizedAmount: '۷ میلیون تومان',
    status: 'completed',
    progressPercent: 100,
    summary: 'اتوسکوپ تخصصی معاینه گوش تهیه و به تجهیزات ماندگار اردوهای جهادی اضافه شد.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-2',
    title: 'ضربان دوم: خرید ۲ دستگاه فشارسنج',
    month: 'بهمن ۱۴۰۴',
    targetAmount: '۲.۵ میلیون تومان',
    realizedAmount: '۳ میلیون تومان',
    status: 'completed',
    progressPercent: 100,
    summary: 'دو دستگاه فشارسنج VEKTO برای غربالگری اردوهای جهادی خریداری شد.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-3',
    title: 'ضربان سوم: خرید تب‌سنج + ۲ گلوکومتر هدیه',
    month: 'بهمن ۱۴۰۴',
    targetAmount: '۱ میلیون تومان',
    realizedAmount: '۳۰۰ هزار تومان + ۲ میلیون (۲ گلوکومتر)',
    status: 'completed',
    progressPercent: 100,
    summary: 'تب‌سنج دیجیتال تهیه شد و با مابقی مبالغ جمع‌آوری‌شده، ۲ دستگاه گلوکومتر هم اضافه گردید.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-4',
    title: 'ضربان چهارم: تأمین داروی اردوهای جهادی',
    month: 'اسفند ۱۴۰۴',
    targetAmount: '۱۰ میلیون تومان',
    realizedAmount: '۲,۵۱۰,۳۲۰ تومان (مرحله اول)',
    status: 'completed',
    progressPercent: 100,
    summary: '۱۳ قلم داروی ضروری (آنتی‌بیوتیک، فشار خون، تیروئید، شربت و اسپری) از داروخانه دکتر میرکاظمی تهیه شد.',
    hasCallPoster: true,
    hasProgressReport: false,
    hasCompletionReport: true,
    missingNote: 'در گزارش نهایی ذکر شده «لیست داروهای تهیه شده در کپشن نوشته می‌شود» (که در فایل متنی موجود است)؛ فاکتور باقی‌مانده از سقف ۱۰ میلیون تومان در فایل‌ها نیست.',
  },
  {
    id: 'beat-5',
    title: 'ضربان پنجم: کمک برای درمان بیماران نیازمند',
    month: 'فروردین ۱۴۰۵',
    targetAmount: '۱۰ میلیون تومان',
    realizedAmount: '۵,۸۸۵,۳۰۰ تومان + جراحی ۳۰ میلیونی',
    status: 'completed',
    progressPercent: 100,
    summary: 'جراحی کیست مویی آقای ۵۵ ساله بدون دستمزد استاد (تأمین ۳۰ میلیون)، درمان دندان مادر شیرده (۴.۲۸ م) و داروی بانوی سرپرست (۱.۶۰۵ م).',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-6',
    title: 'ضربان ششم: خرید ایرموتور آب از خارج',
    month: 'تیر ۱۴۰۵',
    targetAmount: '۴.۶ میلیون تومان',
    realizedAmount: '۴.۵ میلیون تومان (ایرموتور J&M)',
    status: 'completed',
    progressPercent: 100,
    summary: 'ایرموتور J&M خریداری و تحویل تیم دندانپزشکی قرارگاه شد.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-7',
    title: 'ضربان هفتم: خرید آنگل ناخنکی',
    month: 'تیر ۱۴۰۵',
    targetAmount: '۶.۵ میلیون تومان',
    realizedAmount: '۵.۵ میلیون تومان (آنگل NSK)',
    status: 'completed',
    progressPercent: 100,
    summary: 'آنگل تخصصی NSK همراه با فاکتور رسمی ۱۰۰ میلیون ریالی تهیه شد.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-8',
    title: 'ضربان هشتم: خرید داروی نیازمندان',
    month: 'تیر ۱۴۰۵',
    targetAmount: '۶ میلیون تومان',
    realizedAmount: 'در حال اجرا (۰٪ در گزارش تیر)',
    status: 'active',
    progressPercent: 0,
    summary: 'فراخوان برای تأمین داروی بیماران مناطق کم‌برخوردار و خانواده‌های شناسایی‌شده.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: false,
    missingNote: 'گزارش تکمیل نهایی، رسید خرید و عکس اقلام ضربان هشتم در فایل‌های ارسالی موجود نیست (در متن تیر ۱۴۰۵ فعال اعلام شده بود).',
  },
  {
    id: 'sarmashgh-3',
    title: 'پویش سرمشق نیکوکاری ۳ (لوازم‌التحریر)',
    month: 'آغاز سال تحصیلی ۱۴۰۵–۱۴۰۶',
    targetAmount: '۲۵ میلیون تومان (سهم ۱۰۰ هزار تومانی)',
    realizedAmount: '۶۰ پک کامل کیف و نوشت‌افزار',
    status: 'completed',
    progressPercent: 100,
    summary:
      '۶۰ پک کامل برای ۶۰ دانش‌آموز (۲۲ متوسطه، ۲۰ ابتدایی دختر، ۱۸ ابتدایی پسر) در ۴ منطقه: حصارک ۳۱ پک (۵۱٫۷٪)، نظرآباد ۱۴ پک (۲۳٫۳٪)، پیشاهنگی ۱۳ پک (۲۱٫۷٪) و عشایر اردبیل ۲ پک (۳٫۳٪) توزیع شد.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-9',
    title: 'ضربان نهم: خرید وارنیش فلوراید',
    month: 'مهر ۱۴۰۵',
    targetAmount: '۶ میلیون تومان',
    realizedAmount: '۶.۴ میلیون تومان (با همراهی استاد)',
    status: 'completed',
    progressPercent: 100,
    summary: 'دو بسته وارنیش فلوراید تهیه و فلورایدتراپی برای دختربچه‌های ۷ تا ۱۵ سال بهزیستی همراه با هدیه انجام شد.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
    missingNote: 'نکته ویرایشی: در متن فایل متنی «۶۴۰۰ تومان» تایپ شده که طبق فاکتور تصویر دقیق آن «۶,۴۰۰,۰۰۰ تومان» (۶۴ میلیون ریال) است؛ در ویدئو عدد صحیح درج شد.',
  },
  {
    id: 'beat-10',
    title: 'ضربان دهم: خرید ۳ عدد فورسپس مولر پایین',
    month: 'مهر ۱۴۰۵',
    targetAmount: '۷.۵ میلیون تومان',
    realizedAmount: 'تکمیل شده (بخشی از ۲۴ میلیون تومان)',
    status: 'completed',
    progressPercent: 100,
    summary: '۴ عدد فورسپس خلفی پایین (چپ و راست) برای اردوها خریداری شد.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-11',
    title: 'ضربان یازدهم: خرید ۳ عدد فورسپس مولر بالا',
    month: 'مهر ۱۴۰۵',
    targetAmount: '۷.۵ میلیون تومان',
    realizedAmount: 'تکمیل شده (بخشی از ۲۴ میلیون تومان)',
    status: 'completed',
    progressPercent: 100,
    summary: '۴ عدد فورسپس خلفی بالا (چپ و راست) مجموعاً ۸ فورسپس با پشتیبانی حساب اصلی قرارگاه تهیه شد.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-12',
    title: 'ضربان دوازدهم: سبد ارزاق مادر سرپرست',
    month: 'آبان ۱۴۰۵',
    targetAmount: '۸ میلیون تومان',
    realizedAmount: '۲ بسته کامل ارزاق (با همراهی استاد)',
    status: 'completed',
    progressPercent: 100,
    summary: 'دو بسته کامل شامل برنج ۱۰ کیلویی، روغن ۳ لیتری، تن ماهی، کنسرو لوبیا، ماکارونی، چای، رب، قند، آبلیمو و سویا.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: true,
  },
  {
    id: 'beat-13',
    title: 'ضربان سیزدهم: خرید کارت حافظه دوربین',
    month: 'آبان ۱۴۰۵',
    targetAmount: '۸ میلیون تومان',
    realizedAmount: '۶۹٪ تکمیل (۳۱٪ باقی‌مانده)',
    status: 'active',
    progressPercent: 69,
    summary: 'تهیه کارت حافظه پرسرعت ۱۲۸ گیگ برای ثبت مستندات و روایت‌های اردوهای جهادی.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: false,
    missingNote: 'طبق آخرین گزارش آبان ۱۴۰۵، ۶۹٪ تکمیل شده و گزارش خرید نهایی هنوز ارسال نشده است.',
  },
  {
    id: 'beat-14',
    title: 'ضربان چهاردهم: گرمای راه مدرسه (پوشاک گرم)',
    month: 'آبان ۱۴۰۵',
    targetAmount: '۸ میلیون تومان',
    realizedAmount: '۰٪ (در حال جمع‌آوری)',
    status: 'active',
    progressPercent: 0,
    summary: 'تهیه کاپشن و پوشاک گرم برای دانش‌آموزان کم‌برخوردار در فصل سرما.',
    hasCallPoster: true,
    hasProgressReport: true,
    hasCompletionReport: false,
    missingNote: 'گزارش پیشرفت جدیدتر یا گزارش تکمیل خرید پوشاک گرم در فایل‌ها موجود نیست.',
  },
];

export interface ScheduledSceneRange {
  scene: CampaignSceneSpec;
  startFrame: number;
  endFrame: number;
}

export function getCompositionDimensions(aspectRatio: AspectRatioMode): {
  width: number;
  height: number;
} {
  return aspectRatio === '9:16'
    ? { width: 1080, height: 1920 }
    : { width: 1920, height: 1080 };
}

export function getSceneSchedule(
  scenes: CampaignSceneSpec[] = CAMPAIGN_SCENES,
  transitionFrames: number = TRANSITION_FRAMES
): ScheduledSceneRange[] {
  const ranges: ScheduledSceneRange[] = [];
  let cursor = 0;

  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const startFrame = cursor;
    const endFrame = startFrame + scene.durationInFrames;
    ranges.push({ scene, startFrame, endFrame });
    cursor = endFrame - (i < scenes.length - 1 ? transitionFrames : 0);
  }

  return ranges;
}

export function calculateTotalDuration(
  scenes: CampaignSceneSpec[] = CAMPAIGN_SCENES,
  transitionFrames: number = TRANSITION_FRAMES
): number {
  if (scenes.length === 0) return 0;
  const rawSum = scenes.reduce((acc, s) => acc + s.durationInFrames, 0);
  return rawSum - Math.max(0, scenes.length - 1) * transitionFrames;
}

export function getSceneAtFrame(
  frame: number,
  scenes: CampaignSceneSpec[] = CAMPAIGN_SCENES,
  transitionFrames: number = TRANSITION_FRAMES
): ScheduledSceneRange {
  const schedule = getSceneSchedule(scenes, transitionFrames);
  const clamped = Math.max(0, frame);
  for (let i = schedule.length - 1; i >= 0; i--) {
    if (clamped >= schedule[i].startFrame) {
      return schedule[i];
    }
  }
  return schedule[0];
}

export function collectGlobalSfxCues(
  scenes: CampaignSceneSpec[] = CAMPAIGN_SCENES,
  transitionFrames: number = TRANSITION_FRAMES
): SfxCue[] {
  const schedule = getSceneSchedule(scenes, transitionFrames);
  const cues: SfxCue[] = [];
  for (const { scene, startFrame } of schedule) {
    for (const cue of scene.localCues) {
      cues.push({
        frame: startFrame + cue.frame,
        type: cue.type,
        volume: cue.volume,
      });
    }
  }
  return cues.sort((a, b) => a.frame - b.frame);
}

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function formatTimecode(frame: number, fps: number = FPS): string {
  const safeFrame = Math.max(0, Math.floor(frame));
  const totalSeconds = Math.floor(safeFrame / fps);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const remFrames = safeFrame % fps;
  return `${toPersianDigits(String(mins).padStart(2, '0'))}:${toPersianDigits(
    String(secs).padStart(2, '0')
  )}.${toPersianDigits(String(remFrames).padStart(2, '0'))}`;
}

/**
 * Deterministic P-Q-R-S-T electrocardiogram wave value in [-1, 1] for normalized phase x in [0, 1].
 */
export function ecgWaveformY(x: number): number {
  const t = ((x % 1) + 1) % 1;
  // P wave
  const p = 0.16 * Math.exp(-Math.pow((t - 0.22) / 0.032, 2));
  // Q dip
  const q = -0.22 * Math.exp(-Math.pow((t - 0.34) / 0.012, 2));
  // R sharp peak
  const r = 1.0 * Math.exp(-Math.pow((t - 0.37) / 0.013, 2));
  // S dip
  const s = -0.38 * Math.exp(-Math.pow((t - 0.405) / 0.014, 2));
  // T wave
  const tw = 0.28 * Math.exp(-Math.pow((t - 0.57) / 0.045, 2));
  return p + q + r + s + tw;
}
