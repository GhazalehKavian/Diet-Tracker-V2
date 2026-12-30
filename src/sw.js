const CACHE_NAME = 'diet-tracker-v0.3.12';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icons/icon.svg',
  './assets/icons/main-emblem.png',
  './assets/icons/main-emblem-animated.webp',
  './assets/memory.md',
  './css/tokens.css',
  './css/main.css',
  './js/app.js',
  './js/utils/jalali.js',
  './js/storage/storage-adapter.js',
  './js/storage/indexeddb-adapter.js',
  './js/services/auth-service.js',
  './js/components/base/app-toast.js',
  './js/components/base/diet-icons.js',
  './js/components/base/search-select.js',
  './js/components/base/jalali-date-picker.js',
  './js/components/base/persian-four-seasons/calendar-themes.js',
  './js/components/base/persian-four-seasons/seasonal-motion-engine.js',
  './js/components/base/persian-four-seasons/persian-four-seasons-calendar.js',
  './js/components/base/persian-time-picker.js',
  './js/components/features/auth-view.js',
  './js/components/features/profile-view.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Network-first when online so new versions apply automatically without Ctrl+F5;
// falls back to cache seamlessly when offline.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.endsWith('/sw.js') || event.request.url.includes('/version.json')) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.ok) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return networkResponse;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match('./index.html'))
      )
  );
});
