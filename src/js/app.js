import { LocalStorageAdapter } from './storage/storage-adapter.js';

const storage = new LocalStorageAdapter();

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
 * Initializes the application shell and updates status indicators.
 */
async function initApp() {
  await registerServiceWorker();

  const modeEl = document.getElementById('storage-mode');
  if (modeEl) {
    const mode = await storage.getMode();
    modeEl.textContent = mode === 'local-offline' ? 'ذخیره‌سازی محلی (آفلاین)' : mode;
  }
}

document.addEventListener('DOMContentLoaded', initApp);
