<div dir="rtl" align="center">
  
# 🚀 پورتفولیو حرفه‌ای حانیه رحیم

</div>

<div align="center">
  
![Next.js Badge](https://img.shields.io/badge/Next.js-16.2.10-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript Badge](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS Badge](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Next-Intl Badge](https://img.shields.io/badge/next--intl-4.x-green?style=for-the-badge)
![License Badge](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

</div>

---

## 📖 درباره پروژه

این یک **پورتفولیوی شخصی** دو زبانه (فارسی و انگلیسی) است که برای **حانیه رحیم**، توسعه‌دهنده فرانت‌اند، طراحی و پیاده‌سازی شده است. این پروژه با استفاده از جدیدترین تکنولوژی‌های وب ساخته شده و تجربه کاربری روان، مدرن و واکنش‌گرا را ارائه می‌دهد.

### ✨ ویژگی‌های برجسته

- 🔥 **ساختار مدرن**: مبتنی بر Next.js App Router
- 🌐 **چندزبانه**: پشتیبانی کامل از زبان‌های فارسی و انگلیسی
- 🎨 **طراحی زیبا**: رابط کاربری جذاب با Tailwind CSS
- 📱 **واکنش‌گرا**: نمایش عالی در تمام دستگاه‌ها
- ⚡ **عملکرد بالا**: بهینه‌سازی شده برای سرعت و سئو
- ♿ **دسترسی‌پذیری**: رعایت استانداردهای WCAG

---

## 📂 ساختار پروژه
src/
│
├── app/
│ ├── [locale]/ # صفحات چندزبانه
│ │ ├── layout.tsx # چیدمان مشترک
│ │ ├── page.tsx # صفحه اصلی (سروری)
│ │ ├── HomePageClient.tsx # صفحه اصلی (کلاینت)
│ │ ├── about/
│ │ │ └── page.tsx # صفحه درباره من
│ │ ├── projects/
│ │ │ ├── page.tsx # صفحه پروژه‌ها
│ │ │ └── [slug]/
│ │ │ └── page.tsx # صفحه جزئیات پروژه
│ │ ├── blog/
│ │ │ ├── page.tsx # صفحه وبلاگ
│ │ │ └── [slug]/
│ │ │ └── page.tsx # صفحه مقاله
│ │ ├── contact/
│ │ │ └── page.tsx # صفحه تماس
│ │ └── resume/
│ │ └── page.tsx # صفحه رزومه
│ │
│ ├── api/ # API Routes
│ ├── sitemap.ts # نقشه سایت
│ ├── robots.ts # فایل Robots
│ ├── favicon.ico # آیکون سایت
│ └── globals.css # استایل‌های عمومی
│
├── components/
│ ├── ui/ # کامپوننت‌های UI
│ │ ├── avatar.tsx
│ │ ├── badge.tsx
│ │ ├── button.tsx
│ │ └── card.tsx
│ └── ScrollIndicator.tsx # کامپوننت اسکرول
│
├── providers/ # Providerها
├── hooks/ # هوک‌های سفارشی
├── lib/ # کتابخانه‌ها و ابزارها
├── messages/ # فایل‌های ترجمه
│ ├── fa.json # ترجمه فارسی
│ └── en.json # ترجمه انگلیسی
│
├── constants/ # ثابت‌ها
├── data/ # داده‌های استاتیک
│ └── homeData.ts # داده‌های صفحه اصلی
│
└── types/ # تایپ‌های TypeScript


---

## 🗺️ صفحات پروژه

| مسیر | صفحه | توضیحات |
|------|------|----------|
| `/` یا `/fa` | صفحه اصلی | معرفی شخصی، مهارت‌ها، پروژه‌ها و نظرات |
| `/about` | درباره من | اطلاعات کامل درباره توسعه‌دهنده |
| `/projects` | پروژه‌ها | لیست تمام پروژه‌ها |
| `/projects/[slug]` | جزئیات پروژه | نمایش کامل یک پروژه خاص |
| `/blog` | وبلاگ | مقالات و مطالب آموزشی |
| `/blog/[slug]` | جزئیات مقاله | نمایش کامل یک مقاله |
| `/contact` | تماس با من | فرم ارتباط با توسعه‌دهنده |
| `/resume` | رزومه | مشاهده و دانلود رزومه |

---

## 📦 پکیج‌های استفاده شده

### 🚀 فریم‌ورک و هسته

| پکیج | نسخه | کاربرد |
|------|------|--------|
| `next` | 16.2.10 | فریم‌ورک اصلی |
| `react` | 19.x | کتابخانه رابط کاربری |
| `react-dom` | 19.x | رندرینگ React |

### 🌐 چندزبانه

| پکیج | نسخه | کاربرد |
|------|------|--------|
| `next-intl` | 4.x | مدیریت چندزبانه و ترجمه‌ها |

### 🎨 استایل و UI

| پکیج | نسخه | کاربرد |
|------|------|--------|
| `tailwindcss` | 4.x | فریم‌ورک استایل‌دهی |
| `@tailwindcss/postcss` | - | پلاگین PostCSS برای Tailwind |
| `class-variance-authority` | - | مدیریت استایل‌های شرطی |
| `clsx` | - | ترکیب کلاس‌های شرطی |
| `tailwind-merge` | - | ادغام کلاس‌های Tailwind |

### 🧩 کامپوننت‌های Radix UI

| پکیج | کاربرد |
|------|--------|
| `@radix-ui/react-avatar` | نمایش آواتار با قابلیت Fallback |
| `@radix-ui/react-slot` | ترکیب کامپوننت‌ها |

### 🎯 آیکون‌ها

| پکیج | کاربرد |
|------|--------|
| `lucide-react` | مجموعه آیکون‌های زیبا |
| `react-icons` | آیکون‌های شبکه‌های اجتماعی |

### 🛠️ ابزارهای توسعه

| پکیج | کاربرد |
|------|--------|
| `typescript` | تایپ‌گذاری قوی |
| `postcss` | پردازش CSS |
| `autoprefixer` | پشتیبانی از مرورگرها |

---

## 🚀 نصب و راه‌اندازی

### پیش‌نیازها

- Node.js 18.x یا بالاتر
- npm یا yarn یا pnpm

### مراحل نصب

```bash
# 1. کلون کردن پروژه
git clone https://github.com/your-username/portfolio.git
cd portfolio

# 2. نصب وابستگی‌ها
npm install
# یا
yarn install
# یا
pnpm install

# 3. اجرای پروژه در حالت توسعه
npm run dev
# یا
yarn dev
# یا
pnpm dev

# 4. ساخت پروژه برای انتشار
npm run build
# یا
yarn build
# یا
pnpm build