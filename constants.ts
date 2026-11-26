import { ElementBlock, ElementCategory, ElementData, MatterState } from './types.ts';

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
  [ElementCategory.ALKALI_METAL]: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-100 hover:border-emerald-400',
  [ElementCategory.ALKALINE_EARTH]: 'bg-rose-950/80 border-rose-500/40 text-rose-100 hover:border-rose-400',
  [ElementCategory.TRANSITION_METAL]: 'bg-sky-950/80 border-sky-500/40 text-sky-100 hover:border-sky-400',
  [ElementCategory.POST_TRANSITION_METAL]: 'bg-amber-950/80 border-amber-500/40 text-amber-100 hover:border-amber-400',
  [ElementCategory.METALLOID]: 'bg-teal-950/80 border-teal-500/40 text-teal-100 hover:border-teal-400',
  [ElementCategory.NONMETAL]: 'bg-slate-800/90 border-slate-500/40 text-slate-100 hover:border-slate-300',
  [ElementCategory.HALOGEN]: 'bg-violet-950/80 border-violet-500/40 text-violet-100 hover:border-violet-400',
  [ElementCategory.NOBLE_GAS]: 'bg-cyan-950/80 border-cyan-500/40 text-cyan-100 hover:border-cyan-400',
  [ElementCategory.LANTHANIDE]: 'bg-indigo-950/80 border-indigo-500/40 text-indigo-100 hover:border-indigo-400',
  [ElementCategory.ACTINIDE]: 'bg-fuchsia-950/80 border-fuchsia-500/40 text-fuchsia-100 hover:border-fuchsia-400',
};

export const CATEGORY_ACCENT_SWATCH: Record<ElementCategory, string> = {
  [ElementCategory.ALKALI_METAL]: 'bg-emerald-500',
  [ElementCategory.ALKALINE_EARTH]: 'bg-rose-500',
  [ElementCategory.TRANSITION_METAL]: 'bg-sky-500',
  [ElementCategory.POST_TRANSITION_METAL]: 'bg-amber-500',
  [ElementCategory.METALLOID]: 'bg-teal-400',
  [ElementCategory.NONMETAL]: 'bg-slate-400',
  [ElementCategory.HALOGEN]: 'bg-violet-500',
  [ElementCategory.NOBLE_GAS]: 'bg-cyan-400',
  [ElementCategory.LANTHANIDE]: 'bg-indigo-400',
  [ElementCategory.ACTINIDE]: 'bg-fuchsia-500',
};

export const CATEGORY_NAMES_FA: Record<ElementCategory, string> = {
  [ElementCategory.ALKALI_METAL]: 'فلزات قلیایی',
  [ElementCategory.ALKALINE_EARTH]: 'فلزات قلیایی خاکی',
  [ElementCategory.TRANSITION_METAL]: 'فلزات واسطه',
  [ElementCategory.POST_TRANSITION_METAL]: 'فلزات پس‌واسطه',
  [ElementCategory.METALLOID]: 'شبه‌فلزات',
  [ElementCategory.NONMETAL]: 'نافلزات',
  [ElementCategory.HALOGEN]: 'هالوژن‌ها',
  [ElementCategory.NOBLE_GAS]: 'گازهای نجیب',
  [ElementCategory.LANTHANIDE]: 'لانتانیدها',
  [ElementCategory.ACTINIDE]: 'اکتینیدها',
};

export const BLOCK_COLORS: Record<ElementBlock, string> = {
  s: 'bg-emerald-950/80 border-emerald-500/45 text-emerald-100 hover:border-emerald-400',
  p: 'bg-amber-950/80 border-amber-500/45 text-amber-100 hover:border-amber-400',
  d: 'bg-sky-950/80 border-sky-500/45 text-sky-100 hover:border-sky-400',
  f: 'bg-indigo-950/80 border-indigo-500/45 text-indigo-100 hover:border-indigo-400',
};

export const BLOCK_NAMES_FA: Record<ElementBlock, string> = {
  s: 'بلوک s (زیرلایه s)',
  p: 'بلوک p (زیرلایه p)',
  d: 'بلوک d (عناصر واسطه)',
  f: 'بلوک f (واسطه داخلی)',
};

export const STATE_COLORS: Record<MatterState, string> = {
  solid: 'bg-slate-800/90 border-slate-500/45 text-slate-100',
  liquid: 'bg-blue-950/85 border-blue-400/50 text-blue-100',
  gas: 'bg-rose-950/85 border-rose-400/50 text-rose-100',
};

export const STATE_NAMES_FA: Record<MatterState, string> = {
  solid: 'جامد',
  liquid: 'مایع',
  gas: 'گاز',
};

export const CATEGORY_SUMMARY_FA: Record<ElementCategory, string> = {
  [ElementCategory.ALKALI_METAL]: 'فلزات گروه ۱ با آرایش الکترونی ns¹؛ واکنش‌پذیری بسیار بالا، نرم و دارای کمترین انرژی یونش در هر دوره.',
  [ElementCategory.ALKALINE_EARTH]: 'فلزات گروه ۲ با آرایش ظرفیت ns²؛ سخت‌تر و چگال‌تر از فلزات قلیایی با عدد اکسایش ثابت +۲ در ترکیب‌ها.',
  [ElementCategory.TRANSITION_METAL]: 'عناصر بلوک d با زیرلایه d در حال پر شدن؛ دارای اعداد اکسایش متنوع، ترکیبات رنگی و خاصیت کاتالیزوری قوی.',
  [ElementCategory.POST_TRANSITION_METAL]: 'فلزات بلوک p؛ نرم‌تر و با نقطه ذوب پایین‌تر نسبت به فلزات واسطه و تمایل به تشکیل پیوندهای کووالانسی-یونی.',
  [ElementCategory.METALLOID]: 'عناصر مرزی با خواص حدواسط میان فلز و نافلز؛ اساس صنعت نیمه‌رساناها و قطعات الکترونیکی مدرن.',
  [ElementCategory.NONMETAL]: 'عناصر با الکترونگاتیوی بالا و انرژی یونش زیاد؛ سازنده مولکول‌های زیستی و پیوندهای کووالانسی کلیدی.',
  [ElementCategory.HALOGEN]: 'نافلزات بسیار واکنش‌پذیر گروه ۱۷ با آرایش ns² np⁵؛ با گرفتن یک الکترون به آرایش هشت‌تایی پایدار می‌رسند.',
  [ElementCategory.NOBLE_GAS]: 'عناصر گروه ۱۸ با لایه ظرفیت تکمیل‌شده؛ پایدارترین آرایش الکترونی و بالاترین انرژی یونش در هر دوره.',
  [ElementCategory.LANTHANIDE]: 'عناصر دوره ۶ با پر شدن زیرلایه 4f؛ دارای خواص مغناطیسی و نوری ویژه با کاربرد در لیزرها و آهنرباهای قوی.',
  [ElementCategory.ACTINIDE]: 'عناصر پرتوزای دوره ۷ با پر شدن زیرلایه 5f؛ بیشتر ایزوتوپ‌های آن‌ها ناپایدار و دارای واپاشی هسته‌ای هستند.',
};

