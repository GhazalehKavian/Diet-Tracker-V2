import { AuthService } from '../../services/auth-service.js';
import { storage } from '../../storage/indexeddb-adapter.js';
import { showToast } from '../base/app-toast.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Renders the authenticated user's profile, preferences, allergies, medications, and routine.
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

  const state = {
    likes: [...(preferences?.likes || [])],
    dislikes: [...(preferences?.dislikes || [])],
    allergies: [...(preferences?.allergies || [])],
    medications: [...(preferences?.medications || [])],
  };

  container.innerHTML = `
    <div class="profile-layout">
      <section class="card">
        <h2 class="card__title">پروفایل و اطلاعات شخصی</h2>
        <p class="card__subtitle">اطلاعات این صفحه فقط برای حساب <strong>${escapeHtml(session.username)}</strong> نگه داشته می‌شه.</p>

        <form id="profile-form" class="form-grid">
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

          <label class="field">
            <span class="field__label">جنسیت</span>
            <select class="select" name="gender">
              <option value="" ${!profile?.gender ? 'selected' : ''}>انتخاب کن</option>
              <option value="female" ${profile?.gender === 'female' ? 'selected' : ''}>خانم (فعال‌سازی بخش سیکل بانوان در فاز ۴)</option>
              <option value="male" ${profile?.gender === 'male' ? 'selected' : ''}>آقا</option>
              <option value="other" ${profile?.gender === 'other' ? 'selected' : ''}>سایر</option>
            </select>
          </label>

          <div class="form-grid form-grid--two">
            <label class="field">
              <span class="field__label">تاریخ تولد</span>
              <input class="input" type="date" name="birthDate" value="${escapeHtml(profile?.birthDate)}" />
            </label>

            <label class="field">
              <span class="field__label">قد (سانتی‌متر)</span>
              <input class="input" type="number" step="0.5" min="50" max="250" name="heightCm" value="${escapeHtml(profile?.heightCm)}" placeholder="مثلاً 165" />
            </label>
          </div>

          <div class="form-grid form-grid--two">
            <label class="field">
              <span class="field__label">وزن فعلی (کیلوگرم)</span>
              <input class="input" type="number" step="0.1" min="20" max="300" name="currentWeightKg" value="${escapeHtml(profile?.currentWeightKg)}" placeholder="مثلاً 68.5" />
            </label>

            <label class="field">
              <span class="field__label">وزن هدف (کیلوگرم)</span>
              <input class="input" type="number" step="0.1" min="20" max="300" name="targetWeightKg" value="${escapeHtml(profile?.targetWeightKg)}" placeholder="مثلاً 62" />
            </label>
          </div>

          <label class="field">
            <span class="field__label">انتظار و هدف شما از رژیم</span>
            <select class="select" name="dietGoal">
              <option value="healthy_lifestyle" ${profile?.dietGoal === 'healthy_lifestyle' ? 'selected' : ''}>رصد رژیم غذایی عادی و سبک زندگی سالم</option>
              <option value="weight_loss" ${profile?.dietGoal === 'weight_loss' ? 'selected' : ''}>کاهش وزن</option>
              <option value="weight_gain" ${profile?.dietGoal === 'weight_gain' ? 'selected' : ''}>افزایش وزن</option>
              <option value="fitness" ${profile?.dietGoal === 'fitness' ? 'selected' : ''}>تناسب اندام و ورزش</option>
            </select>
          </label>

          <label class="field">
            <span class="field__label">توضیحات تکمیلی هدف رژیم</span>
            <textarea class="textarea" name="goalNotes" rows="2" placeholder="مثلاً می‌خواهم بدون استرس وعده‌هایم را منظم دنبال کنم...">${escapeHtml(profile?.goalNotes)}</textarea>
          </label>

          <button type="submit" class="btn btn--primary">ذخیره پروفایل</button>
        </form>
      </section>

      <div class="form-grid">
        <section class="card">
          <h2 class="card__title">علایق، حساسیت‌ها و داروها</h2>
          <p class="card__subtitle">هر مورد را بنویسید و دکمه افزودن را بزنید.</p>

          <div class="form-grid">
            ${renderChipField('likes', 'غذاهای مورد علاقه', 'مثلاً ماهی، آووکادو')}
            ${renderChipField('dislikes', 'غذاهایی که دوست ندارم', 'مثلاً کرفس، بامیه')}
            ${renderChipField('allergies', 'حساسیت‌ها و آلرژی‌ها', 'مثلاً لاکتوز، بادام‌زمینی')}
            ${renderChipField('medications', 'داروها یا مکمل‌ها', 'مثلاً ویتامین D، آهن')}
          </div>

          <form id="routine-form" class="form-grid" style="margin-top: 1.25rem;">
            <div class="form-grid form-grid--two">
              <label class="field">
                <span class="field__label">ساعت بیداری</span>
                <input class="input" type="time" name="wakeTime" value="${escapeHtml(preferences?.dailyRoutine?.wakeTime || '07:00')}" />
              </label>
              <label class="field">
                <span class="field__label">ساعت خواب</span>
                <input class="input" type="time" name="sleepTime" value="${escapeHtml(preferences?.dailyRoutine?.sleepTime || '23:00')}" />
              </label>
            </div>
            <label class="field">
              <span class="field__label">روزها و ساعت ورزش</span>
              <input class="input" type="text" name="workoutDays" value="${escapeHtml(preferences?.dailyRoutine?.workoutDays)}" placeholder="مثلاً شنبه و دوشنبه ساعت ۱۸" />
            </label>
            <button type="submit" class="btn btn--primary">ذخیره ترجیحات و روتین</button>
          </form>
        </section>

        <section class="card">
          <h2 class="card__title">وضعیت ذخیره‌سازی و پشتیبان</h2>
          <p class="card__subtitle">
            حالت فعلی: <strong>${storageMode === 'indexeddb-offline' ? 'آفلاین محلی (IndexedDB)' : 'حافظه محلی'}</strong>
            · در صف همگام‌سازی: <strong>${pendingSync}</strong>
          </p>
          <div class="section-actions">
            <button type="button" id="export-btn" class="btn btn--secondary">خروجی فایل پشتیبان (JSON)</button>
            <label class="btn btn--secondary" style="cursor: pointer;">
              بازیابی از فایل (JSON)
              <input type="file" id="import-input" accept="application/json" hidden />
            </label>
            <button type="button" id="logout-btn" class="btn btn--danger">خروج از حساب</button>
          </div>
        </section>
      </div>
    </div>
  `;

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
          <button type="button" class="chip__remove" data-chip-remove="${key}" data-index="${index}" aria-label="حذف">×</button>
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

  container.querySelector('#profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await AuthService.updateMyProfile({
      firstName: String(fd.get('firstName') || '').trim(),
      lastName: String(fd.get('lastName') || '').trim(),
      gender: String(fd.get('gender') || ''),
      birthDate: String(fd.get('birthDate') || ''),
      heightCm: String(fd.get('heightCm') || ''),
      currentWeightKg: String(fd.get('currentWeightKg') || ''),
      targetWeightKg: String(fd.get('targetWeightKg') || ''),
      dietGoal: String(fd.get('dietGoal') || 'healthy_lifestyle'),
      goalNotes: String(fd.get('goalNotes') || '').trim(),
    });
    showToast('دمت گرم! پروفایلت ذخیره شد.', 'success');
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
        workoutDays: String(fd.get('workoutDays') || '').trim(),
      },
    });
    showToast('عالیه! ترجیحات و روتینت ذخیره شد.', 'success');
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

  container.querySelector('#logout-btn').addEventListener('click', async () => {
    await AuthService.signOut();
    showToast('فعلاً خداحافظ! هر وقت خواستی برگرد.');
    onSignedOut();
  });
}
