import { AuthService } from '../../services/auth-service.js';
import { showToast } from '../base/app-toast.js';

/**
 * Renders the Login / Sign Up component with RTL fields and friendly Persian messaging.
 * @param {HTMLElement} container
 * @param {(session: object) => void} onAuthenticated
 */
export function renderAuthView(container, onAuthenticated) {
  let mode = 'login';

  function render() {
    const isLogin = mode === 'login';
    container.innerHTML = `
      <div class="auth-wrapper">
        <section class="card">
          <h2 class="card__title">${isLogin ? 'خوش برگشتی!' : 'بیا حسابت رو بسازیم!'}</h2>
          <p class="card__subtitle">
            ${
              isLogin
                ? 'نام کاربری و رمزت رو بزن تا بریم سراغ برنامه امروزت.'
                : 'فقط این ۵ مورد رو پر کن تا دنیای رژیم اختصاصیت آماده بشه.'
            }
          </p>

          <div class="tabs" role="tablist" aria-label="انتخاب ورود یا ثبت‌نام">
            <button type="button" class="tab-btn" role="tab" data-mode="login" aria-selected="${isLogin}">
              ورود
            </button>
            <button type="button" class="tab-btn" role="tab" data-mode="signup" aria-selected="${!isLogin}">
              ثبت‌نام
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
                  <input class="input" type="text" name="firstName" dir="rtl" autocomplete="given-name" placeholder="مثلاً نمونه" required />
                </label>
                <label class="field">
                  <span class="field__label"><span class="required-dot" aria-hidden="true"></span>نام خانوادگی</span>
                  <input class="input" type="text" name="lastName" dir="rtl" autocomplete="family-name" placeholder="مثلاً نمونه" required />
                </label>
              </div>
            `
            }
            <label class="field">
              <span class="field__label"><span class="required-dot" aria-hidden="true"></span>نام کاربری</span>
              <input class="input" type="text" name="username" dir="rtl" autocomplete="username" minlength="2" placeholder="حداقل ۲ کاراکتر (مثلاً نمونه)" required />
            </label>

            <label class="field">
              <span class="field__label"><span class="required-dot" aria-hidden="true"></span>رمز عبور</span>
              <input class="input" type="password" name="password" dir="rtl" autocomplete="${isLogin ? 'current-password' : 'new-password'}" minlength="6" placeholder="حداقل ۶ کاراکتر" required />
            </label>

            ${
              isLogin
                ? ''
                : `
              <label class="field">
                <span class="field__label"><span class="required-dot" aria-hidden="true"></span>تکرار رمز عبور</span>
                <input class="input" type="password" name="confirmPassword" dir="rtl" autocomplete="new-password" minlength="6" placeholder="دقیقاً همون رمز عبور بالا رو بنویس" required />
              </label>
            `
            }

            <div id="auth-error" class="form-error" hidden></div>

            <button type="submit" class="btn btn--primary btn--full">
              ${isLogin ? 'بزن بریم تو!' : 'ساخت حساب و شروع'}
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

      try {
        const session = isLogin
          ? await AuthService.signIn({ username, password })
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
