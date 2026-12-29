# Icon Spec — MAIN_SYSTEM_DIET_HEALTH_TRACKER (Main App Brand Emblem)

این سند پرامپت و استاندارد رسمی لوگوی اصلی سامانه (**`MAIN_SYSTEM_DIET_HEALTH_TRACKER`**) در کل پروژه **Diet Tracker V2** است.

---

## [ROLE & PROJECT USAGE RULE]
Canonical main app logo icon for concept `MAIN_SYSTEM_DIET_HEALTH_TRACKER` (diet monitoring, balanced nutrition, and health tracking platform). Use consistently as the primary brand emblem across the app (`DietIcons.mainEmblem()` / `src/assets/icons/main-emblem.png`); do NOT use it for Clear/Delete Logs, Time Selection, or Date Selection.

## [CHARACTER & VISUAL SPEC — STRICT LOCK]
- **Palette:** warm honey-straw, caramel-wood, muted brown, pastel green, soft purple, soft mint-green.
- **Left:** full-body friendly Iranian boy with thick dark hair, expressive dark eyebrows, pastel green hoodie, leaning forward with elbows/forearms resting on the rim of the center plate.
- **Right:** full-body friendly Iranian girl with thick dark ponytail tied with a bow, soft purple hoodie, left eye winking, right eye open and still, making a peace sign with her raised fingers, small floating hearts around her.
- **Center:** soft cream 3-section dinner plate divided cleanly into 3 sections: (1) grilled meat/protein slices (no skewers), (2) fresh salad and yogurt, (3) flatbread, potatoes, and rice.
- **Flanks:** two small cream side bowls on the lower left and lower right — one with mixed nuts, one with fresh fruit.
- **Pulse line:** a single clean glowing mint-green heartbeat pulse line with a small heart centered behind the plate (not duplicated or mirrored).
- **Accents:** tiny soft golden four-point sparkles only.

## [STATIC ICON OUTPUT]
Transparent background (alpha channel only, no solid white, no checkerboard).
- Usage: Header next to `Diet Tracker V2` (`animated: false`) and large modal preview on click.

## [MOTION ICON OUTPUT]
Transparent background (alpha channel only). Seamless looping motion: girl's left eye wink, floating/pulsing hearts, pulsing central heart, shimmering golden sparkles, and subtle breathing/leaning motion; static centered camera.
- Usage: Login / Sign-Up heading next to `خوش برگشتی رفیق!` and `بیا با هم شروع کنیم!` (`DietIcons.mainEmblem({ animated: true })`)

## [NEGATIVE CONSTRAINTS]
No solid background, no white board/card, no Save or share UI buttons, no text or labels, no frames or borders, no skewers, no duplicated pulse line, no harsh neon.
