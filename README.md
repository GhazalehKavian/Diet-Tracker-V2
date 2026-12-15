# Diet Tracker V2

یک اپلیکیشن تحت وب پیشرفته (PWA) و واکنش‌گرا برای پیگیری رژیم غذایی روی موبایل، دسکتاپ و انواع مانیتورها — بدون نیاز به نصب هیچ نرم‌افزاری روی سیستم کاربر.

## شروع سریع برای هوش مصنوعی و توسعه‌دهندگان

- **حافظه و وضعیت فعلی پروژه:** [memory.md](memory.md) (قبل از هر کاری حتماً خوانده شود)
- **نقشه راه و فازهای پروژه:** [docs/plans/roadmap.md](docs/plans/roadmap.md)
- **مستندات فنی:** [docs/technical/architecture.md](docs/technical/architecture.md)
- **مستندات دیتابیس:** [docs/technical/database-architecture.md](docs/technical/database-architecture.md)
- **راهنمای شورت‌کی‌ها و نسخه‌گذاری (برای کاربر):** [docs/devops/shortkeys-guide.md](docs/devops/shortkeys-guide.md)
- **مستندات بیزینس:** [docs/business/README.md](docs/business/README.md)

## ساختار پوشه‌ها

- `src/` — کدهای اصلی اپلیکیشن (HTML, CSS, JS, PWA Manifest, Service Worker)
- `docs/` — تمامی مستندات به تفکیک `business/`, `technical/`, `devops/`, `plans/`
- `scripts/` — اسکریپت‌های اعتبارسنجی و کمکی (Python 3.12)
- `tests/` — تست‌های خودکار پروژه
- `.github/workflows/` — پایپ‌لاین‌های CI/CD و دیپلوی خودکار روی GitHub Pages
