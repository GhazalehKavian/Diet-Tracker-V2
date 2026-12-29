# Icon Spec — CLEAR_DELETE_DATA (Kawaii Straw Broom)

این سند پرامپت و استاندارد رسمی آیکون **`CLEAR_DELETE_DATA`** در کل پروژه **Diet Tracker V2** است.

---

## [ROLE & PROJECT USAGE RULE]
Canonical project-wide icon for concept `CLEAR_DELETE_DATA` (clear, purge, wipe, or delete data/records/cache).
- Always use this exact broom character and style across the entire app for this concept (`DietIcons.broom()` / `DietIcons.eraser()`).
- Do **NOT** use it for Undo, Refresh, Export, Archive, or permanent account deletion unless explicitly specified.

## [CHARACTER & VISUAL SPEC]
Kawaii straw broom character tilted diagonally while sweeping, happy smiling face with glossy dark eyes and rosy cheeks, sweeping small pastel blue and peach 3D data cubes, tiny paper scraps, soft white dust puff, curved mint-cyan glowing sweep trail, and tiny sparkles. Soft rounded silhouettes, gentle gradients, subtle crisp outlines, honey-straw bristles, caramel-wood handle, muted brown bands. Centered 1:1 icon, no text, no badges, no borders, no frames.

## [STATIC ICON OUTPUT]
Transparent background (alpha channel only, no white/solid background, no checkerboard).
- Usage: `DietIcons.broom({ animated: false })`

## [MOTION ICON OUTPUT]
Transparent background (alpha channel only, no white/solid background, no checkerboard), seamless looping sweeping motion pushing the cubes and scraps out of the frame while the mint trail and sparkles shimmer smoothly, static centered camera.
- Usage: `DietIcons.broom({ animated: true })` (default in calendar, time picker, chips, workout list)

## [NEGATIVE CONSTRAINTS]
No background color, no solid white backdrop, no mockup, no text, no skull, no red X, no angry face.