type RawElementTuple = [
  number,          // 0: atomicNumber
  string,          // 1: symbol
  string,          // 2: name
  string,          // 3: persianName
  ElementCategory, // 4: category
  string,          // 5: electronConfig
  number,          // 6: group
  number,          // 7: period
  number,          // 8: atomicMass
  ElementBlock,    // 9: block
  MatterState,     // 10: standardState
  number,          // 11: mostStableMassNumber
  number | null,   // 12: electronegativity (Pauling)
  number | null,   // 13: ionizationEnergy (kJ/mol)
  number | null,   // 14: atomicRadius (pm)
  number | null,   // 15: meltingPoint (K)
  number | null,   // 16: boilingPoint (K)
  number | null,   // 17: density (g/cm3)
  number[],        // 18: oxidationStates
  number | 'باستان', // 19: discoveryYear
  string?          // 20: optional custom summaryFa
];

const RAW_ELEMENTS: RawElementTuple[] = [
  [1, 'H', 'Hydrogen', 'هیدروژن', ElementCategory.NONMETAL, '1s¹', 1, 1, 1.008, 's', 'gas', 1, 2.20, 1312, 53, 14.01, 20.28, 0.0000899, [-1, 1], 1766, 'سبک‌ترین و فراوان‌ترین عنصر کیهان؛ با آرایش 1s¹ در ردیف نخست جای دارد و هم‌زمان رفتار شبه‌فلزی یا شبه‌هالوژنی نشان می‌دهد.'],
  [2, 'He', 'Helium', 'هلیم', ElementCategory.NOBLE_GAS, '1s²', 18, 1, 4.0026, 's', 'gas', 4, null, 2372, 31, 0.95, 4.22, 0.0001785, [0], 1868, 'گاز نجیب تک‌اتمی با لایه ظرفیت تکمیل‌شده (دوتایی پایدار) و بیشترین انرژی نخستین یونش در میان تمام عناصر جدول تناوبی.'],
  [3, 'Li', 'Lithium', 'لیتیم', ElementCategory.ALKALI_METAL, '[He] 2s¹', 1, 2, 6.94, 's', 'solid', 7, 0.98, 520, 167, 453.65, 1603, 0.534, [1], 1817, 'سبک‌ترین فلز و کم‌چگال‌ترین عنصر جامد؛ با پتانسیل کاهش استاندارد بسیار منفی، رکن اصلی باتری‌های لیتیم-یون است.'],
  [4, 'Be', 'Beryllium', 'بریلیم', ElementCategory.ALKALINE_EARTH, '[He] 2s²', 2, 2, 9.0122, 's', 'solid', 9, 1.57, 900, 112, 1560, 2742, 1.85, [2], 1798, 'فلز قلیایی خاکی سبک و سفت که برخلاف دیگر اعضای گروه ۲، پیوندهای کووالانسی قابل توجهی تشکیل می‌دهد و به اشعه ایکس نفوذپذیر است.'],
  [5, 'B', 'Boron', 'بور', ElementCategory.METALLOID, '[He] 2s² 2p¹', 13, 2, 10.81, 'p', 'solid', 11, 2.04, 801, 87, 2349, 4200, 2.34, [3], 1808, 'شبه‌فلز دوره دوم با کمبود الکترون در لایه ظرفیت؛ شیشه‌های بوروسیلیکات (پیرکس) مقاوم به شوک حرارتی از ترکیبات آن ساخته می‌شوند.'],
  [6, 'C', 'Carbon', 'کربن', ElementCategory.NONMETAL, '[He] 2s² 2p²', 14, 2, 12.011, 'p', 'solid', 12, 2.55, 1086, 67, 3823, 4098, 2.267, [-4, -3, -2, -1, 0, 1, 2, 3, 4], 'باستان', 'بنیاد شیمی آلی و حیات؛ با توانایی هیبریداسیون sp، sp² و sp³ دگرشکل‌هایی مانند الماس، گرافیت، فولرن و گرافن می‌سازد.'],
  [7, 'N', 'Nitrogen', 'نیتروژن', ElementCategory.NONMETAL, '[He] 2s² 2p³', 15, 2, 14.007, 'p', 'gas', 14, 3.04, 1402, 56, 63.15, 77.36, 0.00125, [-3, -2, -1, 1, 2, 3, 4, 5], 1772, '۷۸ درصد اتمسفر زمین را تشکیل می‌دهد؛ زیرلایه نیمه‌پر 2p³ سبب انرژی یونش بالاتر از اکسیژن و پایداری پیوند سه‌گانه N≡N شده است.'],
  [8, 'O', 'Oxygen', 'اکسیژن', ElementCategory.NONMETAL, '[He] 2s² 2p⁴', 16, 2, 15.999, 'p', 'gas', 16, 3.44, 1314, 48, 54.36, 90.20, 0.001429, [-2, -1, 1, 2], 1774, 'دومین عنصر الکترونگاتیو جدول تناوبی؛ مولکول O₂ بر اساس نظریه اوربیتال مولکولی دارای دو الکترون جفت‌نشده و خاصیت پارامغناطیس است.'],
  [9, 'F', 'Fluorine', 'فلوئور', ElementCategory.HALOGEN, '[He] 2s² 2p⁵', 17, 2, 18.998, 'p', 'gas', 19, 3.98, 1681, 42, 53.53, 85.03, 0.001696, [-1], 1886, 'الکترونگاتیوترین عنصر و قوی‌ترین اکسنده شیمیایی جدول؛ همواره عدد اکسایش ۱- دارد و تقریباً با تمام عناصر واکنش می‌دهد.'],
  [10, 'Ne', 'Neon', 'نئون', ElementCategory.NOBLE_GAS, '[He] 2s² 2p⁶', 18, 2, 20.180, 'p', 'gas', 20, null, 2081, 38, 24.56, 27.07, 0.0008999, [0], 1898, 'گاز نجیب دوره دوم با هشت‌تایی کامل؛ در تخلیه الکتریکی نور نارنجی-قرمز درخشان گسیل می‌کند.'],
  [11, 'Na', 'Sodium', 'سدیم', ElementCategory.ALKALI_METAL, '[Ne] 3s¹', 1, 3, 22.990, 's', 'solid', 23, 0.93, 496, 190, 370.87, 1156, 0.971, [1], 1807, 'فلز قلیایی پرکاربرد با یک الکترون ظرفیت در 3s¹؛ در واکنش با آب هیدروژن آزاد می‌کند و رنگ شعله زرد طلایی دارد.'],
  [12, 'Mg', 'Magnesium', 'منیزیم', ElementCategory.ALKALINE_EARTH, '[Ne] 3s²', 2, 3, 24.305, 's', 'solid', 24, 1.31, 738, 145, 923, 1363, 1.738, [2], 1755, 'فلز ساختاری سبک و عنصر مرکزی مولکول کلروفیل در فتوسنتز؛ با نور سفید بسیار درخشان در هوا می‌سوزد.'],
  [13, 'Al', 'Aluminium', 'آلومینیم', ElementCategory.POST_TRANSITION_METAL, '[Ne] 3s² 3p¹', 13, 3, 26.982, 'p', 'solid', 27, 1.61, 578, 118, 933.47, 2792, 2.70, [3], 1825, 'فراوان‌ترین فلز پوسته زمین؛ لایه اکسیدی Al₂O₃ روی سطح آن مانع خوردگی شده و خاصیت آمفوتری دارد.'],
  [14, 'Si', 'Silicon', 'سیلیسیم', ElementCategory.METALLOID, '[Ne] 3s² 3p²', 14, 3, 28.085, 'p', 'solid', 28, 1.90, 787, 111, 1687, 3538, 2.3296, [-4, 2, 4], 1824, 'ستون فقرات صنعت ریزتراشه‌ها و سلول‌های خورشیدی؛ دومین عنصر فراوان پوسته زمین در ساختار کانی‌های سیلیکاتی.'],
  [15, 'P', 'Phosphorus', 'فسفر', ElementCategory.NONMETAL, '[Ne] 3s² 3p³', 15, 3, 30.974, 'p', 'solid', 31, 2.19, 1012, 98, 317.3, 550, 1.82, [-3, 3, 5], 1669, 'نافلز حیاتی در ساختار DNA و مولکول انرژی‌رسان ATP؛ دارای آلوتروپ‌های فسفر سفید، قرمز و سیاه است.'],
  [16, 'S', 'Sulfur', 'گوگرد', ElementCategory.NONMETAL, '[Ne] 3s² 3p⁴', 16, 3, 32.06, 'p', 'solid', 32, 2.58, 1000, 88, 388.36, 717.87, 2.067, [-2, 2, 4, 6], 'باستان', 'به صورت مولکول‌های حلقوی هشت‌اتمی S₈ یافت می‌شود و ماده اولیه تولید اسید سولفوریک (پرکاربردترین ماده شیمیایی صنعتی) است.'],
  [17, 'Cl', 'Chlorine', 'کلر', ElementCategory.HALOGEN, '[Ne] 3s² 3p⁵', 17, 3, 35.45, 'p', 'gas', 35, 3.16, 1251, 79, 171.6, 239.11, 0.003214, [-1, 1, 3, 5, 7], 1774, 'گاز زرد-سبز و هالوژن کلیدی در گندزدایی آب و تولید PVC؛ دارای بالاترین الکترون‌خواهی در میان تمام عناصر جدول.'],
  [18, 'Ar', 'Argon', 'آرگون', ElementCategory.NOBLE_GAS, '[Ne] 3s² 3p⁶', 18, 3, 39.948, 'p', 'gas', 40, null, 1521, 71, 83.80, 87.30, 0.001784, [0], 1894, 'سومین گاز فراوان هواکره (حدود ۰.۹۳ درصد)؛ به عنوان اتمسفر بی‌اثر در جوشکاری و حفاظت از واکنش‌های حساس به هوا به کار می‌رود.'],
  [19, 'K', 'Potassium', 'پتاسیم', ElementCategory.ALKALI_METAL, '[Ar] 4s¹', 1, 4, 39.098, 's', 'solid', 39, 0.82, 419, 243, 336.53, 1032, 0.862, [1], 1807, 'الکترون ظرفیت 4s¹ پیش از 3d پر می‌شود؛ یون K⁺ برای انتقال پیام عصبی در سلول‌ها حیاتی است و شعله بنفش یاسی دارد.'],
  [20, 'Ca', 'Calcium', 'کلسیم', ElementCategory.ALKALINE_EARTH, '[Ar] 4s²', 2, 4, 40.078, 's', 'solid', 40, 1.00, 590, 194, 1115, 1757, 1.54, [2], 1808, 'پنجمین عنصر فراوان پوسته زمین؛ سازنده اصلی استخوان، دندان، سنگ آهک (CaCO₃) و گچ.'],
  [21, 'Sc', 'Scandium', 'اسکاندیم', ElementCategory.TRANSITION_METAL, '[Ar] 3d¹ 4s²', 3, 4, 44.956, 'd', 'solid', 45, 1.36, 633, 184, 1814, 3109, 2.989, [3], 1879, 'نخستین فلز واسطه جدول تناوبی با ورود اولین الکترون به زیرلایه 3d؛ در آلیاژهای فوق‌سبک هوافضا کاربرد دارد.'],
  [22, 'Ti', 'Titanium', 'تیتانیم', ElementCategory.TRANSITION_METAL, '[Ar] 3d² 4s²', 4, 4, 47.867, 'd', 'solid', 48, 1.54, 659, 176, 1941, 3560, 4.54, [2, 3, 4], 1791, 'نسبت استحکام به وزن استثنایی و مقاومت فوق‌العاده در برابر خوردگی؛ انتخاب اول برای ایمپلنت‌های پزشکی و صنایع هوافضا.'],
  [23, 'V', 'Vanadium', 'وانادیم', ElementCategory.TRANSITION_METAL, '[Ar] 3d³ 4s²', 5, 4, 50.942, 'd', 'solid', 51, 1.63, 651, 171, 2183, 3680, 6.11, [2, 3, 4, 5], 1801, 'فلز واسطه با چهار عدد اکسایش پایدار و محلول‌های آبی رنگارنگ (بنفش، سبز، آبی و زرد)؛ افزودنی مهم فولادهای پرمقاومت.'],
  [24, 'Cr', 'Chromium', 'کروم', ElementCategory.TRANSITION_METAL, '[Ar] 3d⁵ 4s¹', 6, 4, 51.996, 'd', 'solid', 52, 1.66, 653, 166, 2180, 2944, 7.15, [2, 3, 6], 1797, 'نخستین استثنای آرایش الکترونی در دوره ۴: انتقال یک الکترون از 4s به 3d برای رسیدن به پایداری زیرلایه نیمه‌پر 3d⁵ و ۶ الکترون جفت‌نشده.'],
  [25, 'Mn', 'Manganese', 'منگنز', ElementCategory.TRANSITION_METAL, '[Ar] 3d⁵ 4s²', 7, 4, 54.938, 'd', 'solid', 55, 1.55, 717, 161, 1519, 2334, 7.44, [2, 3, 4, 6, 7], 1774, 'دارای بیشترین تنوع عدد اکسایش در دوره چهارم (تا ۷+ در یون پرمنگنات MnO₄⁻) و ضروری در تولید فولاد و آنزیم‌های فتوسنتزی.'],
  [26, 'Fe', 'Iron', 'آهن', ElementCategory.TRANSITION_METAL, '[Ar] 3d⁶ 4s²', 8, 4, 55.845, 'd', 'solid', 56, 1.83, 762, 156, 1811, 3134, 7.874, [2, 3], 'باستان', 'پرکاربردترین فلز تاریخ بشر و هسته هموگلوبین خون؛ یون‌های Fe²⁺ و Fe³⁺ با حذف الکترون‌های 4s پیش از 3d تشکیل می‌شوند.'],
  [27, 'Co', 'Cobalt', 'کبالت', ElementCategory.TRANSITION_METAL, '[Ar] 3d⁷ 4s²', 9, 4, 58.933, 'd', 'solid', 59, 1.88, 760, 152, 1768, 3200, 8.86, [2, 3], 1735, 'فلز فرومغناطیس و اتم مرکزی ویتامین B₁₂؛ در ساخت کاتد باتری‌های لیتیومی، ابرآلیاژها و رنگدانه‌های آبی عمیق به کار می‌رود.'],
  [28, 'Ni', 'Nickel', 'نیکل', ElementCategory.TRANSITION_METAL, '[Ar] 3d⁸ 4s²', 10, 4, 58.693, 'd', 'solid', 58, 1.91, 737, 149, 1728, 3186, 8.912, [2, 3], 1751, 'فلز مقاوم به اکسایش و کاتالیزور مهم هیدروژنه‌کردن؛ جزء اصلی فولاد زنگ‌نزن و آلیاژهای مقاوم به حرارت.'],
  [29, 'Cu', 'Copper', 'مس', ElementCategory.TRANSITION_METAL, '[Ar] 3d¹⁰ 4s¹', 11, 4, 63.546, 'd', 'solid', 63, 1.90, 745, 145, 1357.77, 2835, 8.96, [1, 2], 'باستان', 'دومین استثنای معروف دوره ۴: تکمیل زیرلایه 3d¹⁰ با گرفتن یک الکترون از 4s؛ دارای رسانایی الکتریکی و حرارتی بسیار بالا.'],
  [30, 'Zn', 'Zinc', 'روی', ElementCategory.TRANSITION_METAL, '[Ar] 3d¹⁰ 4s²', 12, 4, 65.38, 'd', 'solid', 64, 1.65, 906, 142, 692.68, 1180, 7.134, [2], 'باستان', 'با زیرلایه 3d¹⁰ کامل تنها عدد اکسایش ۲+ دارد و ترکیبات آن عموماً بی‌رنگ‌اند؛ در گالوانیزه‌کردن آهن برای جلوگیری از زنگ‌زدگی کاربرد دارد.'],
  [31, 'Ga', 'Gallium', 'گالیم', ElementCategory.POST_TRANSITION_METAL, '[Ar] 3d¹⁰ 4s² 4p¹', 13, 4, 69.723, 'p', 'solid', 69, 1.81, 579, 136, 302.91, 2477, 5.907, [3], 1875, 'عنصر پیش‌بینی‌شده توسط مندلیف (اکا-آلومینیم)؛ نقطه ذوب آن حدود ۲۹.۸ درجه سانتی‌گراد است و در گرمای کف دست ذوب می‌شود.'],
  [32, 'Ge', 'Germanium', 'ژرمانیم', ElementCategory.METALLOID, '[Ar] 3d¹⁰ 4s² 4p²', 14, 4, 72.630, 'p', 'solid', 74, 2.01, 762, 125, 1211.4, 3106, 5.323, [2, 4], 1886, 'شبه‌فلز پیش‌بینی‌شده توسط مندلیف (اکا-سیلیسیم)؛ در فیبرهای نوری، لنزهای فروسرخ و نیمه‌رساناها کاربرد دارد.'],
  [33, 'As', 'Arsenic', 'آرسنیک', ElementCategory.METALLOID, '[Ar] 3d¹⁰ 4s² 4p³', 15, 4, 74.922, 'p', 'solid', 75, 2.18, 947, 114, 1090, 887, 5.776, [-3, 3, 5], 'باستان'],
  [34, 'Se', 'Selenium', 'سلنیم', ElementCategory.NONMETAL, '[Ar] 3d¹⁰ 4s² 4p⁴', 16, 4, 78.971, 'p', 'solid', 80, 2.55, 941, 103, 494, 958, 4.809, [-2, 4, 6], 1817],
  [35, 'Br', 'Bromine', 'بروم', ElementCategory.HALOGEN, '[Ar] 3d¹⁰ 4s² 4p⁵', 17, 4, 79.904, 'p', 'liquid', 79, 2.96, 1140, 94, 265.8, 332.0, 3.122, [-1, 1, 5], 1826, 'تنها نافلز مایع در دما و فشار اتاق؛ مایعی قهوه‌ای-قرمز و فرار که در آزمایش تشخیص پیوند دوگانه آلی (رنگ‌زدایی آب برم) به کار می‌رود.'],
  [36, 'Kr', 'Krypton', 'کریپتون', ElementCategory.NOBLE_GAS, '[Ar] 3d¹⁰ 4s² 4p⁶', 18, 4, 83.798, 'p', 'gas', 84, 3.00, 1351, 88, 115.79, 119.93, 0.003733, [0, 2], 1898],
  [37, 'Rb', 'Rubidium', 'روبیدیم', ElementCategory.ALKALI_METAL, '[Kr] 5s¹', 1, 5, 85.468, 's', 'solid', 85, 0.82, 403, 265, 312.46, 961, 1.532, [1], 1861],
  [38, 'Sr', 'Strontium', 'استرانسیم', ElementCategory.ALKALINE_EARTH, '[Kr] 5s²', 2, 5, 87.62, 's', 'solid', 88, 0.95, 549, 219, 1050, 1655, 2.64, [2], 1790],
  [39, 'Y', 'Yttrium', 'ایتریم', ElementCategory.TRANSITION_METAL, '[Kr] 4d¹ 5s²', 3, 5, 88.906, 'd', 'solid', 89, 1.22, 600, 212, 1799, 3609, 4.469, [3], 1794],
  [40, 'Zr', 'Zirconium', 'زیرکونیوم', ElementCategory.TRANSITION_METAL, '[Kr] 4d² 5s²', 4, 5, 91.224, 'd', 'solid', 90, 1.33, 640, 206, 2128, 4682, 6.506, [4], 1789],
  [41, 'Nb', 'Niobium', 'نیوبیم', ElementCategory.TRANSITION_METAL, '[Kr] 4d⁴ 5s¹', 5, 5, 92.906, 'd', 'solid', 93, 1.6, 652, 198, 2750, 5017, 8.57, [5], 1801],
  [42, 'Mo', 'Molybdenum', 'مولیبدن', ElementCategory.TRANSITION_METAL, '[Kr] 4d⁵ 5s¹', 6, 5, 95.95, 'd', 'solid', 98, 2.16, 684, 190, 2896, 4912, 10.22, [4, 6], 1778],
  [43, 'Tc', 'Technetium', 'تکنسیم', ElementCategory.TRANSITION_METAL, '[Kr] 4d⁵ 5s²', 7, 5, 98, 'd', 'solid', 98, 1.9, 702, 183, 2430, 4538, 11.5, [4, 7], 1937, 'سبک‌ترین عنصر جدول تناوبی که هیچ ایزوتوپ پایداری ندارد؛ ایزوتوپ 99mTc پرکاربردترین ردیاب پرتوزا در تصویربرداری پزشکی هسته‌ای است.'],
  [44, 'Ru', 'Ruthenium', 'روتنیم', ElementCategory.TRANSITION_METAL, '[Kr] 4d⁷ 5s¹', 8, 5, 101.07, 'd', 'solid', 102, 2.2, 710, 178, 2607, 4423, 12.37, [3, 4, 8], 1844],
  [45, 'Rh', 'Rhodium', 'رودیم', ElementCategory.TRANSITION_METAL, '[Kr] 4d⁸ 5s¹', 9, 5, 102.91, 'd', 'solid', 103, 2.28, 720, 173, 2237, 3968, 12.41, [3], 1803],
  [46, 'Pd', 'Palladium', 'پالادیم', ElementCategory.TRANSITION_METAL, '[Kr] 4d¹⁰', 10, 5, 106.42, 'd', 'solid', 106, 2.20, 804, 169, 1828.05, 3236, 12.02, [2, 4], 1803, 'تنها عنصر غیردوره-یک با آرایش 4d¹⁰ و بدون الکترون در لایه 5s در حالت پایه؛ کاتالیزور برجسته در شیمی آلی و مبدل‌های کاتالیزوری.'],
  [47, 'Ag', 'Silver', 'نقره', ElementCategory.TRANSITION_METAL, '[Kr] 4d¹⁰ 5s¹', 11, 5, 107.87, 'd', 'solid', 107, 1.93, 731, 165, 1234.93, 2435, 10.501, [1], 'باستان', 'دارای بیشترین رسانایی الکتریکی و حرارتی و بالاترین بازتابندگی نور در میان تمام فلزات جدول تناوبی.'],
  [48, 'Cd', 'Cadmium', 'کادمیم', ElementCategory.TRANSITION_METAL, '[Kr] 4d¹⁰ 5s²', 12, 5, 112.41, 'd', 'solid', 114, 1.69, 868, 161, 594.22, 1040, 8.69, [2], 1817],
  [49, 'In', 'Indium', 'ایندیم', ElementCategory.POST_TRANSITION_METAL, '[Kr] 4d¹⁰ 5s² 5p¹', 13, 5, 114.82, 'p', 'solid', 115, 1.78, 558, 156, 429.75, 2345, 7.31, [3], 1863],
  [50, 'Sn', 'Tin', 'قلع', ElementCategory.POST_TRANSITION_METAL, '[Kr] 4d¹⁰ 5s² 5p²', 14, 5, 118.71, 'p', 'solid', 120, 1.96, 709, 145, 505.08, 2875, 7.287, [2, 4], 'باستان'],
  [51, 'Sb', 'Antimony', 'آنتیموان', ElementCategory.METALLOID, '[Kr] 4d¹⁰ 5s² 5p³', 15, 5, 121.76, 'p', 'solid', 121, 2.05, 834, 133, 903.78, 1860, 6.685, [-3, 3, 5], 'باستان'],
  [52, 'Te', 'Tellurium', 'تلوریم', ElementCategory.METALLOID, '[Kr] 4d¹⁰ 5s² 5p⁴', 16, 5, 127.60, 'p', 'solid', 130, 2.1, 869, 123, 722.66, 1261, 6.232, [-2, 4, 6], 1782],
  [53, 'I', 'Iodine', 'ید', ElementCategory.HALOGEN, '[Kr] 4d¹⁰ 5s² 5p⁵', 17, 5, 126.90, 'p', 'solid', 127, 2.66, 1008, 115, 386.85, 457.4, 4.93, [-1, 1, 5, 7], 1811, 'هالوژن جامد بنفش-تیره که به آسانی تصعید می‌شود؛ در حضور نشاسته کمپلکس آبی تیره ایجاد می‌کند و برای عملکرد تیروئید ضروری است.'],
  [54, 'Xe', 'Xenon', 'زنون', ElementCategory.NOBLE_GAS, '[Kr] 4d¹⁰ 5s² 5p⁶', 18, 5, 131.29, 'p', 'gas', 132, 2.6, 1170, 108, 161.4, 165.03, 0.005887, [0, 2, 4, 6], 1898, 'نخستین گاز نجیبی که در آزمایشگاه با فلوئور ترکیب پایدار (XePtF₆ و XeF₄) ساخت و باور بی‌اثری مطلق گازهای نجیب را شکست.'],
  [55, 'Cs', 'Caesium', 'سزیم', ElementCategory.ALKALI_METAL, '[Xe] 6s¹', 1, 6, 132.91, 's', 'solid', 133, 0.79, 376, 298, 301.59, 944, 1.873, [1], 1860, 'فلزی طلایی با کمترین الکترونگاتیوی پایدار و بزرگ‌ترین شعاع اتمی میان عناصر غیرپرتوزا؛ استاندارد ثانیه جهانی بر پایه نوسان سزیم-۱۳۳ تعریف می‌شود.'],
  [56, 'Ba', 'Barium', 'باریم', ElementCategory.ALKALINE_EARTH, '[Xe] 6s²', 2, 6, 137.33, 's', 'solid', 138, 0.89, 503, 253, 1000, 2170, 3.594, [2], 1808],
  [57, 'La', 'Lanthanum', 'لانتان', ElementCategory.LANTHANIDE, '[Xe] 5d¹ 6s²', 3, 6, 138.91, 'f', 'solid', 139, 1.10, 538, 195, 1193, 3737, 6.145, [3], 1839],
  [58, 'Ce', 'Cerium', 'سریم', ElementCategory.LANTHANIDE, '[Xe] 4f¹ 5d¹ 6s²', 3, 6, 140.12, 'f', 'solid', 140, 1.12, 534, 185, 1068, 3716, 6.77, [3, 4], 1803],
  [59, 'Pr', 'Praseodymium', 'پرازئودیمیم', ElementCategory.LANTHANIDE, '[Xe] 4f³ 6s²', 3, 6, 140.91, 'f', 'solid', 141, 1.13, 527, 247, 1208, 3793, 6.773, [3], 1885],
  [60, 'Nd', 'Neodymium', 'نئودیمیم', ElementCategory.LANTHANIDE, '[Xe] 4f⁴ 6s²', 3, 6, 144.24, 'f', 'solid', 142, 1.14, 533, 206, 1297, 3347, 7.007, [3], 1885, 'فراوان‌ترین عنصر در ساخت قوی‌ترین آهنرباهای دائمی جهان (Nd₂Fe₁₄B)؛ دارای ۴ الکترون جفت‌نشده در زیرلایه 4f.'],
  [61, 'Pm', 'Promethium', 'پرومتیم', ElementCategory.LANTHANIDE, '[Xe] 4f⁵ 6s²', 3, 6, 145, 'f', 'solid', 145, 1.13, 540, 205, 1315, 3273, 7.26, [3], 1945],
  [62, 'Sm', 'Samarium', 'ساماریم', ElementCategory.LANTHANIDE, '[Xe] 4f⁶ 6s²', 3, 6, 150.36, 'f', 'solid', 152, 1.17, 545, 238, 1345, 2067, 7.52, [2, 3], 1879],
  [63, 'Eu', 'Europium', 'اروپیم', ElementCategory.LANTHANIDE, '[Xe] 4f⁷ 6s²', 3, 6, 151.96, 'f', 'solid', 153, 1.2, 547, 231, 1099, 1802, 5.243, [2, 3], 1901],
  [64, 'Gd', 'Gadolinium', 'گادولینیم', ElementCategory.LANTHANIDE, '[Xe] 4f⁷ 5d¹ 6s²', 3, 6, 157.25, 'f', 'solid', 158, 1.2, 593, 233, 1585, 3546, 7.895, [3], 1880, 'با زیرلایه نیمه‌پر 4f⁷ و یک الکترون در 5d¹، دارای ۷ تا ۸ الکترون جفت‌نشده و خاصیت پارامغناطیس فوق‌العاده برای مواد حاجب MRI است.'],
  [65, 'Tb', 'Terbium', 'تربیم', ElementCategory.LANTHANIDE, '[Xe] 4f⁹ 6s²', 3, 6, 158.93, 'f', 'solid', 159, 1.2, 566, 225, 1629, 3503, 8.229, [3], 1843],
  [66, 'Dy', 'Dysprosium', 'دیسپروزیم', ElementCategory.LANTHANIDE, '[Xe] 4f¹⁰ 6s²', 3, 6, 162.50, 'f', 'solid', 164, 1.22, 573, 228, 1680, 2840, 8.55, [3], 1886],
  [67, 'Ho', 'Holmium', 'هولمیم', ElementCategory.LANTHANIDE, '[Xe] 4f¹¹ 6s²', 3, 6, 164.93, 'f', 'solid', 165, 1.23, 581, 226, 1734, 2993, 8.795, [3], 1878],
  [68, 'Er', 'Erbium', 'اربیم', ElementCategory.LANTHANIDE, '[Xe] 4f¹² 6s²', 3, 6, 167.26, 'f', 'solid', 166, 1.24, 589, 226, 1802, 3141, 9.066, [3], 1843],
  [69, 'Tm', 'Thulium', 'تولیم', ElementCategory.LANTHANIDE, '[Xe] 4f¹³ 6s²', 3, 6, 168.93, 'f', 'solid', 169, 1.25, 597, 222, 1818, 2223, 9.321, [3], 1879],
  [70, 'Yb', 'Ytterbium', 'ایتربیم', ElementCategory.LANTHANIDE, '[Xe] 4f¹⁴ 6s²', 3, 6, 173.05, 'f', 'solid', 174, 1.1, 603, 222, 1097, 1469, 6.965, [2, 3], 1878],
  [71, 'Lu', 'Lutetium', 'لوتتیم', ElementCategory.LANTHANIDE, '[Xe] 4f¹⁴ 5d¹ 6s²', 3, 6, 174.97, 'f', 'solid', 175, 1.27, 524, 217, 1925, 3675, 9.84, [3], 1907],
  [72, 'Hf', 'Hafnium', 'هافنیم', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d² 6s²', 4, 6, 178.49, 'd', 'solid', 180, 1.3, 659, 208, 2506, 4876, 13.31, [4], 1923],
  [73, 'Ta', 'Tantalum', 'تانتال', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d³ 6s²', 5, 6, 180.95, 'd', 'solid', 181, 1.5, 761, 200, 3290, 5731, 16.654, [5], 1802],
  [74, 'W', 'Tungsten', 'تنگستن', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d⁴ 6s²', 6, 6, 183.84, 'd', 'solid', 184, 2.36, 770, 193, 3695, 5828, 19.25, [4, 6], 1783, 'دارای بالاترین نقطه ذوب در میان تمام فلزات (۳۴۲۲ درجه سانتی‌گراد) به دلیل پیوندهای فلزی بسیار قوی با الکترون‌های 5d.'],
  [75, 'Re', 'Rhenium', 'رنیم', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d⁵ 6s²', 7, 6, 186.21, 'd', 'solid', 187, 1.9, 760, 188, 3459, 5869, 21.02, [4, 7], 1925],
  [76, 'Os', 'Osmium', 'اسمیم', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d⁶ 6s²', 8, 6, 190.23, 'd', 'solid', 192, 2.2, 840, 185, 3306, 5285, 22.59, [4, 8], 1803, 'چگال‌ترین عنصر طبیعی شناخته‌شده روی زمین (۲۲.۵۹ گرم بر سانتی‌متر مکعب) به دلیل انقباض لانتانیدی و جرم هسته بالا.'],
  [77, 'Ir', 'Iridium', 'ایریدیم', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d⁷ 6s²', 9, 6, 192.22, 'd', 'solid', 193, 2.20, 880, 180, 2719, 4701, 22.56, [3, 4], 1803],
  [78, 'Pt', 'Platinum', 'پلاتین', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d⁹ 6s¹', 10, 6, 195.08, 'd', 'solid', 195, 2.28, 870, 177, 2041.4, 4098, 21.46, [2, 4], 1735, 'فلز نجیب و کاتالیزور بی‌نظیر در پیل‌های سوختی هیدروژنی، مبدل‌های خودرو و تولید داروهای ضدسرطان (سیس‌پلاتین).'],
  [79, 'Au', 'Gold', 'طلا', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', 11, 6, 196.97, 'd', 'solid', 197, 2.54, 890, 174, 1337.33, 3129, 19.282, [1, 3], 'باستان', 'رنگ زرد طلا و مقاومت شدید آن در برابر اکسیدشدن نتیجه آثار نسبیتی روی ترازهای 5d و 6s در اتم سنگین طلا است.'],
  [80, 'Hg', 'Mercury', 'جیوه', ElementCategory.TRANSITION_METAL, '[Xe] 4f¹⁴ 5d¹⁰ 6s²', 12, 6, 200.59, 'd', 'liquid', 202, 2.00, 1007, 171, 234.43, 629.88, 13.5336, [1, 2], 'باستان', 'تنها فلز مایع در دمای اتاق؛ آثار نسبیتی پیوند میان الکترون‌های 6s² را تضعیف کرده و نقطه ذوب را تا ۳۸.۸- درجه سانتی‌گراد پایین آورده است.'],
  [81, 'Tl', 'Thallium', 'تالیم', ElementCategory.POST_TRANSITION_METAL, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', 13, 6, 204.38, 'p', 'solid', 205, 1.62, 589, 156, 577, 1746, 11.85, [1, 3], 1861],
  [82, 'Pb', 'Lead', 'سرب', ElementCategory.POST_TRANSITION_METAL, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', 14, 6, 207.2, 'p', 'solid', 208, 1.87, 716, 154, 600.61, 2022, 11.342, [2, 4], 'باستان', 'سنگین‌ترین عنصر دارای ایزوتوپ‌های پایدار؛ در ساختار شیمی معدنی، عدد اکسایش ۲+ آن به دلیل اثر جفت بی‌اثر (Inert Pair Effect) بسیار پایدار است.'],
  [83, 'Bi', 'Bismuth', 'بیسموت', ElementCategory.POST_TRANSITION_METAL, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', 15, 6, 208.98, 'p', 'solid', 209, 2.02, 703, 143, 544.7, 1837, 9.807, [3, 5], 1753],
  [84, 'Po', 'Polonium', 'پولونیم', ElementCategory.METALLOID, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', 16, 6, 209, 'p', 'solid', 209, 2.0, 812, 135, 527, 1235, 9.32, [2, 4], 1898],
  [85, 'At', 'Astatine', 'استاتین', ElementCategory.HALOGEN, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', 17, 6, 210, 'p', 'solid', 210, 2.2, 890, 127, 575, 610, 7, [-1, 1], 1940],
  [86, 'Rn', 'Radon', 'رادون', ElementCategory.NOBLE_GAS, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', 18, 6, 222, 'p', 'gas', 222, 2.2, 1037, 120, 202, 211.3, 0.00973, [0, 2], 1900],
  [87, 'Fr', 'Francium', 'فرانسیم', ElementCategory.ALKALI_METAL, '[Rn] 7s¹', 1, 7, 223, 's', 'solid', 223, 0.7, 380, 348, 300, 950, 1.87, [1], 1939],
  [88, 'Ra', 'Radium', 'رادیم', ElementCategory.ALKALINE_EARTH, '[Rn] 7s²', 2, 7, 226, 's', 'solid', 226, 0.9, 509, 283, 973, 2010, 5.5, [2], 1898],
  [89, 'Ac', 'Actinium', 'اکتینیم', ElementCategory.ACTINIDE, '[Rn] 6d¹ 7s²', 3, 7, 227, 'f', 'solid', 227, 1.1, 499, 195, 1323, 3471, 10.07, [3], 1899],
  [90, 'Th', 'Thorium', 'توریم', ElementCategory.ACTINIDE, '[Rn] 6d² 7s²', 3, 7, 232.04, 'f', 'solid', 232, 1.3, 587, 180, 2115, 5061, 11.72, [4], 1828],
  [91, 'Pa', 'Protactinium', 'پروتاکتینیم', ElementCategory.ACTINIDE, '[Rn] 5f² 6d¹ 7s²', 3, 7, 231.04, 'f', 'solid', 231, 1.5, 568, 180, 1841, 4300, 15.37, [5], 1913],
  [92, 'U', 'Uranium', 'اورانیم', ElementCategory.ACTINIDE, '[Rn] 5f³ 6d¹ 7s²', 3, 7, 238.03, 'f', 'solid', 238, 1.38, 598, 175, 1405.3, 4404, 18.95, [4, 6], 1789, 'سنگین‌ترین عنصر طبیعی با مقادیر قابل توجه در پوسته زمین؛ ایزوتوپ ²³⁵U پایه شکافت هسته‌ای در نیروگاه‌هاست.'],
  [93, 'Np', 'Neptunium', 'نپتونیم', ElementCategory.ACTINIDE, '[Rn] 5f⁴ 6d¹ 7s²', 3, 7, 237, 'f', 'solid', 237, 1.36, 604, 175, 917, 4273, 20.45, [3, 4, 5, 6], 1940],
  [94, 'Pu', 'Plutonium', 'پلوتونیم', ElementCategory.ACTINIDE, '[Rn] 5f⁶ 7s²', 3, 7, 244, 'f', 'solid', 244, 1.28, 585, 175, 912.5, 3501, 19.84, [3, 4, 5, 6], 1940],
  [95, 'Am', 'Americium', 'امریسیم', ElementCategory.ACTINIDE, '[Rn] 5f⁷ 7s²', 3, 7, 243, 'f', 'solid', 243, 1.3, 578, 175, 1449, 2880, 13.69, [3], 1944],
  [96, 'Cm', 'Curium', 'کوریم', ElementCategory.ACTINIDE, '[Rn] 5f⁷ 6d¹ 7s²', 3, 7, 247, 'f', 'solid', 247, 1.3, 581, 176, 1613, 3383, 13.51, [3], 1944],
  [97, 'Bk', 'Berkelium', 'برکلیم', ElementCategory.ACTINIDE, '[Rn] 5f⁹ 7s²', 3, 7, 247, 'f', 'solid', 247, 1.3, 601, 176, 1259, 2900, 14.79, [3, 4], 1949],
  [98, 'Cf', 'Californium', 'کالیفرنیم', ElementCategory.ACTINIDE, '[Rn] 5f¹⁰ 7s²', 3, 7, 251, 'f', 'solid', 251, 1.3, 608, 176, 1173, 1743, 15.1, [3], 1950],
  [99, 'Es', 'Einsteinium', 'انیشتینیم', ElementCategory.ACTINIDE, '[Rn] 5f¹¹ 7s²', 3, 7, 252, 'f', 'solid', 252, 1.3, 619, 176, 1133, 1269, 8.84, [3], 1952],
  [100, 'Fm', 'Fermium', 'فرمیم', ElementCategory.ACTINIDE, '[Rn] 5f¹² 7s²', 3, 7, 257, 'f', 'solid', 257, 1.3, 627, 176, 1800, null, null, [3], 1952],
  [101, 'Md', 'Mendelevium', 'مندلیفیم', ElementCategory.ACTINIDE, '[Rn] 5f¹³ 7s²', 3, 7, 258, 'f', 'solid', 258, 1.3, 635, 176, 1100, null, null, [2, 3], 1955, 'به افتخار دیمیتری مندلیف، بنیان‌گذار جدول تناوبی عناصر، نام‌گذاری شده است.'],
  [102, 'No', 'Nobelium', 'نوبلیم', ElementCategory.ACTINIDE, '[Rn] 5f¹⁴ 7s²', 3, 7, 259, 'f', 'solid', 259, 1.3, 642, 176, 1100, null, null, [2, 3], 1958],
  [103, 'Lr', 'Lawrencium', 'لورنسیم', ElementCategory.ACTINIDE, '[Rn] 5f¹⁴ 7s² 7p¹', 3, 7, 262, 'f', 'solid', 266, 1.3, 470, 176, 1900, null, null, [3], 1961],
  [104, 'Rf', 'Rutherfordium', 'رادرفوردیم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d² 7s²', 4, 7, 267, 'd', 'solid', 267, null, 580, null, 2400, 5800, 23.2, [4], 1964],
  [105, 'Db', 'Dubnium', 'دوبنیم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d³ 7s²', 5, 7, 268, 'd', 'solid', 268, null, 665, null, null, null, 29.3, [5], 1967],
  [106, 'Sg', 'Seaborgium', 'سیبورگیم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d⁴ 7s²', 6, 7, 269, 'd', 'solid', 269, null, 757, null, null, null, 35.0, [6], 1974],
  [107, 'Bh', 'Bohrium', 'بوهریم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d⁵ 7s²', 7, 7, 270, 'd', 'solid', 270, null, 740, null, null, null, 37.1, [7], 1981],
  [108, 'Hs', 'Hassium', 'هاسیم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d⁶ 7s²', 8, 7, 269, 'd', 'solid', 277, null, 730, null, null, null, 40.7, [8], 1984],
  [109, 'Mt', 'Meitnerium', 'مایتنریم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d⁷ 7s²', 9, 7, 278, 'd', 'solid', 278, null, 800, null, null, null, 37.4, [3], 1982],
  [110, 'Ds', 'Darmstadtium', 'دارمشتادیم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d⁸ 7s²', 10, 7, 281, 'd', 'solid', 281, null, 960, null, null, null, 34.8, [2, 4], 1994],
  [111, 'Rg', 'Roentgenium', 'رونتگنیم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d⁹ 7s²', 11, 7, 282, 'd', 'solid', 282, null, 1020, null, null, null, 28.7, [3], 1994],
  [112, 'Cn', 'Copernicium', 'کوپرنیسیم', ElementCategory.TRANSITION_METAL, '[Rn] 5f¹⁴ 6d¹⁰ 7s²', 12, 7, 285, 'd', 'liquid', 285, null, 1155, null, 283, 340, 14.0, [2], 1996],
  [113, 'Nh', 'Nihonium', 'نیهونیم', ElementCategory.POST_TRANSITION_METAL, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', 13, 7, 286, 'p', 'solid', 286, null, 705, null, 700, 1400, 16, [1], 2004],
  [114, 'Fl', 'Flerovium', 'فلروویم', ElementCategory.POST_TRANSITION_METAL, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', 14, 7, 289, 'p', 'solid', 289, null, 824, null, 200, 380, 14, [2], 1998],
  [115, 'Mc', 'Moscovium', 'مسکوویم', ElementCategory.POST_TRANSITION_METAL, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', 15, 7, 290, 'p', 'solid', 290, null, 538, null, 700, 1400, 13.5, [1, 3], 2003],
  [116, 'Lv', 'Livermorium', 'لیورموریم', ElementCategory.POST_TRANSITION_METAL, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', 16, 7, 293, 'p', 'solid', 293, null, 663, null, 700, 1100, 12.9, [2], 2000],
  [117, 'Ts', 'Tennessine', 'تنسین', ElementCategory.HALOGEN, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', 17, 7, 294, 'p', 'solid', 294, null, 743, null, 700, 883, 7.2, [1, 3], 2010],
  [118, 'Og', 'Oganesson', 'اوگانسون', ElementCategory.NOBLE_GAS, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', 18, 7, 294, 'p', 'solid', 294, null, 860, null, 325, 450, 5.0, [0, 2], 2002, 'سنگین‌ترین عنصر شناخته‌شده جدول تناوبی؛ آثار نسبیتی بسیار قوی باعث می‌شود بر خلاف دیگر عناصر گروه ۱۸ در دمای اتاق جامد پیش‌بینی شود.'],
];

export const ELEMENTS: ElementData[] = RAW_ELEMENTS.map((item) => ({
  atomicNumber: item[0],
  symbol: item[1],
  name: item[2],
  persianName: item[3],
  category: item[4],
  electronConfig: item[5],
  group: item[6],
  period: item[7],
  atomicMass: item[8],
  block: item[9],
  standardState: item[10],
  mostStableMassNumber: item[11],
  electronegativity: item[12],
  ionizationEnergy: item[13],
  atomicRadius: item[14],
  meltingPoint: item[15],
  boilingPoint: item[16],
  density: item[17],
  oxidationStates: item[18],
  discoveryYear: item[19],
  summaryFa: item[20] ?? CATEGORY_SUMMARY_FA[item[4]],
}));
