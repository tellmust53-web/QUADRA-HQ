# 🔧 تدقيق المنظومة + إكمال النواقص

## الوضع الحالي

### ✅ مثبّت وشغّال:
```
VS Code            ✅  محرر الأكواد
Node.js v24.15.0   ✅  بيئة التشغيل
npm 11.12.1        ✅  مدير الحزم
Git 2.54.0         ✅  التحكم بالنسخ
Claude Code 2.1.117 ✅  الوكيل البرمجي
```

### ❌ ناقص (لازم يتثبّت):
```
الأداة                  لماذا تحتاجها                     الأولوية
───────────────────────────────────────────────────────────────
GitHub Account          نشر المواقع + حفظ الكود           🔴 ضروري
VS Code Extensions      إنتاجية أسرع 3x                  🔴 ضروري
Vercel Account          نشر احترافي بنقرة واحدة           🔴 ضروري
pnpm                    أسرع من npm بـ 3x                 🟠 مهم
Google Chrome DevTools   فحص وتصحيح المواقع                🟡 مفيد
Figma Account           تصميم الواجهات (مجاني)            🟡 مفيد
```

---

## خطوات إكمال النواقص (بالترتيب)

### الخطوة 1️⃣ — إنشاء حساب GitHub (5 دقائق)

1. افتح: https://github.com
2. اضغط "Sign Up"
3. أدخل:
   - Email: بريدك الإلكتروني
   - Password: كلمة سر قوية
   - Username: اختار اسم احترافي (مثل: mustafa-dev أو mos-digital)
4. أكمل التحقق واضغط "Create Account"
5. اختار Free plan

**بعد إنشاء الحساب، في PowerShell:**
```powershell
git config --global user.name "اسمك"
git config --global user.email "بريدك@email.com"
```

---

### الخطوة 2️⃣ — إنشاء حساب Vercel (3 دقائق)

1. افتح: https://vercel.com
2. اضغط "Sign Up"
3. اختار "Continue with GitHub" (ربط مباشر)
4. وافق على الصلاحيات
5. خلاص — Vercel مربوط بـ GitHub تلقائياً

**الفائدة:** أي مشروع ترفعه على GitHub ينشر تلقائياً على الإنترنت.

---

### الخطوة 3️⃣ — تثبيت VS Code Extensions (10 دقائق)

افتح VS Code واضغط Ctrl+Shift+X (يفتح Extensions)

**ثبّت هالإضافات بالترتيب (ابحث عن كل واحدة واضغط Install):**

```
الإضافة                      السبب
──────────────────────────────────────────────
Live Server                  تشوف الموقع مباشرة بالمتصفح
Prettier                     تنسيق الكود تلقائياً
ESLint                       كشف الأخطاء فوراً
Tailwind CSS IntelliSense    اقتراحات ذكية لـ Tailwind
Auto Rename Tag              يغيّر tag الإغلاق تلقائياً
Path Intellisense            اقتراحات مسارات الملفات
Arabic Language Pack         واجهة VS Code بالعربي (اختياري)
Material Icon Theme          أيقونات جميلة للملفات
Claude (Anthropic)           ربط Claude Code مع VS Code
```

**الأهم من الكل:** Live Server + Prettier + Tailwind CSS IntelliSense

---

### الخطوة 4️⃣ — تثبيت pnpm (دقيقة واحدة)

في PowerShell:
```powershell
npm install -g pnpm
```

**التأكد:**
```powershell
pnpm --version
```

**لماذا pnpm؟** أسرع 3 مرات من npm في تثبيت الحزم.

---

### الخطوة 5️⃣ — إنشاء هيكل العمل (5 دقائق)

في PowerShell:
```powershell
cd Desktop
mkdir QUADRA-HQ
cd QUADRA-HQ
mkdir strategy content design code docs prompts
```

**الهيكل النهائي:**
```
Desktop/
└── QUADRA-HQ/
    ├── strategy/    ← خطط واستراتيجيات
    ├── content/     ← نصوص ومحتوى
    ├── design/      ← ملفات تصميم
    ├── code/        ← مشاريع البرمجة
    ├── docs/        ← مستندات ومراجع
    └── prompts/     ← برومبتات مهمة
```

---

### الخطوة 6️⃣ — نقل الملفات الموجودة

انقل كل الملفات اللي حمّلتها من Claude لداخل QUADRA-HQ:
```
QUADRA-30-day-strategy.md     → strategy/
QUADRA-Master-Command-Center.md → docs/
SKILL.md                       → code/
studio-website.jsx             → code/
marketing-website-brief.md     → docs/
complete-web-dev-roadmap.md    → docs/
gemini-extraction-prompt.md    → prompts/
```

---

### الخطوة 7️⃣ — ربط المجلد بـ Git + GitHub

في PowerShell (داخل QUADRA-HQ):
```powershell
cd Desktop\QUADRA-HQ
git init
git add .
git commit -m "Initial setup - QUADRA HQ"
```

**بعدها على GitHub:**
1. اسوي Repository جديد باسم "QUADRA-HQ"
2. انسخ الأوامر وشغّلها

---

## الملخص — قائمة تنفيذ:

```
☐ إنشاء حساب GitHub
☐ ربط Git بالحساب (git config)
☐ إنشاء حساب Vercel (عبر GitHub)
☐ تثبيت VS Code Extensions (9 إضافات)
☐ تثبيت pnpm
☐ إنشاء هيكل QUADRA-HQ
☐ نقل الملفات الموجودة
☐ ربط المجلد بـ Git + GitHub
```

**الوقت المطلوب: 30-45 دقيقة فقط**
