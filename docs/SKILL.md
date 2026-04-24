---
name: studio-brand-builder
description: "Use this skill whenever building websites, landing pages, web apps, or any frontend UI for the Studio brand or for Studio clients. Triggers on: website design, landing page, portfolio, build a page, create a component, design a section, client website, e-commerce site, mobile-responsive page, bilingual Arabic/English site, or any web development task. Also use when the user mentions brand colors, brand guidelines, Studio style, or asks to build anything visual. This skill defines the complete brand system, design tokens, code standards, and quality checklist."
---

# Studio Brand Builder Skill

> **آخر تحديث:** أبريل 2026
> **الإصدار:** 1.0.0
> **قابل للتحديث:** نعم — عدّل أي قسم بدون ما يتأثر الباقي

---

## متى تستخدم هذا الـ Skill

- بناء أي صفحة ويب أو مكوّن UI
- تصميم موقع لعميل جديد
- إنشاء landing page أو بورتفوليو
- بناء متجر إلكتروني أو تطبيق ويب
- أي مهمة فيها HTML/CSS/JS/React/Next.js

---

## القسم 1: هوية العلامة التجارية (Brand Identity)

### الاسم
- **الاسم الرسمي:** STUDIO
- **الاسم الكامل:** Studio Digital Design
- **الشعار النصي:** حرف S داخل دائرة بتدرج زيتوني-جوزي

### الشخصية
- **النبرة:** احترافية، واثقة، هادئة، فخمة
- **ليس:** صاخبة، رخيصة، مبالغة، طفولية
- **الإلهام:** وكالات التصميم الفاخرة، العمارة المعاصرة، الموضة الراقية

### الرسالة الأساسية
- عربي: "نصمم تجارب رقمية استثنائية"
- إنجليزي: "We Craft Digital Experiences"

> **🔄 للتحديث:** غيّر الاسم أو الرسالة أعلاه فقط — باقي الـ Skill يتكيف تلقائياً

---

## القسم 2: نظام الألوان (Color System)

### الألوان الأساسية

```
الزيتوني (Primary):
  - الأساسي:     #5C6B4F
  - الفاتح:      #7A8B6A
  - الغامق:      #4A5740
  - الشفاف:     rgba(92, 107, 79, 0.08)

الجوزي (Secondary):
  - الأساسي:     #8B7355
  - الفاتح:      #A68E6F
  - الغامق:      #6B5A42
  - الشفاف:     rgba(139, 115, 85, 0.08)

الأوف وايت (Background):
  - الأساسي:     #FAF8F5
  - السطح:      #F0EDE8
  - الدافئ:      #E8E2DA

الداكن (Dark):
  - الأساسي:     #2C2C2C
  - الثانوي:     #3A3A3A
  - النص:        #525252

النص:
  - الأساسي:     #2C2C2C
  - الثانوي:     #666666
  - الخافت:      #888888
  - المعكوس:    #FAF8F5
```

### CSS Variables (انسخها لكل مشروع)

```css
:root {
  --olive:          #5C6B4F;
  --olive-light:    #7A8B6A;
  --olive-dark:     #4A5740;
  --olive-ghost:    rgba(92, 107, 79, 0.08);
  --walnut:         #8B7355;
  --walnut-light:   #A68E6F;
  --walnut-dark:    #6B5A42;
  --walnut-ghost:   rgba(139, 115, 85, 0.08);
  --offwhite:       #FAF8F5;
  --surface:        #F0EDE8;
  --warm:           #E8E2DA;
  --dark:           #2C2C2C;
  --dark-2:         #3A3A3A;
  --text:           #2C2C2C;
  --text-2:         #666666;
  --text-3:         #888888;
  --text-inverse:   #FAF8F5;
  --gradient-brand: linear-gradient(135deg, #5C6B4F, #8B7355);
  --gradient-cta:   linear-gradient(135deg, #5C6B4F, #4A5740);
  --gradient-bg:    linear-gradient(165deg, #FAF8F5 0%, #F0EDE8 40%, #E8E2DA 100%);
  --shadow-sm:      0 2px 8px rgba(92, 107, 79, 0.08);
  --shadow-md:      0 8px 24px rgba(92, 107, 79, 0.12);
  --shadow-lg:      0 20px 60px rgba(92, 107, 79, 0.15);
  --radius-sm:      8px;
  --radius-md:      12px;
  --radius-lg:      16px;
  --radius-full:    9999px;
}
```

### قواعد استخدام الألوان

