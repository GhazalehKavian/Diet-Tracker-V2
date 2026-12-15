# طرح جامع معماری، زیرساخت، دیتابیس و کامپوننت‌ها (Infrastructure Plan)

این سند پاسخ کامل فنی به ۵ محور زیرساختی پیش از شروع پیاده‌سازی فیچرهاست و با در نظر گرفتن محدودیت **عدم نصب نرم‌افزار لوکال**، **حداقل هزینه (رایگان)** و **اجرای ۱۰۰٪ آفلاین + آنلاین** طراحی شده است.

---

## ۱. معماری و زیرساخت پیشنهادی (Architecture)

```
┌─────────────────────────────────────────────────────────────────┐
│                    کاربر (موبایل / دسکتاپ / PWA)                 │
│  ┌───────────────────┐  ┌──────────────────┐  ┌──────────────┐ │
│  │ UI Web Components │  │  Offline Store   │  │ Service      │ │
│  │ (Vanilla ES6+)    │◄─┤  (IndexedDB +    │◄─┤ Worker       │ │
│  │                   │  │   Sync Queue)    │  │ (Cache+Push) │ │
│  └─────────┬─────────┘  └────────┬─────────┘  └──────┬───────┘ │
└────────────┼─────────────────────┼───────────────────┼─────────┘
             │                     │ Sync (وقتی آنلاین شد) │ Push
             ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────────────┐
│             لایه ابری رایگان (Supabase Free Tier)              │
│  ┌──────────────┐  ┌──────────────────┐  ┌───────────────────┐ │
│  │ Supabase Auth│  │ PostgreSQL + RLS │  │ Storage + Edge    │ │
│  │ (User/Admin) │  │ (ایزوله‌سازی داده)│  │ Functions (Push & │ │
│  │              │  │                  │  │  PDF/OCR Parser)  │ │
│  └──────────────┘  └──────────────────┘  └───────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### اجزای اصلی:
1. **فرانت‌اند و PWA (بدون Build Step):** HTML5 + CSS3 (طراحی اختصاصی بر پایه ۳ اسکیل UI) + Vanilla ES6 Modules + **Web Components** (کامپوننت‌های بومی مرورگر).
2. **موتور آفلاین-اول (Offline-First + Sync Queue):**
   - هر ثبت غذا، وزن یا تغییر پروفایل ابتدا در **IndexedDB** مرورگر ذخیره می‌شود (سرعت آنی، کارکرد ۱۰۰٪ بدون اینترنت).
   - تغییرات در یک صف همگام‌سازی (`sync_queue`) قرار می‌گیرند و به محض اتصال به اینترنت به سرور ارسال می‌شوند.
3. **بک‌اند و دیتابیس ابری (Supabase Free Tier):**
   - بدون نصب هیچ نرم‌افزاری روی سیستم شما.
   - دیتابیس **PostgreSQL** واقعی + احراز هویت (Auth) + **Row-Level Security (RLS)** برای تضمین اینکه هر کاربر فقط داده‌های خودش را ببیند و ادمین دسترسی نظارتی داشته باشد.
   - **Supabase Storage** برای نگهداری امن فایل‌های PDF رژیم و تصاویر آزمایش‌ها.
   - **Edge Functions** برای ارسال نوتیفیکیشن پس‌زمینه (Web Push) و پردازش عکس/PDF رژیم.

---

## ۲. طراحی دیتابیس و ارتباط جداول (Database Schema & Relations)

### الف) جداول هسته و کاربران (فاز ۱)
- `profiles`: `id (PK, FK -> auth.users)`, `full_name`, `role ('user' | 'admin')`, `gender ('female' | 'male' | 'other')`, `birth_date`, `height_cm`, `target_weight_kg`, `diet_goal`, `created_at`
- `user_preferences`: `id (PK)`, `user_id (FK -> profiles)`, `likes (jsonb)`, `dislikes (jsonb)`, `allergies (jsonb)`, `medications (jsonb)`, `daily_routine (jsonb)`

### ب) جداول برنامه غذایی و رصد روزانه (فاز ۲)
- `diet_plans`: `id (PK)`, `user_id (FK -> profiles)`, `created_by (FK -> profiles)`, `title`, `start_date`, `end_date`, `source_file_url`, `is_active`
- `meal_slots`: `id (PK)`, `plan_id (FK -> diet_plans)`, `title` (مثلاً صبحانه، ناهار، میان‌وعده)، `scheduled_time` (برای آلارم)، `sort_order`, `is_workout_only`
- `meal_options`: `id (PK)`, `slot_id (FK -> meal_slots)`, `description`, `items_json (jsonb)`, `frequency_rule` (مثلاً `weekly:1`, `monthly:2`, `if_tolerated`)
- `daily_rules`: `id (PK)`, `plan_id (FK -> diet_plans)`, `rule_text`, `target_count` (مثلاً ۶ تا ۸ لیوان آب)
- `food_logs`: `id (PK)`, `user_id (FK -> profiles)`, `log_date`, `slot_id (nullable FK)`, `option_id (nullable FK)`, `adherence_status ('on_plan' | 'less' | 'extra')`, `custom_note`, `logged_at`, `sync_status`
- `weight_logs`: `id (PK)`, `user_id (FK -> profiles)`, `weight_kg`, `measured_at`, `note`
- `push_subscriptions`: `id (PK)`, `user_id (FK -> profiles)`, `endpoint`, `keys_json`, `timezone`

### ج) جداول ادمین، آزمایش‌ها و سیکل بانوان (فاز ۳ و ۴)
- `food_catalog`: `id (PK)`, `name`, `default_unit`, `calories_per_unit`, `tags` (بانک غذا برای ادمین/دکتر)
- `lab_records`: `id (PK)`, `user_id (FK -> profiles)`, `test_date`, `title`, `file_url`, `notes`
- `lab_metrics`: `id (PK)`, `record_id (FK -> lab_records)`, `metric_name` (مثل Iron, Vit_D), `value`, `unit`, `status ('low' | 'normal' | 'high')`
- `cycle_settings`: `user_id (PK, FK -> profiles)`, `avg_cycle_days`, `avg_period_days`, `heavy_bleeding (bool)`
- `cycle_logs`: `id (PK)`, `user_id (FK -> profiles)`, `period_start_date`, `period_end_date`, `flow_level`, `pms_symptoms (jsonb)`

---

## ۳. معماری کامپوننت‌محور رابط کاربری (Component-Based UI)
برای اینکه ظاهر برنامه تمیز بماند و حتی بتوانید بخش‌های ظاهری را با کمک AIهای دیگر تولید کرده و به پروژه وصل کنید:
- **پوشه‌بندی پیشنهادی در `src/`:**
  - `src/js/components/base/` — کامپوننت‌های پایه (`app-button`, `app-modal`, `app-toast`, `app-card`) با رعایت انیمیشن‌های `emil-esign-engd` (`scale(0.97)`, `ease-out`).
  - `src/js/components/layout/` — پوسته اصلی (`app-shell`, `nav-bar` ریسپانسیو موبایل/دسکتاپ).
  - `src/js/components/features/` — کامپوننت‌های بیزینسی مجزا (`auth-form`, `profile-wizard`, `fun-timeline`, `meal-table`, `weight-chart`).
  - `src/css/tokens.css` — متغیرهای رنگ، تایپوگرافی و فاصله‌ها (`frontend-design`).
  - `src/js/services/` — سرویس‌های داده (`auth-service`, `sync-service`, `notification-service`, `pdf-parser-service`).

---

## ۴. مزایا و معایب صادقانه پیشنهادها (Pros & Cons)

| بخش | راه‌حل پیشنهادی | مزایا (Pros) | معایب و ریسک‌ها (Cons) |
| :--- | :--- | :--- | :--- |
| **فرانت‌اند** | Vanilla Web Components + CSS Tokens (بدون React/Node) | ۱. صفر نصب نرم‌افزار<br>۲. سرعت لود بسیار بالا<br>۳. ادغام راحت کدهای ظاهری AIهای دیگر | برای فرم‌های خیلی پیچیده باید مدیریت State را خودمان تمیز بنویسیم. |
| **بک‌اند و DB** | Supabase Free Tier (PostgreSQL + RLS + Auth) | ۱. رایگان و بدون سرور لوکال<br>۲. امنیت واقعی بین کاربران در سطح دیتابیس (RLS)<br>۳. همگام‌سازی خودکار بین دستگاه‌ها | در پلن رایگان اگر **۷ روز متوالی** هیچ درخواستی نباشد پروژه موقتاً Sleep می‌شود (با ۱ کلیک بیدار می‌شود). |
| **آفلاین کامل** | IndexedDB + Sync Queue | کارکرد ۱۰۰٪ امکانات بدون اینترنت و سینک خودکار بعد از اتصال | در ویرایش هم‌زمان یک رکورد در دو دستگاه آفلاین نیاز به قانون `Last-Write-Wins` داریم. |
| **نوتیفیکیشن پس‌زمینه** | Web Push API + Service Worker | ارسال یادآور وعده‌ها حتی وقتی تب مرورگر بسته است | در گوشی‌های آیفون (iOS) کاربر حتماً باید سایت را `Add to Home Screen` کند تا نوتیفیکیشن کار کند. |
| **خواندن PDF/عکس رژیم** | `pdf.js` در مرورگر برای PDF دیجیتال + Edge Function با مدل بینایی برای عکس کاغذ | عدم نیاز به ورود دستی ده‌ها خط غذا | عکس‌های تار یا دست‌نویس ممکن است نیاز به تایید/ویرایش سریع کاربر قبل از ذخیره نهایی داشته باشند. |
| **دواپس** | گیت‌هاب + تست محلی `pre-push` (بدون Actions) | صفر محدودیت دقیقه و هزینه، انتقال راحت بین سیستم‌ها با `memory.md` | تست‌ها قبل از Push روی سیستم خود کاربر اجرا می‌شوند (نیاز به پایتون ۳.۱۲ که دارید). |
