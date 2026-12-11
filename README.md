# أكاديمية براعم القرآن والعربية | Next.js 14 App

منهج تفاعلي مزدوج اللغة (عربي - إنجليزي) لتعليم الحروف والتجويد للأطفال غير الناطقين بالعربية، مبني باستخدام **Next.js 14 App Router** و **TypeScript** و **Tailwind CSS**.

---

## 🚀 المميزات Key Features

- 📖 **12 درساً متكاملاً**: يغطي أسماء الحروف، الحروف الثقيلة، التمييز بالرسم والنطق، مواضع الحروف، الحركات، السكون، التنوين، الشدة، المدود، القلقلة، الوقف، وهامزتا الوصل والقطع.
- 🕌 **أمثلة قرآنية من جزء عم**: جدول مفصل للأمثلة بالرسم العثماني مع الترجمة والترقيم الصوتي.
- 🎯 **اختبارات سريعة وتفاعلية**: اختبار اختيار من متعدد بعد كل درس مع تقييم فوري وشرح تربوي.
- 🌍 **دعم مزدوج اللغة**: إمكانية إظهار/إخفاء الترجمة الإنجليزية وتكييف الواجهة للأطفال الأعاجم.
- 🔊 **محاكاة صوتية تفاعلية**: استماع لنطق الحروف والحركات وحركات القلقلة.
- 📊 **متابع التقدم (Progress Tracker)**: حفظ إنجاز الطفل والدرجات في الـ LocalStorage.

---

## 🛠️ كيفية التشغيل Getting Started

### 1. تثبيت الحزم (Install Dependencies)
```bash
npm install
```

### 2. تشغيل سيرفر التطوير (Development Mode)
```bash
npm run dev
```
افتح المتصفح على: `http://localhost:3000`

### 3. البناء للإنتاج (Production Build)
```bash
npm run build
npm run start
```

---

## 📁 الهيكل التنظيمي للبرشروع (Project Structure)

```
quran-arabic-kids-nextjs/
├── app/
│   ├── layout.tsx         # Root layout with fonts & metadata
│   ├── page.tsx           # Main application state & interactive view
│   ├── globals.css        # Sticker styles, CSS variables & typography
│   ├── data/
│   │   └── curriculumData.ts # All 12 lessons, alphabet & quiz datasets
│   └── components/
│       ├── Header.tsx     # Top navbar with language toggle & score badge
│       ├── Hero.tsx       # Welcoming hero section with sticker styling
│       ├── ProgressTracker.tsx # Dynamic progress bar
│       ├── CurriculumNav.tsx # Interactive Table of Contents grid
│       ├── LessonCard.tsx # Lesson component wrapper
│       ├── QuizModal.tsx  # Dynamic interactive quiz popup
│       └── Footer.tsx     # Footer with credits & methodology notes
```

تم التطوير بحب ورعاية لخدمة براعم الناطقين بغير العربية.
