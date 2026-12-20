/* =========================================================
   صفحات الموقع — اتجاه «المجلة»
   ========================================================= */

(function () {
  "use strict";

  const M = () => window.MQ;
  const D = () => window.MQData;
  const LIST = { cat: "", city: "", sort: "new" };

  const SERVICES = ["تصميم جرافيك", "تصوير منتجات", "تصوير مناسبات", "إعلان لمشروع", "هوية بصرية", "إدارة حساب", "فريق متكامل", "أخرى"];

  /* ---------- أدوات الصور ---------- */
  const BASE = "../";
  function P(path) {
    if (!path) return "";
    if (/^https?:/i.test(path)) return path;
    return path.indexOf("../") === 0 ? path : BASE + path;
  }
  function webpOf(path) {
    const p = P(path);
    if (!p || p.indexOf("../assets/img/p/") !== 0) return "";
    return p.replace("../assets/img/p/", "../assets/img/webp/").replace(/\.(jpe?g|png)$/i, ".webp");
  }

  function fig(path, alt, cls) {
    const w = webpOf(path);
    const src = P(path) || "../assets/img/placeholder.jpg";
    const inner = '<img src="' + M().attr(src) + '" alt="' + M().attr(alt || "") + '" loading="lazy" decoding="async"' +
      (cls && cls.eager ? ' fetchpriority="high"' : "") + " />";
    return w
      ? '<picture><source type="image/webp" srcset="' + M().attr(w) + '" />' + inner + "</picture>"
      : inner;
  }

  function photos() {
    const picks = ["p17", "p11", "p18", "p36", "p20"];
    const out = [];
    picks.forEach((id) => {
      const p = M().projects().filter((x) => String(x.id) === id && x.cover)[0];
      if (p) out.push(p);
    });
    if (!out.length) {
      M().projects().forEach((p) => { if (p.cover && out.length < 5) out.push(p); });
    }
    return out;
  }

  function heroShot() {
    const ph = photos();
    return ph[0] ? ph[0].cover : "../../assets/img/p/p17-cover.jpg";
  }

  function waMsg(p) {
    const s = M().settings();
    return "السلام عليكم، شفت مشروع «" + p.name + "» في منصة " + (s.brand || "المهرة قريب") + " وأرغب أستفسر عنه.";
  }

  function short(txt, n) {
    const t = String(txt || "").replace(/\s+/g, " ").trim();
    return t.length > n ? t.slice(0, n).replace(/[\s،,.]+$/, "") + "…" : t;
  }

  function crumbs(parts) {
    return '<nav class="crumbs" data-reveal>' +
      '<a href="#/">الرئيسية</a>' + M().icon("chevron") +
      parts.map((p, i) => (i === parts.length - 1
        ? "<span>" + M().esc(p[1]) + "</span>"
        : '<a href="' + p[0] + '">' + M().esc(p[1]) + "</a>" + M().icon("chevron"))).join("") +
      "</nav>";
  }

  /* ---------- سطر مشروع في القائمة المرقّمة ---------- */
  function entryRow(p, i) {
    const c = M().catOf(p.cat);
    const n = M().digits(String(i + 1).padStart(2, "0"));
    const saved = M().Favs.has(p.id);
    return (
      '<article class="entry" data-reveal data-peek="' + M().attr(webpOf(p.cover) || p.cover || "") + '" style="--d:' + (i % 6) + '">' +
        '<span class="entry-num">' + n + "</span>" +
        '<a class="entry-fig" href="#/project/' + M().attr(p.id) + '" tabindex="-1" aria-hidden="true">' +
          fig(p.cover, p.name) +
        "</a>" +
        '<div class="entry-main">' +
          '<div class="entry-top">' +
            '<h3 class="entry-name"><a href="#/project/' + M().attr(p.id) + '">' + M().esc(p.name) + "</a></h3>" +
            '<button class="fav-btn' + (saved ? " is-on" : "") + '" type="button" data-fav="' + M().attr(p.id) + '" aria-pressed="' + (saved ? "true" : "false") + '" aria-label="حفظ في المفضلة">' +
              M().icon("heart") + "<span>" + (saved ? "محفوظ" : "حفظ") + "</span></button>" +
          "</div>" +
          '<div class="entry-sub">' +
            (c ? "<span>" + M().esc(c.name) + "</span>" : "") +
            (p.city ? "<i></i><span>" + M().esc(p.city) + "</span>" : "") +
            (p.owner ? "<i></i><span>" + M().esc(p.owner) + "</span>" : "") +
          "</div>" +
          (p.description ? '<p class="entry-desc">' + M().esc(short(p.description, 150)) + "</p>" : "") +
          '<div class="entry-foot">' +
            (p.price ? '<span class="entry-price">' + M().esc(p.price) + "</span>" : "") +
            '<a class="link-j" href="#/project/' + M().attr(p.id) + '">صفحة المشروع ' + M().icon("arrow") + "</a>" +
            (p.whatsapp ? '<a class="link-j" href="' + M().attr(M().waLink(p.whatsapp, waMsg(p))) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " واتساب</a>" : "") +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function entries(items) {
    if (!items.length) {
      return '<div class="empty-j" data-reveal><h3>لا مشاريع هنا بعد</h3>' +
        "<p>جرّب تصنيفًا آخر أو ابحث باسم المشروع. وإذا كان مشروعك من هذا النوع، أضفه وسيكون أول من يظهر.</p>" +
        '<a class="btn-j btn-j--gold" href="#/join">أضف مشروعك</a></div>';
    }
    return '<div class="entries">' + items.map(entryRow).join("") + "</div>";
  }

  /* ---------- الرئيسية ---------- */
  function home() {
    const s = M().settings();
    const all = M().projects();
    const cats = M().activeCats();
    const latest = all.slice().sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || ""))).slice(0, 7);
    const ph = photos();
    const total = all.length;

    return (
      '<section class="hero grain lattice">' +
        '<div class="hero-media">' + fig(heroShot(), "من مشاريع المهرة", { eager: true }) + "</div>" +
        '<div class="hero-scrim"></div>' +
        '<div class="wrap hero-copy">' +
          '<div class="orn orn--start orn--light" style="margin-bottom:18px" aria-hidden="true"></div>' +
          '<p class="kicker">منصة محلية من المهرة لأهلها</p>' +
          '<h1 class="t-display">كل مشاريع المهرة<br />قريبة منك</h1>' +
          '<p class="t-lead">فساتين وأعراس، حلويات وكيك، تصوير وتصميم، توصيل ومندوبات. مشاريع أهل المهرة في مكان واحد، وتواصل مباشر مع صاحب المشروع بضغطة واحدة.</p>' +
          '<div class="actions">' +
            '<a class="btn-j btn-j--gold" href="#/categories">تصفح التصنيفات ' + M().icon("arrow") + "</a>" +
            '<a class="btn-j btn-j--light" href="#/join">أضف مشروعك</a>' +
          "</div>" +
          '<div class="hero-figures">' +
            '<div class="hero-figure"><strong data-count="' + total + '">٠</strong><span>مشروعًا معروضًا</span></div>' +
            '<div class="hero-figure"><strong data-count="' + M().cats().length + '">٠</strong><span>تصنيفًا</span></div>' +
            '<div class="hero-figure"><strong data-count="' + M().cities().length + '">٠</strong><span>مدينة</span></div>' +
          "</div>" +
        "</div>" +
      "</section>" +

      '<div class="wrap" style="padding-block:clamp(22px,3vw,34px)"><div class="orn orn--center" aria-hidden="true"></div></div>' +

      '<section class="sec" style="padding-top:0"><div class="wrap">' +
        '<div class="sec-head" data-reveal>' +
          "<div><p class=\"kicker\">العدد هذا الأسبوع</p><h2 class=\"t-h2\">مشاريع أهل المهرة،<br />مرتبة كما يليق بها</h2></div>" +
          '<a class="link-j" href="#/projects">كل المشاريع ' + M().icon("arrow") + "</a>" +
        "</div>" +
        '<div class="rule" data-reveal style="--d:1"></div>' +
        '<div style="margin-top:8px">' + entries(latest) + "</div>" +
      "</div></section>" +

      '<section class="sec sec--tight"><div class="wrap">' +
        '<div class="spread">' +
          '<div class="spread-media" data-reveal="mask">' + fig(ph[1] ? ph[1].cover : heroShot(), "من مشاريع المهرة") + "</div>" +
          '<div class="spread-body" data-reveal style="--d:1">' +
            '<p class="kicker">لماذا هذه المنصة</p>' +
            '<h2 class="t-h2" style="margin-top:14px">مشاريعنا تستحق أن تُعرف</h2>' +
            '<p class="t-body" style="margin-top:16px">في المهرة مشاريع صغيرة كثيرة تصنع أشياء جميلة: حلويات تُحضّر في البيت، فساتين تُخاط بعناية، تصوير يوثّق أجمل المناسبات، وتوصيل يصل في وقته. المشكلة أن هذه المشاريع تبقى معروفة داخل دائرتها الضيقة.</p>' +
            '<p class="t-body" style="margin-top:12px">نجمعها في مكان واحد، مرتبة حسب التصنيف والمدينة، بصفحة واضحة لكل مشروع وزر تواصل مباشر مع صاحبه. لا وسيط، ولا تعقيد.</p>' +
            '<div class="actions"><a class="btn-j" href="#/about">عن المنصة ' + M().icon("arrow") + "</a></div>" +
          "</div>" +
        "</div>" +
      "</div></section>" +

      '<section class="sec sec--tight"><div class="wrap">' +
        '<div class="sec-head" data-reveal>' +
          "<div><p class=\"kicker\">فهرس</p><h2 class=\"t-h2\">تصفح حسب التصنيف</h2></div>" +
          '<a class="link-j" href="#/categories">كل التصنيفات ' + M().icon("arrow") + "</a>" +
        "</div>" +
        '<div class="cat-index">' +
          cats.map((c) => (
            '<a class="cat-row" href="#/category/' + M().attr(c.slug) + '" data-reveal>' +
              "<div><h3>" + M().esc(c.name) + "</h3>" + (c.subtitle ? '<div class="sub">' + M().esc(c.subtitle) + "</div>" : "") + "</div>" +
              '<span class="dots"></span>' +
              '<span class="n">' + M().digits(M().countCat(c.id)) + "</span>" +
            "</a>"
          )).join("") +
        "</div>" +
      "</div></section>" +

      '<section class="dark-band lattice grain"><div class="wrap">' +
        '<div style="max-width:720px" data-reveal>' +
          '<p class="kicker">وكالة المهرة قريب</p>' +
          '<p class="quote">نصنع لمشروعك حضورًا يليق به: من الفكرة والتصوير إلى الإعلان والتصميم.</p>' +
          '<div class="actions">' +
            '<a class="btn-j btn-j--gold" href="#/services">اطلب خدمة</a>' +
            '<a class="btn-j btn-j--light" href="' + M().attr(M().waLink(s.whatsapp, "السلام عليكم، أرغب بالاستفسار عن خدمات الوكالة.")) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " واتساب مباشر</a>" +
          "</div>" +
        "</div>" +
        '<div class="stats-row" data-reveal style="--d:1">' +
          '<div class="stat-j"><strong data-count="' + total + '">٠</strong><span>مشروعًا وخدمة في المنصة</span></div>' +
          '<div class="stat-j"><strong data-count="' + M().cats().length + '">٠</strong><span>تصنيفًا يغطي السوق المحلي</span></div>' +
          '<div class="stat-j"><strong>١٠٠٪</strong><span>تواصل مباشر مع صاحب المشروع</span></div>' +
        "</div>" +
      "</div></section>" +

      contactBlock()
    );
  }

  function contactBlock() {
    const s = M().settings();
    return (
      '<section class="sec" id="contact"><div class="wrap">' +
        '<div class="band-rule" aria-hidden="true"></div>' +
        '<div class="spread">' +
          '<div class="spread-body" style="grid-column:1/span 7" data-reveal>' +
            '<p class="kicker">نحن هنا لكم</p>' +
            '<h2 class="t-h2" style="margin-top:14px">' + M().esc(s.owner || "لولو Aura") + "</h2>" +
            '<p class="t-body" style="margin-top:14px">للاستفسار، التعاون، أو إضافة مشروع جديد، تواصلوا معي مباشرة. يسعدني أن أكون جزءًا من حكاية نجاحكم.</p>' +
            '<div class="actions">' +
              '<a class="btn-j btn-j--wa" href="' + M().attr(M().waLink(s.whatsapp, "السلام عليكم، أرغب بالاستفسار عن منصة " + (s.brand || "المهرة قريب") + ".")) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " واتساب " + M().esc(s.phone || "") + "</a>" +
              '<a class="btn-j" href="https://www.instagram.com/' + M().attr(s.instagram || "") + '" target="_blank" rel="noopener">' + M().icon("instagram") + " إنستغرام</a>" +
            "</div>" +
          "</div>" +
          '<div class="spread-media" data-reveal="mask" style="grid-column:9/span 4;aspect-ratio:1;--d:1">' + fig("assets/img/logo-512.png", "شعار المنصة") + "</div>" +
        "</div>" +
      "</div></section>"
    );
  }

  /* ---------- التصنيفات ---------- */
  function categories() {
    const active = M().activeCats();
    const soon = M().emptyCats();
    return (
      '<section class="page-head"><div class="wrap">' +
        crumbs([["#/categories", "التصنيفات"]]) +
        '<h1 class="t-h1">كل التصنيفات</h1>' +
        '<p class="t-lead">' + M().digits(M().cats().length) + " تصنيفًا يجمع مشاريع المهرة وخدماتها. اختر ما يناسبك وستظهر مشاريعه وحدها.</p>" +
      "</div></section>" +
      '<section class="sec sec--tight"><div class="wrap">' +
        '<div class="cat-index">' +
          active.map((c) => (
            '<a class="cat-row" href="#/category/' + M().attr(c.slug) + '" data-reveal>' +
              "<div><h3>" + M().esc(c.name) + "</h3>" + (c.subtitle ? '<div class="sub">' + M().esc(c.subtitle) + "</div>" : "") + "</div>" +
              '<span class="dots"></span>' +
              '<span class="n">' + M().digits(M().countCat(c.id)) + "</span>" +
            "</a>"
          )).join("") +
        "</div>" +
        (soon.length
          ? '<div style="margin-top:clamp(30px,5vw,50px)" data-reveal><p class="kicker">قريبًا</p>' +
            '<h2 class="t-h3" style="margin:12px 0 8px">تصنيفات مفتوحة تنتظر مشاريعها</h2>' +
            '<p class="t-small">' + soon.map((c) => M().esc(c.name)).join(" · ") + "</p>" +
            '<div class="actions"><a class="btn-j" href="#/join">أضف مشروعك</a></div></div>'
          : "") +
      "</div></section>"
    );
  }

  /* ---------- الفلاتر ---------- */
  function filtered(items) {
    let out = items.slice();
    if (LIST.cat) out = out.filter((p) => String(p.cat) === String(LIST.cat));
    if (LIST.city) out = out.filter((p) => p.city === LIST.city);
    if (LIST.sort === "name") out.sort((a, b) => String(a.name).localeCompare(String(b.name), "ar"));
    else out.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
    return out;
  }

  function listing(items) {
    const out = filtered(items);
    return (
      '<div class="filters" data-reveal>' +
        '<select data-filter="cat" aria-label="التصنيف"><option value="">كل التصنيفات</option>' +
          M().cats().filter((c) => M().countCat(c.id) > 0 || String(c.id) === LIST.cat)
            .map((c) => '<option value="' + c.id + '"' + (LIST.cat === String(c.id) ? " selected" : "") + ">" + M().esc(c.name) + "</option>").join("") +
        "</select>" +
        '<select data-filter="city" aria-label="المدينة"><option value="">كل المدن</option>' +
          M().cities().map((c) => '<option value="' + M().attr(c) + '"' + (LIST.city === c ? " selected" : "") + ">" + M().esc(c) + "</option>").join("") +
        "</select>" +
        '<select data-filter="sort" aria-label="الترتيب">' +
          '<option value="new"' + (LIST.sort === "new" ? " selected" : "") + ">الأحدث أولًا</option>" +
          '<option value="name"' + (LIST.sort === "name" ? " selected" : "") + ">أبجديًا</option>" +
        "</select>" +
        '<span class="count" data-count-label>' + M().digits(out.length) + " مشروع</span>" +
      "</div>" +
      '<div data-grid>' + entries(out) + "</div>"
    );
  }

  function projects() {
    LIST.cat = "";
    return (
      '<section class="page-head"><div class="wrap">' +
        crumbs([["#/projects", "المشاريع"]]) +
        '<h1 class="t-h1">كل المشاريع</h1>' +
        '<p class="t-lead">' + M().digits(M().projects().length) + " مشروعًا وخدمة من أهل المهرة، مرتّبة ويسهل تصفحها من الجوال.</p>" +
      "</div></section>" +
      '<section class="sec sec--tight"><div class="wrap">' + listing(M().projects()) + "</div></section>"
    );
  }

  function category(slug) {
    const c = M().catBySlug(slug);
    if (!c) return notFound();
    LIST.cat = "";
    const items = M().projects().filter((p) => Number(p.cat) === Number(c.id));
    return (
      '<section class="page-head"><div class="wrap">' +
        crumbs([["#/categories", "التصنيفات"], ["#/category/" + c.slug, c.name]]) +
        '<h1 class="t-h1">' + M().esc(c.name) + "</h1>" +
        '<p class="t-lead">' + M().esc(c.subtitle || "") + (items.length ? "، " + M().digits(items.length) + " مشروعًا في هذا التصنيف." : "، لا مشاريع بعد.") + "</p>" +
      "</div></section>" +
      '<section class="sec sec--tight"><div class="wrap">' +
        (items.length ? listing(items)
          : '<div class="empty-j" data-reveal><h3>هذا التصنيف قريبًا</h3><p>لم تُضف مشاريع إلى «' + M().esc(c.name) + "» بعد. إذا كان مشروعك من هذا النوع، أضفه وسيكون أول من يظهر هنا.</p>" +
            '<a class="btn-j btn-j--gold" href="#/join">أضف مشروعك</a></div>') +
      "</div></section>"
    );
  }

  /* ---------- صفحة المشروع ---------- */
  function project(id) {
    const p = M().projectOf(id);
    if (!p) return notFound();
    const s = M().settings();
    const c = M().catOf(p.cat);
    let gal = Array.isArray(p.gallery) ? p.gallery.slice() : [];
    gal = gal.filter(Boolean);
    if (!gal.length && p.cover) gal = [p.cover];
    const related = M().projects().filter((x) => String(x.id) !== String(p.id) && Number(x.cat) === Number(p.cat)).slice(0, 4);
    const saved = M().Favs.has(p.id);
    const wa = p.whatsapp || s.whatsapp;

    return (
      '<section class="proj-hero grain">' +
        fig(p.cover, p.name, { eager: true }) +
        '<div class="hero-scrim"></div>' +
        '<div class="wrap proj-title">' +
          '<p class="kicker" style="color:var(--goldj-2)">' + M().esc(c ? c.name : "مشروع") + "</p>" +
          '<h1 class="t-display">' + M().esc(p.name) + "</h1>" +
          '<p class="t-small">' + [p.city, p.owner].filter(Boolean).map((x) => M().esc(x)).join(" · ") + "</p>" +
        "</div>" +
      "</section>" +

      '<section><div class="meta-grid">' +
        '<div class="meta-item"><p class="t-micro">التصنيف</p><b>' + M().esc(c ? c.name : "غير محدد") + "</b></div>" +
        '<div class="meta-item"><p class="t-micro">المدينة</p><b>' + M().esc(p.city || "المهرة") + "</b></div>" +
        '<div class="meta-item"><p class="t-micro">صاحب المشروع</p><b>' + M().esc(p.owner || "غير محدد") + "</b></div>" +
        '<div class="meta-item"><p class="t-micro">السعر</p><b>' + M().esc(p.price || "حسب الطلب") + "</b></div>" +
      "</div></section>" +

      '<section class="sec sec--tight"><div class="wrap">' +
        '<div class="spread" style="align-items:start">' +
          '<div class="spread-body" style="grid-column:1/span 7">' +
            '<div data-reveal>' +
              '<p class="kicker">عن المشروع</p>' +
              '<div class="desc" style="margin-top:16px">' +
                String(p.description || "لم يُضف وصف لهذا المشروع بعد. تواصل مع صاحب المشروع لمعرفة التفاصيل.").split(/\n+/).filter(Boolean)
                  .map((t) => "<p>" + M().esc(t) + "</p>").join("") +
              "</div>" +
            "</div>" +
            '<div class="actions" data-reveal style="--d:1">' +
              '<a class="btn-j btn-j--wa" href="' + M().attr(M().waLink(wa, waMsg(p))) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " تواصل عبر واتساب</a>" +
              '<button class="btn-j' + (saved ? " is-on" : "") + '" type="button" data-fav="' + M().attr(p.id) + '" aria-pressed="' + (saved ? "true" : "false") + '">' + M().icon("heart") + " <span>" + (saved ? "محفوظ في المفضلة" : "حفظ في المفضلة") + "</span></button>" +
            "</div>" +
            (p.instagram ? '<div class="actions" style="margin-top:10px"><a class="link-j" href="https://www.instagram.com/' + M().attr(p.instagram) + '" target="_blank" rel="noopener">' + M().icon("instagram") + " " + M().esc(p.instagram) + "</a></div>" : "") +
          "</div>" +
          '<aside class="spread-body" data-reveal style="grid-column:9/span 4;border:1px solid var(--rule);padding:22px;--d:2">' +
            '<p class="kicker">بيانات سريعة</p>' +
            '<ul style="list-style:none;padding:0;margin:16px 0 0;display:grid;gap:12px">' +
              '<li style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid var(--rule);padding-bottom:10px"><span class="t-small">التصنيف</span><b style="font-size:.86rem">' + M().esc(c ? c.name : "-") + "</b></li>" +
              '<li style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid var(--rule);padding-bottom:10px"><span class="t-small">المدينة</span><b style="font-size:.86rem">' + M().esc(p.city || "-") + "</b></li>" +
              '<li style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid var(--rule);padding-bottom:10px"><span class="t-small">صاحب المشروع</span><b style="font-size:.86rem">' + M().esc(p.owner || "-") + "</b></li>" +
              '<li style="display:flex;justify-content:space-between;gap:10px"><span class="t-small">السعر</span><b style="font-size:.86rem">' + M().esc(p.price || "حسب الطلب") + "</b></li>" +
            "</ul>" +
          "</aside>" +
        "</div>" +
      "</div></section>" +

      (gal.length
        ? '<section class="sec sec--tight"><div class="wrap">' +
            '<div class="sec-head" data-reveal><div><p class="kicker">المعرض</p><h2 class="t-h3" style="margin-top:10px">صور من المشروع</h2></div>' +
              '<span class="t-micro">' + M().digits(gal.length) + " صورة · اضغط للتكبير</span></div>" +
            '<div class="gallery" data-gallery>' +
              gal.map((g, i) => '<button class="shot" type="button" data-shot="' + i + '" data-src="' + M().attr(g) + '" aria-label="تكبير الصورة ' + (i + 1) + '">' + fig(g, p.name + " " + (i + 1)) + "</button>").join("") +
            "</div>" +
          "</div></section>"
        : "") +

      (related.length
        ? '<section class="sec sec--tight"><div class="wrap">' +
            '<div class="sec-head" data-reveal><div><p class="kicker">من نفس التصنيف</p><h2 class="t-h3" style="margin-top:10px">مشاريع قريبة من هذا</h2></div>' +
              '<a class="link-j" href="#/category/' + M().attr(c ? c.slug : "") + '">كل التصنيف ' + M().icon("arrow") + "</a></div>" +
            entries(related) +
          "</div></section>"
        : "")
    );
  }

  /* ---------- البحث ---------- */
  function search(q) {
    const term = (q || "").trim();
    let items = M().projects();
    if (term) {
      const n = M().norm(term);
      items = items.filter((p) => {
        const c = M().catOf(p.cat);
        return M().norm(p.name + " " + (p.description || "") + " " + (p.city || "") + " " + (p.owner || "") + " " + (c ? c.name : "")).indexOf(n) > -1;
      });
    }
    return (
      '<section class="page-head"><div class="wrap">' +
        crumbs([["#/search", "البحث"]]) +
        '<h1 class="t-h1">ابحث في مشاريع المهرة</h1>' +
        '<form id="searchForm" role="search" style="margin-top:22px">' +
          '<div class="searchbar">' +
            "<span>" + M().icon("search") + '<input type="search" name="q" value="' + M().attr(term) + '" placeholder="مثال: كيك، تصوير، فساتين…" aria-label="كلمة البحث" /></span>' +
            "<button type=\"submit\">بحث</button>" +
          "</div>" +
        "</form>" +
      "</div></section>" +
      '<section class="sec sec--tight"><div class="wrap">' +
        '<p class="t-small" style="margin-bottom:18px">' + (term
          ? M().digits(items.length) + " نتيجة للبحث عن «" + M().esc(term) + "»"
          : "اكتب كلمة للبحث، أو تصفح كل المشاريع.") + "</p>" +
        entries(items) +
      "</div></section>"
    );
  }

  /* ---------- المفضلة ---------- */
  function favorites() {
    const ids = M().Favs.get();
    const items = M().projects().filter((p) => ids.indexOf(String(p.id)) > -1);
    return (
      '<section class="page-head"><div class="wrap">' +
        crumbs([["#/favorites", "المفضلة"]]) +
        '<h1 class="t-h1">المفضلة</h1>' +
        '<p class="t-lead">المشاريع التي حفظتها في هذا المتصفح.</p>' +
      "</div></section>" +
      '<section class="sec sec--tight"><div class="wrap">' +
        (items.length ? entries(items)
          : '<div class="empty-j" data-reveal><h3>قائمتك فارغة</h3><p>اضغط «حفظ» في أي مشروع ليظهر هنا في المرة القادمة.</p><a class="btn-j btn-j--gold" href="#/projects">تصفح المشاريع</a></div>') +
      "</div></section>"
    );
  }

  /* ---------- عن المنصة ---------- */
  function about() {
    const s = M().settings();
    const ph = photos();
    return (
      '<section class="page-head"><div class="wrap">' +
        crumbs([["#/about", "عن المنصة"]]) +
        '<h1 class="t-h1">منصة المهرة قريب</h1>' +
        '<p class="t-lead">منصة إلكترونية محلية تجمع مشاريع وخدمات ومنتجات المهرة في مكان واحد، وتقرّب أصحابها من عملائهم في الغيضة ومدن المحافظة.</p>' +
      "</div></section>" +

      '<section class="sec sec--tight"><div class="wrap">' +
        '<div class="spread">' +
          '<div class="spread-media" data-reveal="mask">' + fig(ph[2] ? ph[2].cover : heroShot(), "من مشاريع المهرة") + "</div>" +
          '<div class="spread-body" data-reveal style="--d:1">' +
            '<p class="kicker">قصتنا</p>' +
            '<h2 class="t-h2" style="margin-top:14px">بدأت من فكرة بسيطة</h2>' +
            '<p class="t-body" style="margin-top:16px">في المهرة مشاريع صغيرة كثيرة تصنع أشياء جميلة: حلويات تُحضّر في البيت، فساتين تُخاط بعناية، تصوير يوثّق أجمل المناسبات، وتوصيل يصل في وقته. المشكلة أن هذه المشاريع تبقى معروفة داخل دائرتها الضيقة.</p>' +
            '<p class="t-body" style="margin-top:12px">«المهرة قريب» تجمعها في مكان واحد، مرتبة حسب التصنيف والمدينة، بصفحة واضحة لكل مشروع وزر تواصل مباشر مع صاحبه. لا وسيط في التواصل، ولا تعقيد.</p>' +
            '<p class="t-body" style="margin-top:12px">هدفنا أن يجد أهل المهرة ما يحتاجونه قريبًا منهم، وأن يجد أصحاب المشاريع عملاءهم بدون إعلانات لا تناسبهم.</p>' +
          "</div>" +
        "</div>" +
      "</div></section>" +

      '<section class="dark-band lattice grain"><div class="wrap">' +
        '<div class="stats-row" style="border-top:0;padding-top:0;margin-top:0" data-reveal>' +
          '<div class="stat-j"><strong data-count="' + M().projects().length + '">٠</strong><span>مشروعًا وخدمة مسجلة</span></div>' +
          '<div class="stat-j"><strong data-count="' + M().cats().length + '">٠</strong><span>تصنيفًا</span></div>' +
          '<div class="stat-j"><strong data-count="' + M().cities().length + '">٠</strong><span>مدينة مغطاة</span></div>' +
        "</div>" +
      "</div></section>" +

      contactBlock()
    );
  }

  /* ---------- طلب خدمة ---------- */
  function services() {
    const s = M().settings();
    return (
      '<section class="page-head"><div class="wrap">' +
        crumbs([["#/services", "الخدمات"]]) +
        '<h1 class="t-h1">اطلب خدمة من وكالة المهرة قريب</h1>' +
        '<p class="t-lead">اختر الخدمة، أرسل بياناتك وتفاصيل طلبك، ويصلك رد على واتساب في أقرب وقت.</p>' +
      "</div></section>" +

      '<section class="sec sec--tight"><div class="wrap">' +
        '<div class="spread" style="align-items:start">' +
          '<div class="spread-body" style="grid-column:1/span 6" data-reveal>' +
            '<p class="kicker">ما نقدمه</p>' +
            '<div class="cat-index" style="margin-top:16px">' +
              [["تصميم جرافيك", "هويات وشعارات ومنشورات"], ["تصوير منتجات", "جلسات للمتاجر الإلكترونية"],
               ["تصوير مناسبات", "تغطية الأعراس والحفلات"], ["إعلان لمشروع", "حملات على المنصات"],
               ["هوية بصرية", "ألوان وخطوط ودليل استخدام"], ["إدارة حساب", "محتوى وتنظيم ونشر"],
               ["فريق متكامل", "تصوير وتصميم وإعلان معًا"]]
                .map(([t, d]) => '<div class="cat-row" style="cursor:default"><div><h3>' + t + '</h3><div class="sub">' + d + "</div></div><span class=\"dots\"></span><span class=\"n\">·</span></div>").join("") +
            "</div>" +
            '<div class="actions">' +
              '<a class="btn-j" href="' + M().attr(M().waLink(s.whatsapp, "السلام عليكم، أرغب بالاستفسار عن خدمات الوكالة.")) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " واتساب مباشر</a>" +
              '<a class="btn-j" href="https://www.instagram.com/' + M().attr(s.instagram || "") + '" target="_blank" rel="noopener">' + M().icon("instagram") + " إنستغرام</a>" +
            "</div>" +
          "</div>" +
          '<div style="grid-column:8/span 5" data-reveal>' +
            '<form id="serviceForm" style="background:#fff;border:1px solid var(--rule);padding:clamp(18px,3vw,28px);display:grid;gap:14px">' +
              '<h2 class="t-h3">اطلب الآن</h2>' +
              '<label><span class="t-micro" style="display:block;margin-bottom:6px">الاسم</span><input class="select" style="width:100%;border-radius:2px;padding:12px 14px" name="name" maxlength="60" required placeholder="اسمك أو اسم المشروع" /></label>' +
              '<label><span class="t-micro" style="display:block;margin-bottom:6px">رقم التواصل</span><input class="select" style="width:100%;border-radius:2px;padding:12px 14px" name="phone" dir="ltr" maxlength="20" required placeholder="77xxxxxxx" /></label>' +
              '<label><span class="t-micro" style="display:block;margin-bottom:6px">الخدمة المطلوبة</span><select class="select" style="width:100%;border-radius:2px;padding:12px 14px" name="service">' +
                SERVICES.map((t) => "<option>" + t + "</option>").join("") + "</select></label>" +
              '<label><span class="t-micro" style="display:block;margin-bottom:6px">تفاصيل الطلب</span><textarea class="select" style="width:100%;border-radius:2px;padding:12px 14px;min-height:110px;line-height:1.8" name="details" maxlength="800" placeholder="اكتب وصفًا قصيرًا لما تحتاجه…"></textarea></label>' +
              '<button class="btn-j btn-j--gold btn-j--block" type="submit">' + M().icon("whatsapp") + " إرسال الطلب</button>" +
              '<p class="t-small" style="text-align:center">لا نطلب أي دفع إلكتروني. يتم الاتفاق على التفاصيل عبر واتساب.</p>' +
            "</form>" +
          "</div>" +
        "</div>" +
      "</div></section>"
    );
  }

  /* ---------- أضف مشروعك ---------- */
  function join() {
    const s = M().settings();
    const msg = "السلام عليكم، أرغب بإضافة مشروعي إلى منصة " + (s.brand || "المهرة قريب") + ".\nالاسم: \nنوع المشروع: \nالمدينة: \nوصف قصير: ";
    const steps = [
      ["١", "أرسل البيانات", "الاسم، نوع المشروع، المدينة، وصف قصير، وصور للمنتجات."],
      ["٢", "نرتب الصفحة", "نرتّب الصور والوصف ونختار التصنيف المناسب."],
      ["٣", "يظهر للجميع", "يصبح مشروعك ظاهرًا لكل زوار المنصة مع زر تواصل مباشر."]
    ];
    return (
      '<section class="page-head"><div class="wrap">' +
        crumbs([["#/join", "أضف مشروعك"]]) +
        '<h1 class="t-h1">أضف مشروعك إلى المنصة</h1>' +
        '<p class="t-lead">أرسل بيانات مشروعك على واتساب، وسيُضاف إلى التصنيف المناسب مع صفحة خاصة به وصور.</p>' +
      "</div></section>" +
      '<section class="sec sec--tight"><div class="wrap">' +
        '<div class="cat-index">' +
          steps.map(([n, t, d]) => (
            '<div class="cat-row" style="cursor:default;align-items:flex-start" data-reveal>' +
              '<span class="entry-num" style="padding-top:6px">' + n + "</span>" +
              "<div><h3>" + t + '</h3><div class="sub">' + d + "</div></div>" +
              '<span class="dots"></span>' +
            "</div>"
          )).join("") +
        "</div>" +
        '<div class="actions" data-reveal>' +
          '<a class="btn-j btn-j--wa" href="' + M().attr(M().waLink(s.whatsapp, msg)) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " أرسل بيانات المشروع</a>" +
          '<a class="btn-j" href="https://www.instagram.com/' + M().attr(s.instagram || "") + '" target="_blank" rel="noopener">' + M().icon("instagram") + " إنستغرام</a>" +
        "</div>" +
      "</div></section>"
    );
  }

  function notFound() {
    return '<section class="sec"><div class="wrap">' +
      '<div class="empty-j"><h3>الصفحة غير موجودة</h3><p>قد يكون الرابط قديمًا أو تغيّر.</p>' +
      '<a class="btn-j btn-j--gold" href="#/">العودة للرئيسية</a></div>' +
      "</div></section>";
  }

  /* ---------- بعد الرسم ---------- */
  function after(r) {
    const heroForm = document.getElementById("heroSearch");
    if (heroForm) heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = heroForm.querySelector("input").value.trim();
      M().go("#/search" + (q ? "?q=" + encodeURIComponent(q) : ""));
    });

    const sf = document.getElementById("searchForm");
    if (sf) sf.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = sf.querySelector("input").value.trim();
      M().go("#/search" + (q ? "?q=" + encodeURIComponent(q) : ""));
    });

    document.querySelectorAll("[data-filter]").forEach((sel) => {
      sel.addEventListener("change", () => {
        LIST[sel.getAttribute("data-filter")] = sel.value;
        const items = r.name === "category"
          ? M().projects().filter((p) => {
              const c = M().catBySlug(r.parts[0]);
              return c && Number(p.cat) === Number(c.id);
            })
          : M().projects();
        const out = filtered(items);
        const g = document.querySelector("[data-grid]");
        if (g) { g.innerHTML = entries(out); M().observe(g); M().peek(g); }
        const label = document.querySelector("[data-count-label]");
        if (label) label.textContent = M().digits(out.length) + " مشروع";
      });
    });

    const form = document.getElementById("serviceForm");
    if (form) form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const phone = String(fd.get("phone") || "").trim();
      const service = String(fd.get("service") || "");
      const details = String(fd.get("details") || "").trim();
      if (name.length < 2) return M().toast("اكتب الاسم أولًا");
      if (!/^[0-9+\s-]{7,20}$/.test(phone)) return M().toast("تحقق من رقم التواصل");
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.textContent = "جارٍ الإرسال…";
      try {
        await D().sendRequest({ name: name.slice(0, 60), phone: phone.slice(0, 20), service, details: details.slice(0, 800) });
        const s = M().settings();
        const text = "طلب خدمة من وكالة " + (s.brand || "المهرة قريب") + "\nالاسم: " + name + "\nرقم التواصل: " + phone + "\nالخدمة: " + service + (details ? "\nالتفاصيل: " + details : "");
        window.open(M().waLink(s.whatsapp, text), "_blank", "noopener");
        form.innerHTML = '<div style="text-align:center;padding:26px 10px"><h3 class="t-h3" style="margin-bottom:8px">وصل طلبك</h3><p class="t-small">حُفظ الطلب في لوحة الإدارة، وفُتح واتساب برسالة جاهزة. أرسلها ليصل تنبيه فوري.</p></div>';
        M().toast("تم إرسال الطلب");
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "إرسال الطلب";
        M().toast("تعذر الإرسال: " + err.message);
      }
    });
  }

  window.MQPages = { home, categories, category, projects, project, search, favorites, about, services, join, notFound, after };
})();
