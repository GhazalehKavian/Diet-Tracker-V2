/**
 * Cute (Kawaii) animated diet-themed SVG icons using GPU-only transform/opacity motion.
 */
export const DietIcons = {
  apple: () => `
    <svg class="diet-icon diet-icon--float" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path class="diet-icon__leaf" d="M14 7c0-2.8 2.2-4.6 5-4.6-.2 2.7-2 4.6-5 4.6Z" fill="#22c55e"/>
      <path d="M14 7.5c-4.3 0-7.5 3-7.5 7.6 0 4.8 3.2 9.2 5.8 9.2.9 0 1.3-.4 1.7-.4s.8.4 1.7.4c2.6 0 5.8-4.4 5.8-9.2 0-4.6-3.2-7.6-7.5-7.6Z" fill="#fb7185"/>
      <ellipse cx="10.8" cy="14.6" rx="1.1" ry="1.3" fill="#1e293b" class="kawaii-eye"/>
      <ellipse cx="17.2" cy="14.6" rx="1.1" ry="1.3" fill="#1e293b" class="kawaii-eye"/>
      <circle cx="9.2" cy="16.2" r="1.1" fill="#fda4af"/>
      <circle cx="18.8" cy="16.2" r="1.1" fill="#fda4af"/>
      <path d="M12.3 16.7c.9.9 2.5.9 3.4 0" stroke="#1e293b" stroke-width="1.3" stroke-linecap="round"/>
    </svg>
  `,

  bowl: () => `
    <svg class="diet-icon diet-icon--wiggle" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="2.6" fill="#fb923c"/>
      <circle cx="17.5" cy="9.5" r="2.8" fill="#4ade80"/>
      <circle cx="13.8" cy="8.5" r="2.4" fill="#facc15"/>
      <path d="M4.5 13h19a9.5 9.5 0 0 1-19 0Z" fill="#14b8a6"/>
      <circle cx="11.2" cy="16.8" r="1" fill="#0f172a" class="kawaii-eye"/>
      <circle cx="16.8" cy="16.8" r="1" fill="#0f172a" class="kawaii-eye"/>
      <path d="M12.7 18.5c.7.7 1.9.7 2.6 0" stroke="#0f172a" stroke-width="1.2" stroke-linecap="round"/>
    </svg>
  `,

  sprout: () => `
    <svg class="diet-icon diet-icon--float" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M14 23v-9" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M14 14c0-4.6 3.4-7.5 8-7.5-.3 4.6-3.2 7.5-8 7.5Z" fill="#4ade80"/>
      <path d="M14 16c0-4-3-6.4-7-6.4.3 4 2.8 6.4 7 6.4Z" fill="#22c55e"/>
      <circle cx="12.5" cy="21" r="2.8" fill="#fde047"/>
      <circle cx="11.6" cy="20.8" r=".7" fill="#1e293b"/>
      <circle cx="13.4" cy="20.8" r=".7" fill="#1e293b"/>
    </svg>
  `,

  heartBeat: () => `
    <svg class="diet-icon diet-icon--heartbeat" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M14 23.5s-8.5-5.3-8.5-11.5A4.9 4.9 0 0 1 10.4 7c1.6 0 3 .8 3.6 2a4.2 4.2 0 0 1 3.6-2 4.9 4.9 0 0 1 4.9 5c0 6.2-8.5 11.5-8.5 11.5Z" fill="#fb7185"/>
      <circle cx="11.5" cy="13.2" r="1" fill="#1e293b" class="kawaii-eye"/>
      <circle cx="16.5" cy="13.2" r="1" fill="#1e293b" class="kawaii-eye"/>
      <path d="M12.7 15c.7.7 1.9.7 2.6 0" stroke="#1e293b" stroke-width="1.2" stroke-linecap="round"/>
    </svg>
  `,

  calendar: () => `
    <svg class="diet-icon diet-icon--wiggle" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="4" y="6" width="20" height="18" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/>
      <path d="M4 11h20v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1Z" fill="#f59e0b"/>
      <circle cx="10.5" cy="16.2" r="1" fill="#78350f" class="kawaii-eye"/>
      <circle cx="17.5" cy="16.2" r="1" fill="#78350f" class="kawaii-eye"/>
      <path d="M12.5 18.2c.8.8 2.2.8 3 0" stroke="#78350f" stroke-width="1.2" stroke-linecap="round"/>
    </svg>
  `,

  clock: () => `
    <svg class="diet-icon diet-icon--wiggle" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="8" cy="7.5" r="3" fill="#fda4af"/>
      <circle cx="20" cy="7.5" r="3" fill="#fda4af"/>
      <circle cx="14" cy="15.5" r="9.2" fill="#ffe4e6" stroke="#fb7185" stroke-width="1.6"/>
      <circle cx="11.2" cy="14.5" r="1" fill="#1e293b" class="kawaii-eye"/>
      <circle cx="16.8" cy="14.5" r="1" fill="#1e293b" class="kawaii-eye"/>
      <circle cx="9.6" cy="16.2" r="1.1" fill="#fda4af"/>
      <circle cx="18.4" cy="16.2" r="1.1" fill="#fda4af"/>
      <path d="M12.5 17.2c.8.8 2.2.8 3 0" stroke="#1e293b" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M14 10v2.2l1.6 1" stroke="#e11d48" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `,

  eraser: () => `
    <svg class="diet-icon diet-icon--eraser" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <g transform="rotate(-18 14 14)">
        <rect x="6" y="5" width="16" height="18" rx="4" fill="#fda4af" stroke="#e11d48" stroke-width="1.5"/>
        <rect x="6" y="14" width="16" height="9" rx="3" fill="#93c5fd" stroke="#2563eb" stroke-width="1.4"/>
        <circle cx="11.5" cy="10.2" r=".95" fill="#1e293b" class="kawaii-eye"/>
        <circle cx="16.5" cy="10.2" r=".95" fill="#1e293b" class="kawaii-eye"/>
        <path d="M12.8 11.8c.6.6 1.8.6 2.4 0" stroke="#1e293b" stroke-width="1.1" stroke-linecap="round"/>
      </g>
    </svg>
  `,
};
