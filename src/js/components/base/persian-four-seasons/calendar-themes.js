import { JalaliUtils } from '../../../utils/jalali.js';

export const MONTH_THEMES = {
  1: {
    name: 'فروردین',
    season: 'بهار',
    effect: 'blossom',
    effectLabel: 'شکوفه‌های بهاری',
    isDark: false,
    bg1: '#ecfdf5', bg2: '#fce7f3',
    surface: 'rgba(255,255,255,0.68)', surfaceStrong: 'rgba(255,255,255,0.88)',
    border: 'rgba(16,185,129,0.24)', accent: '#10b981', accent2: '#ec4899',
    text: '#0f172a', muted: '#475569', greg: '#64748b',
    todayRing: '#ec4899', selectedBg: '#10b981', selectedText: '#ffffff',
  },
  2: {
    name: 'اردیبهشت',
    season: 'بهار',
    effect: 'springRainFlowers',
    effectLabel: 'باران بهاری و گلبرگ',
    isDark: false,
    bg1: '#d1fae5', bg2: '#fef9c3',
    surface: 'rgba(255,255,255,0.66)', surfaceStrong: 'rgba(255,255,255,0.88)',
    border: 'rgba(5,150,105,0.24)', accent: '#059669', accent2: '#eab308',
    text: '#064e3b', muted: '#047857', greg: '#475569',
    todayRing: '#ca8a04', selectedBg: '#059669', selectedText: '#ffffff',
  },
  3: {
    name: 'خرداد',
    season: 'بهار',
    effect: 'butterflies',
    effectLabel: 'پروانه‌های رنگی',
    isDark: false,
    bg1: '#ccfbf1', bg2: '#e0f2fe',
    surface: 'rgba(255,255,255,0.68)', surfaceStrong: 'rgba(255,255,255,0.9)',
    border: 'rgba(20,184,166,0.25)', accent: '#0d9488', accent2: '#0284c7',
    text: '#134e4a', muted: '#0f766e', greg: '#475569',
    todayRing: '#0284c7', selectedBg: '#0d9488', selectedText: '#ffffff',
  },
  4: {
    name: 'تیر',
    season: 'تابستان',
    effect: 'goldenSparkle',
    effectLabel: 'ذرات درخشان طلایی',
    isDark: false,
    bg1: '#fef3c7', bg2: '#fde68a',
    surface: 'rgba(255,255,255,0.62)', surfaceStrong: 'rgba(255,255,255,0.86)',
    border: 'rgba(217,119,6,0.26)', accent: '#d97706', accent2: '#f59e0b',
    text: '#451a03', muted: '#92400e', greg: '#78350f',
    todayRing: '#b45309', selectedBg: '#d97706', selectedText: '#ffffff',
  },
  5: {
    name: 'مرداد',
    season: 'تابستان',
    effect: 'summerVacation',
    effectLabel: 'تعطیلات تابستانی و ساحل',
    isDark: false,
    bg1: '#e0f2fe', bg2: '#fef3c7',
    surface: 'rgba(255,255,255,0.68)', surfaceStrong: 'rgba(255,255,255,0.9)',
    border: 'rgba(14,165,233,0.26)', accent: '#0284c7', accent2: '#f97316',
    text: '#0c4a6e', muted: '#0369a1', greg: '#475569',
    todayRing: '#f97316', selectedBg: '#0284c7', selectedText: '#ffffff',
  },
  6: {
    name: 'شهریور',
    season: 'تابستان',
    effect: 'dandelions',
    effectLabel: 'پرواز قاصدک‌ها',
    isDark: false,
    bg1: '#ffedd5', bg2: '#fef9c3',
    surface: 'rgba(255,255,255,0.66)', surfaceStrong: 'rgba(255,255,255,0.88)',
    border: 'rgba(234,88,12,0.24)', accent: '#ea580c', accent2: '#f59e0b',
    text: '#431407', muted: '#9a3412', greg: '#7c2d12',
    todayRing: '#ea580c', selectedBg: '#ea580c', selectedText: '#ffffff',
  },
  7: {
    name: 'مهر',
    season: 'پاییز',
    effect: 'autumnLeaves',
    effectLabel: 'برگ‌ریزان پاییزی',
    isDark: false,
    bg1: '#ffedd5', bg2: '#fecdd3',
    surface: 'rgba(255,255,255,0.66)', surfaceStrong: 'rgba(255,255,255,0.88)',
    border: 'rgba(234,88,12,0.25)', accent: '#ea580c', accent2: '#e11d48',
    text: '#431407', muted: '#9a3412', greg: '#64748b',
    todayRing: '#e11d48', selectedBg: '#ea580c', selectedText: '#ffffff',
  },
  8: {
    name: 'آبان',
    season: 'پاییز',
    effect: 'autumnRain',
    effectLabel: 'باران نرم پاییزی',
    isDark: false,
    bg1: '#e2e8f0', bg2: '#ffedd5',
    surface: 'rgba(255,255,255,0.68)', surfaceStrong: 'rgba(255,255,255,0.88)',
    border: 'rgba(100,116,139,0.28)', accent: '#475569', accent2: '#f97316',
    text: '#0f172a', muted: '#475569', greg: '#64748b',
    todayRing: '#f97316', selectedBg: '#475569', selectedText: '#ffffff',
  },
  9: {
    name: 'آذر',
    season: 'پاییز',
    effect: 'crimsonLeaves',
    effectLabel: 'برگ‌ریزان سرخ پاییزی',
    isDark: false,
    bg1: '#fee2e2', bg2: '#fef3c7',
    surface: 'rgba(255,255,255,0.66)', surfaceStrong: 'rgba(255,255,255,0.88)',
    border: 'rgba(220,38,38,0.24)', accent: '#dc2626', accent2: '#d97706',
    text: '#450a0a', muted: '#991b1b', greg: '#64748b',
    todayRing: '#d97706', selectedBg: '#dc2626', selectedText: '#ffffff',
  },
  10: {
    name: 'دی',
    season: 'زمستان',
    effect: 'snowXmas',
    effectLabel: 'برف و درخت کاج برفی',
    isDark: false,
    bg1: '#e0f2fe', bg2: '#f0f9ff',
    surface: 'rgba(255,255,255,0.64)', surfaceStrong: 'rgba(255,255,255,0.86)',
    border: 'rgba(14,165,233,0.25)', accent: '#0284c7', accent2: '#eab308',
    text: '#0c4a6e', muted: '#0369a1', greg: '#475569',
    todayRing: '#eab308', selectedBg: '#0284c7', selectedText: '#ffffff',
  },
  11: {
    name: 'بهمن',
    season: 'زمستان',
    effect: 'blizzard',
    effectLabel: 'برف و کولاک ملایم',
    isDark: false,
    bg1: '#dbeafe', bg2: '#f8fafc',
    surface: 'rgba(255,255,255,0.66)', surfaceStrong: 'rgba(255,255,255,0.88)',
    border: 'rgba(59,130,246,0.22)', accent: '#2563eb', accent2: '#38bdf8',
    text: '#1e3a8a', muted: '#1d4ed8', greg: '#64748b',
    todayRing: '#0284c7', selectedBg: '#2563eb', selectedText: '#ffffff',
  },
  12: {
    name: 'اسفند',
    season: 'زمستان',
    effect: 'sprout',
    effectLabel: 'برف ملایم و جوانه‌های بهاری',
    isDark: false,
    bg1: '#e0f2fe', bg2: '#dcfce7',
    surface: 'rgba(255,255,255,0.68)', surfaceStrong: 'rgba(255,255,255,0.88)',
    border: 'rgba(34,197,94,0.24)', accent: '#16a34a', accent2: '#0284c7',
    text: '#14532d', muted: '#15803d', greg: '#475569',
    todayRing: '#0284c7', selectedBg: '#16a34a', selectedText: '#ffffff',
  },
};

