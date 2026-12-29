import { toGregorian, jalaaliMonthLength, getJalaliWeekdayIndex } from '../../../utils/jalali.js';

export const MONTH_THEMES = {
  1: { name: 'فروردین', season: 'بهار', motion: 'blossoms', bg: 'linear-gradient(155deg, #ecfdf5 0%, #fce7f3 100%)', accent: '#db2777', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  2: { name: 'اردیبهشت', season: 'بهار', motion: 'springRain', bg: 'linear-gradient(155deg, #d1fae5 0%, #fef9c3 100%)', accent: '#059669', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  3: { name: 'خرداد', season: 'بهار', motion: 'butterflies', bg: 'linear-gradient(155deg, #ccfbf1 0%, #e0f2fe 100%)', accent: '#0d9488', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  4: { name: 'تیر', season: 'تابستان', motion: 'summerSparkles', bg: 'linear-gradient(155deg, #fef3c7 0%, #fde68a 100%)', accent: '#d97706', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  5: { name: 'مرداد', season: 'تابستان', motion: 'summerVacation', bg: 'linear-gradient(155deg, #e0f2fe 0%, #fef08a 100%)', accent: '#0284c7', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  6: { name: 'شهریور', season: 'تابستان', motion: 'dandelion', bg: 'linear-gradient(155deg, #ffedd5 0%, #fefce8 100%)', accent: '#ea580c', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  7: { name: 'مهر', season: 'پاییز', motion: 'autumnLeaves', bg: 'linear-gradient(155deg, #fed7aa 0%, #ffedd5 100%)', accent: '#c2410c', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  8: { name: 'آبان', season: 'پاییز', motion: 'autumnRain', bg: 'linear-gradient(155deg, #cbd5e1 0%, #fed7aa 100%)', accent: '#475569', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  9: { name: 'آذر', season: 'پاییز', motion: 'crimsonLeaves', bg: 'linear-gradient(155deg, #fee2e2 0%, #fef3c7 100%)', accent: '#b91c1c', cellBg: 'rgba(255,255,255,0.68)', isDark: false },
  10: { name: 'دی', season: 'زمستان', motion: 'deySnowTree', bg: 'linear-gradient(155deg, #e0f2fe 0%, #f0f9ff 100%)', accent: '#0284c7', cellBg: 'rgba(255,255,255,0.72)', isDark: false },
  11: { name: 'بهمن', season: 'زمستان', motion: 'bahmanSnow', bg: 'linear-gradient(155deg, #dbeafe 0%, #f8fafc 100%)', accent: '#2563eb', cellBg: 'rgba(255,255,255,0.72)', isDark: false },
  12: { name: 'اسفند', season: 'زمستان', motion: 'esfandSprouts', bg: 'linear-gradient(155deg, #e0f2fe 0%, #dcfce7 100%)', accent: '#16a34a', cellBg: 'rgba(255,255,255,0.72)', isDark: false },
};

const HAFT_SIN_LABELS = {
  1: 'نوروز روز اول · سیب و سنبل',
  2: 'نوروز روز دوم · سماق و گل یاس',
  3: 'نوروز روز سوم · سمنو و گل مریم',
  4: 'نوروز روز چهارم · سنجد',
  5: 'نوروز روز پنجم · سبزه',
  6: 'نوروز روز ششم · سکه طلایی',
  7: 'نوروز روز هفتم · سرکه قرمز',
  8: 'نوروز روز هشتم · سیر',
  9: 'نوروز روز نهم · آینه',
  10: 'نوروز روز دهم · تخم‌مرغ رنگی',
  11: 'نوروز روز یازدهم · ماهی قرمز',
  12: 'نوروز روز دوازدهم · شمع و گل',
};

function isChaharshanbeSuri(jy, jm, jd) {
  if (jm !== 12) return false;
  const len = jalaaliMonthLength(jy, 12);
  // Last Wednesday of Esfand (weekdayIndex 4 = Chaharshanbeh)
  for (let d = len; d >= 1; d -= 1) {
    if (getJalaliWeekdayIndex(jy, 12, d) === 4) {
      return d === jd;
    }
  }
  return false;
}

export const SpecialOccasions = {
  detect(jy, jm, jd) {
    const { gm, gd } = toGregorian(jy, jm, jd);

    if (jm === 1 && jd >= 1 && jd <= 12) {
      return {
        key: `nowruz_${jd}`,
        label: HAFT_SIN_LABELS[jd],
        isDark: false,
        palette: { bg: 'linear-gradient(155deg, #ecfdf5 0%, #fce7f3 100%)', accent: '#db2777' },
      };
    }
    if (jm === 1 && jd === 13) {
      return {
        key: 'sizdah_bedar',
        label: 'سیزده‌به‌در · روز طبیعت',
        isDark: false,
        palette: { bg: 'linear-gradient(155deg, #dcfce7 0%, #e0f2fe 100%)', accent: '#15803d' },
      };
    }
    if (jm === 12 && jd === 15) {
      return {
        key: 'arbor_day',
        label: 'روز درختکاری',
        isDark: false,
        palette: { bg: 'linear-gradient(155deg, #dcfce7 0%, #fef9c3 100%)', accent: '#16a34a' },
      };
    }
    if (jm === 9 && jd === 30) {
      return {
        key: 'yalda',
        label: 'شب یلدا · بلندترین شب سال',
        isDark: true,
        palette: { bg: 'linear-gradient(155deg, #1f0a12 0%, #3b0d1e 100%)', accent: '#fb7185' },
      };
    }
    if (jm === 11 && jd === 29) {
      return {
        key: 'sepandarmazgan',
        label: 'سپندارمذگان · روز عشق ایرانی',
        isDark: false,
        palette: { bg: 'linear-gradient(155deg, #fdf2f8 0%, #fce7f3 100%)', accent: '#e11d48' },
      };
    }
    if (isChaharshanbeSuri(jy, jm, jd)) {
      return {
        key: 'chaharshanbe_suri',
        label: 'چهارشنبه‌سوری · زردی من از تو',
        isDark: true,
        palette: { bg: 'linear-gradient(155deg, #1c1008 0%, #3b1708 100%)', accent: '#fb923c' },
      };
    }
    if (gm === 1 && gd === 1) {
      return {
        key: 'new_year',
        label: 'سال نو میلادی (۱ ژانویه)',
        isDark: true,
        palette: { bg: 'linear-gradient(155deg, #0b1630 0%, #1e2952 100%)', accent: '#38bdf8' },
      };
    }
    if (gm === 10 && gd === 31) {
      return {
        key: 'halloween',
        label: 'هالووین (۳۱ اکتبر)',
        isDark: true,
        palette: { bg: 'linear-gradient(155deg, #1a0f24 0%, #2d1409 100%)', accent: '#f97316' },
      };
    }
    if (gm === 3 && gd === 8) {
      return {
        key: 'womens_day',
        label: 'روز جهانی زن (۸ مارس)',
        isDark: false,
        palette: { bg: 'linear-gradient(155deg, #fae8ff 0%, #fce7f3 100%)', accent: '#c026d3' },
      };
    }
    if (gm === 11 && gd === 19) {
      return {
        key: 'mens_day',
        label: 'روز جهانی مرد (۱۹ نوامبر)',
        isDark: false,
        palette: { bg: 'linear-gradient(155deg, #e0f2fe 0%, #e2e8f0 100%)', accent: '#1d4ed8' },
      };
    }
    return null;
  },

  hasDot(jy, jm, jd) {
    return Boolean(this.detect(jy, jm, jd));
  },
};
