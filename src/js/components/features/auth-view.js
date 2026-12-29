import { AuthService } from '../../services/auth-service.js';
import { showToast } from '../base/app-toast.js';
import { DietIcons } from '../base/diet-icons.js';

function escapeAttr(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/**
 * Renders the Login / Sign Up component with RTL fields, Remember Me, and friendly Persian copy.
 * @param {HTMLElement} container
 * @param {(session: object) => void} onAuthenticated
 */
export async function renderAuthView(container, onAuthenticated) {
  let mode = 'login';
  const remembered = await AuthService.getRememberedLogin();

  function render() {
    const isLogin = mode === 'login';
    const savedUsername = isLogin && remembered?.username ? escapeAttr(remembered.username) : '';
    const savedPassword = isLogin && remembered?.password ? escapeAttr(remembered.password) : '';
    const isRememberChecked = Boolean(isLogin && remembered?.username);

    container.innerHTML = `
      <div class="auth-wrapper">
        <section class="card">
          <span class="fun-pill">${DietIcons.apple()}<span>رفیق خوش‌اخلاق</span></span>
          <h2 class="card__title auth-heading">
            ${DietIcons.mainEmblem({ animated: true, className: 'auth-heading__emblem' })}
            <span>${isLogin ? 'خوش برگشتی رفیق!' : 'بیا با هم شروع کنیم!'}</span>
          </h2>
          <p class="card__subtitle">
            ${
              isLogin
                ? 'نام کاربری و رمزت رو بزن تا ببینیم امروز چی برات داریم.'
                : 'فقط این ۵ تا رو پر کن تا برنامه بانمک رژیمت آماده بشه.'
            }
          </p>

          <div class="tabs" role="tablist" aria-label="انتخاب ورود یا ثبت‌نام">
            <button type="button" class="tab-btn" role="tab" data-mode="login" aria-selected="${isLogin}">
              ${DietIcons.bowl()}
              <span>ورود</span>
            </button>
            <button type="button" class="tab-btn" role="tab" data-mode="signup" aria-selected="${!isLogin}">
              ${DietIcons.sprout()}
              <span>ثبت‌نام</span>
            </button>
          </div>

          <form id="auth-form" class="form-grid" novalidate>
            ${
              isLogin
                ? ''
                : `
              <div class="form-grid form-grid--two">
                <label class="field">
                  <span class="field__label"><span class="required-dot" aria-hidden="true"></span>نام</span>
                  <input class="input" type="text" name="firstName" dir="rtl" autocomplete="given-name" placeholder="اسم قشنگت چیه؟" required />
                </label>
                <label class="field">
                  <span class="field__label"><span class="required-dot" aria-hidden="true"></span>نام خانوادگی</span>
                  <input class="input" type="text" name="lastName" dir="rtl" autocomplete="family-name" placeholder="فامیلیت رو بگو" required />
                </label>
              </div>
            `
            }
            <label class="field">
              <span class="field__label"><span class="required-dot" aria-hidden="true"></span>نام کاربری</span>
              <input class="input" type="text" name="username" dir="rtl" autocomplete="username" minlength="2" value="${savedUsername}" placeholder="${isLogin ? 'نام کاربریت رو بنویس (نمونه: abc)' : 'چه نام کاربری‌ای دوست داری؟ (نمونه: abc)'}" required />
            </label>

            <label class="field">
              <span class="field__label"><span class="required-dot" aria-hidden="true"></span>رمز عبور</span>
              <input class="input" type="password" name="password" dir="rtl" autocomplete="${isLogin ? 'current-password' : 'new-password'}" minlength="6" value="${savedPassword}" placeholder="${isLogin ? 'رمز عبورت رو بنویس' : 'یه رمز مطمئن انتخاب کن'}" required />
            </label>

            ${
              isLogin
                ? `
              <label class="checkbox-field">
                <input type="checkbox" name="rememberMe" ${isRememberChecked ? 'checked' : ''} />
                <span>منو به یاد داشته باش.</span>
              </label>
            `
                : `
              <label class="field">
                <span class="field__label"><span class="required-dot" aria-hidden="true"></span>تکرار رمز عبور</span>
                <input class="input" type="password" name="confirmPassword" dir="rtl" autocomplete="new-password" minlength="6" placeholder="همون رمز بالا رو دوباره بنویس" required />
              </label>
            `
            }

            <div id="auth-error" class="form-error" hidden></div>

            <button type="submit" class="star-border-btn">
              <span class="star-border-btn__glow" aria-hidden="true"></span>
              <span class="star-border-btn__inner">
                <span>${isLogin ? 'بزن بریم تو!' : 'ساخت حساب و شروع'}</span>
                ${DietIcons.heartBeat()}
              </span>
            </button>
          </form>
        </section>
      </div>
    `;

    container.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        render();
      });
    });

    const form = container.querySelector('#auth-form');
    const errorBox = container.querySelector('#auth-error');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      errorBox.hidden = true;
      const formData = new FormData(form);
      const firstName = String(formData.get('firstName') || '');
      const lastName = String(formData.get('lastName') || '');
      const username = String(formData.get('username') || '');
      const password = String(formData.get('password') || '');
      const confirmPassword = String(formData.get('confirmPassword') || '');
      const rememberMe = formData.get('rememberMe') === 'on';

      try {
        const session = isLogin
          ? await AuthService.signIn({ username, password, rememberMe })
          : await AuthService.signUp({ firstName, lastName, username, password, confirmPassword });

        showToast(
          isLogin ? 'ایول! با موفقیت وارد شدی.' : 'آفرین! حسابت با موفقیت ساخته شد.',
          'success'
        );
        onAuthenticated(session);
      } catch (err) {
        errorBox.textContent = err.message || 'یه مشکلی پیش اومد! دوباره تلاش کن.';
        errorBox.hidden = false;
      }
    });
  }

  render();
}