export function getChaharshanbeSuriDay(jy) {
  const lastDay = JalaliUtils.jalaaliMonthLength(jy, 12);
  for (let d = lastDay; d >= lastDay - 7; d -= 1) {
    if (JalaliUtils.getJalaliWeekdayIndex(jy, 12, d) === 3) {
      return d;
    }
  }
  return lastDay - 1;
}

export class SpecialOccasions {
  static haftSinItems = {
    1: {
      title: 'نوروز • روز اول',
      desc: 'سفره هفت‌سین کامل با دو شمع روشن، آینه و دیوان حافظ',
      emoji: '🕯️',
      item: 'haftsin_full',
      iconHtml: '<svg style="width:24px;height:24px" viewBox="0 0 24 24" fill="none"><rect x="2" y="15" width="20" height="5" rx="2" fill="#0d9488"/><ellipse cx="12" cy="14" rx="4.5" ry="2.2" fill="#22c55e"/><rect x="5" y="10" width="2.2" height="6" rx="1" fill="#dc2626"/><rect x="16.8" y="10" width="2.2" height="6" rx="1" fill="#dc2626"/><ellipse cx="6.1" cy="8.2" rx="1.2" ry="1.8" fill="#facc15"/><ellipse cx="17.9" cy="8.2" rx="1.2" ry="1.8" fill="#facc15"/><ellipse cx="12" cy="8" rx="3" ry="3.8" fill="#bae6fd" stroke="#d97706" stroke-width="1.2"/></svg>',
    },
    2: { title: 'نوروز • روز دوم', desc: 'سکه، آینه، تخم‌مرغ‌های رنگی و گل یاس صورتی', emoji: '🪙', item: 'day2_combo' },
    3: { title: 'نوروز • روز سوم', desc: 'سیب سرخ، گلدان سنبل و سرکه قرمز', emoji: '🍎', item: 'day3_combo' },
    4: { title: 'نوروز • روز چهارم', desc: 'سمنو، گل مریم، سنجد و سبزه تازه', emoji: '🌱', item: 'day4_combo' },
  };

