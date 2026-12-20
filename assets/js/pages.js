/* =========================================================
   صفحات الموقع
   ========================================================= */

(function () {
  "use strict";

  const M = () => window.MQ;
  const D = () => window.MQData;
  const LIST = { cat: "", city: "", sort: "new" };

  const SERVICES = ["تصميم جرافيك", "تصوير منتجات", "تصوير مناسبات", "إعلان لمشروع", "هوية بصرية", "إدارة حساب", "فريق متكامل", "أخرى"];

  function waMsg(p) {
    const s = M().settings();
    return "السلام عليكم، شفت مشروع «" + p.name + "» في منصة " + (s.brand || "المهرة قريب") + " وأرغب أستفسر عنه.";
  }

  /* ============ الرئيسية ============ */
  function home() {
    const s = M().settings();
    const cats = M().activeCats();
    const featured = M().projects().filter((p) => p.featured).slice(0, 6);
    const art = M().projects().filter((p) => p.cover).slice(0, 3);
    const total = M().projects().length;

    return (
      '<section class="hero">' +
        '<div class="shell hero-grid">' +
          '<div class="hero-copy">' +
            '<span class="eyebrow" data-reveal>منصة محلية من المهرة لأهلها</span>' +
            '<h1 class="display" data-reveal style="--d:1;margin-top:18px">كل مشاريع المهرة<br /><em>قريبة منك</em></h1>' +
            '<p class="lead" data-reveal style="--d:2">فساتين وأعراس، حلويات وكيك، تصوير وتصميم، توصيل ومندوبات — مشاريع أهل المهرة في مكان واحد، وتواصل مباشر مع صاحب المشروع بضغطة واحدة.</p>' +
            '<form class="hero-search" id="heroSearch" data-reveal style="--d:3" role="search">' +
              '<span class="fld">' + M().icon("search") +
                '<input type="search" name="q" placeholder="ابحث عن مشروع أو خدمة…" aria-label="البحث" />' +
              "</span>" +
              '<button class="btn" type="submit">بحث</button>' +
            "</form>" +
            '<div class="hero-actions" data-reveal style="--d:4">' +
              '<a class="btn btn-gold" href="#/categories">' + M().icon("grid") + " تصفح التصنيفات</a>" +
              '<a class="btn btn-outline" href="#/join">' + M().icon("plus") + " أضف مشروعك</a>" +
            "</div>" +
            '<div class="hero-figures" data-reveal style="--d:5">' +
              '<div class="hero-figure"><strong data-count="' + total + '">٠</strong><span>مشروعًا معروضًا</span></div>' +
              '<div class="hero-figure"><strong data-count="' + M().cats().length + '">٠</strong><span>تصنيفًا</span></div>' +
              '<div class="hero-figure"><strong data-count="' + M().cities().length + '">٠</strong><span>مدن مغطاة</span></div>' +
            "</div>" +
          "</div>" +
          '<div class="hero-art" data-reveal="scale" style="--d:2">' +
            '<div class="hero-tile t1"><img src="' + M().attr(art[0] ? art[0].cover : "assets/img/placeholder.jpg") + '" alt="" /></div>' +
            '<div class="hero-tile t2"><img src="' + M().attr(art[1] ? art[1].cover : "assets/img/placeholder.jpg") + '" alt="" /></div>' +
            '<div class="hero-tile t3"><img src="' + M().attr(art[2] ? art[2].cover : "assets/img/placeholder.jpg") + '" alt="" /></div>' +
            '<span class="hero-badge b1">' + M().icon("whatsapp") + " تواصل مباشر</span>" +
            '<span class="hero-badge b2">' + M().icon("pin") + " " + M().digits(M().cities().length) + " مدن</span>" +
          "</div>" +
        "</div>" +
        '<div class="ticker"><div class="ticker-track">' +
          M().cats().map((c) => "<span>" + M().esc(c.name) + "</span>").join("") +
          M().cats().map((c) => "<span>" + M().esc(c.name) + "</span>").join("") +
        "</div></div>" +
      "</section>" +

      '<section class="section" id="cats">' +
        '<div class="shell">' +
          '<div class="section-head" data-reveal>' +
            "<div><span class=\"eyebrow\">ابدأ من هنا</span><h2>تصفح حسب التصنيف</h2>" +
            "<p>اختر ما تحتاجه، وستجد فيه المشاريع والخدمات التابعة له وحدها.</p></div>" +
            '<a class="link-arrow" href="#/categories">كل التصنيفات ' + M().icon("arrow") + "</a>" +
          "</div>" +
          '<div class="chips" data-reveal>' +
            cats.map((c) => '<a class="chip" href="#/category/' + M().attr(c.slug) + '"><i>' + M().icon(c.icon) + "</i>" + M().esc(c.name) + " <b>" + M().digits(M().countCat(c.id)) + "</b></a>").join("") +
          "</div>" +
          '<div class="cat-grid" style="margin-top:26px">' +
            cats.slice(0, 8).map((c, i) => M().catCard(c, i)).join("") +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section" style="padding-top:0">' +
        '<div class="shell">' +
          '<div class="section-head" data-reveal>' +
            "<div><span class=\"eyebrow\">مختارة لكم</span><h2>مشاريع مميزة</h2>" +
            "<p>نماذج من مشاريع أهل المهرة المسجلة في المنصة.</p></div>" +
            '<a class="link-arrow" href="#/projects">كل المشاريع ' + M().icon("arrow") + "</a>" +
          "</div>" +
          (featured.length
            ? '<div class="cards">' + featured.map((p, i) => M().projectCard(p, i)).join("") + "</div>"
            : M().emptyState("لا توجد مشاريع بعد", "أضف أول مشروع من لوحة الإدارة ليظهر هنا.", '<a class="btn" href="#/admin">لوحة الإدارة</a>')) +
        "</div>" +
      "</section>" +

      '<section class="section" style="padding-top:0">' +
        '<div class="shell">' +
          '<div class="stats" data-reveal>' +
            '<div class="stat"><strong data-count="' + total + '">٠</strong><span>مشروعًا وخدمة في المنصة</span></div>' +
            '<div class="stat"><strong data-count="' + M().cats().length + '">٠</strong><span>تصنيفًا يغطي احتياجات السوق المحلي</span></div>' +
            '<div class="stat"><strong>١٠٠٪</strong><span>تواصل مباشر بين العميل وصاحب المشروع</span></div>' +
          "</div>" +
        "</div>" +
      "</section>" +

      '<section class="section" style="padding-top:0">' +
        '<div class="shell">' +
          '<div class="section-head" data-reveal>' +
            "<div><span class=\"eyebrow\">وكالة المهرة قريب</span><h2>نصنع لمشروعك حضورًا يليق به</h2>" +
            "<p>من الفكرة والتصوير إلى الإعلان والتصميم: فريق واحد يهتم بصورة مشروعك أمام عملائك.</p></div>" +
            '<a class="link-arrow" href="#/services">اطلب خدمة ' + M().icon("arrow") + "</a>" +
          "</div>" +
          '<div class="cat-grid" data-reveal>' +
            [["palette", "تصميم جرافيك", "هويات وشعارات ومنشورات"], ["camera", "تصوير منتجات", "جلسات للمتاجر الإلكترونية"],
             ["camera-sparkle", "تصوير مناسبات", "تغطية الأعراس والحفلات"], ["sparkle", "إعلانات", "حملات لمشروعك على المنصات"]]
              .map(([ic, t, d]) => '<div class="cat-card"><i>' + M().icon(ic) + "</i><h3>" + t + "</h3><p>" + d + "</p></div>").join("") +
          "</div>" +
        "</div>" +
      "</section>" +

      contactBlock()
    );
  }

  function contactBlock() {
    const s = M().settings();
    return (
      '<section class="section" id="contact" style="padding-top:0">' +
        '<div class="shell">' +
          '<div class="stats" data-reveal style="grid-template-columns:1.2fr 1fr;align-items:center;gap:34px">' +
            "<div style=\"text-align:start\">" +
              '<span class="eyebrow" style="color:var(--gold-2)">نحن هنا لكم</span>' +
              '<h2 style="color:#fff;font-size:clamp(1.5rem,2.6vw,2.1rem);margin-top:12px">' + M().esc(s.owner || "لولو Aura") + "</h2>" +
              '<p style="color:rgba(255,255,255,0.7);font-size:0.9rem;margin-top:10px;max-width:44ch">للاستفسار، التعاون، أو إضافة مشروع جديد، تواصلوا معي مباشرة. يسعدني أن أكون جزءًا من حكاية نجاحكم.</p>' +
            "</div>" +
            '<div style="display:grid;gap:10px">' +
              '<a class="btn btn-wa btn-block" href="' + M().attr(M().waLink(s.whatsapp, "السلام عليكم، أرغب بالاستفسار عن منصة " + (s.brand || "المهرة قريب") + ".")) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " واتساب " + M().esc(s.phone || "") + "</a>" +
              '<a class="btn btn-block" style="background:rgba(255,255,255,0.1);color:#fff" href="https://www.instagram.com/' + M().attr(s.instagram || "") + '" target="_blank" rel="noopener">' + M().icon("instagram") + " إنستغرام</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  /* ============ التصنيفات ============ */
  function categories() {
    const active = M().activeCats();
    const soon = M().emptyCats();
    return (
      '<section class="page-head"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") + "<span>التصنيفات</span></nav>" +
        "<h1>كل التصنيفات</h1>" +
        "<p>" + M().digits(M().cats().length) + " تصنيفًا يجمع مشاريع المهرة وخدماتها. اختر ما يناسبك وستظهر مشاريعه وحدها.</p>" +
      "</div></section>" +
      '<section class="section" style="padding-top:20px"><div class="shell">' +
        '<div class="cat-grid">' + active.map((c, i) => M().catCard(c, i)).join("") + "</div>" +
        (soon.length
          ? '<div style="margin-top:34px" data-reveal><h2 class="h3" style="color:var(--wine);margin-bottom:6px">تصنيفات قريبًا</h2>' +
            '<p class="small" style="margin-bottom:16px">مفتوحة في المنصة ولم تُضف إليها مشاريع بعد.</p>' +
            '<div class="chips">' + soon.map((c) => '<span class="chip" style="opacity:.7"><i>' + M().icon(c.icon) + "</i>" + M().esc(c.name) + "</span>").join("") + "</div>" +
            '<a class="btn btn-outline" style="margin-top:18px" href="#/join">أضف مشروعك</a></div>'
          : "") +
      "</div></section>"
    );
  }

  /* ============ قائمة + فلاتر ============ */
  function filtered(items) {
    let out = items.slice();
    if (LIST.cat) out = out.filter((p) => String(p.cat) === String(LIST.cat));
    if (LIST.city) out = out.filter((p) => p.city === LIST.city);
    if (LIST.sort === "name") out.sort((a, b) => String(a.name).localeCompare(String(b.name), "ar"));
    else out.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
    return out;
  }

  function listing(items) {
    const cats = M().cats();
    const cities = M().cities();
    const out = filtered(items);
    return (
      '<div class="filters" data-reveal>' +
        '<select class="select" data-filter="cat" aria-label="التصنيف"><option value="">كل التصنيفات</option>' +
          cats.filter((c) => M().countCat(c.id) > 0 || String(c.id) === LIST.cat)
            .map((c) => '<option value="' + c.id + '"' + (LIST.cat === String(c.id) ? " selected" : "") + ">" + M().esc(c.name) + "</option>").join("") +
        "</select>" +
        '<select class="select" data-filter="city" aria-label="المدينة"><option value="">كل المدن</option>' +
          cities.map((c) => '<option value="' + M().attr(c) + '"' + (LIST.city === c ? " selected" : "") + ">" + M().esc(c) + "</option>").join("") +
        "</select>" +
        '<select class="select" data-filter="sort" aria-label="الترتيب">' +
          '<option value="new"' + (LIST.sort === "new" ? " selected" : "") + ">الأحدث أولًا</option>" +
          '<option value="name"' + (LIST.sort === "name" ? " selected" : "") + ">أبجديًا</option>" +
        "</select>" +
        '<span class="count" data-count-label>' + M().digits(out.length) + " مشروع</span>" +
      "</div>" +
      '<div data-grid>' + grid(out) + "</div>"
    );
  }

  function grid(items) {
    if (!items.length) {
      return M().emptyState("لا توجد مشاريع مطابقة", "جرّب تغيير المدينة أو التصنيف، أو تصفح كل المشاريع.", '<a class="btn btn-outline" href="#/projects">كل المشاريع</a>');
    }
    return '<div class="cards">' + items.map((p, i) => M().projectCard(p, i)).join("") + "</div>";
  }

  function projects() {
    LIST.cat = "";
    return (
      '<section class="page-head"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") + "<span>المشاريع</span></nav>" +
        "<h1>كل المشاريع</h1>" +
        "<p>" + M().digits(M().projects().length) + " مشروعًا وخدمة من أهل المهرة، مرتّبة ويسهل تصفحها من الجوال.</p>" +
      "</div></section>" +
      '<section class="section" style="padding-top:16px"><div class="shell">' + listing(M().projects()) + "</div></section>"
    );
  }

  function category(slug) {
    const c = M().catBySlug(slug);
    if (!c) return notFound();
    LIST.cat = "";
    const items = M().projects().filter((p) => Number(p.cat) === Number(c.id));
    return (
      '<section class="page-head"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") +
          '<a href="#/categories">التصنيفات</a>' + M().icon("chevron") + "<span>" + M().esc(c.name) + "</span></nav>" +
        "<h1>" + M().esc(c.name) + "</h1>" +
        "<p>" + M().esc(c.subtitle || "") + " — " + M().digits(items.length) + " مشروع في هذا التصنيف.</p>" +
      "</div></section>" +
      '<section class="section" style="padding-top:16px"><div class="shell">' +
        (items.length ? listing(items)
          : M().emptyState("هذا التصنيف قريبًا", "لم تُضف مشاريع إلى «" + c.name + "» بعد. إذا كان مشروعك من هذا النوع، أضفه وسيكون أول من يظهر هنا.", '<a class="btn" href="#/join">أضف مشروعك</a>')) +
      "</div></section>"
    );
  }

  /* ============ تفاصيل مشروع ============ */
  function project(id) {
    const p = M().projectOf(id);
    if (!p) return notFound();
    const s = M().settings();
    const c = M().catOf(p.cat);
    let gal = Array.isArray(p.gallery) ? p.gallery.slice() : [];
    if (p.cover && gal.indexOf(p.cover) === -1) gal.unshift(p.cover);
    if (!gal.length) gal = ["assets/img/placeholder.jpg"];
    const related = M().projects().filter((x) => String(x.id) !== String(p.id) && Number(x.cat) === Number(p.cat)).slice(0, 3);
    const fav = M().Favs.has(p.id);

    return (
      '<section class="page-head" style="padding-bottom:0"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") +
          (c ? '<a href="#/category/' + M().attr(c.slug) + '">' + M().esc(c.name) + "</a>" + M().icon("chevron") : "") +
          "<span>" + M().esc(p.name) + "</span></nav>" +
      "</div></section>" +
      '<section class="section" style="padding-top:20px"><div class="shell">' +
        '<div class="proj">' +
          '<div class="gallery" data-reveal="scale">' +
            '<div class="gallery-main"><img id="galleryMain" src="' + M().attr(gal[0]) + '" alt="' + M().attr(p.name) + '" /></div>' +
            (gal.length > 1
              ? '<div class="thumbs" data-thumbs>' + gal.slice(0, 6).map((g, i) =>
                  '<button type="button" class="' + (i === 0 ? "is-on" : "") + '" data-src="' + M().attr(g) + '" aria-label="صورة ' + (i + 1) + '"><img src="' + M().attr(g) + '" alt="" loading="lazy" /></button>').join("") + "</div>"
              : "") +
            '<div class="proj-body">' +
              "<h2>عن المشروع</h2>" +
              "<p>" + M().esc(p.description || "") + "</p>" +
              (p.owner ? '<p style="margin-top:16px;color:var(--muted);font-size:0.85rem">صاحب المشروع: <b style="color:var(--wine)">' + M().esc(p.owner) + "</b></p>" : "") +
            "</div>" +
          "</div>" +
          '<aside class="proj-aside" data-reveal style="--d:1">' +
            "<h1>" + M().esc(p.name) + "</h1>" +
            '<div class="meta-row">' +
              (c ? '<a class="pill" href="#/category/' + M().attr(c.slug) + '">' + M().icon("tag") + M().esc(c.name) + "</a>" : "") +
              (p.city ? '<span class="pill">' + M().icon("pin") + M().esc(p.city) + "</span>" : "") +
              '<span class="pill">' + M().icon("whatsapp") + "تواصل مباشر</span>" +
            "</div>" +
            '<div class="price-row"><span>السعر</span><b>' + (p.price ? M().esc(p.price) : "يُحدد بالتواصل") + "</b></div>" +
            '<a class="btn btn-wa btn-block btn-lg" href="' + M().attr(M().waLink(p.whatsapp || s.whatsapp, waMsg(p))) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " تواصل عبر واتساب</a>" +
            '<button class="btn btn-outline btn-block" style="margin-top:10px" type="button" data-fav="' + M().attr(p.id) + '">' + M().icon("heart") + (fav ? " في المفضلة" : " أضف إلى المفضلة") + "</button>" +
            '<p class="proj-note">تفتح رسالة واتساب جاهزة باسم المشروع، ولا تُشارك بياناتك مع أي طرف آخر.</p>' +
          "</aside>" +
        "</div>" +
        (related.length
          ? '<div style="margin-top:clamp(34px,5vw,60px)"><div class="section-head"><div><span class="eyebrow">من نفس التصنيف</span><h2>مشاريع مشابهة</h2></div></div>' +
            '<div class="cards">' + related.map((x, i) => M().projectCard(x, i)).join("") + "</div></div>"
          : "") +
      "</div></section>"
    );
  }

  /* ============ البحث ============ */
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
      '<section class="page-head"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") + "<span>البحث</span></nav>" +
        "<h1>ابحث في مشاريع المهرة</h1>" +
        '<form id="searchForm" role="search" style="margin-top:22px;max-width:560px">' +
          '<div class="hero-search" style="margin-top:0">' +
            '<span class="fld">' + M().icon("search") + '<input type="search" name="q" value="' + M().attr(term) + '" placeholder="مثال: كيك، تصوير، فساتين…" aria-label="كلمة البحث" /></span>' +
            '<button class="btn" type="submit">بحث</button>' +
          "</div>" +
        "</form>" +
      "</div></section>" +
      '<section class="section" style="padding-top:16px"><div class="shell">' +
        (term ? '<p class="small" style="margin-bottom:18px">' + M().digits(items.length) + " نتيجة للبحث عن «" + M().esc(term) + "»</p>"
              : '<p class="small" style="margin-bottom:18px">اكتب كلمة للبحث، أو تصفح كل المشاريع.</p>') +
        (items.length ? grid(items) : M().emptyState("لا نتائج مطابقة", "جرّب كلمة أقصر أو اسم تصنيف.", '<a class="btn btn-outline" href="#/projects">كل المشاريع</a>')) +
      "</div></section>"
    );
  }

  /* ============ المفضلة ============ */
  function favorites() {
    const ids = M().Favs.get();
    const items = M().projects().filter((p) => ids.indexOf(String(p.id)) > -1);
    return (
      '<section class="page-head"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") + "<span>المفضلة</span></nav>" +
        "<h1>المفضلة</h1><p>المشاريع التي حفظتها في هذا المتصفح.</p>" +
      "</div></section>" +
      '<section class="section" style="padding-top:16px"><div class="shell">' +
        (items.length ? grid(items) : M().emptyState("قائمتك فارغة", "اضغط على القلب في أي مشروع ليُحفظ هنا.", '<a class="btn" href="#/projects">تصفح المشاريع</a>')) +
      "</div></section>"
    );
  }

  /* ============ عن المنصة ============ */
  function about() {
    const s = M().settings();
    return (
      '<section class="page-head"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") + "<span>عن المنصة</span></nav>" +
        "<h1>منصة المهرة قريب</h1>" +
        "<p>منصة إلكترونية محلية تجمع مشاريع وخدمات ومنتجات المهرة في مكان واحد، وتقرّب أصحابها من عملائهم في الغيضة ومدن المحافظة.</p>" +
      "</div></section>" +
      '<section class="section" style="padding-top:20px"><div class="shell">' +
        '<div style="display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(24px,4vw,54px);align-items:start">' +
          '<div data-reveal>' +
            '<span class="eyebrow">قصتنا</span>' +
            '<h2 style="font-size:clamp(1.5rem,2.8vw,2.2rem);color:var(--wine);margin:12px 0 16px">بدأت من فكرة بسيطة: مشاريعنا تستحق أن تُعرف</h2>' +
            '<p style="color:var(--ink-2);line-height:2;margin-bottom:14px">في المهرة مشاريع صغيرة كثيرة تصنع أشياء جميلة: حلويات تُحضّر في البيت، فساتين تُخاط بعناية، تصوير يوثّق أجمل المناسبات، وتوصيل يصل في وقته. المشكلة أن هذه المشاريع تبقى معروفة داخل دائرتها الضيقة.</p>' +
            '<p style="color:var(--ink-2);line-height:2;margin-bottom:14px">«المهرة قريب» تجمعها في مكان واحد، مرتبة حسب التصنيف والمدينة، بصفحة واضحة لكل مشروع وزر تواصل مباشر مع صاحبه. لا وسيط في التواصل، ولا تعقيد.</p>' +
            '<p style="color:var(--ink-2);line-height:2">هدفنا أن يجد أهل المهرة ما يحتاجونه قريبًا منهم، وأن يجد أصحاب المشاريع عملاءهم بدون إعلانات لا تناسبهم.</p>' +
            '<div class="cat-grid" style="margin-top:26px;grid-template-columns:1fr 1fr">' +
              '<div class="cat-card"><i>' + M().icon("pin") + "</i><h3>محلية بالكامل</h3><p>أسماء ومشاريع حقيقية من المهرة.</p></div>" +
              '<div class="cat-card"><i>' + M().icon("whatsapp") + "</i><h3>تواصل مباشر</h3><p>رسالة واتساب جاهزة لكل مشروع.</p></div>" +
            "</div>" +
          "</div>" +
          '<div data-reveal="mask" style="--d:1;border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow)">' +
            '<img src="assets/img/p/p01-cover.jpg" alt="منصة المهرة قريب" onerror="this.src=\'assets/img/placeholder.jpg\'" />' +
          "</div>" +
        "</div>" +
      "</div></section>" + contactBlock()
    );
  }

  /* ============ طلب خدمة ============ */
  function services() {
    const s = M().settings();
    return (
      '<section class="page-head"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") + "<span>خدماتنا</span></nav>" +
        "<h1>اطلب خدمة من وكالة المهرة قريب</h1>" +
        "<p>اختر الخدمة، أرسل بياناتك وتفاصيل طلبك، ويصلك رد على واتساب في أقرب وقت.</p>" +
      "</div></section>" +
      '<section class="section" style="padding-top:20px"><div class="shell">' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,4vw,54px);align-items:start">' +
          '<div data-reveal>' +
            '<span class="eyebrow">وكالة المهرة قريب</span>' +
            '<h2 style="font-size:clamp(1.5rem,2.8vw,2.2rem);color:var(--wine);margin:12px 0 14px">نصنع لمشروعك حضورًا يليق به</h2>' +
            '<p style="color:var(--ink-2);line-height:2">من الفكرة والتصوير إلى الإعلان والتصميم. عبّئ النموذج وسيصل طلبك إلى إدارة المنصة مباشرة، ويُحفظ في لوحة الإدارة.</p>' +
            '<div class="chips" style="margin-top:20px">' + ["تصميم جرافيك", "تصوير منتجات", "تصوير مناسبات", "إعلانات", "هوية بصرية", "فريق متكامل"].map((t) => '<span class="chip">' + t + "</span>").join("") + "</div>" +
            '<div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap">' +
              '<a class="btn btn-ghost btn-sm" href="https://www.instagram.com/' + M().attr(s.instagram || "") + '" target="_blank" rel="noopener">' + M().icon("instagram") + " إنستغرام</a>" +
              '<a class="btn btn-ghost btn-sm" href="' + M().attr(M().waLink(s.whatsapp, "السلام عليكم، أرغب بالاستفسار عن خدمات الوكالة.")) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " واتساب مباشر</a>" +
            "</div>" +
          "</div>" +
          '<form id="serviceForm" data-reveal style="--d:1;background:#fff;border:1px solid var(--line);border-radius:var(--radius-lg);padding:clamp(20px,3vw,30px);display:grid;gap:14px">' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' +
              '<label><span class="tiny" style="display:block;margin-bottom:6px;font-weight:600;color:var(--ink-2)">الاسم</span><input class="select" style="width:100%;border-radius:12px;padding:12px 14px" name="name" maxlength="60" required placeholder="اسمك أو اسم المشروع" /></label>' +
              '<label><span class="tiny" style="display:block;margin-bottom:6px;font-weight:600;color:var(--ink-2)">رقم التواصل</span><input class="select" style="width:100%;border-radius:12px;padding:12px 14px" name="phone" dir="ltr" maxlength="20" required placeholder="77xxxxxxx" /></label>' +
            "</div>" +
            '<label><span class="tiny" style="display:block;margin-bottom:6px;font-weight:600;color:var(--ink-2)">الخدمة المطلوبة</span><select class="select" style="width:100%;border-radius:12px;padding:12px 14px" name="service">' +
              SERVICES.map((t) => "<option>" + t + "</option>").join("") + "</select></label>" +
            '<label><span class="tiny" style="display:block;margin-bottom:6px;font-weight:600;color:var(--ink-2)">تفاصيل الطلب</span><textarea class="select" style="width:100%;border-radius:12px;padding:12px 14px;min-height:110px;line-height:1.8" name="details" maxlength="800" placeholder="اكتب وصفًا قصيرًا لما تحتاجه…"></textarea></label>' +
            '<button class="btn btn-block" type="submit">' + M().icon("whatsapp") + " إرسال الطلب</button>" +
            '<p class="tiny" style="text-align:center">لا نطلب أي دفع إلكتروني. يتم الاتفاق على التفاصيل عبر واتساب.</p>' +
          "</form>" +
        "</div>" +
      "</div></section>"
    );
  }

  /* ============ أضف مشروعك ============ */
  function join() {
    const s = M().settings();
    const msg = "السلام عليكم، أرغب بإضافة مشروعي إلى منصة " + (s.brand || "المهرة قريب") + ".\nالاسم: \nنوع المشروع: \nالمدينة: \nوصف قصير: ";
    return (
      '<section class="page-head"><div class="shell">' +
        '<nav class="crumbs"><a href="#/">الرئيسية</a>' + M().icon("chevron") + "<span>أضف مشروعك</span></nav>" +
        "<h1>أضف مشروعك إلى المنصة</h1>" +
        "<p>أرسل بيانات مشروعك على واتساب، وسيُضاف إلى التصنيف المناسب مع صفحة خاصة به وصور.</p>" +
      "</div></section>" +
      '<section class="section" style="padding-top:20px"><div class="shell">' +
        '<div class="cat-grid">' +
          '<div class="cat-card" data-reveal><i>' + M().icon("whatsapp") + "</i><h3>١ — أرسل البيانات</h3><p>الاسم، نوع المشروع، المدينة، وصف قصير، وصور للمنتجات.</p></div>" +
          '<div class="cat-card" data-reveal style="--d:1"><i>' + M().icon("edit") + "</i><h3>٢ — نرتب الصفحة</h3><p>نرتّب الصور والوصف ونختار التصنيف المناسب.</p></div>" +
          '<div class="cat-card" data-reveal style="--d:2"><i>' + M().icon("sparkle") + "</i><h3>٣ — يظهر للجميع</h3><p>يصبح مشروعك ظاهرًا لكل زوار المنصة مع زر تواصل مباشر.</p></div>" +
        "</div>" +
        '<div style="margin-top:32px;display:flex;gap:12px;flex-wrap:wrap" data-reveal>' +
          '<a class="btn btn-wa btn-lg" href="' + M().attr(M().waLink(s.whatsapp, msg)) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " أرسل بيانات المشروع</a>" +
          '<a class="btn btn-outline btn-lg" href="https://www.instagram.com/' + M().attr(s.instagram || "") + '" target="_blank" rel="noopener">' + M().icon("instagram") + " إنستغرام</a>" +
        "</div>" +
      "</div></section>"
    );
  }

  function notFound() {
    return '<section class="section" style="padding-top:140px"><div class="shell">' +
      M().emptyState("الصفحة غير موجودة", "قد يكون الرابط قديمًا أو تغيّر.", '<a class="btn" href="#/">العودة للرئيسية</a>') + "</div></section>";
  }

  /* ============ بعد الرسم ============ */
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
        const items = r.name === "category" ? M().projects().filter((p) => {
          const c = M().catBySlug(r.parts[0]);
          return c && Number(p.cat) === Number(c.id);
        }) : M().projects();
        const out = filtered(items);
        const g = document.querySelector("[data-grid]");
        if (g) { g.innerHTML = grid(out); M().observe(g); }
        const label = document.querySelector("[data-count-label]");
        if (label) label.textContent = M().digits(out.length) + " مشروع";
      });
    });

    const thumbs = document.querySelector("[data-thumbs]");
    if (thumbs) thumbs.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-src]");
      if (!b) return;
      const main = document.getElementById("galleryMain");
      if (main) {
        main.style.opacity = "0";
        setTimeout(() => { main.src = b.getAttribute("data-src"); main.style.opacity = "1"; }, 140);
      }
      thumbs.querySelectorAll("button").forEach((x) => x.classList.remove("is-on"));
      b.classList.add("is-on");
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
        form.innerHTML = '<div style="text-align:center;padding:26px 10px"><div style="width:56px;height:56px;border-radius:18px;background:#eef7f1;color:#1f5a3b;display:grid;place-items:center;margin:0 auto 14px">' + M().icon("check") + '</div><h3 style="color:var(--wine);margin-bottom:8px">وصل طلبك</h3><p class="small">حُفظ الطلب في لوحة الإدارة، وفُتح واتساب برسالة جاهزة — أرسلها ليصل تنبيه فوري.</p></div>';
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
