const TOAST_DURATION_MS = 3200;

/**
 * Displays a non-blocking toast notification using smooth ease-out transitions.
 * @param {string} message
 * @param {'info' | 'success' | 'error'} type
 */
export function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type !== 'info' ? `toast--${type}` : ''}`;
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.setAttribute('data-visible', 'true');
  });

  window.setTimeout(() => {
    toast.removeAttribute('data-visible');
    window.setTimeout(() => toast.remove(), 240);
  }, TOAST_DURATION_MS);
}
