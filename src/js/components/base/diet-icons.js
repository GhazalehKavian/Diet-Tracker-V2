/**
 * Reusable diet-themed SVG icons with subtle GPU-accelerated CSS motion.
 */
export const DietIcons = {
  apple: () => `
    <svg class="diet-icon diet-icon--float" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path class="diet-icon__leaf" d="M12 6c0-2.5 2-4 4.5-4-.2 2.4-1.8 4-4.5 4Z" fill="#15803d"/>
      <path d="M12 6.5c-3.8 0-6.5 2.7-6.5 6.8 0 4.3 2.8 8.2 5 8.2.8 0 1.2-.4 1.5-.4s.7.4 1.5.4c2.2 0 5-3.9 5-8.2 0-4.1-2.7-6.8-6.5-6.8Z" fill="#d96b43"/>
      <path d="M9.2 10.2c-.8.8-1.2 2-1.1 3.3" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
    </svg>
  `,

  bowl: () => `
    <svg class="diet-icon diet-icon--wiggle" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h16a8 8 0 0 1-16 0Z" fill="#0f5c4d"/>
      <circle cx="9" cy="9.5" r="2" fill="#d96b43"/>
      <circle cx="14.5" cy="9" r="2.2" fill="#22c55e"/>
      <path d="M12 6.5c1.2 0 2.2.8 2.5 2H9.5c.3-1.2 1.3-2 2.5-2Z" fill="#eab308"/>
    </svg>
  `,

  sprout: () => `
    <svg class="diet-icon diet-icon--pulse" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20v-8" stroke="#0f5c4d" stroke-width="2" stroke-linecap="round"/>
      <path d="M12 12c0-4 3-6.5 7-6.5-.3 4-2.8 6.5-7 6.5Z" fill="#16a34a"/>
      <path d="M12 14c0-3.5-2.6-5.5-6-5.5.2 3.5 2.4 5.5 6 5.5Z" fill="#0f5c4d"/>
    </svg>
  `,

  heartBeat: () => `
    <svg class="diet-icon diet-icon--heartbeat" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 8.8 6c1.4 0 2.6.7 3.2 1.8A3.7 3.7 0 0 1 15.2 6a4.3 4.3 0 0 1 4.3 4.3c0 5.5-7.5 10.2-7.5 10.2Z" fill="currentColor" opacity=".95"/>
    </svg>
  `,
};
