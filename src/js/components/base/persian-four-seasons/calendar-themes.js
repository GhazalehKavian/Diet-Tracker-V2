import { JalaliUtils } from '../../../utils/jalali.js';

export const MONTH_THEMES = {
  1: {
    name: 'فروردین',
    effect: 'blossom',
    effectLabel: 'شکوفه‌های بهاری',
    bg1: '#ecfdf5', bg2: '#fce7f3',
    surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(16, 185, 129, 0.22)', accent: '#10b981', accent2: '#ec4899',
    text: '#1e293b', muted: '#64748b', greg: '#64748b',
    todayRing: '#ec4899', selectedBg: '#10b981', selectedText: '#ffffff', isDark: false,
  },
  2: {
    name: 'اردیبهشت',
    effect: 'springRainFlowers',
    effectLabel: 'باران بهاری و چترها',
    bg1: '#e0f2fe', bg2: '#dcfce7',
    surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(14, 165, 233, 0.22)', accent: '#0284c7', accent2: '#22c55e',
    text: '#0f172a', muted: '#475569', greg: '#475569',
    todayRing: '#eab308', selectedBg: '#0284c7', selectedText: '#ffffff', isDark: false,
  },
  3: {
    name: 'خرداد',
    effect: 'butterflies',
    effectLabel: 'پروانه‌های رنگارنگ',
    bg1: '#fefce8', bg2: '#fce7f3',
    surface: 'rgba(255, 255, 255, 0.74)', surfaceStrong: 'rgba(255, 255, 255, 0.92)',
    border: 'rgba(234, 179, 8, 0.25)', accent: '#db2777', accent2: '#a855f7',
    text: '#1e293b', muted: '#64748b', greg: '#64748b',
    todayRing: '#a855f7', selectedBg: '#db2777', selectedText: '#ffffff', isDark: false,
  },
  4: {
    name: 'تیر',
    effect: 'goldenSparkle',
    effectLabel: 'آرش کمانگیر • حماسه تابستان',
    bg1: '#f5ebd6', bg2: '#e2cba5',
    surface: 'rgba(255, 251, 235, 0.68)', surfaceStrong: 'rgba(255, 251, 235, 0.88)',
    border: 'rgba(180, 83, 9, 0.26)', accent: '#b45309', accent2: '#d97706',
    text: '#451a03', muted: '#78350f', greg: '#78350f',
    todayRing: '#b45309', selectedBg: '#92400e', selectedText: '#fffbeb', isDark: false,
  },
  5: {
    name: 'مرداد',
    effect: 'summerVacation',
    effectLabel: 'ساحل و تعطیلات تابستانی',
    bg1: '#e0f7fa', bg2: '#fff3e0',
    surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(6, 182, 212, 0.25)', accent: '#0891b2', accent2: '#f97316',
    text: '#0f172a', muted: '#475569', greg: '#475569',
    todayRing: '#f97316', selectedBg: '#0891b2', selectedText: '#ffffff', isDark: false,
  },
  6: {
    name: 'شهریور',
    effect: 'dandelions',
    effectLabel: 'قاصدک‌های رها در باد',
    bg1: '#fef3c7', bg2: '#f1f5f9',
    surface: 'rgba(255, 255, 255, 0.74)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(217, 119, 6, 0.22)', accent: '#d97706', accent2: '#64748b',
    text: '#1e293b', muted: '#475569', greg: '#64748b',
    todayRing: '#d97706', selectedBg: '#b45309', selectedText: '#ffffff', isDark: false,
  },
  7: {
    name: 'مهر',
    effect: 'autumnLeaves',
    effectLabel: 'برگ‌ریزان پاییزی',
    bg1: '#fff7ed', bg2: '#fed7aa',
    surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(234, 88, 12, 0.24)', accent: '#ea580c', accent2: '#b91c1c',
    text: '#431407', muted: '#7c2d12', greg: '#9a3412',
    todayRing: '#ea580c', selectedBg: '#c2410c', selectedText: '#ffffff', isDark: false,
  },
  8: {
    name: 'آبان',
    effect: 'rain',
    effectLabel: 'باران پاییزی',
    bg1: '#e2e8f0', bg2: '#cbd5e1',
    surface: 'rgba(255, 255, 255, 0.68)', surfaceStrong: 'rgba(255, 255, 255, 0.88)',
    border: 'rgba(71, 85, 105, 0.25)', accent: '#334155', accent2: '#0284c7',
    text: '#0f172a', muted: '#475569', greg: '#475569',
    todayRing: '#0284c7', selectedBg: '#334155', selectedText: '#ffffff', isDark: false,
  },
  9: {
    name: 'آذر',
    effect: 'crimsonLeaves',
    effectLabel: 'باد و برگ‌های سرخ پاییزی',
    bg1: '#fef2f2', bg2: '#fde68a',
    surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(185, 28, 28, 0.22)', accent: '#b91c1c', accent2: '#d97706',
    text: '#450a0a', muted: '#7f1d1d', greg: '#991b1b',
    todayRing: '#b91c1c', selectedBg: '#991b1b', selectedText: '#ffffff', isDark: false,
  },
  10: {
    name: 'دی',
    effect: 'snowXmas',
    effectLabel: 'برف زمستانی',
    bg1: '#eff6ff', bg2: '#dbeafe',
    surface: 'rgba(255, 255, 255, 0.76)', surfaceStrong: 'rgba(255, 255, 255, 0.92)',
    border: 'rgba(59, 130, 246, 0.24)', accent: '#2563eb', accent2: '#0ea5e9',
    text: '#1e3a8a', muted: '#475569', greg: '#475569',
    todayRing: '#2563eb', selectedBg: '#1d4ed8', selectedText: '#ffffff', isDark: false,
  },
  11: {
    name: 'بهمن',
    effect: 'blizzard',
    effectLabel: 'کولاک و برف سرد',
    bg1: '#f0f9ff', bg2: '#e2e8f0',
    surface: 'rgba(255, 255, 255, 0.74)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(14, 116, 144, 0.22)', accent: '#0369a1', accent2: '#38bdf8',
    text: '#0c4a6e', muted: '#475569', greg: '#475569',
    todayRing: '#0284c7', selectedBg: '#0369a1', selectedText: '#ffffff', isDark: false,
  },
  12: {
    name: 'اسفند',
    effect: 'sprout',
    effectLabel: 'برف آخر و جوانه‌های بهاری',
    bg1: '#ecfdf5', bg2: '#e0f2fe',
    surface: 'rgba(255, 255, 255, 0.74)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
    border: 'rgba(16, 185, 129, 0.24)', accent: '#059669', accent2: '#0ea5e9',
    text: '#064e3b', muted: '#475569', greg: '#475569',
    todayRing: '#059669', selectedBg: '#047857', selectedText: '#ffffff', isDark: false,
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
    1: { emoji: '🌱', title: 'نوروز • روز اول', desc: 'سفره هفت‌سین و آغاز سال نو خورشیدی', subItem: 'haftsin_full' },
    2: { emoji: '🍎', title: 'نوروز • روز دوم', desc: 'سیب سرخ، نماد تندرستی و زیبایی', subItem: 'apple' },
    3: { emoji: '🧄', title: 'نوروز • روز سوم', desc: 'سیر، نماد پاکی و سلامتی', subItem: 'garlic' },
    4: { emoji: '🪙', title: 'نوروز • روز چهارم', desc: 'سکه، نماد برکت و فراوانی', subItem: 'coin' },
  };

  static detect(jy, jm, jd) {
    const g = JalaliUtils.toGregorian(jy, jm, jd);

    if (jm === 1 && jd >= 1 && jd <= 4) {
      const item = this.haftSinItems[jd];
      if (jd === 1) {
        return {
          title: item.title,
          desc: item.desc,
          emoji: item.emoji,
          effect: 'nowruz',
          subItem: 'haftsin_full',
          themeOverride: {
            bg1: '#d8e8f2', bg2: '#c9dfed',
            surface: 'rgba(255, 255, 255, 0.62)', surfaceStrong: 'rgba(255, 255, 255, 0.85)',
            border: 'rgba(232, 108, 84, 0.35)', accent: '#e05a42', accent2: '#9d4edd',
            text: '#1e293b', muted: '#475569', greg: '#475569',
            todayRing: '#e05a42', selectedBg: '#e05a42', selectedText: '#ffffff', isDark: false,
          },
        };
      }
      return {
        title: item.title,
        desc: item.desc,
        emoji: item.emoji,
        effect: 'nowruz',
        subItem: item.subItem,
        themeOverride: { accent: '#059669', accent2: '#e11d48', selectedBg: '#059669' },
      };
    }

    if (jm === 1 && jd === 13) {
      return {
        title: 'سیزده‌بدر • روز طبیعت',
        desc: 'طبیعت‌گردی، سبزی و گره‌زدن سبزه',
        emoji: '🌿',
        effect: 'blossom',
        themeOverride: {
          bg1: '#dcfce7', bg2: '#bbf7d0', accent: '#15803d', accent2: '#ec4899',
          selectedBg: '#15803d', todayRing: '#15803d',
        },
      };
    }

    if (jm === 9 && jd === 30) {
      return {
        title: 'شب یلدا',
        desc: 'بلندترین شب سال، انار و هندوانه و حافظ‌خوانی',
        emoji: '🍉',
        effect: 'yalda',
        themeOverride: {
          bg1: '#1e1b2e', bg2: '#450a0a',
          surface: 'rgba(255, 255, 255, 0.10)', surfaceStrong: 'rgba(30, 27, 46, 0.80)',
          border: 'rgba(248, 113, 113, 0.30)', accent: '#ef4444', accent2: '#22c55e',
          text: '#fef2f2', muted: '#fca5a5', greg: '#fca5a5',
          todayRing: '#22c55e', selectedBg: '#dc2626', selectedText: '#ffffff', isDark: true,
        },
      };
    }

    if (jm === 10 && (jd === 18 || jd === 19)) {
      return {
        title: `یادبود ${JalaliUtils.toFaDigits(jd)} دی`,
        desc: 'گرامیداشت و یادآوری نور در تاریکی',
        emoji: '🕯️',
        effect: 'dey_18_19',
        themeOverride: {
          bg1: '#0f172a', bg2: '#1e293b',
          surface: 'rgba(255, 255, 255, 0.08)', surfaceStrong: 'rgba(15, 23, 42, 0.82)',
          border: 'rgba(251, 191, 36, 0.28)', accent: '#f59e0b', accent2: '#fde047',
          text: '#f8fafc', muted: '#cbd5e1', greg: '#cbd5e1',
          todayRing: '#fbbf24', selectedBg: '#d97706', selectedText: '#ffffff', isDark: true,
        },
      };
    }

    if (jm === 12 && jd === 5) {
      return {
        title: 'جشن سپندارمذگان',
        desc: 'روز عشق و گرامی‌داشت زمین و مهر در فرهنگ ایرانی',
        emoji: '💖',
        effect: 'sepandarmazgan',
        themeOverride: {
          bg1: '#fdf2f8', bg2: '#fce7f3', accent: '#db2777', accent2: '#f43f5e',
          selectedBg: '#db2777', todayRing: '#f43f5e',
        },
      };
    }

    if (jm === 12 && jd === 15) {
      return {
        title: 'روز درختکاری',
        desc: 'کاشت نهال و دوستی با زمین',
        emoji: '🌳',
        effect: 'arbor',
        themeOverride: {
          bg1: '#dcfce7', bg2: '#f0fdf4', accent: '#16a34a', accent2: '#15803d',
          selectedBg: '#16a34a', todayRing: '#16a34a',
        },
      };
    }

    if (jm === 12 && jd === getChaharshanbeSuriDay(jy)) {
      return {
        title: 'چهارشنبه‌سوری',
        desc: 'زردی من از تو، سرخی تو از من',
        emoji: '🔥',
        effect: 'chaharshanbesuri',
        themeOverride: {
          bg1: '#1c1917', bg2: '#7c2d12',
          surface: 'rgba(255, 255, 255, 0.10)', surfaceStrong: 'rgba(28, 25, 23, 0.80)',
          border: 'rgba(251, 146, 60, 0.35)', accent: '#f97316', accent2: '#facc15',
          text: '#fff7ed', muted: '#fdba74', greg: '#fed7aa',
          todayRing: '#facc15', selectedBg: '#ea580c', selectedText: '#ffffff', isDark: true,
        },
      };
    }

    if (g.gm === 1 && g.gd === 1) {
      return {
        title: 'سال نو میلادی • Happy New Year',
        desc: 'آتش‌بازی و جشن آغاز سال نو میلادی',
        emoji: '🎆',
        effect: 'newyear',
        themeOverride: {
          bg1: '#0b1026', bg2: '#1e1b4b',
          surface: 'rgba(255, 255, 255, 0.10)', surfaceStrong: 'rgba(15, 23, 42, 0.82)',
          border: 'rgba(129, 140, 248, 0.32)', accent: '#6366f1', accent2: '#facc15',
          text: '#f8fafc', muted: '#c7d2fe', greg: '#c7d2fe',
          todayRing: '#facc15', selectedBg: '#6366f1', selectedText: '#ffffff', isDark: true,
        },
      };
    }

    if (g.gm === 10 && g.gd === 31) {
      return {
        title: 'هالووین • Halloween',
        desc: 'شب کدو تنبل‌ها و فانوس‌های نارنجی',
        emoji: '🎃',
        effect: 'halloween',
        themeOverride: {
          bg1: '#18181b', bg2: '#3b0764',
          surface: 'rgba(255, 255, 255, 0.09)', surfaceStrong: 'rgba(24, 24, 27, 0.84)',
          border: 'rgba(249, 115, 22, 0.35)', accent: '#f97316', accent2: '#a855f7',
          text: '#faf5ff', muted: '#fdba74', greg: '#d8b4fe',
          todayRing: '#f97316', selectedBg: '#ea580c', selectedText: '#ffffff', isDark: true,
        },
      };
    }

    if (g.gm === 3 && g.gd === 8) {
      return {
        title: 'روز جهانی زن',
        desc: 'گرامیداشت زنان در سراسر جهان',
        emoji: '💐',
        effect: 'womens',
        themeOverride: {
          bg1: '#fdf4ff', bg2: '#fce7f3', accent: '#c026d3', accent2: '#ec4899',
          selectedBg: '#c026d3', todayRing: '#ec4899',
        },
      };
    }

    if (g.gm === 11 && g.gd === 19) {
      return {
        title: 'روز جهانی مرد',
        desc: 'گرامیداشت مردان و نقش‌آفرینی آن‌ها',
        emoji: '🎁',
        effect: 'mens',
        themeOverride: {
          bg1: '#eff6ff', bg2: '#e2e8f0', accent: '#1d4ed8', accent2: '#0f172a',
          selectedBg: '#1d4ed8', todayRing: '#1d4ed8',
        },
      };
    }

    return null;
  }
}
