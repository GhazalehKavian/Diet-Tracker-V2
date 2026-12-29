import { normalizeDigits } from '../../utils/jalali.js';

/**
 * Reusable Searchable Dropdown component for fields with more than 2 options.
 * Keeps a hidden input synced so standard FormData(form) works seamlessly.
 */
export function mountSearchSelect(
  container,
  { name, options, value = '', placeholder = 'انتخاب کن...', compact = false, onChange = null }
) {
  let selectedValue = value;
  let isOpen = false;
  let query = '';

  const selectedOption = () => options.find((opt) => opt.value === selectedValue);

  container.classList.add('search-select');
  if (compact) container.classList.add('search-select--compact');
  container.innerHTML = `
    <input type="hidden" name="${name}" value="${selectedValue}" />
    <button type="button" class="search-select__trigger" aria-haspopup="listbox" aria-expanded="false">
      <span class="search-select__label">${selectedOption()?.label || placeholder}</span>
      <span class="search-select__arrow" aria-hidden="true">▾</span>
    </button>
    <div class="search-select__panel" hidden>
      <input type="search" class="input search-select__search" dir="rtl" placeholder="جستجو در گزینه‌ها..." />
      <ul class="search-select__list" role="listbox"></ul>
    </div>
  `;

  const hiddenInput = container.querySelector(`input[name="${name}"]`);
  const trigger = container.querySelector('.search-select__trigger');
  const labelEl = container.querySelector('.search-select__label');
  const panel = container.querySelector('.search-select__panel');
  const searchInput = container.querySelector('.search-select__search');
  const listEl = container.querySelector('.search-select__list');

  function renderOptions() {
    const q = normalizeDigits(query).trim().toLowerCase();
    const filtered = q
      ? options.filter((opt) => normalizeDigits(opt.label).toLowerCase().includes(q))
      : options;

    if (filtered.length === 0) {
      listEl.innerHTML = '<li class="search-select__empty">موردی پیدا نشد</li>';
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (opt) => `
        <li
          class="search-select__option ${opt.value === selectedValue ? 'is-selected' : ''}"
          role="option"
          aria-selected="${opt.value === selectedValue}"
          data-value="${opt.value}"
        >
          ${opt.label}
        </li>
      `
      )
      .join('');

    listEl.querySelectorAll('.search-select__option').forEach((item) => {
      item.addEventListener('click', (ev) => {
        ev.stopPropagation();
        selectedValue = item.dataset.value;
        hiddenInput.value = selectedValue;
        labelEl.textContent = selectedOption()?.label || placeholder;
        close();
        if (typeof onChange === 'function') onChange(selectedValue);
      });
    });
  }

  function open() {
    isOpen = true;
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => panel.setAttribute('data-open', 'true'));
    query = '';
    searchInput.value = '';
    renderOptions();
    searchInput.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    panel.removeAttribute('data-open');
    trigger.setAttribute('aria-expanded', 'false');
    window.setTimeout(() => {
      if (!isOpen) panel.hidden = true;
    }, 160);
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isOpen) close();
    else open();
  });
  panel.addEventListener('click', (e) => e.stopPropagation());
  searchInput.addEventListener('input', (e) => {
    query = e.target.value;
    renderOptions();
  });

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) close();
  });

  container.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
