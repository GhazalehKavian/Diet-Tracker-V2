import { JalaliUtils } from '../../../utils/jalali.js';
import { DietIcons } from '../diet-icons.js';
import { showToast } from '../app-toast.js';
import { MONTH_THEMES, SpecialOccasions, getChaharshanbeSuriDay } from './calendar-themes.js';
import { SeasonalMotionEngine } from './seasonal-motion-engine.js';

const G_MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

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
    this.popover = null;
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
      if (this.popover) this.close();
      else this.open();
    });

    document.addEventListener('click', (e) => {
      if (this.popover && !this.container.contains(e.target)) {
        this.close();
      }
    });

    this.container.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.popover) this.close();
    });

    this.input.addEventListener('blur', () => {
      const raw = this.input.value.trim();
      if (!raw) {
        this.selected = null;
        return;
      }
      const parsed = JalaliUtils.parseJalaliDMY(raw);
      if (!parsed) {
        showToast('فرمت تاریخ باید به شکل روز/ماه/سال باشه', 'error');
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
      this.input.value = JalaliUtils.formatJalaliDMY(parsed.jy, parsed.jm, parsed.jd);
    });
  }

  open() {
    if (this.popover) return;
    const popover = document.createElement('div');
    popover.className = 'p4s-popover';
    popover.innerHTML = `
      <div id="calendarCard" class="calendar-card" dir="rtl" role="dialog" aria-label="تقویم شمسی چهارفصل">
        <canvas id="seasonCanvas"></canvas>

        <div class="calendar-content">
          <!-- هدر و انتخابگر دوگانه -->
          <div class="cal-glass-bar cal-header-bar">
            <div class="cal-meta-row">
              <div class="cal-meta-title">
                <span id="themeBadgeDot" class="cal-theme-dot"></span>
                <span id="themeTitleText" class="cal-theme-title">فروردین • شکوفه‌های بهاری</span>
              </div>
              <span id="selectedDateSummary" class="cal-date-summary"></span>
            </div>

            <!-- ردیف بالا: ناوبری و انتخابگر شمسی -->
            <div class="cal-nav-row">
              <div class="cal-nav-group">
                <button id="prevYearBtn" type="button" class="cal-nav-btn" title="سال قبل">«</button>
                <button id="prevMonthBtn" type="button" class="cal-nav-btn" title="ماه قبل">‹</button>
              </div>

              <div class="cal-select-group">
                <select id="jMonthSelect" class="cal-select cal-select--month" aria-label="ماه شمسی"></select>
                <select id="jYearSelect" class="cal-select cal-select--year" aria-label="سال شمسی"></select>
              </div>

              <div class="cal-nav-group">
                <button id="nextMonthBtn" type="button" class="cal-nav-btn" title="ماه بعد">›</button>
                <button id="nextYearBtn" type="button" class="cal-nav-btn" title="سال بعد">»</button>
              </div>
            </div>

            <!-- ردیف پایین: انتخابگر میلادی بدون لیبل اضافه -->
            <div class="cal-select-group cal-select-group--greg">
              <select id="gMonthSelect" class="cal-select cal-select--month" aria-label="ماه میلادی"></select>
              <select id="gYearSelect" class="cal-select cal-select--year" aria-label="سال میلادی"></select>
            </div>
          </div>

          <!-- بنر مناسبت ویژه -->
          <div id="occasionBanner" class="cal-glass-bar cal-occasion-banner is-hidden">
            <span id="occasionIconBox" class="cal-occasion-icon"></span>
            <div class="cal-occasion-info">
              <div id="occasionTitle" class="cal-occasion-title"></div>
              <div id="occasionDesc" class="cal-occasion-desc"></div>
            </div>
          </div>

          <!-- نام روزهای هفته -->
          <div class="cal-weekdays">
            <div>ش</div>
            <div>ی</div>
            <div>د</div>
            <div>س</div>
            <div>چ</div>
            <div>پ</div>
            <div class="cal-weekday-friday">ج</div>
          </div>

          <!-- شبکه روزها -->
          <div id="calendarGrid" class="cal-grid"></div>

          <!-- پنل تست سریع -->
          <details class="cal-test-details">
            <summary>تست سریع ماه‌ها و مناسبت‌ها</summary>
            <div class="cal-test-sections">
              <div id="monthTestButtons" class="cal-test-grid"></div>
              <div id="occasionTestButtons" class="cal-test-grid"></div>
              <div id="nowruzTestButtons" class="cal-test-grid cal-test-grid--nowruz"></div>
            </div>
          </details>

          <!-- فوتر -->
          <div class="cal-footer">
            <button id="todayBtn" type="button" class="cal-today-btn">برو به امروز</button>
            <div class="cal-footer-actions">
              <button id="clearCalBtn" type="button" class="eraser-btn cal-clear-btn" aria-label="پاک کردن">
                ${DietIcons.broom({ animated: true })}
                <span class="eraser-btn__tooltip" role="tooltip">پاک کردن</span>
              </button>
              <button id="closeCalBtn" type="button" class="cal-close-btn" aria-label="بستن" title="بستن">✕</button>
            </div>
          </div>
        </div>
      </div>
    `;

    this.container.appendChild(popover);
    this.popover = popover;
    this.card = popover.querySelector('#calendarCard');
    this.canvas = popover.querySelector('#seasonCanvas');

    this.jMonthSelect = popover.querySelector('#jMonthSelect');
    this.jYearSelect = popover.querySelector('#jYearSelect');
    this.gMonthSelect = popover.querySelector('#gMonthSelect');
    this.gYearSelect = popover.querySelector('#gYearSelect');

    this.prevYearBtn = popover.querySelector('#prevYearBtn');
    this.prevMonthBtn = popover.querySelector('#prevMonthBtn');
    this.nextMonthBtn = popover.querySelector('#nextMonthBtn');
    this.nextYearBtn = popover.querySelector('#nextYearBtn');

    this.grid = popover.querySelector('#calendarGrid');
    this.themeTitleText = popover.querySelector('#themeTitleText');
    this.selectedDateSummary = popover.querySelector('#selectedDateSummary');

    this.occasionBanner = popover.querySelector('#occasionBanner');
    this.occasionIconBox = popover.querySelector('#occasionIconBox');
    this.occasionTitle = popover.querySelector('#occasionTitle');
    this.occasionDesc = popover.querySelector('#occasionDesc');

    this.todayBtn = popover.querySelector('#todayBtn');
    this.clearCalBtn = popover.querySelector('#clearCalBtn');
    this.closeCalBtn = popover.querySelector('#closeCalBtn');

    popover.addEventListener('click', (e) => e.stopPropagation());

    this.engine = new SeasonalMotionEngine(this.canvas);
    this._populateSelects();
    this._buildTestPanel();
    this._bindModalEvents();
    this._render();

    requestAnimationFrame(() => {
      if (this.popover) {
        this.popover.setAttribute('data-visible', 'true');
        this.engine?.resize();
      }
    });
  }

  close() {
    if (!this.popover) return;
    this.engine?.stop();
    this.engine = null;
    this.popover.remove();
    this.popover = null;
  }

  _populateSelects() {
    this.jMonthSelect.innerHTML = JalaliUtils.JALALI_MONTHS
      .map((m, i) => `<option value="${i + 1}">${m}</option>`)
      .join('');

    const maxJYear = this.maxToday ? this.today.jy : 1450;
    let jYearsHtml = '';
    for (let y = 1300; y <= maxJYear; y += 1) {
      jYearsHtml += `<option value="${y}">${JalaliUtils.toFaDigits(y)}</option>`;
    }
    this.jYearSelect.innerHTML = jYearsHtml;

    this.gMonthSelect.innerHTML = JalaliUtils.GREGORIAN_MONTHS
      .map((m, i) => `<option value="${i + 1}">${m}</option>`)
      .join('');

    const maxGYear = this.maxToday ? new Date().getFullYear() : 2071;
    let gYearsHtml = '';
    for (let y = 1921; y <= maxGYear; y += 1) {
      gYearsHtml += `<option value="${y}">${y}</option>`;
    }
    this.gYearSelect.innerHTML = gYearsHtml;
  }

  _bindModalEvents() {
    this.closeCalBtn.addEventListener('click', () => this.close());

    this.clearCalBtn.addEventListener('click', () => {
      this.selected = null;
      this.input.value = '';
      this.viewYear = this.today.jy;
      this.viewMonth = this.today.jm;
      this._render();
    });

    this.todayBtn.addEventListener('click', () => {
      this.selected = { ...this.today };
      this.viewYear = this.today.jy;
      this.viewMonth = this.today.jm;
      this.input.value = JalaliUtils.formatJalaliDMY(this.today.jy, this.today.jm, this.today.jd);
      this._render();
    });

    this.prevMonthBtn.addEventListener('click', () => this._shiftMonth(-1));
    this.nextMonthBtn.addEventListener('click', () => this._shiftMonth(1));
    this.prevYearBtn.addEventListener('click', () => this._shiftYear(-1));
    this.nextYearBtn.addEventListener('click', () => this._shiftYear(1));

    this.jMonthSelect.addEventListener('change', (e) => {
      this.viewMonth = Number(e.target.value);
      this._render();
    });

    this.jYearSelect.addEventListener('change', (e) => {
      this.viewYear = Number(e.target.value);
      this._render();
    });

    this.gMonthSelect.addEventListener('change', () => this._jumpFromGregorianSelect());
    this.gYearSelect.addEventListener('change', () => this._jumpFromGregorianSelect());
  }

  _jumpFromGregorianSelect() {
    const gm = Number(this.gMonthSelect.value);
    const gy = Number(this.gYearSelect.value);
    const j = JalaliUtils.toJalaali(gy, gm, 15);
    this.viewYear = j.jy;
    this.viewMonth = j.jm;
    this._render();
  }

  _shiftMonth(delta) {
    this.viewMonth += delta;
    if (this.viewMonth > 12) {
      this.viewMonth = 1;
      this.viewYear += 1;
    } else if (this.viewMonth < 1) {
      this.viewMonth = 12;
      this.viewYear -= 1;
    }
    this._render();
  }

  _shiftYear(delta) {
    const maxY = this.maxToday ? this.today.jy : 1450;
    this.viewYear = Math.min(maxY, Math.max(1300, this.viewYear + delta));
    this._render();
  }

  _jumpToJalali(jy, jm, jd) {
    this.selected = { jy, jm, jd };
    this.viewYear = jy;
    this.viewMonth = jm;
    this._render();
  }

  _jumpToGregorian(gy, gm, gd) {
    const j = JalaliUtils.toJalaali(gy, gm, gd);
    this._jumpToJalali(j.jy, j.jm, j.jd);
  }

  _applyTheme(themeObj) {
    const r = this.card.style;
    r.setProperty('--cal-bg-1', themeObj.bg1);
    r.setProperty('--cal-bg-2', themeObj.bg2);
    r.setProperty('--cal-surface', themeObj.surface);
    r.setProperty('--cal-surface-strong', themeObj.surfaceStrong);
    r.setProperty('--cal-border', themeObj.border);
    r.setProperty('--cal-accent', themeObj.accent);
    r.setProperty('--cal-accent-2', themeObj.accent2);
    r.setProperty('--cal-text', themeObj.text);
    r.setProperty('--cal-muted', themeObj.muted);
    r.setProperty('--cal-greg', themeObj.greg);
    r.setProperty('--cal-today-ring', themeObj.todayRing);
    r.setProperty('--cal-selected-bg', themeObj.selectedBg);
    r.setProperty('--cal-selected-text', themeObj.selectedText);
    this.card.classList.toggle('is-dark', Boolean(themeObj.isDark));
  }

  _render() {
    if (!this.popover) return;
    const baseTheme = MONTH_THEMES[this.viewMonth];
    const selectedInView = Boolean(
      this.selected && this.selected.jy === this.viewYear && this.selected.jm === this.viewMonth
    );
    const activeTarget = selectedInView ? this.selected : { jy: this.viewYear, jm: this.viewMonth, jd: 15 };
    const occasion = selectedInView
      ? SpecialOccasions.detect(activeTarget.jy, activeTarget.jm, activeTarget.jd)
      : null;
    const activeTheme = occasion ? { ...baseTheme, ...occasion.themeOverride } : baseTheme;

    this._applyTheme(activeTheme);
    this.engine.setEffect(
      occasion ? occasion.effect : baseTheme.effect,
      occasion ? occasion.subItem || null : null
    );

    this.jMonthSelect.value = String(this.viewMonth);
    this.jYearSelect.value = String(this.viewYear);
    const midGreg = JalaliUtils.toGregorian(this.viewYear, this.viewMonth, 15);
    this.gMonthSelect.value = String(midGreg.gm);
    this.gYearSelect.value = String(midGreg.gy);

    const selG = JalaliUtils.toGregorian(activeTarget.jy, activeTarget.jm, activeTarget.jd);
    this.themeTitleText.textContent = occasion
      ? occasion.title
      : `${baseTheme.name} • ${baseTheme.effectLabel}`;
    this.selectedDateSummary.textContent = this.selected
      ? `${JalaliUtils.toFaDigits(this.selected.jd)} ${JalaliUtils.JALALI_MONTHS[this.selected.jm - 1]} ${JalaliUtils.toFaDigits(this.selected.jy)}`
      : '';

    if (occasion) {
      this.occasionBanner.classList.remove('is-hidden');
      this.occasionIconBox.innerHTML = occasion.iconHtml
        ? occasion.iconHtml
        : `<span class="cal-occasion-emoji">${occasion.emoji}</span>`;
      this.occasionTitle.textContent = occasion.title;
      this.occasionDesc.textContent = `${occasion.desc} (${selG.gd} ${G_MONTHS_SHORT[selG.gm - 1]} ${selG.gy})`;
    } else {
      this.occasionBanner.classList.add('is-hidden');
    }

    const monthLen = JalaliUtils.jalaaliMonthLength(this.viewYear, this.viewMonth);
    const firstWeekday = JalaliUtils.getJalaliWeekdayIndex(this.viewYear, this.viewMonth, 1);

    let html = '';
    for (let i = 0; i < firstWeekday; i += 1) {
      html += '<div class="cal-day-cell is-other-month"></div>';
    }

    for (let d = 1; d <= monthLen; d += 1) {
      const weekday = (firstWeekday + d - 1) % 7;
      const isFriday = weekday === 6;
      const cellDate = { jy: this.viewYear, jm: this.viewMonth, jd: d };
      const isToday = JalaliUtils.compareJalali(cellDate, this.today) === 0;
      const isSelected = Boolean(this.selected && JalaliUtils.compareJalali(cellDate, this.selected) === 0);
      const isFuture = this.maxToday && JalaliUtils.compareJalali(cellDate, this.today) > 0;
      const g = JalaliUtils.toGregorian(this.viewYear, this.viewMonth, d);
      const occ = SpecialOccasions.detect(this.viewYear, this.viewMonth, d);

      const classes = [
        'cal-day-cell',
        isFriday ? 'is-friday' : '',
        isToday ? 'is-today' : '',
        isSelected ? 'is-selected' : '',
      ].filter(Boolean).join(' ');

      html += `
        <button type="button" class="${classes}" data-day="${d}" ${isFuture ? 'disabled' : ''}>
          ${occ ? `<span class="cal-occasion-dot" title="${occ.title}"></span>` : ''}
          <span class="cal-jalali-num">${JalaliUtils.toFaDigits(d)}</span>
          <span class="cal-greg-num">${g.gd}</span>
        </button>
      `;
    }

    this.grid.innerHTML = html;

    this.grid.querySelectorAll('button[data-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = Number(btn.getAttribute('data-day'));
        this.selected = { jy: this.viewYear, jm: this.viewMonth, jd: d };
        this.input.value = JalaliUtils.formatJalaliDMY(this.viewYear, this.viewMonth, d);
        this._render();
      });
    });

    setTimeout(() => this.engine?.resize(), 10);
  }

  _buildTestPanel() {
    const monthBox = this.popover.querySelector('#monthTestButtons');
    monthBox.innerHTML = JalaliUtils.JALALI_MONTHS.map((name, idx) => {
      const m = idx + 1;
      const th = MONTH_THEMES[m];
      return `
        <button type="button" data-month="${m}" class="cal-test-chip">
          <span class="cal-test-dot" style="background:${th.accent}"></span>
          <span>${name}</span>
        </button>
      `;
    }).join('');

    monthBox.querySelectorAll('button[data-month]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = Number(btn.getAttribute('data-month'));
        this._jumpToJalali(this.viewYear, m, 15);
      });
    });

    const occasionsList = [
      { label: '🍉 شب یلدا', fn: () => this._jumpToJalali(1405, 9, 30) },
      { label: '🎆 سال نو میلادی', fn: () => this._jumpToGregorian(2027, 1, 1) },
      { label: '🎃 هالووین', fn: () => this._jumpToGregorian(2026, 10, 31) },
      { label: '🔥 چهارشنبه‌سوری', fn: () => this._jumpToJalali(1405, 12, getChaharshanbeSuriDay(1405)) },
      { label: '🌳 روز درختکاری', fn: () => this._jumpToJalali(1405, 12, 15) },
      { label: '💐 روز جهانی زن', fn: () => this._jumpToGregorian(2026, 3, 8) },
      { label: '🎁 روز جهانی مرد', fn: () => this._jumpToGregorian(2026, 11, 19) },
      { label: '💖 سپندارمذگان (۵ اسفند)', fn: () => this._jumpToJalali(1405, 12, 5) },
      { label: '🕯️ ۱۸ دی', fn: () => this._jumpToJalali(1405, 10, 18) },
      { label: '🕯️ ۱۹ دی', fn: () => this._jumpToJalali(1405, 10, 19) },
      { label: '🌿 سیزده‌بدر', fn: () => this._jumpToJalali(1405, 1, 13) },
    ];

    const occBox = this.popover.querySelector('#occasionTestButtons');
    occBox.innerHTML = occasionsList
      .map((o, i) => `<button type="button" data-occ="${i}" class="cal-test-chip">${o.label}</button>`)
      .join('');

    occBox.querySelectorAll('button[data-occ]').forEach((btn) => {
      btn.addEventListener('click', () => {
        occasionsList[Number(btn.getAttribute('data-occ'))].fn();
      });
    });

    const nowruzBox = this.popover.querySelector('#nowruzTestButtons');
    const nrDays = [1, 2, 3, 4, 13];
    nowruzBox.innerHTML = nrDays.map((d) => {
      const emoji = d === 13 ? '🌿' : SpecialOccasions.haftSinItems[d].emoji;
      return `<button type="button" data-nr="${d}" class="cal-test-chip cal-test-chip--nr">${emoji} ${JalaliUtils.toFaDigits(d)}</button>`;
    }).join('');
    nowruzBox.querySelectorAll('button[data-nr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._jumpToJalali(1405, 1, Number(btn.getAttribute('data-nr')));
      });
    });
  }
}

export function mountPersianFourSeasonsCalendar(container, options) {
  return new PersianCalendarComponent(container, options);
}