- **الخلفية الرئيسية:** دائماً offwhite (#FAF8F5) — أبداً أبيض نقي
- **الأزرار الأساسية (CTA):** تدرج زيتوني مع نص أوف وايت
- **الأزرار الثانوية:** حدود زيتوني مع خلفية شفافة
- **العناوين:** داكن (#2C2C2C)
- **الفقرات:** ثانوي (#666666)
- **الروابط:** زيتوني (#5C6B4F) مع hover أغمق
- **الأقسام الداكنة:** خلفية #2C2C2C مع نص أوف وايت
- **الحدود:** rgba(92, 107, 79, 0.1) — رقيقة وناعمة
- **❌ ممنوع:** الأزرق الصريح، الأحمر الصريح، التدرجات البنفسجية، الألوان الصاخبة

> **🔄 للتحديث:** غيّر قيم الألوان أعلاه — كل المكونات تتبع المتغيرات

---

## القسم 3: الخطوط (Typography)

### اختيارات الخطوط

```
العربي:
  - العناوين: 'Noto Kufi Arabic', sans-serif (وزن 300-800)
  - المحتوى:  'Noto Kufi Arabic', sans-serif (وزن 300-500)

الإنجليزي:
  - العناوين:  'Cormorant Garamond', serif (وزن 300-700)
  - المحتوى:   'DM Sans', sans-serif (وزن 300-700)
  - الكود:     'JetBrains Mono', monospace

Google Fonts Link:
  https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500;700&display=swap
```

### مقاسات الخطوط

```
Hero Heading:    clamp(42px, 7vw, 80px)  / وزن 300 للعادي + 700 للمميز
Section Heading: clamp(32px, 5vw, 48px)  / وزن 300
Subheading:      20-24px                 / وزن 500-600
Body:            16-18px                 / وزن 300-400
Caption:         13-14px                 / وزن 400
Button:          15-16px                 / وزن 500
Tag/Badge:       11-13px                 / وزن 400-500

Line Heights:
  - العناوين: 1.1 - 1.2
  - المحتوى: 1.7 - 1.8
  - الأزرار: 1.0
```

### قواعد الخطوط

- **العناوين الكبيرة:** وزن خفيف (300) مع كلمة مميزة بوزن ثقيل (700) ولون زيتوني
- **لا تستخدم أبداً:** Arial, Inter, Roboto, system-ui كخطوط رئيسية
- **Letter spacing:** 1-2px للـ uppercase labels, -0.5 to -1px للعناوين الكبيرة
- **Text transform:** uppercase للتصنيفات والأزرار الصغيرة فقط

> **🔄 للتحديث:** غيّر أسماء الخطوط أو المقاسات أعلاه

---

## القسم 4: المكونات (Components)

### الأزرار

```
CTA Button (أساسي):
  - خلفية: var(--gradient-cta)
  - نص: var(--text-inverse)
  - padding: 16px 36px
  - border-radius: var(--radius-full) (32px)
  - hover: translateY(-2px) + shadow-md
  - تأثير shimmer عند الهوفر

Secondary Button:
  - خلفية: transparent
  - حدود: 1.5px solid var(--olive)
  - نص: var(--olive)
  - padding: 16px 36px
  - border-radius: var(--radius-full)

Ghost Button:
  - خلفية: transparent
  - حدود: لا يوجد
  - نص: var(--olive)
  - text-decoration: underline on hover
```

### البطاقات (Cards)

```
Service Card:
  - خلفية: #FFFFFF
  - حدود: 1px solid rgba(92,107,79,0.1)
  - border-radius: var(--radius-lg)
  - padding: 36px
  - hover: translateY(-8px) + shadow-lg + خط علوي ملون
  - الخط العلوي: 3px gradient من زيتوني لجوزي

Project Card:
  - خلفية: تدرج ألوان العلامة
  - border-radius: var(--radius-lg)
  - ارتفاع: 320px
  - hover: overlay يظهر مع معلومات المشروع

Testimonial Card:
  - خلفية: شفافة
  - علامة اقتباس: " بحجم 48px ولون زيتوني شفاف
  - تبديل تلقائي كل 5 ثواني
  - مؤشرات نقطية بالأسفل
```

### النماذج (Forms)

```
Input Field:
  - خلفية: #FFFFFF
  - حدود: 1.5px solid rgba(92,107,79,0.2)
  - border-radius: var(--radius-md)
  - padding: 14px 18px
  - focus: border-color var(--olive) + shadow 0 0 0 4px var(--olive-ghost)
  - label: فوق الحقل, 13px, لون text-3

Select:
  - نفس ستايل Input مع سهم مخصص

Textarea:
  - نفس ستايل Input مع resize: vertical
```

### العناصر الزخرفية

```
Section Divider:
  - خط 60px × 2px
  - background: var(--gradient-brand)
  - تحت العنوان مباشرة، margin auto

Floating Circles:
  - دوائر كبيرة شفافة (opacity 0.06-0.08)
  - ألوان: زيتوني أو جوزي
  - animation: float 8-10s ease-in-out infinite
  - الموقع: خلف الـ Hero section

Grain Texture:
  - SVG noise filter
  - opacity: 0.03
  - position: fixed
  - pointer-events: none
  - z-index: 1000
```

---

## القسم 5: التخطيط (Layout)

### الهيكل العام

```
Max Width:     1200px
Side Padding:  24px (mobile) → 40px (tablet) → auto margins (desktop)
Section Gap:   100px padding top/bottom
Component Gap: 24px grid gap

Grid Patterns:
  - 4 أعمدة: الخدمات (minmax 260px)
  - 3 أعمدة: المشاريع (minmax 340px)
  - 2 أعمدة: التواصل (minmax 300px)
  - 1 عمود:  الشهادات (max-width 800px)
```

### Navigation

```
Position: fixed, top: 0
Background: transparent → rgba(250,248,245,0.95) on scroll
Backdrop-filter: blur(20px) on scroll
Border-bottom: 1px solid olive ghost on scroll
Transition: all 0.4s
Height: 70px default → 60px on scroll

محتويات:
  - يسار (أو يمين بالعربي): لوغو + اسم
  - وسط: روابط التنقل (uppercase, 14px, letter-spacing 1px)
  - يمين (أو يسار بالعربي): زر تبديل اللغة
```

### Responsive Breakpoints

```
Mobile:   < 640px   (1 column, stack everything)
Tablet:   640-1024px (2 columns where possible)
Desktop:  > 1024px  (full layout)

Hero heading: clamp(42px, 7vw, 80px)
Section heading: clamp(32px, 5vw, 48px)
```

---

## القسم 6: الأنيميشن (Animation)

### الأنيميشنات المستخدمة

```css
/* الظهور من الأسفل — للعناصر الرئيسية */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}
/* المدة: 0.6-0.8s | التأخير: 0.1-0.15s لكل عنصر */

/* الانزلاق الجانبي — لعناصر التواصل */
@keyframes slideIn {
  from { opacity: 0; transform: translateX(±40px); }
  to { opacity: 1; transform: translateX(0); }
}

/* الطفو — للدوائر الزخرفية */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}
/* المدة: 8-10s | infinite */

/* رسم الخط — للفواصل */
@keyframes borderDraw {
  from { width: 0; }
  to { width: 60px; }
}
```

### قواعد الأنيميشن

- **Timing function:** ease-out للظهور, ease-in-out للتكرار
- **Stagger delay:** 0.1-0.15s بين العناصر المتجاورة
- **Hover transitions:** 0.3-0.5s cubic-bezier(0.4, 0, 0.2, 1)
- **لا تبالغ:** حركات ناعمة وهادئة تناسب الطابع الفخم
- **Reduced motion:** احترم prefers-reduced-motion

---

## القسم 7: دعم اللغتين (Bilingual Support)

### القواعد

```
العربي:
  - dir="rtl"
  - font-family: 'Noto Kufi Arabic'
  - text-align: right (الافتراضي)
  - العناصر المرنة تنعكس تلقائياً مع dir

الإنجليزي:
  - dir="ltr"
  - font-family: 'Cormorant Garamond' للعناوين + 'DM Sans' للمحتوى
  - text-align: left (الافتراضي)

التبديل:
  - زر واضح في الـ navbar
  - ستايل: حدود زيتوني + hover يعبي الخلفية
  - النص: "EN" بالعربي / "عربي" بالإنجليزي

البريد الإلكتروني:
  - دائماً direction: ltr حتى بالصفحة العربية
  
الأرقام:
  - دائماً أرقام إنجليزية (0-9) حتى بالنص العربي
```

### هيكل الترجمات (React)

```javascript
const translations = {
  ar: {
    nav: { ... },
    hero: { ... },
    services: { ... },
    // ...
  },
  en: {
    nav: { ... },
    hero: { ... },
    services: { ... },
    // ...
  }
};

// الاستخدام
const [lang, setLang] = useState("ar");
const t = translations[lang];
const isRTL = lang === "ar";
```

---

## القسم 8: معايير الكود (Code Standards)

### الجودة

- **Semantic HTML:** استخدم `<nav>`, `<main>`, `<section>`, `<article>`, `<button>`
- **Accessibility:** WCAG 2.1 AA — contrast 4.5:1, alt text, keyboard navigation, focus indicators
- **Performance:** Lighthouse 90+ — lazy loading, optimized images, minimal JS
- **No inline styles في الإنتاج:** استخدم CSS modules أو Tailwind (مسموح بالـ prototypes)
- **Mobile-first:** ابدأ بتصميم الموبايل ثم وسّع

### هيكل المشروع (Next.js)

```
project/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/ (Header, Footer, Navigation)
│   │   ├── sections/ (Hero, Services, Work, Contact)
│   │   ├── ui/ (Button, Card, Input, Badge)
│   │   └── shared/ (LanguageSwitcher, SectionTitle)
│   ├── lib/
│   │   ├── translations.ts
│   │   ├── constants.ts
│   │   └── utils.ts
│   └── assets/
│       ├── images/
│       └── fonts/
├── public/
├── CLAUDE.md
└── package.json
```

### هيكل المشروع (HTML ساده)

```
project/
├── index.html
├── css/
│   ├── variables.css (الألوان والمتغيرات)
│   ├── base.css (الأساسيات)
│   ├── components.css (المكونات)
│   └── responsive.css (الاستجابة)
├── js/
│   ├── main.js
│   ├── translations.js
│   └── animations.js
├── images/
├── CLAUDE.md
└── README.md
```

---

## القسم 9: قائمة الفحص (Quality Checklist)

### قبل التسليم تأكد من:

```
التصميم:
  ☐ الألوان تطابق النظام (زيتوني + جوزي + أوف وايت)
  ☐ الخطوط صحيحة ومحمّلة
  ☐ لا يوجد أبيض نقي (#FFFFFF) كخلفية رئيسية
  ☐ الأزرار تتبع ستايل العلامة
  ☐ الهوفر والتحولات ناعمة وفخمة
  ☐ grain texture موجود

الاستجابة:
  ☐ يعمل على 375px (iPhone SE)
  ☐ يعمل على 768px (iPad)
  ☐ يعمل على 1280px+ (Desktop)
  ☐ لا يوجد overflow أفقي

ثنائي اللغة:
  ☐ كل النصوص مترجمة عربي + إنجليزي
  ☐ RTL يعمل بشكل صحيح
  ☐ زر تبديل اللغة واضح وشغّال
  ☐ البريد الإلكتروني LTR دائماً

الأداء:
  ☐ Lighthouse Performance 90+
  ☐ Lighthouse Accessibility 90+
  ☐ الصور مضغوطة ومحسّنة
  ☐ الخطوط محمّلة بـ display: swap

الكود:
  ☐ HTML صالح (semantic)
  ☐ لا أخطاء في Console
  ☐ الروابط تعمل
  ☐ النماذج تتحقق من المدخلات
```

---

## القسم 10: أمثلة الاستخدام

### مثال 1: طلب صفحة هبوط لعميل

**المستخدم يقول:** "ابني لي landing page لمطعم"

**Claude Code يطبّق:**
1. يقرأ هذا الـ Skill
2. يستخدم نظام الألوان الكامل
3. يختار الخطوط الصحيحة
4. يبني بهيكل مكونات موحد
5. يضيف دعم عربي + إنجليزي
6. يفحص بقائمة الجودة

### مثال 2: تعديل لون

**المستخدم يقول:** "غيّر الزيتوني لأزرق داكن"

**Claude Code يعدّل:**
1. يغيّر قسم الألوان فقط في الـ Skill
2. يحدّث CSS Variables
3. كل المكونات تتبع تلقائياً

---

## كيف تحدّث هذا الـ Skill

كل قسم **مستقل** — تكدر تعدّل أي واحد بدون ما يتأثر الباقي:

| اللي تبي تغيره | القسم اللي تعدّله |
|---|---|
| اسم العلامة | القسم 1 |
| الألوان | القسم 2 |
| الخطوط | القسم 3 |
| شكل الأزرار/البطاقات | القسم 4 |
| حجم الصفحة/الأعمدة | القسم 5 |
| سرعة الأنيميشن | القسم 6 |
| لغات إضافية | القسم 7 |
| هيكل الملفات | القسم 8 |

**الطريقة:** افتح الملف → عدّل القسم المطلوب → احفظ → Claude Code يتبع التحديثات تلقائياً.
