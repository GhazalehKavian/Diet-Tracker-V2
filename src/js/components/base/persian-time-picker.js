import { normalizeDigits, toPersianDigits } from '../../utils/jalali.js';
import { DietIcons } from './diet-icons.js';
import { showToast } from './app-toast.js';

function parseTimeValue(raw) {
  const clean = normalizeDigits(raw).trim();
  const match = clean.match(/^(\d{1,2}):(\d{1,2})$/);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  return { h, m };
}

/**
 * Reusable 24-hour Persian Time Stepper Component (00-23 hours, 00-59 minutes).
 */
export function mountPersianTimePicker(container, { name, id = '', value = '', placeholder = '--:--' }) {
  const initial = parseTimeValue(value);
  let hour = initial ? initial.h : 8;
  let minute = initial ? initial.m : 0;
  let isOpen = false;

  const pad2 = (n) => String(n).padStart(2, '0');
  const formatStandard = (h, m) => `${pad2(h)}:${pad2(m)}`;
  const formatDisplay = (h, m) => toPersianDigits(formatStandard(h, m));

  container.classList.add('ptime');
  container.innerHTML = `
    <input type="hidden" name="${name}" ${id ? `id="${id}"` : ''} value="${initial ? formatStandard(hour, minute) : ''}" />
    <div class="jdate__input-wrap">
      <input
        type="text"
        class="input jdate__input ptime__input"
        dir="ltr"
        inputmode="numeric"
        value="${initial ? formatDisplay(hour, minute) : ''}"
        placeholder="${toPersianDigits(placeholder)}"
        autocomplete="off"
      />
      <button type="button" class="jdate__trigger" aria-label="انتخاب ساعت">${DietIcons.clock({ animated: false })}</button>
    </div>
    <div class="ptime__popover" hidden>
      <div class="ptime__steppers" dir="ltr">
        <div class="ptime__unit">
          <span class="ptime__col-title">ساعت</span>
          <button type="button" class="ptime__step-btn" data-step="hour-up" aria-label="افزایش ساعت">▲</button>
          <input type="text" class="input ptime__num-input" data-num="hour" inputmode="numeric" maxlength="2" aria-label="ساعت" />
          <button type="button" class="ptime__step-btn" data-step="hour-down" aria-label="کاهش ساعت">▼</button>
        </div>
        <span class="ptime__colon">:</span>
        <div class="ptime__unit">
          <span class="ptime__col-title">دقیقه</span>
          <button type="button" class="ptime__step-btn" data-step="min-up" aria-label="افزایش دقیقه">▲</button>
          <input type="text" class="input ptime__num-input" data-num="minute" inputmode="numeric" maxlength="2" aria-label="دقیقه" />
          <button type="button" class="ptime__step-btn" data-step="min-down" aria-label="کاهش دقیقه">▼</button>
        </div>
      </div>
      <div class="jdate__footer">
        <button type="button" class="eraser-btn jdate__clear-btn" aria-label="پاک کردن">
          ${DietIcons.eraser()}
          <span class="eraser-btn__tooltip" role="tooltip">پاک کردن</span>
        </button>
        <button type="button" class="btn btn--primary jdate__today-btn ptime__confirm-btn">تایید</button>
      </div>
    </div>
  `;

  const hiddenInput = container.querySelector('input[type="hidden"]');
  const displayInput = container.querySelector('.ptime__input');
  const trigger = container.querySelector('.jdate__trigger');
  const popover = container.querySelector('.ptime__popover');
  const hourInput = container.querySelector('[data-num="hour"]');
  const minuteInput = container.querySelector('[data-num="minute"]');

  function syncStepperUI() {
    hourInput.value = toPersianDigits(pad2(hour));
    minuteInput.value = toPersianDigits(pad2(minute));
  }

  function commitValue() {
    hiddenInput.value = formatStandard(hour, minute);
    displayInput.value = formatDisplay(hour, minute);
    syncStepperUI();
  }

  function open() {
    isOpen = true;
    popover.hidden = false;
    requestAnimationFrame(() => popover.setAttribute('data-open', 'true'));
    syncStepperUI();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    popover.removeAttribute('data-open');
    window.setTimeout(() => {
      if (!isOpen) popover.hidden = true;
    }, 160);
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isOpen) close();
    else open();
  });

  container.querySelector('[data-step="hour-up"]').addEventListener('click', () => {
    hour = (hour + 1) % 24;
    commitValue();
  });
  container.querySelector('[data-step="hour-down"]').addEventListener('click', () => {
    hour = (hour + 23) % 24;
    commitValue();
  });
  container.querySelector('[data-step="min-up"]').addEventListener('click', () => {
    minute = (minute + 1) % 60;
    commitValue();
  });
  container.querySelector('[data-step="min-down"]').addEventListener('click', () => {
    minute = (minute + 59) % 60;
    commitValue();
  });

  hourInput.addEventListener('blur', () => {
    const val = Number(normalizeDigits(hourInput.value));
    if (!Number.isNaN(val) && val >= 0 && val <= 23) {
      hour = Math.floor(val);
      commitValue();
    } else {
      syncStepperUI();
    }
  });

  minuteInput.addEventListener('blur', () => {
    const val = Number(normalizeDigits(minuteInput.value));
    if (!Number.isNaN(val) && val >= 0 && val <= 59) {
      minute = Math.floor(val);
      commitValue();
    } else {
      syncStepperUI();
    }
  });

  displayInput.addEventListener('blur', () => {
    const raw = displayInput.value.trim();
    if (!raw) {
      hiddenInput.value = '';
      return;
    }
    const parsed = parseTimeValue(raw);
    if (!parsed) {
      showToast('ساعت رو به شکل ۲۴ ساعته بنویس (نمونه: ۰۷:۳۰ یا 17:30)', 'error');
      displayInput.value = hiddenInput.value ? toPersianDigits(hiddenInput.value) : '';
      return;
    }
    hour = parsed.h;
    minute = parsed.m;
    commitValue();
  });

  container.querySelector('.jdate__clear-btn').addEventListener('click', () => {
    hiddenInput.value = '';
    displayInput.value = '';
    close();
  });

  container.querySelector('.ptime__confirm-btn').addEventListener('click', () => {
    commitValue();
    close();
  });

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) close();
  });

  container.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
