# منصة المهرة قريب

دليل مشاريع وخدمات محافظة المهرة، مبني كموقع ثابت يعمل على GitHub Pages، مع لوحة إدارة حقيقية تُحفظ بياناتها في Supabase وتظهر لكل الزوار مباشرة.

يحتوي المستودع على **نسختين كاملتين** من الموقع تعملان على نفس قاعدة البيانات ونفس لوحة الإدارة، وكل واحدة بتصميم مختلف تمامًا:

| النسخة | المسار | الفكرة |
| --- | --- | --- |
| **أ — المجلة المهريّة** | `/a/` | اتجاه تحريري: فهرس جانبي ثابت، عنوان بخط Amiri، قائمة مشاريع مرقّمة بالصور، ولمسات تراثية مهرية (زخرفة مستوحاة من المسند، شبكة نقوش الأبواب، ورق عاجي) على ألوان الهوية: العنابي والذهبي. |
| **ب — الفهرس** | `/b/` | دليل بيانات لا مجلة: عمود تحكم ثابت، جدول صفوف كثيف قابل للتصفية، لوحة معاينة عند المرور، طبوغرافيا وثائقية بلا زخرفة، وتنقّل بالكيبورد. |

صفحة الجذر `/` صفحة اختيار بين النسختين.

---

## 1) ما الذي يعمل الآن

- **٥٣ مشروعًا** و**١٧ تصنيفًا**، وثلاث مدن، وكلها بيانات حقيقية من الموقع الأصلي.
- **كل الصفحات مكتملة في النسختين:** الرئيسية، كل المشاريع، التصنيفات، صفحة تصنيف، صفحة مشروع (صورة كاملة العرض + معرض + واتساب)، الخدمات (نموذج طلب يُحفظ في قاعدة البيانات)، أضف مشروعك، عن المنصة، المفضلة، البحث، لوحة الإدارة.
- **لوحة إدارة حقيقية:** تسجيل دخول بحساب Supabase، إضافة وتعديل وحذف المشاريع والتصنيفات، رفع الصور، قراءة طلبات الخدمة، وتعديل بيانات التواصل. كل تعديل يظهر لكل الزوار فورًا.
- **بحث عربي يطبّع الهمزات:** «أ إ آ» تُعامل كـ«ا»، و«ى» كـ«ي»، و«ة» كـ«ه»، ويُهمَل التشكيل والتطويل. فالبحث عن «احلام» يجد «أحلام».
- **يعمل بلا حساب وبلا إنترنت كامل:** في حال تعذّر الوصول إلى قاعدة البيانات تُعرض نسخة محفوظة داخل الموقع (`assets/js/snapshot.js`).
- **المفضلة** تُحفظ في المتصفح فقط، بلا حساب.

## 2) التشغيل محليًا

لا يحتاج أي تثبيت. من مجلد المشروع:

```bash
python3 -m http.server 8000
```

ثم افتح:

- `http://localhost:8000/a/`
- `http://localhost:8000/b/`

(فتح `index.html` مباشرة بالملف قد يمنع بعض الطلبات بسبب سياسة الأمان، فالأفضل استخدام سيرفر محلي كما فوق.)

## 3) لوحة الإدارة

الرابط: `/a/#/admin` أو `/b/#/admin` (نفس اللوحة في النسختين).

- الدخول ببريد وكلمة مرور حساب الإدارة المُنشأ في Supabase (قسم 5).
- بعد الدخول يمكنك: إضافة مشروع، تعديل بياناته، رفع صورته، إضافة تصنيف، تعديل بيانات التواصل والواتساب، وقراءة طلبات الخدمة.
- زر «نسيت كلمة المرور» يرسل رابطًا على البريد، وزر «أرسل لي رابط دخول» يرسل رابط دخول مباشر بدون كلمة مرور.

> كلمة مرور الإدارة لا تُخزَّن في الكود ولا في هذا المستودع. المفتاح الموجود في `assets/js/config.js` هو المفتاح العام (publishable) وهو آمن للنشر، والحماية الفعلية تأتي من سياسات RLS في Supabase.

## 4) النشر

الموقع منشور على GitHub Pages من الفرع `main`:

```
https://<اسم-الحساب>.github.io/mahra-qareeb/
```

أي `push` على `main` يُحدّث الموقع تلقائيًا بعد نحو دقيقة. ملف `index.html` في الجذر هو صفحة الاختيار، والنسختان في مجلدَي `a/` و`b/`.

لنقل الموقع إلى دومين خاص لاحقًا: أضف ملف `CNAME` باسم الدومين، ووجّه DNS إلى GitHub Pages، وفعّل HTTPS من إعدادات المستودع.

## 5) إعداد قاعدة البيانات (Supabase) خطوة بخطوة

المشروع الحالي يعمل بالفعل على مشروع Supabase باسم `mahra-qareeb`. إذا أردت إنشاء نسخة جديدة بحسابك:

