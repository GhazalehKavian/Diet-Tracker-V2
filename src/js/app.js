import { AuthService } from './services/auth-service.js';
import { renderAuthView } from './components/features/auth-view.js';
import { renderProfileView } from './components/features/profile-view.js';
import { showToast } from './components/base/app-toast.js';
import { DietIcons } from './components/base/diet-icons.js';

const THEME_KEY = 'diet_v2_theme';
const RUNNING_VERSION = '0.2.46';
let isRefreshing = false;

/**
 * Initializes and toggles Light / Dark theme persisted in localStorage.
 */
function initTheme() {
  const saved = window.localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const initialTheme = saved || (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  const toggleBtn = document.getElementById('theme-toggle');
  toggleBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-checked', theme === 'dark' ? 'true' : 'false');
    toggleBtn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'حالت شب فعال است؛ تغییر به حالت روز' : 'حالت روز فعال است؛ تغییر به حالت شب'
    );
  }
}

/**
 * Clears all caches and reloads the page when a newer app version is detected.
 */
async function forceRefreshToLatest() {
  if (isRefreshing) return;
  isRefreshing = true;

  if ('caches' in window) {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
  }
  window.location.reload();
}

/**
 * Polls version.json bypassing all caches so open tabs auto-reload on new releases.
 */
function startVersionWatcher() {
  const checkVersion = async () => {
    if (isRefreshing || !navigator.onLine) return;
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.version && data.version !== RUNNING_VERSION) {
        await forceRefreshToLatest();
      }
    } catch {
      // Offline or server restarting; ignore silently
    }
  };

  window.addEventListener('focus', checkVersion);
  window.setInterval(checkVersion, 3000);
}

/**
 * Registers the PWA service worker for offline support.
 */
async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    forceRefreshToLatest();
  });

  try {
    const registration = await navigator.serviceWorker.register('./sw.js', {
      scope: './',
      updateViaCache: 'none',
    });
    await registration.update();
  } catch (error) {
    console.warn('Service worker registration skipped:', error);
  }
}

/**
 * Routes between AuthView and the authenticated User Profile shell.
 */
async function renderApp() {
  const root = document.getElementById('app-root');
  const userBadge = document.getElementById('user-badge');
  const logoutBtn = document.getElementById('header-logout-btn');
  if (!root) return;

  const session = await AuthService.getCurrentSession();
  if (!session) {
    if (userBadge) userBadge.hidden = true;
    if (logoutBtn) logoutBtn.hidden = true;
    await renderAuthView(root, () => renderApp());
    return;
  }

  if (userBadge) {
    userBadge.textContent = session.username;
    userBadge.hidden = false;
  }
  if (logoutBtn) {
    logoutBtn.hidden = false;
    logoutBtn.classList.remove('is-leaving');
  }
  await renderProfileView(root, session, () => renderApp());
}

document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  startVersionWatcher();

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-emblem-preview]')) {
      openEmblemPreview();
    }
  });

  const logoutBtn = document.getElementById('header-logout-btn');
  logoutBtn?.addEventListener('click', async () => {
    logoutBtn.classList.add('is-leaving');
    window.setTimeout(async () => {
      await AuthService.signOut();
      showToast('بدرود! هر وقت خواستی دوباره برگرد.');
      await renderApp();
    }, 280);
  });

  await registerServiceWorker();
  await renderApp();
});

function openEmblemPreview() {
  if (document.getElementById('emblem-preview-modal')) return;
  const backdrop = document.createElement('div');
  backdrop.id = 'emblem-preview-modal';
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="نمایش بزرگ لوگوی سامانه" style="max-width: 720px;">
      <div class="modal__header">
        <strong>نشان سامانه Diet Tracker V2</strong>
        <button type="button" class="btn btn--secondary" data-close-modal>بستن</button>
      </div>
      <div class="modal__body emblem-preview-box">
        ${DietIcons.mainEmblem({ animated: true, className: 'emblem-preview-stage', previewable: false })}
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
}
