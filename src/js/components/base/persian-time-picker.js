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
  return {
    h: String(h).padStart(2, '0'),
    m: String(m).padStart(2, '0'),
  };
}

/**
 * Reusable 24-hour Persian Time Picker displaying Persian digits (e.g. ۰۷:۰۰).
 */
export function mountPersianTimePicker(container, { name, id = '', value = '', placeholder = '--:--' }) {
  const initial = parseTimeValue(value);
  let selectedHour = initial ? initial.h : '08';
  let selectedMinute = initial ? initial.m : '00';
  let isOpen = false;

  const formatStandard = (h, m) => `${h}:${m}`;
  const formatDisplay = (h, m) => toPersianDigits(`${h}:${m}`);

  container.classList.add('ptime');
  container.innerHTML = `
    <input type="hidden" name="${name}" ${id ? `id="${id}"` : ''} value="${initial ? formatStandard(initial.h, initial.m) : ''}" />
    <div class="jdate__input-wrap">
      <input
        type="text"
        class="input jdate__input ptime__input"
        dir="ltr"
        inputmode="numeric"
        value="${initial ? formatDisplay(initial.h, initial.m) : ''}"
        placeholder="${toPersianDigits(placeholder)}"
        autocomplete="off"
      />
      <button type="button" class="jdate__trigger" aria-label="انتخاب ساعت">${DietIcons.clock()}</button>
    </div>
    <div class="ptime__popover" hidden>
      <div class="ptime__cols">
        <div class="ptime__col">
          <span class="ptime__col-title">ساعت</span>
          <div class="ptime__list" data-part="hour"></div>
        </div>
        <div class="ptime__col">
          <span class="ptime__col-title">دقیقه</span>
          <div class="ptime__list" data-part="minute"></div>
        </div>
      </div>
      <div class="jdate__footer">
        <button type="button" class="btn btn--secondary jdate__clear-btn">پاک کردن</button>
        <button type="button" class="btn btn--primary jdate__today-btn ptime__confirm-btn">تایید</button>
      </div>
    </div>
  `;

  const hiddenInput = container.querySelector(`input[type="hidden"]`);
  const displayInput = container.querySelector('.ptime__input');
  const trigger = container.querySelector('.jdate__trigger');
  const popover = container.querySelector('.ptime__popover');
  const hourList = container.querySelector('[data-part="hour"]');
  const minuteList = container.querySelector('[data-part="minute"]');

  function syncValue(h, m) {
    selectedHour = h;
    selectedMinute = m;
    hiddenInput.value = formatStandard(h, m);
    displayInput.value = formatDisplay(h, m);
  }

  function renderLists() {
    hourList.innerHTML = Array.from({ length: 24 }, (_, idx) => {
      const h = String(idx).padStart(2, '0');
      return `<button type="button" class="ptime__item ${h === selectedHour ? 'is-selected' : ''}" data-hour="${h}">${toPersianDigits(h)}</button>`;
    }).join('');

    const minutes = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];
    if (!minutes.includes(selectedMinute)) {
      minutes.push(selectedMinute);
      minutes.sort();
    }

    minuteList.innerHTML = minutes
      .map(
        (m) => `<button type="button" class="ptime__item ${m === selectedMinute ? 'is-selected' : ''}" data-minute="${m}">${toPersianDigits(m)}</button>`
      )
      .join('');

    hourList.querySelectorAll('[data-hour]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncValue(btn.dataset.hour, selectedMinute);
        renderLists();
      });
    });

    minuteList.querySelectorAll('[data-minute]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncValue(selectedHour, btn.dataset.minute);
        renderLists();
      });
    });
  }

  function open() {
    isOpen = true;
    popover.hidden = false;
    requestAnimationFrame(() => popover.setAttribute('data-open', 'true'));
    renderLists();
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
    syncValue(parsed.h, parsed.m);
  });

  container.querySelector('.jdate__clear-btn').addEventListener('click', () => {
    hiddenInput.value = '';
    displayInput.value = '';
    close();
  });

  container.querySelector('.ptime__confirm-btn').addEventListener('click', () => {
    syncValue(selectedHour, selectedMinute);
    close();
  });

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) close();
  });

  container.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
