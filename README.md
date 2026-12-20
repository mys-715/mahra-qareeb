# منصة المهرة قريب — النسخة الثانية

موقع عربي (RTL) لمشاريع وخدمات المهرة، مع **قاعدة بيانات حقيقية** ولوحة إدارة: أي تعديل من اللوحة يظهر لكل الزوار فورًا.

- الموقع: https://mys-715.github.io/mahra-qareeb/
- لوحة الإدارة: https://mys-715.github.io/mahra-qareeb/#/admin
- قاعدة البيانات: Supabase (خطة مجانية، **بدون بطاقة بنكية**)

---

## 1. ما الموجود

```
index.html                 الصفحة الوحيدة (كل الصفحات داخلها)
assets/css/base.css        نظام التصميم: ألوان، خطوط، أزرار، حركة
assets/css/components.css  الهيرو، البطاقات، الصفحات، التذييل
assets/css/admin.css       لوحة الإدارة
assets/js/config.js        رابط المشروع والمفتاح العام (آمن للنشر)
assets/js/api.js           كل التعامل مع قاعدة البيانات + الدخول + رفع الصور
assets/js/snapshot.js      نسخة احتياطية من البيانات (تعمل بلا إنترنت/بلا حساب)
assets/js/ui.js            الهيدر، التذييل، الموجّه، الحركة، المفضلة
assets/js/pages.js         صفحات الموقع العامة
assets/js/admin.js         لوحة الإدارة
assets/img/                الشعار (خلفية شفافة) + 230 صورة مشاريع
README.md                  هذا الملف
```

لا توجد أي مكتبة خارجية ولا خطوة بناء (No build). الملفات تُشغَّل كما هي.

---

## 2. التشغيل محليًا

1. افتح مجلد المشروع.
2. اضغط مرتين على `index.html`.

سيعمل الموقع ببيانات `snapshot.js` (نسخة محفوظة). لتشغيله بخادم محلي (أفضل للاختبار):

```bash
python3 -m http.server 8000
# ثم افتح http://localhost:8000
```

---

## 3. قاعدة البيانات (Supabase) — مجانية وبدون بطاقة

المشروع مُنشأ بالفعل ويعمل. هذه الخطوات لو أردت إنشاء مشروع جديد من الصفر:

1. اذهب إلى https://supabase.com وسجّل الدخول بحساب GitHub (لا يحتاج بطاقة).
2. **New organization** ثم **New project**: اسم `mahra-qareeb`، وكلمة مرور قاعدة بيانات، والمنطقة الأقرب (Asia-Pacific).
3. انتظر دقيقتين حتى يجهز المشروع.
4. من **SQL Editor** الصق هذا الملف ونفّذه (Run):

```sql
create table public.categories (
  id bigint primary key, slug text unique not null, name text not null,
  subtitle text, icon text default 'sparkle', sort int default 0,
  created_at timestamptz default now()
);

create table public.projects (
  id text primary key, name text not null,
  cat bigint references public.categories(id) on delete set null,
  city text, owner text, description text, price text, whatsapp text,
  instagram text, cover text, gallery jsonb default '[]'::jsonb,
  featured boolean default false, published boolean default true,
  created_at date default current_date, updated_at timestamptz default now()
);

create table public.settings (key text primary key, value text);

create table public.requests (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text not null, service text, details text,
  status text default 'new', created_at timestamptz default now()
);

alter table public.categories enable row level security;
alter table public.projects enable row level security;
alter table public.settings enable row level security;
alter table public.requests enable row level security;

create policy "read categories" on public.categories for select using (true);
create policy "read projects" on public.projects for select using (published = true);
create policy "read settings" on public.settings for select using (true);
create policy "send request" on public.requests for insert with check (true);

create policy "admin categories" on public.categories for all to authenticated using (true) with check (true);
create policy "admin projects" on public.projects for all to authenticated using (true) with check (true);
create policy "admin settings" on public.settings for all to authenticated using (true) with check (true);
create policy "admin requests" on public.requests for all to authenticated using (true) with check (true);

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.projects, public.settings to anon;
grant insert on public.requests to anon;
grant select, insert, update, delete on public.categories, public.projects, public.settings, public.requests to authenticated;

insert into storage.buckets (id, name, public) values ('media','media', true) on conflict (id) do nothing;
create policy "read media" on storage.objects for select using (bucket_id = 'media');
create policy "write media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "update media" on storage.objects for update to authenticated using (bucket_id = 'media');
create policy "delete media" on storage.objects for delete to authenticated using (bucket_id = 'media');
```

5. من **Project Settings → API Keys** انسخ:
   - `Project URL` (مثل `https://xxxx.supabase.co`)
   - `Publishable key` (يبدأ بـ `sb_publishable_...`) — هذا المفتاح **آمن للنشر** في الكود.

