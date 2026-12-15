import { AuthService } from '../../services/auth-service.js';
import { showToast } from '../base/app-toast.js';

/**
 * Renders the Login / Sign Up component with instant feedback and clear validation.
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
          <h2 class="card__title">${isLogin ? 'ورود به حساب کاربری' : 'ساخت حساب جدید'}</h2>
          <p class="card__subtitle">
            ${
              isLogin
                ? 'برای مشاهده برنامه غذایی و ثبت وضعیت روزانه وارد شوید.'
                : 'حساب اختصاصی خود را بسازید؛ اطلاعات شما کاملاً شخصی و مجزا نگه داشته می‌شود.'
            }
          </p>

          <div class="tabs" role="tablist" aria-label="انتخاب نوع ورود">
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
              <label class="field">
                <span class="field__label">نام و نام خانوادگی</span>
                <input class="input" type="text" name="fullName" autocomplete="name" placeholder="مثلاً غزاله کاویان" required />
              </label>
            `
            }
            <label class="field">
              <span class="field__label">ایمیل</span>
              <input class="input" type="email" name="email" autocomplete="email" dir="ltr" placeholder="name@example.com" required />
            </label>

            <label class="field">
              <span class="field__label">رمز عبور</span>
              <input class="input" type="password" name="password" autocomplete="${isLogin ? 'current-password' : 'new-password'}" dir="ltr" placeholder="حداقل ۶ کاراکتر" required />
            </label>

            <div id="auth-error" class="form-error" hidden></div>

            <button type="submit" class="btn btn--primary btn--full">
              ${isLogin ? 'ورود به برنامه' : 'ساخت حساب و شروع'}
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
      const email = String(formData.get('email') || '');
      const password = String(formData.get('password') || '');
      const fullName = String(formData.get('fullName') || '');

      try {
        const session = isLogin
          ? await AuthService.signIn({ email, password })
          : await AuthService.signUp({ fullName, email, password });

        showToast(isLogin ? 'خوش آمدید!' : 'حساب شما با موفقیت ساخته شد.', 'success');
        onAuthenticated(session);
      } catch (err) {
        errorBox.textContent = err.message || 'خطایی رخ داد. دوباره تلاش کنید.';
        errorBox.hidden = false;
      }
    });
  }

  render();
}
