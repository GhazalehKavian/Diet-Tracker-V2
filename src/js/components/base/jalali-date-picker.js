import {
  JALALI_MONTHS,
  JALALI_WEEKDAYS_SHORT,
  compareJalali,
  formatJalaliDMY,
  getJalaliWeekdayIndex,
  getTodayJalali,
  jalaaliMonthLength,
  parseJalaliDMY,
  toPersianDigits,
} from '../../utils/jalali.js';
import { showToast } from './app-toast.js';
import { DietIcons } from './diet-icons.js';
import { mountSearchSelect } from './search-select.js';

const MONTH_THEMES = [
  '🌸 بهار · تازگی و شکوفه‌باران',
  '🌿 بهار · عطر گل‌محمدی و سرسبزی',
  '🍒 بهار · نسیم خنک و نوبرانه',
  '🍊 تابستان · عطر بهارنارنج و آفتاب',
  '☀️ تابستان · درخشش گرم و پرانرژی',
  '🍑 تابستان · عصرهای طلایی تابستان',
  '🍁 پاییز · برگ‌ریزان و هوای دل‌انگیز',
  '🌧️ پاییز · باران نم‌نم و آرامش',
  '🌰 پاییز · رنگ‌های گرم آذرماهی',
  '❄️ زمستان · برف سپید و سکوت آرام',
  '☃️ زمستان · هوای پاک و دلچسب',
  '🌱 زمستان · بوی عید و جوانه زدن',
];

function getMonthMotionMarkup(month) {
  const configs = {
    1: { anim: 'fall', items: ['🌸', '🌸', '🌺', '🌸', '🌸'] },
    2: { anim: 'fall', items: ['🌹', '🌿', '🌸', '🌿', '🌹'] },
    3: { anim: 'rise', items: ['🍒', '✨', '🌿', '🍒', '✨'] },
    4: { anim: 'rise', items: ['🍊', '🌼', '☀️', '🍊', '🌼'] },
    5: { anim: 'glow', items: ['☀️', '✨', '🌟', '☀️', '✨'] },
    6: { anim: 'fall', items: ['🍑', '✨', '🍂', '🍑', '✨'] },
    7: { anim: 'fall', items: ['🍁', '🍂', '🍁', '🍂', '🍁'] },
    8: { anim: 'rain', items: ['💧', '💧', '🌧️', '💧', '💧'] },
    9: { anim: 'fall', items: ['🌰', '🍁', '🍂', '🌰', '🍁'] },
    10: { anim: 'fall', items: ['❄️', '❄️', '❅', '❄️', '❄️'] },
    11: { anim: 'fall', items: ['❄️', '☃️', '❅', '❄️', '❅'] },
    12: { anim: 'rise', items: ['🌱', '🌷', '✨', '🌱', '🌷'] },
  };
  const cfg = configs[month] || configs[1];
  const lefts = [10, 28, 50, 72, 88];
  const delays = ['0s', '1.1s', '0.5s', '1.8s', '0.9s'];

  return cfg.items
    .map(
      (symbol, idx) =>
        `<span class="jdate__particle jdate__particle--${cfg.anim}" style="left:${lefts[idx]}%;animation-delay:${delays[idx]}">${symbol}</span>`
    )
    .join('');
}

/**
 * Reusable Jalali (Persian) Date Picker supporting DD/MM/YYYY manual entry and calendar selection.
 */
