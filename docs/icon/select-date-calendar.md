# Icon Spec — SELECT_DATE_CALENDAR (Wooden Calendar)

این سند پرامپت و استاندارد رسمی آیکون **`SELECT_DATE_CALENDAR`** در کل پروژه **Diet Tracker V2** است.

---

## [ROLE & PROJECT USAGE RULE]
Canonical icon for `SELECT_DATE_CALENDAR` in a diet/health app (`DietIcons.calendar()`). Use consistently for date selection; do NOT use for Clear Logs, Time Selection, Undo, or Export.

## [CHARACTER & VISUAL SPEC]
Wooden calendar icon, warm smile, rosy cheeks, honey-straw/caramel-wood/muted-brown palette matching the broom and clock. Centered 1:1, no text, no leaves, no borders.

## [STATIC ICON OUTPUT]
Transparent background (alpha only). Selected date square with subtle golden glow and tiny sparkles.
- Usage: `DietIcons.calendar({ animated: false })` (default in date picker fields)

## [MOTION ICON OUTPUT]
Transparent background (alpha only). Seamless looping page-flipping motion showing months/years passing with soft golden sparkle shimmer; static camera.
- Usage: `DietIcons.calendar({ animated: true })`

## [NEGATIVE CONSTRAINTS]
No solid background, no mockup, no text, no leaves, no harsh neon.
