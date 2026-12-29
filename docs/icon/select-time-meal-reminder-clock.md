# Icon Spec — SELECT_TIME_MEAL_REMINDER (Wooden Clock)

این سند پرامپت و استاندارد رسمی آیکون **`SELECT_TIME_MEAL_REMINDER`** در کل پروژه **Diet Tracker V2** است.

---

## [ROLE & PROJECT USAGE RULE]
Canonical project-wide icon for concept `SELECT_TIME_MEAL_REMINDER` (time selection, meal scheduling, or health reminder timing in a diet and wellness tracking app). Always use this exact wooden clock character and visual language across the entire app for this concept (`DietIcons.clock()`); do NOT use it for Clear/Delete Logs, Undo, Refresh, Export, Archive, or permanent account deletion.

## [CHARACTER & VISUAL SPEC]
Endearing, modern friendly UI wooden clock icon tilted slightly with a gentle twinkling wink on one eye, a glossy dark other eye, soft rosy blush cheeks, and a subtle warm smile. Clean minimalist rounded dial with muted brown hour/minute markers and hands. Warm honey-straw, caramel-wood, and muted brown color palette matching the canonical broom icon, with tiny soft golden four-point sparkles around the rim. Centered 1:1 icon, no text, no numbers, no leaves, no sprouts, no cartoon arms, no alarm bells, no badges, no borders, no frames.

## [STATIC ICON OUTPUT]
Transparent background (alpha channel only, no white/solid background, no checkerboard). Deliver as a crisp 1:1 transparent icon asset (PNG/SVG/ICO as needed).
- Usage: `DietIcons.clock({ animated: false })`

## [MOTION ICON OUTPUT]
Transparent background (alpha channel only, no white/solid background, no checkerboard). Seamless looping motion (GIF/Lottie/WebM/APNG with alpha) where the clock hands slowly tick forward, the wink and rosy blush stay gentle and warm, and the tiny golden sparkles shimmer softly; static centered camera.
- Usage: `DietIcons.clock({ animated: true })` (default across all time pickers and meal scheduling controls)

## [NEGATIVE CONSTRAINTS]
No background color, no solid white backdrop, no mockup, no text, no numbers/labels, no leaves or sprouts, no cartoon arms or alarm bells, no harsh neon, no angry face.
