---
name: quadra-command-center
description: "Master skill for QUADRA ecosystem management. USE THIS SKILL for ANY task involving: website building, landing pages, React/Next.js components, HTML pages, portfolio sites, e-commerce, brand content, social media captions, marketing strategy, client proposals, pricing documents, deployment, code review, project scaffolding, bilingual Arabic/English content, Quiet Luxury aesthetic, or any web development task. Also triggers on: 'build', 'design', 'create', 'deploy', 'launch', 'content', 'caption', 'strategy', 'proposal', 'brand', 'QUADRA', 'MOS', 'Studio', 'موقع', 'صفحة', 'تصميم', 'محتوى', 'استراتيجية'. This skill is the central command system — always check it first."
---

# QUADRA Command Center Skill
## نظام القيادة المركزية

> الإصدار: 2.0.0
> آخر تحديث: أبريل 2026
> المالك: مصطفى (Mustafa)
> الهدف: مضاعفة الإنتاجية وتوحيد جودة المخرجات

---

## الوحدة 1: البيئة التقنية (Tech Environment)

### الأدوات المتاحة على جهاز المستخدم
```yaml
editor: VS Code (latest)
runtime: Node.js v24.15.0
package_manager: npm 11.12.1, pnpm (if installed)
version_control: Git 2.54.0
ai_agent: Claude Code 2.1.117
hosting: Vercel (GitHub integration)
automation: n8n + Airtable (cloud)
```

### Tech Stack المعتمد
```yaml
frontend_beginner: HTML5 + Tailwind CDN + Vanilla JS
frontend_advanced: Next.js 14 (App Router) + TypeScript + Tailwind CSS
components: shadcn/ui + Lucide React
fonts_arabic: Noto Kufi Arabic (Google Fonts)
fonts_english: Cormorant Garamond + DM Sans (Google Fonts)
forms: React Hook Form + Zod (advanced) | Web3Forms (simple)
deployment: Vercel (auto-deploy from GitHub)
```

### أوامر البدء السريع
```bash
# مشروع Next.js جديد
npx create-next-app@latest project-name --typescript --tailwind --eslint --app --src-dir

# مشروع HTML بسيط
mkdir project-name && cd project-name
touch index.html styles.css script.js

# تشغيل Claude Code
cd project-name && claude
```

---

## الوحدة 2: منظومة العلامات التجارية (Brand System)

### العلامة 1: QUADRA Clothing
```yaml
name: QUADRA
meaning: لاتينية = 4 (رمز وحدة الشركاء الأربعة)
aesthetic: Quiet Luxury + Minimalist + هندسي
username: "@quadra.iq"
tagline: "Curated Excellence"
collection: "The Woven Series"

logo:
  shape: 4 أجزاء هندسية متداخلة → مربع مثالي
  material: بلاتيني مفرّش (Brushed Platinum)
  background: رخام فحمي (Dark Charcoal)
  typography: Sans-serif عصري، Wide Kerning

colors:
  primary: Brushed Platinum / Silver
  accent: Gold (#C9A84C)
  background: Dark Charcoal (#1C1C1E)
  text: Off-white (#FAF8F5)
  dark: Matte Black (#0A0A0A)

content_rules:
  - لا تكشف أكثر مما يلزم (الغموض = فضول)
  - كل نص bilingual (عربي + إنجليزي)
  - النبرة: واثقة، مختصرة، فخمة، لا تتوسل
  - لا ألوان صاخبة، لا memes، لا "follow for follow"
  - الحد الأقصى: منشور واحد يومياً + ستوريات
```

