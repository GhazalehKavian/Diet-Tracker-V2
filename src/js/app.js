import { AuthService } from './services/auth-service.js';
import { renderAuthView } from './components/features/auth-view.js';
import { renderProfileView } from './components/features/profile-view.js';
import { showToast } from './components/base/app-toast.js';

const THEME_KEY = 'diet_v2_theme';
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
 * Registers the PWA service worker and auto-reloads when a new version activates.
 */
async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (isRefreshing) return;
    isRefreshing = true;
    window.location.reload();
  });

  try {
    const registration = await navigator.serviceWorker.register('./sw.js', {
      scope: './',
      updateViaCache: 'none',
    });

    registration.addEventListener('updatefound', () => {
      const installing = registration.installing;
      if (!installing) return;
      installing.addEventListener('statechange', () => {
        if (installing.state === 'activated' && navigator.serviceWorker.controller && !isRefreshing) {
          isRefreshing = true;
          window.location.reload();
        }
      });
    });

    await registration.update();

    // Check for new versions when tab regains focus or periodically while open
    window.addEventListener('focus', () => registration.update());
    window.setInterval(() => registration.update(), 5000);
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
