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

  /**
   * Canonical CLEAR_DIET_LOGS icon: Kawaii straw broom sweeping pastel nutrition leaves, water droplets & seeds.
   * @param {{ animated?: boolean }} [opts]
   */
  broom: ({ animated = true } = {}) => `
    <svg class="diet-icon diet-icon--broom ${animated ? 'is-animated' : ''}" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="broomStraw" x1="12" y1="14" x2="22" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fde047"/>
          <stop offset="100%" stop-color="#eab308"/>
        </linearGradient>
        <linearGradient id="broomTrail" x1="4" y1="30" x2="25" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#5eead4" stop-opacity="0"/>
          <stop offset="60%" stop-color="#5eead4" stop-opacity="0.75"/>
          <stop offset="100%" stop-color="#99f6e4" stop-opacity="0.95"/>
        </linearGradient>
      </defs>

      <!-- Mint-cyan glowing sweep trail -->
      <path class="broom-trail" d="M5 30c6 1.5 13 0.5 19-3.2" stroke="url(#broomTrail)" stroke-width="2.6" stroke-linecap="round"/>

      <!-- Pastel green nutrition leaves, soft blue water droplets, tiny grain/seed accents & white dust puff -->
      <g class="broom-debris">
        <!-- Pastel green nutrition leaf -->
        <path d="M5 25.8c0-2.6 2.2-4.2 4.8-4-0.2 2.6-2.2 4.2-4.8 4Z" fill="#86efac" stroke="#16a34a" stroke-width="0.8"/>
        <!-- Soft blue water droplet -->
        <path d="M11.6 24.4c0.9 1.3 1.4 2.1 1.4 2.9a1.4 1.4 0 1 1-2.8 0c0-0.8 0.5-1.6 1.4-2.9Z" fill="#93c5fd" stroke="#2563eb" stroke-width="0.75"/>
        <!-- Tiny grain/seed accents -->
        <ellipse cx="8.2" cy="21.8" rx="1.2" ry="0.75" transform="rotate(-25 8.2 21.8)" fill="#fde68a" stroke="#d97706" stroke-width="0.6"/>
        <ellipse cx="4.8" cy="22" rx="0.95" ry="0.6" transform="rotate(20 4.8 22)" fill="#fed7aa" stroke="#ea580c" stroke-width="0.55"/>
        <!-- Soft white dust puff -->
        <circle cx="5.4" cy="29.4" r="1.6" fill="#ffffff" opacity="0.88"/>
        <circle cx="7.6" cy="30.1" r="1.2" fill="#ffffff" opacity="0.78"/>
      </g>

      <!-- Tiny shimmering sparkles -->
      <g class="broom-sparkles">
        <path d="M7 17.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z" fill="#5eead4"/>
        <circle cx="29" cy="14" r="1.1" fill="#fde047"/>
      </g>

      <!-- Kawaii Straw Broom Character -->
      <g class="broom-body">
        <!-- Caramel-wood handle -->
        <path d="M26.5 4.2L18.2 15.5" stroke="#8d5b34" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M26.5 4.2L18.2 15.5" stroke="#c68b59" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Muted brown bands -->
        <rect x="14.2" y="13.8" width="7.2" height="2.6" rx="1.2" transform="rotate(34 17.8 15.1)" fill="#78492a" stroke="#5c361d" stroke-width="0.9"/>

        <!-- Honey-straw bristles -->
        <path d="M14.5 15.2l7.2 4.8c2.2 3.2 2.4 6.6 1.2 9.2-3.8 1.2-8.2-0.4-11.2-3.4 0.3-3.6 1.2-7.2 2.8-10.6z" fill="url(#broomStraw)" stroke="#a16207" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M14.2 25.5l1.3-2.5M17.2 27.3l1.1-2.6M20.2 28.1l0.6-2.4" stroke="#a16207" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>

        <!-- Happy smiling face with glossy eyes & rosy cheeks -->
        <circle cx="15.8" cy="20.4" r="1.05" fill="#1e293b" class="kawaii-eye"/>
        <circle cx="15.5" cy="20" r="0.35" fill="#ffffff"/>
        <circle cx="19.3" cy="22.1" r="1.05" fill="#1e293b" class="kawaii-eye"/>
        <circle cx="19" cy="21.7" r="0.35" fill="#ffffff"/>
        <circle cx="14.4" cy="21.4" r="0.9" fill="#fda4af"/>
        <circle cx="20.3" cy="23.4" r="0.9" fill="#fda4af"/>
        <path d="M16.2 22.3c.6.7 1.6.9 2.2.3" stroke="#1e293b" stroke-width="1" stroke-linecap="round"/>
      </g>
    </svg>
  `,

  eraser: () => DietIcons.broom({ animated: true }),
};
