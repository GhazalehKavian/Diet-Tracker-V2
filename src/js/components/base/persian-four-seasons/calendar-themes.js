import { JalaliUtils } from '../../../utils/jalali.js';

    export const MONTH_THEMES = {
      1: {
        name: 'فروردین',
        effect: 'blossom',
        effectLabel: 'شکوفه‌های بهاری',
        bg1: '#d1fae5', bg2: '#fbcfe8',
        surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
        border: 'rgba(16, 185, 129, 0.24)', accent: '#10b981', accent2: '#ec4899',
        text: '#064e3b', muted: '#475569', greg: '#64748b',
        todayRing: '#ec4899', selectedBg: '#10b981', selectedText: '#ffffff', isDark: false
      },
      2: {
        name: 'اردیبهشت',
        effect: 'springRainFlowers',
        effectLabel: 'باران بهاری و چترها',
        bg1: '#e0f2fe', bg2: '#dcfce7',
        surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
        border: 'rgba(14, 165, 233, 0.22)', accent: '#0284c7', accent2: '#22c55e',
        text: '#0f172a', muted: '#475569', greg: '#475569',
        todayRing: '#eab308', selectedBg: '#0284c7', selectedText: '#ffffff', isDark: false
      },
      3: {
        name: 'خرداد',
        effect: 'butterflies',
        effectLabel: 'پروانه‌های رنگارنگ',
        bg1: '#fefce8', bg2: '#fce7f3',
        surface: 'rgba(255, 255, 255, 0.74)', surfaceStrong: 'rgba(255, 255, 255, 0.92)',
        border: 'rgba(234, 179, 8, 0.25)', accent: '#db2777', accent2: '#a855f7',
        text: '#1e293b', muted: '#64748b', greg: '#64748b',
        todayRing: '#a855f7', selectedBg: '#db2777', selectedText: '#ffffff', isDark: false
      },
      4: {
        name: 'تیر',
        effect: 'goldenSparkle',
        effectLabel: 'خورشید و آسمان تابستان',
        bg1: '#e0f2fe', bg2: '#fef3c7',
        surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
        border: 'rgba(14, 165, 233, 0.28)', accent: '#0284c7', accent2: '#f59e0b',
        text: '#0c4a6e', muted: '#0369a1', greg: '#0369a1',
        todayRing: '#f59e0b', selectedBg: '#0284c7', selectedText: '#ffffff', isDark: false
      },
      5: {
        name: 'مرداد',
        effect: 'summerVacation',
        effectLabel: 'گرمای تابستان و ساحل شاد',
        bg1: '#fed7aa', bg2: '#67e8f9',
        surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.92)',
        border: 'rgba(249, 115, 22, 0.35)', accent: '#ea580c', accent2: '#0891b2',
        text: '#431407', muted: '#9a3412', greg: '#0e7490',
        todayRing: '#06b6d4', selectedBg: '#ea580c', selectedText: '#ffffff', isDark: false
      },
      6: {
        name: 'شهریور',
        effect: 'dandelions',
        effectLabel: 'قاصدک‌های رها در باد',
        bg1: '#fef3c7', bg2: '#f1f5f9',
        surface: 'rgba(255, 255, 255, 0.74)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
        border: 'rgba(217, 119, 6, 0.22)', accent: '#d97706', accent2: '#64748b',
        text: '#1e293b', muted: '#475569', greg: '#64748b',
        todayRing: '#d97706', selectedBg: '#b45309', selectedText: '#ffffff', isDark: false
      },
      7: {
        name: 'مهر',
        effect: 'autumnLeaves',
        effectLabel: 'برگ‌ریزان پاییزی',
        bg1: '#fff7ed', bg2: '#fed7aa',
        surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
        border: 'rgba(234, 88, 12, 0.24)', accent: '#ea580c', accent2: '#b91c1c',
        text: '#431407', muted: '#7c2d12', greg: '#9a3412',
        todayRing: '#ea580c', selectedBg: '#c2410c', selectedText: '#ffffff', isDark: false
      },
      8: {
        name: 'آبان',
        effect: 'rain',
        effectLabel: 'باران پاییزی',
        bg1: '#e2e8f0', bg2: '#cbd5e1',
        surface: 'rgba(255, 255, 255, 0.68)', surfaceStrong: 'rgba(255, 255, 255, 0.88)',
        border: 'rgba(71, 85, 105, 0.25)', accent: '#334155', accent2: '#0284c7',
        text: '#0f172a', muted: '#475569', greg: '#475569',
        todayRing: '#0284c7', selectedBg: '#334155', selectedText: '#ffffff', isDark: false
      },
      9: {
        name: 'آذر',
        effect: 'crimsonLeaves',
        effectLabel: 'باد و برگ‌های سرخ پاییزی',
        bg1: '#fef2f2', bg2: '#fde68a',
        surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
        border: 'rgba(185, 28, 28, 0.22)', accent: '#b91c1c', accent2: '#d97706',
        text: '#450a0a', muted: '#7f1d1d', greg: '#991b1b',
        todayRing: '#b91c1c', selectedBg: '#991b1b', selectedText: '#ffffff', isDark: false
      },
      10: {
        name: 'دی',
        effect: 'snowXmas',
        effectLabel: 'برف زمستانی',
        bg1: '#eff6ff', bg2: '#dbeafe',
        surface: 'rgba(255, 255, 255, 0.76)', surfaceStrong: 'rgba(255, 255, 255, 0.92)',
        border: 'rgba(59, 130, 246, 0.24)', accent: '#2563eb', accent2: '#0ea5e9',
        text: '#1e3a8a', muted: '#475569', greg: '#475569',
        todayRing: '#2563eb', selectedBg: '#1d4ed8', selectedText: '#ffffff', isDark: false
      },
      11: {
        name: 'بهمن',
        effect: 'blizzard',
        effectLabel: 'کولاک و برف سرد',
        bg1: '#f0f9ff', bg2: '#e2e8f0',
        surface: 'rgba(255, 255, 255, 0.74)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
        border: 'rgba(14, 116, 144, 0.22)', accent: '#0369a1', accent2: '#38bdf8',
        text: '#0c4a6e', muted: '#475569', greg: '#475569',
        todayRing: '#0284c7', selectedBg: '#0369a1', selectedText: '#ffffff', isDark: false
      },
      12: {
        name: 'اسفند',
        effect: 'sprout',
        effectLabel: 'برف آخر و جوانه‌های بهاری',
        bg1: '#ecfdf5', bg2: '#e0f2fe',
        surface: 'rgba(255, 255, 255, 0.74)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
        border: 'rgba(16, 185, 129, 0.24)', accent: '#059669', accent2: '#0ea5e9',
        text: '#064e3b', muted: '#475569', greg: '#475569',
        todayRing: '#059669', selectedBg: '#047857', selectedText: '#ffffff', isDark: false
      }
    };

    /* =========================================================================
       3. SpecialOccasions: تشخیص مناسبت‌های ویژه (بدون هیچ بلوک تکراری)
       ========================================================================= */
    export class SpecialOccasions {
      static haftSinItems = {
        1: { emoji: '🌱', title: 'نوروز • روز اول', desc: 'سفره هفت‌سین، آتش‌بازی ایرانی و آغاز سال نو خورشیدی', subItem: 'haftsin_full' },
        2: { emoji: '🍎', title: 'نوروز • روز دوم', desc: 'سیب سرخ، گلدان سنبل و سیر', subItem: 'nowruz_day2' },
        3: { emoji: '💐', title: 'نوروز • روز سوم', desc: 'ظرف سرکه، گل مریم و سماق', subItem: 'nowruz_day3' },
        4: { emoji: '🪙', title: 'نوروز • روز چهارم', desc: 'ظرف سنجد، سمنو و سکه‌های زرد', subItem: 'nowruz_day4' }
      };

      static detect(jy, jm, jd) {
        const g = JalaliUtils.toGregorian(jy, jm, jd);

        // ۱ تا ۴ فروردین (نوروز) با تم تیره یکپارچه زمردی-زرشکی
        if (jm === 1 && jd >= 1 && jd <= 4) {
          const item = this.haftSinItems[jd];
          return {
            title: item.title,
            desc: item.desc,
            emoji: item.emoji,
            effect: 'nowruz',
            subItem: item.subItem,
            themeOverride: {
              bg1: '#065f46', bg2: '#be123c',
              surface: 'rgba(255, 255, 255, 0.14)', surfaceStrong: 'rgba(6, 78, 59, 0.80)',
              border: 'rgba(253, 224, 71, 0.36)', accent: '#10b981', accent2: '#fb7185',
              text: '#fefce8', muted: '#fde68a', greg: '#d1fae5',
              todayRing: '#fde047', selectedBg: '#059669', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // ۱۳ فروردین (سیزده‌بدر)
        if (jm === 1 && jd === 13) {
          return {
            title: 'سیزده‌بدر • روز طبیعت', desc: 'طبیعت‌گردی، سبزی و گره‌زدن سبزه',
            emoji: '🌿', effect: 'sizdahbedar',
            themeOverride: {
              bg1: '#14532d', bg2: '#0f766e',
              surface: 'rgba(255, 255, 255, 0.13)', surfaceStrong: 'rgba(20, 83, 45, 0.80)',
              border: 'rgba(134, 239, 172, 0.35)', accent: '#22c55e', accent2: '#f472b6',
              text: '#f0fdf4', muted: '#bbf7d0', greg: '#a7f3d0',
              selectedBg: '#16a34a', selectedText: '#ffffff', todayRing: '#4ade80', isDark: true
            }
          };
        }

        // ۳ اردیبهشت (جشن اردیبهشت‌گان)
        if (jm === 2 && jd === 3) {
          return {
            title: 'اردیبهشت‌گان • جشن راستی و پاکی',
            desc: 'جشنی در ستایش راستی، پاکی و طبیعت که در آن مردم لباس سفید می‌پوشند و به گلستان‌ها می‌روند',
            emoji: '🌼', effect: 'ordibeheshtgan',
            themeOverride: {
              bg1: '#f0f9ff', bg2: '#ecfdf5',
              surface: 'rgba(255, 255, 255, 0.72)', surfaceStrong: 'rgba(255, 255, 255, 0.90)',
              border: 'rgba(14, 165, 233, 0.25)', accent: '#0284c7', accent2: '#f472b6',
              text: '#0f172a', muted: '#475569', greg: '#475569',
              todayRing: '#eab308', selectedBg: '#0284c7', selectedText: '#ffffff', isDark: false
            }
          };
        }

        // ۶ خرداد (جشن خردادگان)
        if (jm === 3 && jd === 6) {
          return {
            title: 'خردادگان • جشن آب و آبادانی',
            desc: 'آیینی برای بزرگداشت آب، آبادانی و کمال که در گذشته با رفتن به کنار چشمه‌ها و رودخانه‌ها همراه بوده است',
            emoji: '💧', effect: 'khordadgan',
            themeOverride: {
              bg1: '#115e59', bg2: '#1d4ed8',
              surface: 'rgba(255, 255, 255, 0.14)', surfaceStrong: 'rgba(17, 94, 89, 0.82)',
              border: 'rgba(94, 234, 212, 0.38)', accent: '#14b8a6', accent2: '#a78bfa',
              text: '#f0fdfa', muted: '#99f6e4', greg: '#bfdbfe',
              todayRing: '#38bdf8', selectedBg: '#0d9488', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // ۱۳ تیر (جشن تیرگان)
        if (jm === 4 && jd === 13) {
          return {
            title: 'تیرگان • یادبود آرش کمانگیر',
            desc: 'جشن گرامیداشت آب، باران و یادبود فداکاری آرش کمانگیر با آیین آب‌پاشی و بستن دستبند «تیر و باد»',
            emoji: '🏹', effect: 'tirgan',
            themeOverride: {
              bg1: '#075985', bg2: '#b45309',
              surface: 'rgba(255, 255, 255, 0.14)', surfaceStrong: 'rgba(12, 74, 110, 0.82)',
              border: 'rgba(253, 224, 71, 0.38)', accent: '#0ea5e9', accent2: '#f97316',
              text: '#f0f9ff', muted: '#fde68a', greg: '#bae6fd',
              todayRing: '#facc15', selectedBg: '#0284c7', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // ۷ مرداد (جشن امردادگان)
        if (jm === 5 && jd === 7) {
          return {
            title: 'امردادگان • جشن بی‌مرگی و جاودانگی',
            desc: 'جشن بی‌مرگی، جاودانگی و سرسبزی طبیعت در میانه تابستان',
            emoji: '🌿', effect: 'amordadgan',
            themeOverride: {
              bg1: '#14532d', bg2: '#854d0e',
              surface: 'rgba(255, 255, 255, 0.14)', surfaceStrong: 'rgba(20, 83, 45, 0.82)',
              border: 'rgba(250, 204, 21, 0.38)', accent: '#22c55e', accent2: '#eab308',
              text: '#fefce8', muted: '#bbf7d0', greg: '#fde68a',
              todayRing: '#facc15', selectedBg: '#16a34a', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // ۱۶ مهر (جشن مهرگان)
        if (jm === 7 && jd === 16) {
          return {
            title: 'مهرگان • جشن پیمان و دوستی',
            desc: 'دومین جشن بزرگ ایرانیان پس از نوروز؛ جشن شکرگزاری برداشت محصول، پیمان، دوستی و آغاز نیمه دوم سال',
            emoji: '🍂', effect: 'mehregan',
            themeOverride: {
              bg1: '#450a0a', bg2: '#78350f',
              surface: 'rgba(255, 255, 255, 0.13)', surfaceStrong: 'rgba(69, 10, 10, 0.84)',
              border: 'rgba(245, 158, 11, 0.42)', accent: '#d97706', accent2: '#dc2626',
              text: '#fef3c7', muted: '#fcd34d', greg: '#fed7aa',
              todayRing: '#fbbf24', selectedBg: '#b91c1c', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // ۱۰ آبان (جشن آبان‌گان)
        if (jm === 8 && jd === 10) {
          return {
            title: 'آبان‌گان • ستایش آب و آناهیتا',
            desc: 'جشن ستایش آب و ایزدبانو آناهیتا که در کنار رودها و چشمه‌ها با نیایش و شادی برگزار می‌شد',
            emoji: '🕊️', effect: 'abangan',
            themeOverride: {
              bg1: '#042f2e', bg2: '#0c4a6e',
              surface: 'rgba(255, 255, 255, 0.13)', surfaceStrong: 'rgba(4, 47, 46, 0.84)',
              border: 'rgba(234, 179, 8, 0.42)', accent: '#14b8a6', accent2: '#eab308',
              text: '#f0fdfa', muted: '#fde68a', greg: '#bae6fd',
              todayRing: '#facc15', selectedBg: '#0d9488', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // ۹ آذر (جشن آذرگان)
        if (jm === 9 && jd === 9) {
          return {
            title: 'آذرگان • جشن آتش و گرما',
            desc: 'آیین گرامیداشت آتش و گرما در آستانه سرمای زمستان',
            emoji: '🔥', effect: 'azargan',
            themeOverride: {
              bg1: '#090d16', bg2: '#431407',
              surface: 'rgba(255, 255, 255, 0.11)', surfaceStrong: 'rgba(28, 15, 10, 0.86)',
              border: 'rgba(251, 146, 60, 0.45)', accent: '#f97316', accent2: '#facc15',
              text: '#fff7ed', muted: '#fde68a', greg: '#fed7aa',
              todayRing: '#fbbf24', selectedBg: '#ea580c', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // شب یلدا (۳۰ آذر)
        if (jm === 9 && jd === 30) {
          return {
            title: 'شب یلدا', desc: 'بلندترین شب سال، انار و هندوانه و حافظ‌خوانی',
            emoji: '🍉', effect: 'yalda',
            themeOverride: {
              bg1: '#1e1b2e', bg2: '#450a0a',
              surface: 'rgba(255, 255, 255, 0.10)', surfaceStrong: 'rgba(30, 27, 46, 0.80)',
              border: 'rgba(248, 113, 113, 0.30)', accent: '#ef4444', accent2: '#22c55e',
              text: '#fef2f2', muted: '#fca5a5', greg: '#fca5a5',
              todayRing: '#22c55e', selectedBg: '#dc2626', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // ۱۸ و ۱۹ دی
        if (jm === 10 && (jd === 18 || jd === 19)) {
          return {
            title: `یادبود ${JalaliUtils.toFaDigits(jd)} دی`,
            desc: 'گرامیداشت و یادآوری نور در تاریکی',
            emoji: '🕯️', effect: 'dey_18_19',
            themeOverride: {
              bg1: '#0f172a', bg2: '#1e293b',
              surface: 'rgba(255, 255, 255, 0.08)', surfaceStrong: 'rgba(15, 23, 42, 0.82)',
              border: 'rgba(251, 191, 36, 0.28)', accent: '#f59e0b', accent2: '#fde047',
              text: '#f8fafc', muted: '#cbd5e1', greg: '#cbd5e1',
              todayRing: '#fbbf24', selectedBg: '#d97706', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // سپندارمذگان (۵ اسفند)
        if (jm === 12 && jd === 5) {
          return {
            title: 'جشن سپندارمذگان', desc: 'روز عشق و گرامی‌داشت زمین و مهر در فرهنگ ایرانی',
            emoji: '💖', effect: 'sepandarmazgan',
            themeOverride: {
              bg1: '#831843', bg2: '#be123c',
              surface: 'rgba(255, 255, 255, 0.14)', surfaceStrong: 'rgba(131, 24, 67, 0.82)',
              border: 'rgba(249, 168, 212, 0.38)', accent: '#ec4899', accent2: '#fb7185',
              text: '#fdf2f8', muted: '#fbcfe8', greg: '#fecdd3',
              selectedBg: '#db2777', selectedText: '#ffffff', todayRing: '#fda4af', isDark: true
            }
          };
        }

        // روز درختکاری (۱۵ اسفند)
        if (jm === 12 && jd === 15) {
          return {
            title: 'روز درختکاری', desc: 'کاشت نهال و دوستی با زمین',
            emoji: '🌳', effect: 'arbor',
            themeOverride: {
              bg1: '#052e16', bg2: '#15803d',
              surface: 'rgba(255, 255, 255, 0.13)', surfaceStrong: 'rgba(20, 83, 45, 0.82)',
              border: 'rgba(134, 239, 172, 0.35)', accent: '#22c55e', accent2: '#86efac',
              text: '#f0fdf4', muted: '#bbf7d0', greg: '#dcfce7',
              selectedBg: '#16a34a', selectedText: '#ffffff', todayRing: '#4ade80', isDark: true
            }
          };
        }

        // چهارشنبه‌سوری
        if (jm === 12 && jd === JalaliUtils.getChaharshanbeSuriDay(jy)) {
          return {
            title: 'چهارشنبه‌سوری', desc: 'زردی من از تو، سرخی تو از من',
            emoji: '🔥', effect: 'chaharshanbesuri',
            themeOverride: {
              bg1: '#1c1917', bg2: '#7c2d12',
              surface: 'rgba(255, 255, 255, 0.10)', surfaceStrong: 'rgba(28, 25, 23, 0.80)',
              border: 'rgba(251, 146, 60, 0.35)', accent: '#f97316', accent2: '#facc15',
              text: '#fff7ed', muted: '#fdba74', greg: '#fed7aa',
              todayRing: '#facc15', selectedBg: '#ea580c', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // سال نو میلادی (۱ ژانویه)
        if (g.gm === 1 && g.gd === 1) {
          return {
            title: 'سال نو میلادی • Happy New Year', desc: 'آتش‌بازی و جشن آغاز سال نو میلادی',
            emoji: '🎆', effect: 'newyear',
            themeOverride: {
              bg1: '#0b1026', bg2: '#1e1b4b',
              surface: 'rgba(255, 255, 255, 0.10)', surfaceStrong: 'rgba(15, 23, 42, 0.82)',
              border: 'rgba(129, 140, 248, 0.32)', accent: '#6366f1', accent2: '#facc15',
              text: '#f8fafc', muted: '#c7d2fe', greg: '#c7d2fe',
              todayRing: '#facc15', selectedBg: '#6366f1', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // هالووین (۳۱ اکتبر)
        if (g.gm === 10 && g.gd === 31) {
          return {
            title: 'هالووین • Halloween', desc: 'شب کدو تنبل‌ها و فانوس‌های نارنجی',
            emoji: '🎃', effect: 'halloween',
            themeOverride: {
              bg1: '#18181b', bg2: '#3b0764',
              surface: 'rgba(255, 255, 255, 0.09)', surfaceStrong: 'rgba(24, 24, 27, 0.84)',
              border: 'rgba(249, 115, 22, 0.35)', accent: '#f97316', accent2: '#a855f7',
              text: '#faf5ff', muted: '#fdba74', greg: '#d8b4fe',
              todayRing: '#f97316', selectedBg: '#ea580c', selectedText: '#ffffff', isDark: true
            }
          };
        }

        // روز جهانی زن (۸ مارس)
        if (g.gm === 3 && g.gd === 8) {
          return {
            title: 'روز جهانی زن', desc: 'گرامیداشت زنان در سراسر جهان',
            emoji: '💐', effect: 'womens',
            themeOverride: {
              bg1: '#701a75', bg2: '#9d174d',
              surface: 'rgba(255, 255, 255, 0.14)', surfaceStrong: 'rgba(112, 26, 117, 0.82)',
              border: 'rgba(240, 171, 252, 0.38)', accent: '#d946ef', accent2: '#f472b6',
              text: '#fdf4ff', muted: '#f5d0fe', greg: '#fbcfe8',
              selectedBg: '#c026d3', selectedText: '#ffffff', todayRing: '#f472b6', isDark: true
            }
          };
        }

        // روز جهانی مرد (۱۹ نوامبر)
        if (g.gm === 11 && g.gd === 19) {
          return {
            title: 'روز جهانی مرد', desc: 'گرامیداشت مردان و نقش‌آفرینی آن‌ها',
            emoji: '🎁', effect: 'mens',
            themeOverride: {
              bg1: '#1e3a8a', bg2: '#0f172a',
              surface: 'rgba(255, 255, 255, 0.12)', surfaceStrong: 'rgba(30, 58, 138, 0.80)',
              border: 'rgba(147, 197, 253, 0.35)', accent: '#3b82f6', accent2: '#38bdf8',
              text: '#eff6ff', muted: '#bfdbfe', greg: '#93c5fd',
              selectedBg: '#2563eb', selectedText: '#ffffff', todayRing: '#60a5fa', isDark: true
            }
          };
        }

        return null;
      }
    }

    /* =========================================================================
       4. SeasonalMotionEngine: موتور گرافیکی کامل Canvas برای تمام ۱۲ ماه و مناسبت‌ها
       ========================================================================= */
