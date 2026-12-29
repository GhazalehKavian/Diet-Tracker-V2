import { JalaliUtils } from '../../../utils/jalali.js';
import { DietIcons } from '../diet-icons.js';
import { mountSearchSelect } from '../search-select.js';
import { showToast } from '../app-toast.js';
import { MONTH_THEMES, SpecialOccasions } from './calendar-themes.js';
import { SeasonalMotionEngine } from './seasonal-motion-engine.js';

export class PersianCalendarComponent {
  constructor(container, { name, value = '', placeholder = 'سال/ماه/روز', maxToday = true }) {
    this.container = container;
    this.name = name;
    this.placeholder = placeholder;
    this.maxToday = maxToday;
    this.today = JalaliUtils.getTodayJalali();
    this.selected = JalaliUtils.parseJalaliDMY(value);
    this.viewYear = this.selected ? this.selected.jy : this.today.jy;
    this.viewMonth = this.selected ? this.selected.jm : this.today.jm;
    this.activeDay = this.selected ? this.selected.jd : this.today.jd;
    this.modalBackdrop = null;
    this.engine = null;
    this._mountInput();
  }

  _mountInput() {
    this.container.classList.add('p4s-field');
    this.container.innerHTML = `
      <div class="jdate__input-wrap">
        <input
          type="text"
          class="input jdate__input"
          name="${this.name}"
          dir="ltr"
          inputmode="numeric"
          value="${this.selected ? JalaliUtils.formatJalaliDMY(this.selected.jy, this.selected.jm, this.selected.jd) : ''}"
          placeholder="${this.placeholder}"
          autocomplete="off"
        />
        <button type="button" id="calendarTriggerBtn" class="jdate__trigger" aria-label="باز کردن تقویم چهارفصل">${DietIcons.calendar({ animated: false })}</button>
      </div>
    `;

    this.input = this.container.querySelector('.jdate__input');
    this.trigger = this.container.querySelector('#calendarTriggerBtn');

    this.trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.modalBackdrop) this.close();
      else this.open();
    });

    document.addEventListener('click', (e) => {
      if (this.modalBackdrop && !this.container.contains(e.target)) {
        this.close();
      }
    });

    this.container.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modalBackdrop) this.close();
    });
    this.input.addEventListener('blur', () => {
      const raw = this.input.value.trim();
      if (!raw) {
        this.selected = null;
        return;
      }
      const parsed = JalaliUtils.parseJalaliDMY(raw);
      if (!parsed) {
        showToast('فرمت تاریخ باید به شکل سال/ماه/روز باشه (نمونه: 1375/06/15)', 'error');
        this.input.value = this.selected
          ? JalaliUtils.formatJalaliDMY(this.selected.jy, this.selected.jm, this.selected.jd)
          : '';
        return;
      }
      if (this.maxToday && JalaliUtils.compareJalali(parsed, this.today) > 0) {
        showToast('تاریخ تولد نمی‌تونه بعد از امروز باشه!', 'error');
        this.input.value = this.selected
          ? JalaliUtils.formatJalaliDMY(this.selected.jy, this.selected.jm, this.selected.jd)
          : '';
        return;
      }
      this.selected = parsed;
      this.viewYear = parsed.jy;
      this.viewMonth = parsed.jm;
      this.activeDay = parsed.jd;
      this.input.value = JalaliUtils.formatJalaliDMY(parsed.jy, parsed.jm, parsed.jd);
    });
  }

  open() {
    if (this.modalBackdrop) return;
    const popover = document.createElement('div');
    popover.className = 'p4s-popover';
    popover.innerHTML = `
      <div class="p4s-modal" dir="rtl" role="dialog" aria-label="تقویم چهارفصل تاریخ تولد">
        <canvas class="p4s-canvas"></canvas>
        <div class="p4s-content">
          <div class="p4s-header">
            <div class="p4s-nav-row">
              <button type="button" class="p4s-nav-btn" data-nav="prev-year" title="سال قبل">«</button>
              <button type="button" class="p4s-nav-btn" data-nav="prev-month" title="ماه قبل">‹</button>
              <div class="p4s-dual-selectors">
                <div class="p4s-selector-row">
                  <div id="jMonthSelect"></div>
                  <div id="jYearSelect"></div>
                </div>
                <div class="p4s-selector-row p4s-selector-row--greg" dir="ltr">
                  <div id="gMonthSelect"></div>
                  <div id="gYearSelect"></div>
                </div>
              </div>
              <button type="button" class="p4s-nav-btn" data-nav="next-month" title="ماه بعد">›</button>
              <button type="button" class="p4s-nav-btn" data-nav="next-year" title="سال بعد">»</button>
            </div>
            <div class="p4s-occasion-banner" id="p4s-occasion-banner"></div>
          </div>

          <div class="p4s-weekdays">
            ${JalaliUtils.JALALI_WEEKDAYS_SHORT.map((w) => `<span>${w}</span>`).join('')}
          </div>
          <div class="p4s-grid" id="p4s-grid"></div>

          <details class="p4s-test-panel">
            <summary>تست سریع ماه‌ها و مناسبت‌ها</summary>
            <div class="p4s-test-chips">
              ${Object.entries(MONTH_THEMES).map(([m, t]) => `<button type="button" class="p4s-test-btn" data-test-month="${m}">${t.name}</button>`).join('')}
              <button type="button" class="p4s-test-btn" data-test-date="1405/01/01">۱ فروردین</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/01/06">۶ فروردین (سکه)</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/01/10">۱۰ فروردین</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/01/13">سیزده‌به‌در</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/09/30">شب یلدا</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/11/29">سپندارمذگان</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/12/15">روز درختکاری</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/12/26">چهارشنبه‌سوری</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/10/11">سال نو میلادی</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/08/09">هالووین</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/12/17">روز زن</button>
              <button type="button" class="p4s-test-btn" data-test-date="1405/08/28">روز مرد</button>
            </div>
          </details>

          <div class="p4s-footer">
            <button type="button" class="btn btn--secondary p4s-today-btn">برو به امروز</button>
            <div class="p4s-footer__actions">
              <button type="button" class="eraser-btn p4s-clear-btn" aria-label="پاک کردن">
                ${DietIcons.broom({ animated: true })}
                <span class="eraser-btn__tooltip" role="tooltip">پاک کردن</span>
              </button>
              <button type="button" class="p4s-close-icon-btn p4s-close-btn" aria-label="بستن" title="بستن">✕</button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.container.appendChild(popover);
    this.modalBackdrop = popover;
    popover.addEventListener('click', (e) => e.stopPropagation());
    requestAnimationFrame(() => popover.setAttribute('data-visible', 'true'));

    const canvas = popover.querySelector('.p4s-canvas');
    this.engine = new SeasonalMotionEngine(canvas);
    this.engine.start();

    this._wireModalEvents();
    this._renderModal();
  }

  close() {
    if (!this.modalBackdrop) return;
    const popover = this.modalBackdrop;
    this.modalBackdrop = null;
    this.engine?.stop();
    this.engine = null;
    popover.removeAttribute('data-visible');
    window.setTimeout(() => popover.remove(), 170);
  }

  _wireModalEvents() {
    const b = this.modalBackdrop;
    b.querySelector('.p4s-close-btn').addEventListener('click', () => this.close());
    b.querySelector('.p4s-clear-btn').addEventListener('click', () => {
      this.selected = null;
      this.input.value = '';
      this.close();
    });
    b.querySelector('.p4s-today-btn').addEventListener('click', () => {
      this.viewYear = this.today.jy;
      this.viewMonth = this.today.jm;
      this.activeDay = this.today.jd;
      this.selected = { ...this.today };
      this.input.value = JalaliUtils.formatJalaliDMY(this.today.jy, this.today.jm, this.today.jd);
      this._renderModal();
    });

    const minYear = 1300;
    const maxYear = this.maxToday ? this.today.jy : this.today.jy + 10;

    b.querySelector('[data-nav="prev-month"]').addEventListener('click', () => {
      this.viewMonth -= 1;
      if (this.viewMonth < 1) {
        this.viewMonth = 12;
        this.viewYear = Math.max(minYear, this.viewYear - 1);
      }
      this._renderModal();
    });
    b.querySelector('[data-nav="next-month"]').addEventListener('click', () => {
      this.viewMonth += 1;
      if (this.viewMonth > 12) {
        this.viewMonth = 1;
        this.viewYear = Math.min(maxYear, this.viewYear + 1);
      }
      this._renderModal();
    });
    b.querySelector('[data-nav="prev-year"]').addEventListener('click', () => {
      this.viewYear = Math.max(minYear, this.viewYear - 1);
      this._renderModal();
    });
    b.querySelector('[data-nav="next-year"]').addEventListener('click', () => {
      this.viewYear = Math.min(maxYear, this.viewYear + 1);
      this._renderModal();
    });

    b.querySelectorAll('[data-test-month]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.viewMonth = Number(btn.dataset.testMonth);
        this.activeDay = 15;
        this._renderModal();
      });
    });

    b.querySelectorAll('[data-test-date]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parsed = JalaliUtils.parseJalaliDMY(btn.dataset.testDate);
        if (!parsed) return;
        this.viewYear = parsed.jy;
        this.viewMonth = parsed.jm;
        this.activeDay = parsed.jd;
        this._renderModal();
      });
    });
  }

  _renderModal() {
    if (!this.modalBackdrop) return;
    const modal = this.modalBackdrop.querySelector('.p4s-modal');
    const monthTheme = MONTH_THEMES[this.viewMonth] || MONTH_THEMES[1];
    const occasion = SpecialOccasions.detect(this.viewYear, this.viewMonth, this.activeDay);

    const activeBg = occasion?.palette?.bg || monthTheme.bg;
    const activeAccent = occasion?.palette?.accent || monthTheme.accent;
    const isDark = Boolean(occasion ? occasion.isDark : monthTheme.isDark);

    modal.style.background = activeBg;
    modal.style.setProperty('--p4s-accent', activeAccent);
    modal.classList.toggle('is-dark', isDark);

    this.engine?.setScene(monthTheme.motion, occasion?.key || null);

    const banner = modal.querySelector('#p4s-occasion-banner');
    banner.textContent = occasion
      ? occasion.label
      : `${monthTheme.name} · فصل ${monthTheme.season}`;

    this._renderDualSelectors(modal);
    this._renderGrid(modal);
  }

  _renderDualSelectors(modal) {
    const minJYear = 1300;
    const maxJYear = this.maxToday ? this.today.jy : this.today.jy + 10;

    mountSearchSelect(modal.querySelector('#jMonthSelect'), {
      name: 'p4s_j_month',
      compact: true,
      value: String(this.viewMonth),
      options: JalaliUtils.JALALI_MONTHS.map((m, idx) => ({ value: String(idx + 1), label: m })),
      onChange: (val) => {
        this.viewMonth = Number(val);
        this._renderModal();
      },
    });

    mountSearchSelect(modal.querySelector('#jYearSelect'), {
      name: 'p4s_j_year',
      compact: true,
      value: String(this.viewYear),
      options: Array.from({ length: maxJYear - minJYear + 1 }, (_, i) => {
        const y = maxJYear - i;
        return { value: String(y), label: JalaliUtils.toFaDigits(y) };
      }),
      onChange: (val) => {
        this.viewYear = Number(val);
        this._renderModal();
      },
    });

    const greg = JalaliUtils.toGregorian(this.viewYear, this.viewMonth, 15);
    const todayGreg = JalaliUtils.toGregorian(this.today.jy, this.today.jm, this.today.jd);
    const minGYear = 1921;
    const maxGYear = this.maxToday ? todayGreg.gy : todayGreg.gy + 10;

    mountSearchSelect(modal.querySelector('#gMonthSelect'), {
      name: 'p4s_g_month',
      compact: true,
      value: String(greg.gm),
      options: JalaliUtils.GREGORIAN_MONTHS.map((m, idx) => ({ value: String(idx + 1), label: m })),
      onChange: (val) => {
        const j = JalaliUtils.toJalaali(greg.gy, Number(val), 15);
        this.viewYear = Math.min(maxJYear, Math.max(minJYear, j.jy));
        this.viewMonth = j.jm;
        this._renderModal();
      },
    });

    mountSearchSelect(modal.querySelector('#gYearSelect'), {
      name: 'p4s_g_year',
      compact: true,
      value: String(greg.gy),
      options: Array.from({ length: maxGYear - minGYear + 1 }, (_, i) => {
        const y = maxGYear - i;
        return { value: String(y), label: String(y) };
      }),
      onChange: (val) => {
        const j = JalaliUtils.toJalaali(Number(val), greg.gm, 15);
        this.viewYear = Math.min(maxJYear, Math.max(minJYear, j.jy));
        this.viewMonth = j.jm;
        this._renderModal();
      },
    });
  }

  _renderGrid(modal) {
    const grid = modal.querySelector('#p4s-grid');
    const daysInMonth = JalaliUtils.jalaaliMonthLength(this.viewYear, this.viewMonth);
    const startOffset = JalaliUtils.getJalaliWeekdayIndex(this.viewYear, this.viewMonth, 1);

    const cells = [];
    for (let i = 0; i < startOffset; i += 1) {
      cells.push('<span class="p4s-empty"></span>');
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const candidate = { jy: this.viewYear, jm: this.viewMonth, jd: day };
      const isFuture = this.maxToday && JalaliUtils.compareJalali(candidate, this.today) > 0;
      const isToday = JalaliUtils.compareJalali(candidate, this.today) === 0;
      const isSelected = this.selected && JalaliUtils.compareJalali(candidate, this.selected) === 0;
      const hasDot = SpecialOccasions.hasDot(this.viewYear, this.viewMonth, day);
      const { gd } = JalaliUtils.toGregorian(this.viewYear, this.viewMonth, day);

      cells.push(`
        <button
          type="button"
          class="p4s-day ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''}"
          data-day="${day}"
          ${isFuture ? 'disabled' : ''}
        >
          <span class="p4s-day-num">${JalaliUtils.toFaDigits(day)}</span>
          <span class="cal-greg-num">${gd}</span>
          ${hasDot ? '<span class="cal-occasion-dot" aria-hidden="true"></span>' : ''}
        </button>
      `);
    }

    while (cells.length < 42) {
      cells.push('<span class="p4s-empty"></span>');
    }

    grid.innerHTML = cells.join('');
    grid.querySelectorAll('.p4s-day').forEach((btn) => {
      btn.addEventListener('click', () => {
        const day = Number(btn.dataset.day);
        this.activeDay = day;
        this.selected = { jy: this.viewYear, jm: this.viewMonth, jd: day };
        this.input.value = JalaliUtils.formatJalaliDMY(this.viewYear, this.viewMonth, day);
        this._renderModal();
      });
    });
  }
}

export function mountPersianFourSeasonsCalendar(container, options) {
  return new PersianCalendarComponent(container, options);
}