  static detect(jy, jm, jd) {
    const g = JalaliUtils.toGregorian(jy, jm, jd);

    if (jm === 1 && jd >= 1 && jd <= 4) {
      const hs = this.haftSinItems[jd];
      const isDay1 = jd === 1;
      return {
        id: 'nowruz',
        subItem: hs.item,
        title: hs.title,
        desc: hs.desc,
        emoji: hs.emoji,
        iconHtml: hs.iconHtml || null,
        effect: 'nowruz',
        themeOverride: isDay1
          ? {
              bg1: '#dcebf5', bg2: '#f0f7fb',
              surface: 'rgba(255,255,255,0.68)', surfaceStrong: 'rgba(255,255,255,0.88)',
              border: 'rgba(234,117,91,0.34)', accent: '#ea755b', accent2: '#9333ea',
              text: '#1e293b', muted: '#475569', greg: '#64748b',
              todayRing: '#ea755b', selectedBg: '#dc2626', selectedText: '#ffffff',
              isDark: false,
            }
          : {
              bg1: '#ecfdf5', bg2: '#fce7f3',
              accent: '#10b981', accent2: '#ec4899',
              selectedBg: '#ec4899', isDark: false,
            },
      };
    }

    if (jm === 1 && jd === 13) {
      return {
        id: 'sizdah',
        title: 'سیزده‌بدر (روز طبیعت)',
        desc: 'سبزه گره‌زده با روبان قرمز، پروانه‌ها و برگ‌های سبز',
        emoji: '🌿',
        effect: 'sizdah',
        themeOverride: {
          bg1: '#dcfce7', bg2: '#fef9c3',
          accent: '#16a34a', accent2: '#ef4444',
          selectedBg: '#16a34a', isDark: false,
        },
      };
    }

    if (jm === 10 && (jd === 18 || jd === 19)) {
      return {
        id: 'dey_18_19',
        title: `${JalaliUtils.toFaDigits(jd)} دی`,
        desc: 'یادبود ۱۸ و ۱۹ دی با تم تیره و نور طلایی',
        emoji: '🕯️',
        effect: 'dey_18_19',
        themeOverride: {
          bg1: '#090706', bg2: '#1f160f',
          surface: 'rgba(255,255,255,0.09)', surfaceStrong: 'rgba(255,255,255,0.18)',
          border: 'rgba(217,119,6,0.38)', accent: '#d97706', accent2: '#facc15',
          text: '#fef3c7', muted: '#fde68a', greg: '#d6d3d1',
          todayRing: '#facc15', selectedBg: '#b45309', selectedText: '#ffffff',
          isDark: true,
        },
      };
    }

    if (jm === 12 && jd === 5) {
      return {
        id: 'sepandarmazgan',
        title: 'جشن سپندارمذگان (روز عشق ایرانی)',
        desc: 'قلب‌های رنگی و تپنده به پاس مهر و عشق',
        emoji: '💖',
        effect: 'sepandarmazgan',
        themeOverride: {
          bg1: '#fce7f3', bg2: '#f3e8ff',
          accent: '#ec4899', accent2: '#a855f7',
          text: '#500724', muted: '#9d174d',
          selectedBg: '#db2777', isDark: false,
        },
      };
    }

    if (jm === 12 && jd === 15) {
      return {
        id: 'arbor_day',
        title: 'روز درختکاری',
        desc: 'کاشت نهال‌های تازه، آبپاش و جوانه‌های سبز بهاری',
        emoji: '🌳',
        effect: 'arbor_day',
        themeOverride: {
          bg1: '#dcfce7', bg2: '#e0f2fe',
          accent: '#15803d', accent2: '#0284c7',
          text: '#14532d', muted: '#166534',
          selectedBg: '#15803d', isDark: false,
        },
      };
    }

    if (jm === 9 && jd === 30) {
      return {
        id: 'yalda',
        title: 'شب یلدا مبارک',
        desc: 'بلندترین شب سال با هندوانه، انار، آجیل و دیوان حافظ',
        emoji: '🍉',
        effect: 'yalda',
        themeOverride: {
          bg1: '#2a0818', bg2: '#4c1130',
          surface: 'rgba(255,255,255,0.12)', surfaceStrong: 'rgba(255,255,255,0.22)',
          border: 'rgba(251,191,36,0.34)', accent: '#f43f5e', accent2: '#fbbf24',
          text: '#fff1f2', muted: '#fecdd3', greg: '#fda4af',
          todayRing: '#fbbf24', selectedBg: '#e11d48', selectedText: '#ffffff',
          isDark: true,
        },
      };
    }

    if (g.gm === 1 && g.gd === 1) {
      return {
        id: 'newyear',
        title: 'سال نو میلادی مبارک!',
        desc: 'آتش‌بازی درخشان، آسمان رنگی، برف، کاغذرنگی و درخت کاج برفی',
        emoji: '🎆',
        effect: 'newyear',
        themeOverride: {
          bg1: '#0b1026', bg2: '#1e1b4b',
          surface: 'rgba(255,255,255,0.12)', surfaceStrong: 'rgba(255,255,255,0.22)',
          border: 'rgba(147,197,253,0.34)', accent: '#38bdf8', accent2: '#f472b6',
          text: '#f8fafc', muted: '#cbd5e1', greg: '#93c5fd',
          todayRing: '#fde047', selectedBg: '#ec4899', selectedText: '#ffffff',
          isDark: true,
        },
      };
    }

    if (g.gm === 10 && g.gd === 31) {
      return {
        id: 'halloween',
        title: 'شب هالووین',
        desc: 'کدو تنبل، خفاش، روح سفید، تار عنکبوت و کلاه جادوگر',
        emoji: '🎃',
        effect: 'halloween',
        themeOverride: {
          bg1: '#1a0b2e', bg2: '#3b1546',
          surface: 'rgba(255,255,255,0.11)', surfaceStrong: 'rgba(255,255,255,0.2)',
          border: 'rgba(249,115,22,0.4)', accent: '#f97316', accent2: '#a855f7',
          text: '#fff7ed', muted: '#fed7aa', greg: '#fdba74',
          todayRing: '#f97316', selectedBg: '#ea580c', selectedText: '#ffffff',
          isDark: true,
        },
      };
    }

    if (g.gm === 3 && g.gd === 8) {
      return {
        id: 'womens_day',
        title: 'روز جهانی زن مبارک',
        desc: 'شکوه گل‌ها و گلبرگ‌های یاسی و صورتی',
        emoji: '💐',
        effect: 'womens_day',
        themeOverride: {
          bg1: '#fdf2f8', bg2: '#f3e8ff',
          accent: '#d946ef', accent2: '#ec4899',
          text: '#4a044e', muted: '#86198f',
          selectedBg: '#c026d3', isDark: false,
        },
      };
    }

    if (g.gm === 11 && g.gd === 19) {
      return {
        id: 'mens_day',
        title: 'روز جهانی مرد مبارک',
        desc: 'تم مدرن آبی و طوسی با کادو، کراوات، عینک و ساعت از جهات مختلف',
        emoji: '🎁',
        effect: 'mens_day',
        themeOverride: {
          bg1: '#dbeafe', bg2: '#e2e8f0',
          accent: '#1d4ed8', accent2: '#475569',
          text: '#0f172a', muted: '#334155',
          selectedBg: '#1e40af', isDark: false,
        },
      };
    }

    if (jm === 12 && jd === getChaharshanbeSuriDay(jy)) {
      return {
        id: 'chaharshanbe',
        title: 'چهارشنبه‌سوری مبارک',
        desc: 'سرخی تو از من، زردی من از تو — آتش، هیزم و جرقه‌های شبانه',
        emoji: '🔥',
        effect: 'chaharshanbe',
        themeOverride: {
          bg1: '#1f0b09', bg2: '#45120a',
          surface: 'rgba(255,255,255,0.1)', surfaceStrong: 'rgba(255,255,255,0.2)',
          border: 'rgba(249,115,22,0.42)', accent: '#f97316', accent2: '#facc15',
          text: '#fff7ed', muted: '#fed7aa', greg: '#fdba74',
          todayRing: '#facc15', selectedBg: '#ea580c', selectedText: '#ffffff',
          isDark: true,
        },
      };
    }

    return null;
  }
}
