# Icon Spec — CLEAR_DIET_LOGS (Kawaii Straw Broom)

این سند پرامپت و استاندارد رسمی آیکون **`CLEAR_DIET_LOGS`** در کل پروژه **Diet Tracker V2** است.

---

## [ROLE & PROJECT USAGE RULE]
Canonical project-wide icon for concept `CLEAR_DIET_LOGS` (clear, purge, wipe, or delete diet, meal, calorie, or health tracking entries). Always use this exact broom character and visual style across the entire app for this concept (`DietIcons.broom()` / `DietIcons.eraser()`); do NOT use it for Undo, Refresh, Export, Archive, or permanent account deletion unless explicitly specified.

## [CHARACTER & VISUAL SPEC]
Kawaii straw broom character tilted diagonally while sweeping, happy smiling face with glossy dark eyes and rosy cheeks, sweeping small pastel green nutrition leaves, soft blue water droplets, tiny grain/seed accents, a soft white dust puff, a curved mint-cyan glowing sweep trail, and tiny sparkles. Soft rounded silhouettes, gentle gradients, subtle crisp outlines, honey-straw bristles, caramel-wood handle, muted brown binding bands. Centered 1:1 icon, no text, no badges, no borders, no frames.

## [STATIC ICON OUTPUT]
Transparent background (alpha channel only, no white/solid background, no checkerboard). Deliver as a crisp 1:1 transparent icon asset (PNG/SVG/ICO as needed).
- Usage: `DietIcons.broom({ animated: false })`

## [MOTION ICON OUTPUT]
Transparent background (alpha channel only, no white/solid background, no checkerboard). Seamless looping cleaning animation (GIF/Lottie/WebM/APNG with alpha) where the broom performs a gentle back-and-forth sweeping arc, pushing the nutrition leaves, water droplets, and dust puff out of the frame while the mint trail and sparkles shimmer smoothly; static centered camera.
- Usage: `DietIcons.broom({ animated: true })` (default across calendar, time picker, chips, workout list)

## [NEGATIVE CONSTRAINTS]
No background color, no solid white backdrop, no mockup, no text, no skull, no red X, no angry face, no unrelated 3D data cubes.
