import { AuthService } from '../../services/auth-service.js';
import { storage } from '../../storage/indexeddb-adapter.js';
import { showToast } from '../base/app-toast.js';
import { mountSearchSelect } from '../base/search-select.js';
import { mountJalaliDatePicker } from '../base/jalali-date-picker.js';
import { mountPersianFourSeasonsCalendar } from '../base/persian-four-seasons/persian-four-seasons-calendar.js';
import { mountPersianTimePicker } from '../base/persian-time-picker.js';
import { DietIcons } from '../base/diet-icons.js';
import { toPersianDigits } from '../../utils/jalali.js';

const WEEKDAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
const DIET_GOAL_OPTIONS = [
  { value: 'healthy_lifestyle', label: 'رصد رژیم غذایی عادی و سبک زندگی سالم' },
  { value: 'weight_loss', label: 'کاهش وزن' },
  { value: 'weight_gain', label: 'افزایش وزن' },
  { value: 'fitness', label: 'تناسب اندام و ورزش' },
];

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Renders the authenticated user's profile, preferences, eating window, and workout scheduler.
 * @param {HTMLElement} container
 * @param {object} session
 * @param {() => void} onSignedOut
 */
export async function renderProfileView(container, session, onSignedOut) {
  const [profile, preferences, storageMode, pendingSync] = await Promise.all([
    AuthService.getMyProfile(),
    AuthService.getMyPreferences(),
    storage.getMode(),
    storage.getPendingSyncCount(),
  ]);

  const routine = preferences?.dailyRoutine || {};
  const state = {
    likes: [...(preferences?.likes || [])],
    dislikes: [...(preferences?.dislikes || [])],
    allergies: [...(preferences?.allergies || [])],
    medications: [...(preferences?.medications || [])],
    workoutSchedules: Array.isArray(routine.workoutSchedules) ? [...routine.workoutSchedules] : [],
    selectedDays: new Set(),
  };

  container.innerHTML = `
    <div class="profile-shell">
      <nav class="profile-nav" aria-label="دسترسی سریع بخش‌های پروفایل">
        <button type="button" class="profile-nav__item is-active" data-target="card-personal">
          <span class="profile-nav__num">۱</span>
          <span>پروفایل و اطلاعات شخصی</span>
        </button>
        <button type="button" class="profile-nav__item" data-target="card-preferences">
          <span class="profile-nav__num">۲</span>
          <span>علایق، حساسیت‌ها و داروها</span>
        </button>
        <button type="button" class="profile-nav__item" data-target="card-routine">
          <span class="profile-nav__num">۳</span>
          <span>روتین روزانه و برنامه ورزش</span>
        </button>
        <button type="button" class="profile-nav__item" data-target="card-backup">
          <span class="profile-nav__num">۴</span>
          <span>وضعیت ذخیره‌سازی و پشتیبان</span>
        </button>
      </nav>

      <div class="profile-layout">
        <!-- Card 1: Personal Info & Diet Goal -->
        <section class="card" id="card-personal">
        <h2 class="card__title">پروفایل و اطلاعات شخصی</h2>
        <p class="card__subtitle">اطلاعات این بخش فقط برای حساب <strong>${escapeHtml(session.username)}</strong> نگه داشته می‌شه.</p>

        <form id="profile-form" class="form-grid" style="flex: 1;">
          <div class="form-grid form-grid--two">
            <label class="field">
              <span class="field__label">نام</span>
              <input class="input" type="text" name="firstName" dir="rtl" value="${escapeHtml(profile?.firstName)}" placeholder="اسم قشنگت چیه؟" required />
            </label>

            <label class="field">
              <span class="field__label">نام خانوادگی</span>
              <input class="input" type="text" name="lastName" dir="rtl" value="${escapeHtml(profile?.lastName)}" placeholder="فامیلیت رو بگو" required />
            </label>
          </div>

          <div class="field">
            <span class="field__label">جنسیت</span>
            <div class="segmented-control" role="radiogroup" aria-label="جنسیت">
              <label class="segmented-option">
                <input type="radio" name="gender" value="female" ${profile?.gender === 'female' ? 'checked' : ''} />
                <span>بانو</span>
              </label>
              <label class="segmented-option">
                <input type="radio" name="gender" value="male" ${profile?.gender === 'male' ? 'checked' : ''} />
                <span>آقا</span>
              </label>
            </div>
          </div>

          <div class="form-grid form-grid--two">
            <div class="field">
              <span class="field__label">تاریخ تولد</span>
              <div id="birth-date-picker"></div>
            </div>

            <div class="field">
              <span class="field__label">تاریخ شروع رژیم</span>
              <div id="diet-start-date-picker"></div>
            </div>
          </div>

          <label class="field">
            <span class="field__label">قد (سانتی‌متر)</span>
            <input class="input" type="number" step="0.5" min="50" max="250" name="heightCm" value="${escapeHtml(profile?.heightCm)}" placeholder="نمونه: ۱۶۵" />
          </label>

          <div class="form-grid form-grid--two">
            <label class="field">
              <span class="field__label">وزن فعلی (کیلوگرم)</span>
              <input class="input" type="number" step="0.1" min="20" max="300" name="currentWeightKg" value="${escapeHtml(profile?.currentWeightKg)}" placeholder="نمونه: ۶۸.۵" />
            </label>

            <label class="field">
              <span class="field__label">وزن هدف (کیلوگرم)</span>
              <input class="input" type="number" step="0.1" min="20" max="300" name="targetWeightKg" value="${escapeHtml(profile?.targetWeightKg)}" placeholder="نمونه: ۶۲" />
            </label>
          </div>

          <div class="field">
            <span class="field__label">انتظار و هدف شما از رژیم</span>
            <div id="diet-goal-select"></div>
          </div>

          <label class="field">
            <span class="field__label">توضیحات تکمیلی هدف رژیم</span>
            <textarea class="textarea" name="goalNotes" rows="2" placeholder="مثلاً می‌خوام بدون استرس وعده‌هام رو منظم دنبال کنم...">${escapeHtml(profile?.goalNotes)}</textarea>
          </label>

          <div class="card__footer-action">
            <button type="submit" class="btn btn--primary btn--full">ذخیره پروفایل</button>
          </div>
        </form>
      </section>

      <!-- Card 2: Likes, Dislikes, Allergies & Medications -->
      <section class="card" id="card-preferences">
        <h2 class="card__title">علایق، حساسیت‌ها و داروها</h2>
        <p class="card__subtitle">این اطلاعات کمک می‌کنه برنامه دقیقاً مطابق سلیقه و وضعیت بدنی تو باشه.</p>

        <div class="form-grid" style="flex: 1;">
          ${renderChipField('likes', 'غذاهای مورد علاقه', 'نمونه: ماهی، آووکادو')}
          ${renderChipField('dislikes', 'غذاهایی که دوست ندارم', 'نمونه: کرفس، بامیه')}
          ${renderChipField('allergies', 'حساسیت‌ها و آلرژی‌ها', 'نمونه: لاکتوز، بادام‌زمینی')}
          ${renderChipField('medications', 'داروها یا مکمل‌ها', 'نمونه: ویتامین D، آهن')}
        </div>

        <div class="card__footer-action">
          <button type="button" id="save-prefs-btn" class="btn btn--primary btn--full">ذخیره علایق و حساسیت‌ها</button>
        </div>
      </section>

      <!-- Card 3: Daily Routine, Eating Window & Workout Schedule -->
      <section class="card" id="card-routine">
        <h2 class="card__title">روتین روزانه و برنامه ورزش</h2>
        <p class="card__subtitle">ساعت‌های خواب، بازه خوردن و روزهای ورزش خودت رو مشخص کن.</p>

        <form id="routine-form" class="form-grid" style="flex: 1;">
          <div class="form-grid form-grid--two">
            <div class="field">
              <span class="field__label">ساعت بیداری</span>
              <div id="wake-time-picker"></div>
            </div>
            <div class="field">
              <span class="field__label">ساعت خواب</span>
              <div id="sleep-time-picker"></div>
            </div>
          </div>

          <div class="form-grid form-grid--two">
            <div class="field">
              <span class="field__label">شروع بازه مجاز خوردن</span>
              <div id="eating-start-picker"></div>
              <span class="field__hint">مثلاً ۱۰:۰۰ صبح (اختیاری)</span>
            </div>
            <div class="field">
              <span class="field__label">پایان بازه مجاز خوردن</span>
              <div id="eating-end-picker"></div>
              <span class="field__hint">مثلاً ۱۸:۰۰ عصر (اختیاری)</span>
            </div>
          </div>

          <div class="field">
            <span class="field__label">برنامه انتخابی روزها و ساعت ورزش</span>
            <div class="workout-box">
              <div class="weekday-picker" id="weekday-picker">
                ${WEEKDAYS.map(
                  (day) => `
                  <button type="button" class="weekday-btn" data-day="${day}" aria-pressed="false">${day}</button>
                `
                ).join('')}
              </div>
              <div class="form-grid form-grid--two">
                <div class="field">
                  <span class="field__label">از ساعت</span>
                  <div id="workout-start-picker"></div>
                </div>
                <div class="field">
                  <span class="field__label">تا ساعت</span>
                  <div id="workout-end-picker"></div>
                </div>
              </div>
              <div class="chip-input-row">
                <input class="input" type="text" id="workout-activity" dir="rtl" placeholder="نوع ورزش (نمونه: یوگا، پیاده‌روی)" />
                <button type="button" class="btn btn--secondary" id="add-workout-btn">افزودن</button>
              </div>
              <div class="workout-list" id="workout-list"></div>
            </div>
          </div>

          <div class="card__footer-action">
            <button type="submit" class="btn btn--primary btn--full">ذخیره روتین و ورزش</button>
          </div>
        </form>
      </section>

      <!-- Card 4: Storage Status, Backup & Project Memory -->
      <section class="card" id="card-backup">
        <h2 class="card__title">وضعیت ذخیره‌سازی و پشتیبان</h2>
        <p class="card__subtitle">
          حالت فعلی: <strong>${storageMode === 'indexeddb-offline' ? 'آفلاین محلی (IndexedDB)' : 'حافظه محلی'}</strong>
          · در صف همگام‌سازی: <strong>${pendingSync}</strong>
        </p>
        <div class="section-actions card__footer-action">
          <button type="button" id="export-btn" class="btn btn--secondary">خروجی فایل پشتیبان (JSON)</button>
          <label class="btn btn--secondary" style="cursor: pointer;">
            بازیابی از فایل (JSON)
            <input type="file" id="import-input" accept="application/json" hidden />
          </label>
          <button type="button" id="view-memory-btn" class="btn btn--secondary">مشاهده memory.md</button>
          <button type="button" id="download-memory-btn" class="btn btn--secondary">دانلود memory.md</button>
        </div>
      </section>
      </div>
    </div>
  `;

  const navItems = container.querySelectorAll('.profile-nav__item');
  navItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      navItems.forEach((item) => item.classList.remove('is-active'));
      btn.classList.add('is-active');

      const targetCard = container.querySelector(`#${btn.dataset.target}`);
      if (!targetCard) return;
      targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      targetCard.classList.add('is-highlighted');
      window.setTimeout(() => targetCard.classList.remove('is-highlighted'), 1200);
    });
  });

  function renderChipField(key, label, placeholder) {
    return `
      <div class="field" data-chip-group="${key}">
        <span class="field__label">${label}</span>
        <div class="chip-input-row">
          <input class="input" type="text" data-chip-input="${key}" placeholder="${placeholder}" />
          <button type="button" class="btn btn--secondary" data-chip-add="${key}">افزودن</button>
        </div>
        <div class="chip-list" id="chips-${key}"></div>
      </div>
    `;
  }

  function refreshChips(key) {
    const listEl = container.querySelector(`#chips-${key}`);
    const warmClass = key === 'allergies' || key === 'dislikes' ? 'chip--warm' : '';
    listEl.innerHTML = state[key]
      .map(
        (item, index) => `
        <span class="chip ${warmClass}">
          <span>${escapeHtml(item)}</span>
          <button type="button" class="eraser-btn" data-chip-remove="${key}" data-index="${index}" aria-label="پاک کردن">
            ${DietIcons.eraser()}
            <span class="eraser-btn__tooltip" role="tooltip">پاک کردن</span>
          </button>
        </span>
      `
      )
      .join('');

    listEl.querySelectorAll('[data-chip-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.index);
        state[key].splice(idx, 1);
        refreshChips(key);
      });
    });
  }

  function refreshWorkouts() {
    const listEl = container.querySelector('#workout-list');
    if (state.workoutSchedules.length === 0) {
      listEl.innerHTML = '<span class="field__hint">هنوز برنامه ورزشی اضافه نکردی.</span>';
      return;
    }

    listEl.innerHTML = state.workoutSchedules
      .map(
        (item, index) => `
        <div class="workout-item">
          <span>
            <strong>${escapeHtml(item.days.join('، '))}</strong>
            · ${escapeHtml(toPersianDigits(item.startTime))} تا ${escapeHtml(toPersianDigits(item.endTime))}
            · ${escapeHtml(item.activity)}
          </span>
          <button type="button" class="eraser-btn" data-workout-remove="${index}" aria-label="پاک کردن">
            ${DietIcons.eraser()}
            <span class="eraser-btn__tooltip" role="tooltip">پاک کردن</span>
          </button>
        </div>
      `
      )
      .join('');

    listEl.querySelectorAll('[data-workout-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.workoutSchedules.splice(Number(btn.dataset.workoutRemove), 1);
        refreshWorkouts();
      });
    });
  }

  ['likes', 'dislikes', 'allergies', 'medications'].forEach((key) => {
    refreshChips(key);
    const input = container.querySelector(`[data-chip-input="${key}"]`);
    const addBtn = container.querySelector(`[data-chip-add="${key}"]`);

    const addItem = () => {
      const val = input.value.trim();
      if (!val) return;
      if (!state[key].includes(val)) {
        state[key].push(val);
        refreshChips(key);
      }
      input.value = '';
      input.focus();
    };

    addBtn.addEventListener('click', addItem);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addItem();
      }
    });
  });

  container.querySelectorAll('.weekday-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const day = btn.dataset.day;
      if (state.selectedDays.has(day)) {
        state.selectedDays.delete(day);
        btn.setAttribute('aria-pressed', 'false');
      } else {
        state.selectedDays.add(day);
        btn.setAttribute('aria-pressed', 'true');
      }
    });
  });

  container.querySelector('#add-workout-btn').addEventListener('click', () => {
    const days = WEEKDAYS.filter((d) => state.selectedDays.has(d));
    const startTime = container.querySelector('#workout-start').value;
    const endTime = container.querySelector('#workout-end').value;
    const activityInput = container.querySelector('#workout-activity');
    const activity = activityInput.value.trim();

    if (days.length === 0) {
      showToast('اول حداقل یه روز هفته رو انتخاب کن!', 'error');
      return;
    }
    if (!activity) {
      showToast('اسم ورزش رو هم بنویس (نمونه: یوگا).', 'error');
      return;
    }

    state.workoutSchedules.push({ days, startTime, endTime, activity });
    state.selectedDays.clear();
    container.querySelectorAll('.weekday-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    activityInput.value = '';
    refreshWorkouts();
  });

  refreshWorkouts();

  mountSearchSelect(container.querySelector('#diet-goal-select'), {
    name: 'dietGoal',
    options: DIET_GOAL_OPTIONS,
    value: profile?.dietGoal || 'healthy_lifestyle',
    placeholder: 'هدفت از رژیم رو انتخاب کن...',
  });

  mountPersianFourSeasonsCalendar(container.querySelector('#birth-date-picker'), {
    name: 'birthDate',
    value: profile?.birthDate || '',
    placeholder: 'سال/ماه/روز',
    maxToday: true,
  });

  mountPersianFourSeasonsCalendar(container.querySelector('#diet-start-date-picker'), {
    name: 'dietStartDate',
    value: profile?.dietStartDate || '',
    placeholder: 'روز/ماه/سال',
    maxToday: false,
  });

  mountPersianTimePicker(container.querySelector('#wake-time-picker'), {
    name: 'wakeTime',
    value: routine.wakeTime || '07:00',
    placeholder: '۰۷:۰۰',
  });

  mountPersianTimePicker(container.querySelector('#sleep-time-picker'), {
    name: 'sleepTime',
    value: routine.sleepTime || '23:00',
    placeholder: '۲۳:۰۰',
  });

  mountPersianTimePicker(container.querySelector('#eating-start-picker'), {
    name: 'eatingWindowStart',
    value: routine.eatingWindowStart || '',
    placeholder: '--:--',
  });

  mountPersianTimePicker(container.querySelector('#eating-end-picker'), {
    name: 'eatingWindowEnd',
    value: routine.eatingWindowEnd || '',
    placeholder: '--:--',
  });

  mountPersianTimePicker(container.querySelector('#workout-start-picker'), {
    name: 'workoutStart',
    id: 'workout-start',
    value: '17:30',
    placeholder: '۱۷:۳۰',
  });

  mountPersianTimePicker(container.querySelector('#workout-end-picker'), {
    name: 'workoutEnd',
    id: 'workout-end',
    value: '19:00',
    placeholder: '۱۹:۰۰',
  });

  container.querySelector('#profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await AuthService.updateMyProfile({
      firstName: String(fd.get('firstName') || '').trim(),
      lastName: String(fd.get('lastName') || '').trim(),
      gender: String(fd.get('gender') || ''),
      birthDate: String(fd.get('birthDate') || '').trim(),
      dietStartDate: String(fd.get('dietStartDate') || '').trim(),
      heightCm: String(fd.get('heightCm') || ''),
      currentWeightKg: String(fd.get('currentWeightKg') || ''),
      targetWeightKg: String(fd.get('targetWeightKg') || ''),
      dietGoal: String(fd.get('dietGoal') || 'healthy_lifestyle'),
      goalNotes: String(fd.get('goalNotes') || '').trim(),
    });
    showToast('دمت گرم! پروفایلت ذخیره شد.', 'success');
  });

  container.querySelector('#save-prefs-btn').addEventListener('click', async () => {
    await AuthService.updateMyPreferences({
      likes: state.likes,
      dislikes: state.dislikes,
      allergies: state.allergies,
      medications: state.medications,
    });
    showToast('عالیه! علایق و حساسیت‌هات ذخیره شد.', 'success');
  });

  container.querySelector('#routine-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await AuthService.updateMyPreferences({
      likes: state.likes,
      dislikes: state.dislikes,
      allergies: state.allergies,
      medications: state.medications,
      dailyRoutine: {
        wakeTime: String(fd.get('wakeTime') || '07:00'),
        sleepTime: String(fd.get('sleepTime') || '23:00'),
        eatingWindowStart: String(fd.get('eatingWindowStart') || ''),
        eatingWindowEnd: String(fd.get('eatingWindowEnd') || ''),
        workoutSchedules: state.workoutSchedules,
      },
    });
    showToast('عالیه! روتین روزانه و برنامه ورزشت ذخیره شد.', 'success');
  });

  container.querySelector('#export-btn').addEventListener('click', async () => {
    const data = await AuthService.exportMyData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diet-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('فایل پشتیبان آماده و دانلود شد!', 'success');
  });

  container.querySelector('#import-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await AuthService.importMyData(JSON.parse(text));
      showToast('ایول! اطلاعاتت با موفقیت برگشت.', 'success');
      await renderProfileView(container, session, onSignedOut);
    } catch {
      showToast('اوه! این فایل پشتیبان سالم نیست.', 'error');
    }
  });

  container.querySelector('#view-memory-btn').addEventListener('click', async () => {
    try {
      const res = await fetch('./assets/memory.md', { cache: 'no-store' });
      const text = await res.text();
      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="حافظه پروژه">
          <div class="modal__header">
            <strong>فایل حافظه پروژه (memory.md)</strong>
            <button type="button" class="btn btn--secondary" data-close-modal>بستن</button>
          </div>
          <div class="modal__body">
            <pre class="memory-pre">${escapeHtml(text)}</pre>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
      requestAnimationFrame(() => backdrop.setAttribute('data-visible', 'true'));

      const close = () => {
        backdrop.removeAttribute('data-visible');
        window.setTimeout(() => backdrop.remove(), 220);
      };
      backdrop.querySelector('[data-close-modal]').addEventListener('click', close);
      backdrop.addEventListener('click', (ev) => {
        if (ev.target === backdrop) close();
      });
    } catch {
      showToast('الان نتونستم فایل memory.md رو باز کنم.', 'error');
    }
  });

  container.querySelector('#download-memory-btn').addEventListener('click', async () => {
    try {
      const res = await fetch('./assets/memory.md', { cache: 'no-store' });
      const text = await res.text();
      const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'memory.md';
      a.click();
      URL.revokeObjectURL(url);
      showToast('فایل memory.md دانلود شد!', 'success');
    } catch {
      showToast('دانلود memory.md انجام نشد.', 'error');
    }
  });
}