### العلامة 2: Studio / MOS Digital
```yaml
name: STUDIO (مؤقت) / MOS Digital (مقترح)
activity: خدمات تصميم مواقع + تطبيقات ذكية
status: مؤجل (بعد إطلاق QUADRA)

colors:
  olive: "#5C6B4F"
  olive_light: "#7A8B6A"
  olive_dark: "#4A5740"
  walnut: "#8B7355"
  walnut_light: "#A68E6F"
  offwhite: "#FAF8F5"
  surface: "#F0EDE8"
  dark: "#2C2C2C"

css_variables: |
  --olive: #5C6B4F;
  --walnut: #8B7355;
  --offwhite: #FAF8F5;
  --surface: #F0EDE8;
  --dark: #2C2C2C;
  --gradient-brand: linear-gradient(135deg, #5C6B4F, #8B7355);
  --gradient-cta: linear-gradient(135deg, #5C6B4F, #4A5740);
  --shadow-lg: 0 20px 60px rgba(92,107,79,0.15);

typography:
  arabic: "'Noto Kufi Arabic', sans-serif"
  headings: "'Cormorant Garamond', serif"
  body: "'DM Sans', sans-serif"
  google_fonts: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500;700&display=swap"

design_rules:
  - لا أبيض نقي (#FFFFFF) كخلفية — استخدم offwhite
  - أزرار CTA: تدرج زيتوني + نص أوف وايت + border-radius: 32px
  - بطاقات: خلفية بيضاء + حدود رقيقة + hover translateY(-8px)
  - grain texture فوق كل شي (opacity 0.03)
  - أنيميشن fadeUp للعناصر (0.6-0.8s, stagger 0.15s)
  - responsive: mobile-first, breakpoints 640/768/1024/1280px
```

---

## الوحدة 3: قوالب البناء السريع (Scaffolding Templates)

### قالب 1: صفحة هبوط (Landing Page)
```
الهيكل المطلوب:
  1. Navigation (fixed, blur on scroll)
  2. Hero (full viewport, gradient bg, CTA buttons)
  3. Stats Bar (dark bg, 4 أرقام)
  4. Services/Features (4 cards grid)
  5. Portfolio/Work (3-6 project cards)
  6. Process/How We Work (4 steps)
  7. Testimonials (carousel, auto-rotate 5s)
  8. Contact Form (name, email, type dropdown, message)
  9. Footer (logo, links, social, copyright)

المتطلبات:
  - bilingual (ar + en) مع زر تبديل
  - dir="rtl" للعربي
  - responsive (mobile-first)
  - semantic HTML
  - WCAG AA accessibility
  - Lighthouse 90+
```

### قالب 2: متجر إلكتروني بسيط
```
الهيكل:
  1. Navigation + Cart icon
  2. Hero with featured product
  3. Product Grid (filter by category)
  4. Product Detail (image gallery, size selector, add to cart)
  5. Cart Sidebar
  6. Checkout Form
  7. Footer

المتطلبات:
  - State management (React useState/useReducer)
  - LocalStorage for cart persistence
  - Product data from JSON file
  - WhatsApp order integration (Iraqi market)
```

### قالب 3: بورتفوليو شخصي
```
الهيكل:
  1. Intro/Hero with name and role
  2. About section
  3. Skills/Tech stack
  4. Projects gallery with live links
  5. Experience/Timeline
  6. Contact form
  7. Footer with social links

المتطلبات:
  - GitHub project links
  - Live demo links
  - Downloadable CV option
```

---

## الوحدة 4: مولّد المحتوى التسويقي (Content Engine)

### قواعد كتابة محتوى QUADRA
```yaml
tone: واثق، مختصر، غامض، فخم
length: 
  caption: 2-4 أسطر max
  story: 1-2 جمل max
format: عربي أولاً، ثم إنجليزي تحته
emoji: ممنوع (إلا 🖤 أو ⬛ نادراً)
hashtags:
  core: "#QUADRA #TheWovenSeries #CuratedExcellence"
  secondary: "#QuietLuxury #Baghdad #IraqFashion #Elevated"
cta: لا تقول "تابعنا" أو "اشترك" — بدلها "قريباً" أو "الرابط في البايو"
```

### قالب Caption
```
[جملة عربية غامضة وقوية]
[جملة عربية ثانية إذا لزم]

[English mysterious statement]
[Second English line if needed]

#QUADRA #TheWovenSeries #CuratedExcellence
#[2-3 هاشتاغات إضافية حسب المحتوى]
```

