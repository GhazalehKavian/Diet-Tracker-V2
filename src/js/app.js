import { AuthService } from './services/auth-service.js';
import { renderAuthView } from './components/features/auth-view.js';
import { renderProfileView } from './components/features/profile-view.js';

/**
 * Registers the PWA service worker when supported by the browser.
 */
async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  try {
    await navigator.serviceWorker.register('./sw.js', { scope: './' });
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
  if (!root) return;

  const session = await AuthService.getCurrentSession();
  if (!session) {
    if (userBadge) userBadge.hidden = true;
    renderAuthView(root, () => renderApp());
    return;
  }

  if (userBadge) {
    userBadge.textContent = session.username;
    userBadge.hidden = false;
  }
  await renderProfileView(root, session, () => renderApp());
}

document.addEventListener('DOMContentLoaded', async () => {
  await registerServiceWorker();
  await renderApp();
});
