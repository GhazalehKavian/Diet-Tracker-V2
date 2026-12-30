/**
 * Zero-dependency Jalali (Persian) calendar conversion and DD/MM/YYYY formatting utilities.
 */

export const JALALI_MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

export const JALALI_WEEKDAYS_SHORT = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

const BREAKS = [-61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262, 2324, 2394, 2456, 3178];

function div(a, b) {
  return ~~(a / b);
}

function mod(a, b) {
  return a - ~~(a / b) * b;
}

function jalCal(jy) {
  const bl = BREAKS.length;
  const gy = jy + 621;
  let leapJ = -14;
  let jp = BREAKS[0];
  let jump = 0;

  if (jy < jp || jy >= BREAKS[bl - 1]) {
    throw new Error(`Invalid Jalaali year ${jy}`);
  }

  for (let i = 1; i < bl; i += 1) {
    const jm = BREAKS[i];
    jump = jm - jp;
    if (jy < jm) break;
    leapJ = leapJ + div(jump, 33) * 8 + div(mod(jump, 33), 4);
    jp = jm;
  }

  let n = jy - jp;
  leapJ = leapJ + div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
  if (mod(jump, 33) === 4 && jump - n === 4) leapJ += 1;

  const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
  const march = 20 + leapJ - leapG;

  if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
  let leap = mod(mod(n + 1, 33) - 1, 4);
  if (leap === -1) leap = 4;

  return { leap, gy, march };
}

function g2d(gy, gm, gd) {
  let d =
    div((gy + div(gm - 8, 6) + 100100) * 1461, 4) +
    div(153 * mod(gm + 9, 12) + 2, 5) +
    gd -
    34840408;
  d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
  return d;
}

function d2g(jdn) {
  let j = 4 * jdn + 139361631;
  j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
  const i = div(mod(j, 1461), 4) * 5 + 308;
  const gd = div(mod(i, 153), 5) + 1;
  const gm = mod(div(i, 153), 12) + 1;
  const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
  return { gy, gm, gd };
}

function j2d(jy, jm, jd) {
  const r = jalCal(jy);
  return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
}

function d2j(jdn) {
  const gy = d2g(jdn).gy;
  let jy = gy - 621;
  const r = jalCal(jy);
  const jdn1f = g2d(gy, 3, r.march);
  let k = jdn - jdn1f;

  if (k >= 0) {
    if (k <= 185) {
      const jm = 1 + div(k, 31);
      const jd = mod(k, 31) + 1;
      return { jy, jm, jd };
    }
    k -= 186;
  } else {
    jy -= 1;
    k += 179;
    if (r.leap === 1) k += 1;
  }
  const jm = 7 + div(k, 30);
  const jd = mod(k, 30) + 1;
  return { jy, jm, jd };
}

export function toJalaali(gy, gm, gd) {
  return d2j(g2d(gy, gm, gd));
}

export function toGregorian(jy, jm, jd) {
  return d2g(j2d(jy, jm, jd));
}

export function isLeapJalaaliYear(jy) {
  return jalCal(jy).leap === 0;
}

export function jalaaliMonthLength(jy, jm) {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return isLeapJalaaliYear(jy) ? 30 : 29;
}

export function getTodayJalali() {
  const now = new Date();
  return toJalaali(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

/**
 * Returns Saturday-first weekday index (0 = Shanbeh, ..., 6 = Jomeh).
 */
export function getJalaliWeekdayIndex(jy, jm, jd) {
  const { gy, gm, gd } = toGregorian(jy, jm, jd);
  const jsDay = new Date(gy, gm - 1, gd).getDay(); // 0=Sun..6=Sat
  return (jsDay + 1) % 7;
}

export function normalizeDigits(str) {
  return String(str ?? '')
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
}

export function toPersianDigits(value) {
  return String(value ?? '').replace(/\d/g, (d) => String.fromCharCode(Number(d) + 1776));
}

export function formatJalaliDMY(jy, jm, jd) {
  const dd = String(jd).padStart(2, '0');
  const mm = String(jm).padStart(2, '0');
  return `${jy}/${mm}/${dd}`;
}

export function parseJalaliDMY(value) {
  const clean = normalizeDigits(value).trim();
  const ymd = clean.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
  const dmy = clean.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const match = ymd || dmy;
  if (!match) return null;

  const jy = Number(ymd ? match[1] : match[3]);
  const jm = Number(match[2]);
  const jd = Number(ymd ? match[3] : match[1]);
  if (jy < 1200 || jy > 1550 || jm < 1 || jm > 12) return null;
  if (jd < 1 || jd > jalaaliMonthLength(jy, jm)) return null;

  return { jy, jm, jd };
}

export function compareJalali(a, b) {
  if (a.jy !== b.jy) return a.jy < b.jy ? -1 : 1;
  if (a.jm !== b.jm) return a.jm < b.jm ? -1 : 1;
  if (a.jd !== b.jd) return a.jd < b.jd ? -1 : 1;
  return 0;
}

export const GREGORIAN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function gregorianMonthLength(gy, gm) {
  return new Date(gy, gm, 0).getDate();
}

export function getChaharshanbeSuriDay(jy) {
  const lastDay = jalaaliMonthLength(jy, 12);
  for (let d = lastDay; d >= lastDay - 7; d -= 1) {
    if (getJalaliWeekdayIndex(jy, 12, d) === 3) return d;
  }
  return lastDay - 1;
}

export const JalaliUtils = {
  JALALI_MONTHS,
  GREGORIAN_MONTHS,
  JALALI_WEEKDAYS_SHORT,
  toJalaali,
  toGregorian,
  isLeapJalaaliYear,
  jalaaliMonthLength,
  gregorianMonthLength,
  getChaharshanbeSuriDay,
  getTodayJalali,
  getJalaliWeekdayIndex,
  normalizeDigits,
  toFaDigits: toPersianDigits,
  formatJalaliDMY,
  parseJalaliDMY,
  compareJalali,
};