6. ضع القيمتين في `assets/js/config.js`:

```js
window.MQ_CONFIG = {
  supabaseUrl: "https://xxxx.supabase.co",
  supabaseKey: "sb_publishable_...",
  bucket: "media",
  siteName: "منصة المهرة قريب"
};
```

7. من **Authentication → URL Configuration** ضع:
   - Site URL: `https://mys-715.github.io/mahra-qareeb/`
   - Redirect URLs: `https://mys-715.github.io/mahra-qareeb/**`

> **لا تضع أبدًا** المفتاح السري (`sb_secret_...`) في الموقع. المفتاح العام فقط هو ما يدخل الكود.

### إضافة حساب إدارة

1. **Authentication → Users → Add user**
2. أدخل البريد وكلمة مرور مؤقتة، وفعّل **Auto Confirm User**.
3. ادخل الموقع → `#/admin` → سجّل بالبريد وكلمة المرور.
4. لتغيير كلمة المرور: من صفحة الدخول اضغط **نسيت كلمة المرور** ليصلك رابط على بريدك.

لإضافة إدارة ثانية (مثل صاحبة المنصة): أضف بريدها بنفس الطريقة.

---

## 4. لوحة الإدارة

| التبويب | ما تفعله |
| --- | --- |
| نظرة عامة | أعداد المشاريع والتصنيفات، مخطط التصنيفات، آخر الإضافات |
| المشاريع | إضافة/تعديل/حذف، رفع صور (تُضغط وتُرفع تلقائيًا)، تمييز مشروع، بحث وفلترة |
| التصنيفات | إضافة/تعديل/حذف تصنيف، اختيار الأيقونة |
| الطلبات | كل طلب من نموذج «اطلب خدمة»، مع زر رد واتساب |
| الإعدادات | اسم المنصة، أرقام التواصل، إنستغرام، سناب شات |

كل ما تحفظه هنا يُكتب في قاعدة البيانات ويظهر لكل الزوار مباشرة (بدون إعادة نشر الموقع).

---

## 5. النشر

### GitHub Pages (المستخدم حاليًا)

1. ارفع محتويات المجلد إلى مستودع `mahra-qareeb`.
2. Settings → Pages → Source: `Deploy from a branch` → `main` → `/ (root)` → Save.
3. الرابط: `https://<اسم-حسابك>.github.io/mahra-qareeb/`

### Netlify (بديل)

اسحب المجلد أو ملف ZIP إلى https://app.netlify.com/drop — يعمل فورًا. ثم أضف رابط Netlify إلى Redirect URLs في Supabase.

### أي استضافة أخرى

الموقع ثابت بالكامل؛ أي استضافة ملفات تعمل (cPanel، Cloudflare Pages، Vercel…). ارفع الملفات كما هي.

---

## 6. الأمان

- المفتاح المستخدم في الموقع هو **المفتاح العام** فقط، وأمانه مبني على سياسات RLS في قاعدة البيانات.
- الزائر يستطيع: قراءة التصنيفات والمشاريع والإعدادات، وإرسال طلب خدمة. ولا يستطيع التعديل أو الحذف.
- التعديل والحذف ورفع الصور تحتاج حساب إدارة مسجّل (JWT من Supabase Auth).
- كل النصوص القادمة من المستخدم تُنقّى قبل العرض (منع XSS)، وحدود أطوال مفروضة في اللوحة.
- سياسة أمان المحتوى (CSP) مضافة في `index.html` وتمنع تحميل سكربتات من خارج الموقع.
- رفع الصور: صور فقط، وبحد 5 ميجابايت، وتُضغط قبل الرفع.

---

## 7. ما تم اختباره

- الرئيسية، التصنيفات، صفحة كل تصنيف، كل المشاريع، صفحة مشروع، البحث، المفضلة، الخدمات، عن المنصة، أضف مشروعك.
- قراءة 53 مشروعًا و17 تصنيفًا من قاعدة البيانات مباشرة (وليس من ملف محلي).
- إرسال طلب خدمة من النموذج وحفظه في جدول الطلبات.
- دخول لوحة الإدارة، إضافة مشروع، تعديله، حذفه، رفع صورة، تعديل الإعدادات.
- العرض على الحاسوب والجوال (390 بكسل) مع فحص بصري للصور.

## 8. ملاحظات

- صور المشاريع هي صور أصحابها من الموقع الأصلي، مضغوطة لسرعة التحميل.
- الأيقونات كلها SVG مرسومة داخل الكود، بلا مكتبات.
- الحركة تحترم إعداد «تقليل الحركة» في النظام.