1. افتح [supabase.com](https://supabase.com) وأنشئ حسابًا مجانيًا (لا يحتاج بطاقة بنكية).
2. **New project** → اختر اسمًا وكلمة مرور قوية لقاعدة البيانات → أنشئ المشروع وانتظر دقيقة.
3. من **SQL Editor** نفّذ السكربت التالي لإنشاء الجداول والسياسات:

```sql
create table if not exists categories (
  id bigint primary key,
  slug text unique not null,
  name text not null,
  subtitle text,
  icon text,
  sort int default 0,
  created_at timestamptz default now()
);

create table if not exists projects (
  id text primary key,
  name text not null,
  cat bigint references categories(id) on delete set null,
  city text,
  owner text,
  description text,
  price text,
  whatsapp text,
  instagram text,
  cover text,
  gallery jsonb default '[]'::jsonb,
  featured boolean default false,
  published boolean default true,
  created_at timestamptz default now()
);

create table if not exists requests (
  id bigserial primary key,
  name text not null,
  phone text not null,
  service text,
  details text,
  created_at timestamptz default now()
);

create table if not exists settings (
  id int primary key default 1,
  data jsonb not null default '{}'::jsonb
);

alter table categories enable row level security;
alter table projects enable row level security;
alter table requests enable row level security;
alter table settings enable row level security;

-- القراءة للجميع
create policy "public read categories" on categories for select using (true);
create policy "public read projects" on projects for select using (true);
create policy "public read settings" on settings for select using (true);

-- الكتابة للمسجلين فقط
create policy "auth write categories" on categories for all to authenticated using (true) with check (true);
create policy "auth write projects" on projects for all to authenticated using (true) with check (true);
create policy "auth write settings" on settings for all to authenticated using (true) with check (true);

-- إرسال طلب خدمة متاح للجميع، والقراءة للإدارة فقط
create policy "anyone can send request" on requests for insert with check (true);
create policy "auth read requests" on requests for select to authenticated using (true);
```

4. من **Storage** أنشئ Bucket باسم `media` وفعّل **Public bucket** ليُقرأ منه الجمهور، وأضف سياسة رفع للمسجلين:

```sql
create policy "auth upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "public read media" on storage.objects for select using (bucket_id = 'media');
```

5. من **Authentication → Users → Add user** أنشئ مستخدم الإدارة ببريدك وكلمة مرور. إن ظهر «لم يتم تأكيد البريد»، افتح المستخدم واختر **Confirm email**.
6. من **Project Settings → API** انسخ `Project URL` و`anon / publishable key`.
7. عدّل `assets/js/config.js`:

```js
window.MQ_CONFIG = {
  supabaseUrl: "https://<project-ref>.supabase.co",
  supabaseKey: "<publishable-key>",
  bucket: "media",
  siteName: "منصة المهرة قريب"
};
```

8. لاستيراد البيانات الحالية: من لوحة الإدارة أضف المشاريع يدويًا، أو استورد ملف `assets/js/snapshot.js` (يحتوي المشاريع والتصنيفات كاملة) عبر **Table Editor → Import**.

## 6) بنية المشروع

```
index.html            صفحة اختيار النسخة
a/                    النسخة (أ) — المجلة المهريّة
  index.html
  app.css             نظام التصميم + الطبقة التراثية
  pages.js            قوالب الصفحات
  ui.js               الهيكل، الموجّه، الحركة، عارض الصور
b/                    النسخة (ب) — الفهرس
  index.html
  app.css
  pages.js
  ui.js
assets/
  css/                base + components + admin (مشتركة)
  js/                 config + snapshot + api + admin (مشتركة بين النسختين)
  img/p/              صور المشاريع الأصلية (JPG)
  img/webp/           نفس الصور بصيغة WebP
  img/                الشعار والأيقونات
```

## 7) الأداء

- **بلا مكتبات خارجية:** لا React ولا jQuery ولا مكتبات حركة. JavaScript عادي وحده.
- **صور WebP وكسولة:** كل صورة مشروع لها نسخة WebP، والتحميل `loading="lazy"` مع `decoding="async"`، وصورة الغلاف فقط تُحمّل بأولوية.
- **CSS وJS صغيرة:** بلا خطوط أيقونات (الأيقونات SVG داخلية)، والخطوط من Google Fonts بوزنين فقط.
- **مقاسة على:** ٣٩٠px (جوال)، ٧٦٨px (تابلت)، ١٢٨٠px و١٤٤٠px (حاسوب). لا تمرير أفقي في أي مقاس (`scrollWidth == innerWidth`)، ولا نص مقطوع.
- **`prefers-reduced-motion`:** كل الحركة تتوقف لمن يفضّل تقليل الحركة.

## 8) الأمان

- لا كلمات مرور ولا مفاتيح خاصة في الكود. المفتاح المنشور هو المفتاح العام فقط.
- الحماية الفعلية من سياسات RLS: القراءة للجميع، والكتابة للمستخدم المسجّل فقط.
- `Content-Security-Policy` مضبوطة في الصفحات (لا سكربتات خارجية، الصور من الموقع ومن Supabase فقط).
- الطلبات (نموذج الخدمة) تُكتب للجميع وتُقرأ للإدارة فقط.
- المفضلة محلية في المتصفح ولا تُرسل لأي جهة.

## 9) ملاحظات

- أغلب صور المشاريع الأصلية شعارات وتصاميم من أصحاب المشاريع، وليست صورًا فوتوغرافية، ولذلك تعتمد الصفحة الرئيسية في النسخة (أ) على الصور الفوتوغرافية القليلة المتاحة.
- بعض المشاريع لم يكن لها تصنيف في المصدر الأصلي، فوُضعت في «مشاريع متنوعة» (٣٤ مشروعًا) ويمكن إعادة تصنيفها من لوحة الإدارة.
- الشعار لم يُعدّل، ويوجد بأحجام متعددة في `assets/img/`.