export function mountJalaliDatePicker(
  container,
  { name, value = '', placeholder = 'روز/ماه/سال', maxToday = false }
) {
  const today = getTodayJalali();
  let selected = parseJalaliDMY(value);
  let viewYear = selected ? selected.jy : today.jy;
  let viewMonth = selected ? selected.jm : today.jm;
  let isOpen = false;

  container.classList.add('jdate');
  container.innerHTML = `
    <div class="jdate__input-wrap">
      <input
        type="text"
        class="input jdate__input"
        name="${name}"
        dir="ltr"
        inputmode="numeric"
        value="${selected ? formatJalaliDMY(selected.jy, selected.jm, selected.jd) : ''}"
        placeholder="${placeholder}"
        autocomplete="off"
      />
      <button type="button" class="jdate__trigger" aria-label="باز کردن تقویم شمسی">${DietIcons.calendar({ animated: false })}</button>
    </div>
    <div class="jdate__popover" hidden>
      <div class="jdate__bg-motif" aria-hidden="true"></div>
      <div class="jdate__header">
        <div class="jdate__nav-group">
          <button type="button" class="jdate__nav-btn" data-action="prev-year" title="سال قبل">«</button>
          <button type="button" class="jdate__nav-btn" data-action="prev-month" title="ماه قبل">‹</button>
        </div>
        <div class="jdate__title">
          <span class="jdate__month-label"></span>
          <div class="jdate__year-select-wrap"></div>
        </div>
        <div class="jdate__nav-group">
          <button type="button" class="jdate__nav-btn" data-action="next-month" title="ماه بعد">›</button>
          <button type="button" class="jdate__nav-btn" data-action="next-year" title="سال بعد">»</button>
        </div>
      </div>
      <div class="jdate__weekdays">
        ${JALALI_WEEKDAYS_SHORT.map((w) => `<span>${w}</span>`).join('')}
      </div>
      <div class="jdate__grid"></div>
      <div class="jdate__season-note"></div>
      <div class="jdate__footer">
        <button type="button" class="btn btn--secondary jdate__today-btn">برو به امروز</button>
        <button type="button" class="eraser-btn jdate__clear-btn" aria-label="پاک کردن">
          ${DietIcons.eraser()}
          <span class="eraser-btn__tooltip" role="tooltip">پاک کردن</span>
        </button>
      </div>
    </div>
  `;

  const input = container.querySelector('.jdate__input');
  const trigger = container.querySelector('.jdate__trigger');
  const popover = container.querySelector('.jdate__popover');
  const monthLabel = container.querySelector('.jdate__month-label');
  const yearSelectWrap = container.querySelector('.jdate__year-select-wrap');
  const grid = container.querySelector('.jdate__grid');
  const bgMotif = container.querySelector('.jdate__bg-motif');
  const seasonNote = container.querySelector('.jdate__season-note');

  const minYear = 1300;
  const maxYear = maxToday ? today.jy : today.jy + 10;
  const yearOptions = Array.from({ length: maxYear - minYear + 1 }, (_, idx) => {
    const y = maxYear - idx;
    return { value: String(y), label: toPersianDigits(y) };
  });

  function mountYearDropdown() {
    mountSearchSelect(yearSelectWrap, {
      name: `${name}_year_picker`,
      options: yearOptions,
      value: String(viewYear),
      placeholder: toPersianDigits(viewYear),
      compact: true,
      onChange: (val) => {
        viewYear = Number(val);
        renderCalendar();
      },
    });
  }

  function renderCalendar() {
    if (maxToday && (viewYear > today.jy || (viewYear === today.jy && viewMonth > today.jm))) {
      viewYear = today.jy;
      viewMonth = today.jm;
    }

    monthLabel.textContent = JALALI_MONTHS[viewMonth - 1];
    mountYearDropdown();

    const season =
      viewMonth <= 3
        ? 'spring'
        : viewMonth <= 6
          ? 'summer'
          : viewMonth <= 9
            ? 'autumn'
            : 'winter';
    popover.setAttribute('data-season', season);
    bgMotif.innerHTML = getMonthMotionMarkup(viewMonth);
    seasonNote.textContent = MONTH_THEMES[viewMonth - 1] || '';

    const daysInMonth = jalaaliMonthLength(viewYear, viewMonth);
    const startOffset = getJalaliWeekdayIndex(viewYear, viewMonth, 1);

    const cells = [];
    for (let i = 0; i < startOffset; i += 1) {
      cells.push('<span class="jdate__empty"></span>');
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const candidate = { jy: viewYear, jm: viewMonth, jd: day };
      const isFutureDisabled = maxToday && compareJalali(candidate, today) > 0;
      const isToday = compareJalali(candidate, today) === 0;
      const isSelected = selected && compareJalali(candidate, selected) === 0;

      cells.push(`
        <button
          type="button"
          class="jdate__day ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''}"
          data-day="${day}"
          ${isFutureDisabled ? 'disabled' : ''}
        >${toPersianDigits(day)}</button>
      `);
    }

    // Pad to 42 cells (6 fixed rows) so calendar height never changes across months
    while (cells.length < 42) {
      cells.push('<span class="jdate__empty"></span>');
    }

    grid.innerHTML = cells.join('');
    grid.querySelectorAll('.jdate__day').forEach((btn) => {
      btn.addEventListener('click', () => {
        selected = { jy: viewYear, jm: viewMonth, jd: Number(btn.dataset.day) };
        input.value = formatJalaliDMY(selected.jy, selected.jm, selected.jd);
        close();
      });
    });
  }

  function open() {
    isOpen = true;
    popover.hidden = false;
    requestAnimationFrame(() => popover.setAttribute('data-open', 'true'));
    renderCalendar();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    popover.removeAttribute('data-open');
    window.setTimeout(() => {
      if (!isOpen) popover.hidden = true;
    }, 160);
  }

  trigger.addEventListener('click', () => (isOpen ? close() : open()));

  input.addEventListener('blur', () => {
    const raw = input.value.trim();
    if (!raw) {
      selected = null;
      return;
    }
    const parsed = parseJalaliDMY(raw);
    if (!parsed) {
      showToast('فرمت تاریخ باید به شکل سال/ماه/روز باشه (نمونه: 1375/06/15)', 'error');
      input.value = selected ? formatJalaliDMY(selected.jy, selected.jm, selected.jd) : '';
      return;
    }
    if (maxToday && compareJalali(parsed, today) > 0) {
      showToast('تاریخ تولد نمی‌تونه بعد از امروز باشه!', 'error');
      input.value = selected ? formatJalaliDMY(selected.jy, selected.jm, selected.jd) : '';
      return;
    }
    selected = parsed;
    viewYear = parsed.jy;
    viewMonth = parsed.jm;
    input.value = formatJalaliDMY(parsed.jy, parsed.jm, parsed.jd);
  });

  container.querySelector('[data-action="prev-month"]').addEventListener('click', () => {
    viewMonth -= 1;
    if (viewMonth < 1) {
      viewMonth = 12;
      viewYear = Math.max(minYear, viewYear - 1);
    }
    renderCalendar();
  });

  container.querySelector('[data-action="next-month"]').addEventListener('click', () => {
    viewMonth += 1;
    if (viewMonth > 12) {
      viewMonth = 1;
      viewYear = Math.min(maxYear, viewYear + 1);
    }
    renderCalendar();
  });

  container.querySelector('[data-action="prev-year"]').addEventListener('click', () => {
    viewYear = Math.max(minYear, viewYear - 1);
    renderCalendar();
  });

  container.querySelector('[data-action="next-year"]').addEventListener('click', () => {
    viewYear = Math.min(maxYear, viewYear + 1);
    renderCalendar();
  });

  container.querySelector('.jdate__today-btn').addEventListener('click', () => {
    viewYear = today.jy;
    viewMonth = today.jm;
    selected = { ...today };
    input.value = formatJalaliDMY(today.jy, today.jm, today.jd);
    renderCalendar();
  });

  container.querySelector('.jdate__clear-btn').addEventListener('click', () => {
    selected = null;
    input.value = '';
    close();
  });

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) close();
  });

  container.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