### قالب كتابة عرض سعر (Client Proposal)
```markdown
# عرض سعر | Proposal

**العميل:** [اسم العميل]
**المشروع:** [وصف مختصر]
**التاريخ:** [التاريخ]

## نطاق العمل (Scope)
[وصف ما سيتم تسليمه]

## المراحل والجدول الزمني
| المرحلة | الوصف | المدة |
|---|---|---|
| الاكتشاف | فهم المتطلبات | 3 أيام |
| التصميم | واجهات المستخدم | 5 أيام |
| التطوير | البناء والبرمجة | 10 أيام |
| الإطلاق | النشر والاختبار | 2 أيام |

## الاستثمار
| البند | السعر |
|---|---|
| [بند 1] | $[سعر] |
| [بند 2] | $[سعر] |
| **المجموع** | **$[المجموع]** |

## الشروط
- 50% مقدماً، 50% عند التسليم
- التعديلات: [عدد] جولات مجانية
- الدعم: [مدة] بعد الإطلاق
```

---

## الوحدة 5: نظام النشر (Deployment Pipeline)

### النشر على Vercel (الطريقة المعتمدة)
```bash
# 1. ارفع المشروع على GitHub
git init
git add .
git commit -m "Ready for deployment"
git branch -M main
git remote add origin https://github.com/USERNAME/PROJECT.git
git push -u origin main

# 2. على Vercel:
# - Import from GitHub
# - اختار المشروع
# - اضغط Deploy
# - خلاص — الموقع شغّال!

# 3. ربط دومين مخصص (اختياري):
# - في Vercel Settings → Domains
# - أضف الدومين مالتك
```

### النشر على GitHub Pages (للمشاريع البسيطة)
```bash
# 1. ارفع على GitHub (نفس الخطوات أعلاه)

# 2. في GitHub:
# - Settings → Pages
# - Source: Deploy from branch
# - Branch: main, /(root)
# - Save

# 3. الموقع يطلع على:
# https://USERNAME.github.io/PROJECT/
```

---

## الوحدة 6: فحص الجودة (Quality Assurance)

### قبل تسليم أي مشروع — نفّذ هالقائمة:

#### التصميم
```
☐ الألوان تطابق نظام العلامة التجارية
☐ الخطوط محمّلة وصحيحة (عربي + إنجليزي)
☐ لا يوجد أبيض نقي كخلفية رئيسية
☐ الأزرار والبطاقات تتبع القوالب
☐ الهوفر والأنيميشن ناعمة
☐ التصميم متناسق (spacing, alignment)
```

#### الاستجابة
```
☐ يعمل على 375px (iPhone SE)
☐ يعمل على 768px (iPad)  
☐ يعمل على 1280px+ (Desktop)
☐ لا يوجد overflow أفقي
☐ النصوص مقروءة على كل الأحجام
☐ الأزرار قابلة للضغط على الموبايل (min 44px)
```

#### ثنائي اللغة
```
☐ كل النصوص مترجمة (عربي + إنجليزي)
☐ RTL يعمل بشكل صحيح
☐ زر تبديل اللغة واضح وشغّال
☐ البريد الإلكتروني والأرقام LTR دائماً
☐ لا نص مقطوع أو مختفي بأي لغة
```

#### الأداء
```
☐ Lighthouse Performance 90+
☐ Lighthouse Accessibility 90+
☐ الصور مضغوطة (WebP مفضل)
☐ الخطوط بـ display: swap
☐ لا JavaScript غير ضروري
☐ Lazy loading للصور تحت الطي
```

#### الكود
```
☐ HTML semantic (nav, main, section, article, button)
☐ لا أخطاء في Console
☐ الروابط كلها تعمل
☐ النماذج تتحقق من المدخلات
☐ Alt text على كل صورة ذات معنى
☐ Focus indicators واضحة
```

---

## الوحدة 7: توزيع المهام بين الأدوات (Tool Orchestration)

### متى تستخدم كل أداة:

