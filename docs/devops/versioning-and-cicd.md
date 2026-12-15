# راهنمای فنی نسخه‌گذاری و CI/CD (DevOps Documentation)

این سند فرآیند نسخه‌گذاری، گیت و پایپ‌لاین‌های خودکار پروژه را برای تیم فنی و هوش مصنوعی توضیح می‌دهد. (کاربر برای استفاده روزمره کافی است فقط فایل [shortkeys-guide.md](shortkeys-guide.md) را بخواند.)

---

## ۱. مخزن گیت و امنیت
- **آدرس مخزن:** `https://github.com/GhazalehKavian/Diet-Tracker-V2`
- **شاخه اصلی:** `main`
- **امنیت دسترسی:** توکن دسترسی گیت‌هاب در `Windows Credential Manager` (`wincred`) سیستم ذخیره شده است. **هرگز** توکن یا کلید محرمانه را در فایل‌های پروژه یا پیام‌های کامیت قرار ندهید.

---

## ۲. استاندارد نسخه‌گذاری (Semantic Versioning)
نسخه پروژه در فایل `VERSION` در ریشه پروژه نگهداری می‌شود و از فرمت `MAJOR.MINOR.PATCH` پیروی می‌کند:
- **PATCH (`0.1.x`):** رفع باگ یا اصلاحات جزئی.
- **MINOR (`0.x.0`):** اضافه شدن قابلیت جدید بدون شکستن ساختار قبلی.
- **MAJOR (`x.0.0`):** تغییرات اساسی یا نسخه نهایی بزرگ.

هر نسخه رسمی با یک تگ گیت به شکل `vX.Y.Z` ثبت و به گیت‌هاب ارسال می‌شود.

---

## ۳. پایپ‌لاین‌های خودکار (GitHub Actions)
1. **CI (`.github/workflows/ci.yml`):**
   - روی هر `push` یا `pull_request` به شاخه `main` اجرا می‌شود.
   - اسکریپت `scripts/validate.py` و تست‌های `tests/test_structure.py` را اجرا می‌کند تا از سلامت ساختار پروژه، معتبر بودن `manifest.webmanifest`، وجود Service Worker و نبود خطا اطمینان حاصل شود.
2. **CD (`.github/workflows/deploy.yml`):**
   - پس از هر `push` به `main`، محتوای پوشه `src/` را به‌صورت خودکار روی **GitHub Pages** منتشر می‌کند.
   - آدرس زنده اپلیکیشن: `https://ghazalehkavian.github.io/Diet-Tracker-V2/` (پس از فعال‌سازی GitHub Pages در تنظیمات مخزن روی حالت `GitHub Actions`).