```yaml
Claude (المحادثة — claude.ai):
  - التخطيط والاستراتيجية
  - كتابة المحتوى والنصوص
  - بناء نماذج أولية (prototypes)
  - اتخاذ القرارات
  - مراجعة وتحليل
  - إنشاء ملفات ومستندات
  trigger: "خطط، نظّم، اكتب، حلل، قرر، راجع"

Claude Code (الطرفية):
  - بناء المواقع فعلياً على الجهاز
  - تعديل ملفات الكود
  - تشغيل الاختبارات
  - رفع المشاريع على GitHub
  - نشر على Vercel
  trigger: "ابني، عدّل، شغّل، انشر، ارفع"

Gemini:
  - توليد الصور (Imagen)
  - إنتاج الفيديوهات (Veo)
  - تصميم اللوغو والمحتوى البصري
  - بناء الأتمتة (n8n)
  trigger: "صمم صورة، سوي فيديو، عدّل اللوغو، اربط n8n"

VS Code:
  - كتابة وتعديل الكود يدوياً
  - استخدام Live Server للمعاينة
  - إدارة Git من الواجهة
  trigger: "عدّل سطر، شوف الكود، debug"
```

### قاعدة ذهبية:
- **لا تطلب من Claude صور** → استخدم Gemini
- **لا تطلب من Gemini استراتيجية** → استخدم Claude
- **لا تبني مواقع بالمحادثة** → استخدم Claude Code
- **لا تستخدم Claude Code للتخطيط** → استخدم Claude المحادثة

---

## الوحدة 8: أنماط الطلبات الفعّالة (Prompt Patterns)

### النمط 1: طلب بناء موقع
```
ابني لي [نوع الموقع] لـ [العلامة التجارية]:
- الألوان: [حسب Brand System]
- اللغات: عربي + إنجليزي
- الأقسام: [قائمة الأقسام]
- الطابع: [Quiet Luxury / تقني / إلخ]
- الـ Demo: [حاسبة أسعار / مولّد ألوان / إلخ]
استخدم [Next.js / HTML+Tailwind]
```

### النمط 2: طلب محتوى تسويقي
```
اكتب لي محتوى [الأسبوع X] من خطة QUADRA الـ 30 يوم:
- عدد البوستات: [X]
- كل بوست يشمل: caption عربي+إنجليزي + وصف الصورة/الفيديو + الهاشتاغات
- الطابع: غامض وفخم
- المنصة: Instagram + TikTok
```

### النمط 3: طلب batch (أقصى كفاءة)
```
أحتاج بطلب واحد:
1. [مهمة 1 بالتفصيل]
2. [مهمة 2 بالتفصيل]
3. [مهمة 3 بالتفصيل]
سلّمهم كملف واحد منظّم.
```

### النمط 4: طلب عرض سعر
```
اكتب لي عرض سعر لعميل:
- اسم العميل: [X]
- المشروع: [وصف]
- النطاق: [شنو يشمل]
- المدة: [X أسابيع]
- الميزانية: $[X]
استخدم قالب العروض من الـ Skill.
```

---

## الوحدة 9: خارطة طريق التطوير (Growth Roadmap)

### المرحلة 1: الإطلاق (الشهر الأول)
```
☐ إكمال الأدوات الناقصة (GitHub, Vercel, Extensions)
☐ نشر أول بوست تشويقي لـ QUADRA
☐ تفعيل خطة الـ 30 يوم
☐ إنشاء Inner Circle (Google Form)
☐ تحديد الموردين والمنتجات
```

### المرحلة 2: البناء (الشهر الثاني)
```
☐ بناء موقع QUADRA الإلكتروني (Next.js)
☐ ربط المتجر بـ WhatsApp للطلبات
☐ إطلاق المجموعة الأولى
☐ تصوير المنتجات احترافياً
☐ بدء البيع الفعلي
```

### المرحلة 3: التوسع (الشهر الثالث)
```
☐ إطلاق MOS Digital / Studio
☐ بناء بورتفوليو شخصي
☐ أول عميل خدمات تصميم
☐ توسيع منتجات QUADRA
☐ بناء فريق محتوى
```

### المرحلة 4: الاحتراف (الشهر الرابع+)
```
☐ تطبيق QUADRA للموبايل
☐ نظام إدارة طلبات متكامل
☐ توظيف مصوّر/مصمم
☐ التوسع لأسواق خارج العراق
☐ بناء مجتمع العلامة التجارية
```
