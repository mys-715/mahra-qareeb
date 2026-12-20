/* =========================================================
   النسخة (ب) — «الفهرس»: صفحات الدليل
   ========================================================= */

(function () {
  "use strict";

  const M = () => window.MQ;
  const D = () => window.MQData;
  const LIST = { cat: "", city: "", sort: "new" };
  const SERVICES = ["تصميم جرافيك", "تصوير منتجات", "تصوير مناسبات", "إعلان لمشروع", "هوية بصرية", "إدارة حساب", "فريق متكامل", "أخرى"];

  /* ---------- صور ---------- */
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
  function fig(path, alt, eager) {
    const w = webpOf(path);
    const src = P(path) || "../assets/img/placeholder.jpg";
    const inner = '<img src="' + M().attr(src) + '" alt="' + M().attr(alt || "") + '"' +
      (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" />';
    return w ? '<picture><source type="image/webp" srcset="' + M().attr(w) + '" />' + inner + "</picture>" : inner;
  }

  function waMsg(p) {
    const s = M().settings();
    return "السلام عليكم، شفت مشروع «" + p.name + "» في دليل " + (s.brand || "المهرة قريب") + " وأرغب أستفسر عنه.";
  }

  function crumbs(parts) {
    return '<nav class="crumbs">' + '<a href="#/">الدليل</a>' + M().icon("chevron") +
      parts.map((p, i) => (i === parts.length - 1 ? "<span>" + M().esc(p[1]) + "</span>"
        : '<a href="' + p[0] + '">' + M().esc(p[1]) + "</a>" + M().icon("chevron"))).join("") + "</nav>";
  }

  /* ---------- صف في الجدول ---------- */
  function row(p, i) {
    const c = M().catOf(p.cat);
    const saved = M().Favs.has(p.id);
    return (
      '<div class="trow" data-row data-peek="' + M().attr(webpOf(p.cover) || P(p.cover)) + '" data-name="' + M().attr(p.name) + '" data-city="' + M().attr(p.city || "") + '" tabindex="0" data-reveal style="--d:' + (i % 8) + '">' +
        '<span class="tnum">' + M().digits(String(i + 1).padStart(2, "0")) + "</span>" +
        '<div class="tname"><a href="#/project/' + M().attr(p.id) + '">' + M().esc(p.name) + "</a><small>" +
          [c ? c.name : "", p.price || ""].filter(Boolean).map((x) => M().esc(x)).join(" · ") + "</small></div>" +
        '<span class="tcat">' + M().esc(c ? c.name : "-") + "</span>" +
        '<span class="tcity">' + M().esc(p.city || "-") + "</span>" +
        '<span class="towner">' + M().esc(p.owner || "-") + "</span>" +
        '<div class="tact">' +
          '<button class="tico' + (saved ? " is-on" : "") + '" type="button" data-fav="' + M().attr(p.id) + '" aria-pressed="' + (saved ? "true" : "false") + '" aria-label="حفظ">' + M().icon("heart") + "</button>" +
          (p.whatsapp ? '<a class="tico" href="' + M().attr(M().waLink(p.whatsapp, waMsg(p))) + '" target="_blank" rel="noopener" aria-label="واتساب">' + M().icon("whatsapp") + "</a>" : "") +
        "</div>" +
      "</div>"
    );
  }

  function table(items, opts) {
    opts = opts || {};
    if (!items.length) {
      return '<div class="empty-b"><h3>لا نتائج في هذا النطاق</h3><p>غيّر التصنيف أو المدينة، أو ابحث باسم المشروع.</p><a class="btn-b" href="#/projects">كل المشاريع</a></div>';
    }
    return (
      '<div class="thead"><span>#</span><span>المشروع</span><span>التصنيف</span><span>المدينة</span><span>صاحب المشروع</span><span></span></div>' +
      '<div data-rows>' + items.map(row).join("") + "</div>"
    );
  }

  function filtered(items) {
    let out = items.slice();
    if (LIST.cat) out = out.filter((p) => String(p.cat) === String(LIST.cat));
    if (LIST.city) out = out.filter((p) => p.city === LIST.city);
    if (LIST.sort === "name") out.sort((a, b) => String(a.name).localeCompare(String(b.name), "ar"));
    else out.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
    return out;
  }

  function filters(items) {
    const out = filtered(items);
    return (
      '<div class="filters" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding-block:14px;border-bottom:1px solid var(--rule)">' +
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
        '<span class="b-small mono" data-count-label style="margin-inline-start:auto">' + M().digits(out.length) + " مشروع</span>" +
      "</div>" +
      '<div data-grid style="margin-top:6px">' + table(out) + "</div>"
    );
  }

  /* ---------- الرئيسية ---------- */
  function home() {
    const s = M().settings();
    const all = M().projects();
    const latest = filtered(all).slice(0, 12);
    const cats = M().activeCats();
    const today = new Date();
    const dateStr = M().digits(today.getDate()) + " / " + M().digits(today.getMonth() + 1) + " / " + M().digits(today.getFullYear());

    return (
      '<div class="mast"><div class="bwrap">' +
        '<div class="mast-meta"><p class="cap">المهرة · اليمن</p><p class="cap mono">تحديث ' + dateStr + "</p></div>" +
        '<h1 class="b-h1">دليل مشاريع المهرة،<br />مرتبًا كما يبحث عنه الناس</h1>' +
        '<p class="b-lead">' + M().digits(all.length) + " مشروعًا وخدمة من أهل المحافظة: تصنيف، مدينة، صاحب مشروع، ورقم تواصل. لا حساب، لا وسيط، لا خطوات زائدة.</p>" +
        '<div class="mast-kpis">' +
          '<div class="mast-kpi"><strong data-count="' + all.length + '">٠</strong><span>مشروع</span></div>' +
          '<div class="mast-kpi"><strong data-count="' + M().cats().length + '">٠</strong><span>تصنيف</span></div>' +
          '<div class="mast-kpi"><strong data-count="' + M().cities().length + '">٠</strong><span>مدينة</span></div>' +
          '<div class="mast-kpi"><strong>١٠٠٪</strong><span>تواصل مباشر</span></div>' +
        "</div>" +
        '<div class="bactions">' +
          '<a class="btn-b btn-b--solid" href="#/projects">افتح الدليل كاملًا ' + M().icon("arrow") + "</a>" +
          '<a class="btn-b" href="#/join">أضف مشروعك</a>' +
        "</div>" +
      "</div></div>" +

      '<section class="bsec"><div class="bwrap">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin-bottom:12px">' +
          '<h2 class="b-h2">أحدث الإضافات</h2>' +
          '<a class="link-b" href="#/projects">الكل ' + M().icon("arrow") + "</a>" +
        "</div>" +
        table(latest) +
      "</div></section>" +

      '<section class="bsec" style="padding-top:0"><div class="bwrap">' +
        '<h2 class="b-h2" style="margin-bottom:12px">التصنيفات</h2>' +
        '<div class="thead" style="grid-template-columns:44px 1.6fr .6fr .8fr"><span>#</span><span>التصنيف</span><span>مشاريع</span><span></span></div>' +
        cats.map((c, i) => (
          '<a class="trow" href="#/category/' + M().attr(c.slug) + '" style="grid-template-columns:44px 1.6fr .6fr .8fr;text-decoration:none" data-reveal style="--d:' + (i % 8) + '">' +
            '<span class="tnum">' + M().digits(String(i + 1).padStart(2, "0")) + "</span>" +
            '<div class="tname">' + M().esc(c.name) + "<small>" + M().esc(c.subtitle || "") + "</small></div>" +
            '<span class="tcity mono">' + M().digits(M().countCat(c.id)) + "</span>" +
            '<span class="towner">' + M().icon("arrow") + "</span>" +
          "</a>"
        )).join("") +
      "</div></section>" +

      '<section class="bsec" style="padding-top:0"><div class="bwrap">' +
        '<div class="kpi-strip">' +
          '<div><strong>' + M().digits(all.length) + "</strong><span>مشروعًا مسجلًا</span></div>" +
          '<div><strong>' + M().digits(M().cats().length) + "</strong><span>تصنيفًا</span></div>" +
          '<div><strong>' + M().digits(M().cities().length) + "</strong><span>مدينة</span></div>" +
          '<div><strong>٠</strong><span>رسوم على أصحاب المشاريع</span></div>' +
        "</div>" +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">' +
          '<a class="btn-b" href="#/services">اطلب خدمة من الوكالة</a>' +
          '<a class="btn-b btn-b--wa" href="' + M().attr(M().waLink(s.whatsapp, "السلام عليكم، أرغب بالاستفسار عن الدليل.")) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " واتساب</a>" +
        "</div>" +
      "</div></section>" +

      contactBlock()
    );
  }

  function contactBlock() {
    const s = M().settings();
    return (
      '<section class="bsec"><div class="bwrap">' +
        '<div class="rule-b" style="margin-bottom:22px"></div>' +
        '<div style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;align-items:flex-start">' +
          "<div>" +
            '<p class="cap">إدارة الدليل</p>' +
            '<h2 class="b-h3" style="margin-top:8px">' + M().esc(s.owner || "لولو Aura") + "</h2>" +
            '<p class="b-small" style="margin-top:8px;max-width:46ch">للاستفسار أو إضافة مشروع: واتساب مباشر. كل تعديل على الدليل يُدار من لوحة الإدارة ويظهر لكل الزوار.</p>' +
          "</div>" +
          '<div style="display:grid;gap:8px;min-width:220px">' +
            '<a class="btn-b btn-b--wa btn-b--block" href="' + M().attr(M().waLink(s.whatsapp, "السلام عليكم، أرغب بالاستفسار عن دليل المهرة قريب.")) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " " + M().esc(s.phone || "") + "</a>" +
            '<a class="btn-b btn-b--block" href="https://www.instagram.com/' + M().attr(s.instagram || "") + '" target="_blank" rel="noopener">' + M().icon("instagram") + " إنستغرام</a>" +
          "</div>" +
        "</div>" +
      "</div></section>"
    );
  }

  /* ---------- كل المشاريع ---------- */
  function projects() {
    LIST.cat = "";
    return (
      '<div class="bhead"><div class="bwrap">' +
        crumbs([["#/projects", "الدليل"]]) +
        '<h1 class="b-h1">الدليل كاملًا</h1>' +
        '<p class="b-lead" style="margin-top:10px">' + M().digits(M().projects().length) + " مشروعًا وخدمة، مع تصفية بالتصنيف والمدينة وترتيب أبجدي أو زمني.</p>" +
      "</div></div>" +
      '<section class="bsec" style="padding-top:0"><div class="bwrap">' + filters(M().projects()) + "</div></section>"
    );
  }

  function categories() {
    const active = M().activeCats();
    const soon = M().emptyCats();
    return (
      '<div class="bhead"><div class="bwrap">' +
        crumbs([["#/categories", "التصنيفات"]]) +
        '<h1 class="b-h1">التصنيفات</h1>' +
        '<p class="b-lead" style="margin-top:10px">' + M().digits(M().cats().length) + " تصنيفًا. كل تصنيف يجمع مشاريعه وحدها.</p>" +
      "</div></div>" +
      '<section class="bsec" style="padding-top:0"><div class="bwrap">' +
        '<div class="thead" style="grid-template-columns:44px 1.6fr .7fr .9fr"><span>#</span><span>التصنيف</span><span>مشاريع</span><span>الوصف</span></div>' +
        active.map((c, i) => (
          '<a class="trow" href="#/category/' + M().attr(c.slug) + '" style="grid-template-columns:44px 1.6fr .7fr .9fr" data-reveal style="--d:' + (i % 8) + '">' +
            '<span class="tnum">' + M().digits(String(i + 1).padStart(2, "0")) + "</span>" +
            '<div class="tname">' + M().esc(c.name) + "</div>" +
            '<span class="tcity mono">' + M().digits(M().countCat(c.id)) + "</span>" +
            '<span class="towner">' + M().esc(c.subtitle || "-") + "</span>" +
          "</a>"
        )).join("") +
        (soon.length
          ? '<div style="margin-top:22px"><p class="cap">تصنيفات بلا مشاريع بعد</p><p class="b-small" style="margin-top:6px">' + soon.map((c) => M().esc(c.name)).join(" · ") + "</p></div>"
          : "") +
      "</div></section>"
    );
  }

  function category(slug) {
    const c = M().catBySlug(slug);
    if (!c) return notFound();
    LIST.cat = "";
    const items = M().projects().filter((p) => Number(p.cat) === Number(c.id));
    return (
      '<div class="bhead"><div class="bwrap">' +
        crumbs([["#/categories", "التصنيفات"], ["#/category/" + c.slug, c.name]]) +
        '<h1 class="b-h1">' + M().esc(c.name) + "</h1>" +
        '<p class="b-lead" style="margin-top:10px">' + M().esc(c.subtitle || "") + " · " + M().digits(items.length) + " مشروعًا.</p>" +
      "</div></div>" +
      '<section class="bsec" style="padding-top:0"><div class="bwrap">' +
        (items.length ? filters(items)
          : '<div class="empty-b"><h3>لا مشاريع في هذا التصنيف بعد</h3><p>إذا كان مشروعك من هذا النوع، أضفه وسيكون أول من يظهر.</p><a class="btn-b btn-b--solid" href="#/join">أضف مشروعك</a></div>') +
      "</div></section>"
    );
  }

  /* ---------- صفحة مشروع ---------- */
  function project(id) {
    const p = M().projectOf(id);
    if (!p) return notFound();
    const s = M().settings();
    const c = M().catOf(p.cat);
    let gal = Array.isArray(p.gallery) ? p.gallery.filter(Boolean) : [];
    if (!gal.length && p.cover) gal = [p.cover];
    const related = M().projects().filter((x) => String(x.id) !== String(p.id) && Number(x.cat) === Number(p.cat)).slice(0, 6);
    const saved = M().Favs.has(p.id);
    const wa = p.whatsapp || s.whatsapp;
    const idx = M().projects().findIndex((x) => String(x.id) === String(p.id)) + 1;

    return (
      '<div class="bwrap">' +
        '<div style="padding-top:18px">' + crumbs([["#/category/" + (c ? c.slug : ""), c ? c.name : "مشروع"], ["#/project/" + p.id, p.name]]) + "</div>" +
        '<div class="pdoc">' +
          '<div>' +
            '<div class="pdoc-title">' +
              '<p class="cap mono">مشروع رقم ' + M().digits(String(idx).padStart(2, "0")) + " · " + M().esc(c ? c.name : "") + "</p>" +
              '<h1 class="b-h1">' + M().esc(p.name) + "</h1>" +
              '<p class="b-lead" style="margin-top:10px">' + [p.city, p.owner].filter(Boolean).map((x) => M().esc(x)).join(" · ") + "</p>" +
              '<div class="bactions">' +
                '<a class="btn-b btn-b--wa" href="' + M().attr(M().waLink(wa, waMsg(p))) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " تواصل عبر واتساب</a>" +
                '<button class="btn-b' + (saved ? " is-on" : "") + '" type="button" data-fav="' + M().attr(p.id) + '" aria-pressed="' + (saved ? "true" : "false") + '">' + M().icon("heart") + " <span>" + (saved ? "محفوظ" : "حفظ") + "</span></button>" +
              "</div>" +
            "</div>" +
            '<div class="pmedia">' + fig(p.cover, p.name, true) + "</div>" +
            '<div class="desc-b" style="margin-top:22px">' +
              String(p.description || "لم يُضف وصف لهذا المشروع بعد. تواصل مع صاحب المشروع لمعرفة التفاصيل.")
                .split(/\n+/).filter(Boolean).map((t) => "<p>" + M().esc(t) + "</p>").join("") +
            "</div>" +
            (gal.length
              ? '<div style="margin-top:26px"><p class="cap">صور المشروع · ' + M().digits(gal.length) + "</p>" +
                '<div class="strip" data-gallery>' +
                  gal.map((g, i) => '<button type="button" data-shot="' + i + '" data-src="' + M().attr(P(g)) + '" aria-label="صورة ' + (i + 1) + '">' + fig(g, p.name) + "</button>").join("") +
                "</div></div>"
              : "") +
          "</div>" +

          '<aside class="spec">' +
            '<div class="spec-row"><span>التصنيف</span><b>' + M().esc(c ? c.name : "-") + "</b></div>" +
            '<div class="spec-row"><span>المدينة</span><b>' + M().esc(p.city || "-") + "</b></div>" +
            '<div class="spec-row"><span>صاحب المشروع</span><b>' + M().esc(p.owner || "-") + "</b></div>" +
            '<div class="spec-row"><span>السعر</span><b>' + M().esc(p.price || "حسب الطلب") + "</b></div>" +
            '<div class="spec-row"><span>الرقم في الدليل</span><b class="mono">' + M().digits(String(idx).padStart(2, "0")) + "</b></div>" +
            '<div style="padding:12px 14px"><a class="btn-b btn-b--block" href="' + M().attr(M().waLink(wa, waMsg(p))) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " راسل صاحب المشروع</a></div>" +
          "</aside>" +
        "</div>" +
      "</div>" +

      (related.length
        ? '<section class="bsec"><div class="bwrap">' +
            '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px">' +
              '<h2 class="b-h2">من نفس التصنيف</h2>' +
              '<a class="link-b" href="#/category/' + M().attr(c ? c.slug : "") + '">كل التصنيف ' + M().icon("arrow") + "</a>" +
            "</div>" + table(related) +
          "</div></section>"
        : "")
    );
  }

  /* ---------- بحث ---------- */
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
      '<div class="bhead"><div class="bwrap">' +
        crumbs([["#/search", "البحث"]]) +
        '<h1 class="b-h1">ابحث في الدليل</h1>' +
        '<form id="searchForm" role="search" style="margin-top:16px;max-width:520px">' +
          '<div style="display:flex;gap:8px">' +
            '<input class="form-b" style="flex:1;padding:10px 12px;border:1px solid var(--rule-2);font-family:var(--f-text)" type="search" name="q" value="' + M().attr(term) + '" placeholder="كيك، تصوير، فستان، عطور…" aria-label="كلمة البحث" />' +
            '<button class="btn-b btn-b--solid" type="submit">بحث</button>' +
          "</div>" +
        "</form>" +
        '<p class="b-small mono" style="margin-top:12px">' + (term ? M().digits(items.length) + " نتيجة لـ «" + M().esc(term) + "»" : "البحث يتجاهل الهمزات والتشكيل.") + "</p>" +
      "</div></div>" +
      '<section class="bsec" style="padding-top:0"><div class="bwrap">' + table(items) + "</div></section>"
    );
  }

  function favorites() {
    const ids = M().Favs.get();
    const items = M().projects().filter((p) => ids.indexOf(String(p.id)) > -1);
    return (
      '<div class="bhead"><div class="bwrap">' +
        crumbs([["#/favorites", "المفضلة"]]) +
        '<h1 class="b-h1">المفضلة</h1>' +
        '<p class="b-lead" style="margin-top:10px">محفوظة في هذا المتصفح (' + M().digits(items.length) + ").</p>" +
      "</div></div>" +
      '<section class="bsec" style="padding-top:0"><div class="bwrap">' +
        (items.length ? table(items)
          : '<div class="empty-b"><h3>القائمة فارغة</h3><p>اضغط القلب في أي صف ليُحفظ هنا.</p><a class="btn-b btn-b--solid" href="#/projects">افتح الدليل</a></div>') +
      "</div></section>"
    );
  }

  /* ---------- عن المنصة ---------- */
  function about() {
    const s = M().settings();
    return (
      '<div class="bhead"><div class="bwrap">' +
        crumbs([["#/about", "عن المنصة"]]) +
        '<h1 class="b-h1">عن الدليل</h1>' +
      "</div></div>" +
      '<section class="bsec"><div class="bwrap">' +
        '<div class="pdoc">' +
          '<div class="desc-b">' +
            '<p>«المهرة قريب» دليل محلي لمشاريع وخدمات محافظة المهرة. الفكرة بسيطة: بدل أن يبحث الناس في مجموعات واتساب وحسابات متفرقة، يجدون هنا قائمة واحدة مرتبة بالتصنيف والمدينة، لكل مشروع صفحة واضحة ورقم تواصل مباشر.</p>' +
            '<p>لا رسوم على أصحاب المشاريع، ولا وسيط في التواصل، ولا حساب يُطلب من الزائر. تُدار البيانات من لوحة إدارة واحدة، وأي تعديل يظهر لكل الزوار مباشرة.</p>' +
            '<p>بنينا الدليل ليعمل على إنترنت ضعيف: صفحات خفيفة، صور مضغوطة، وواجهة تعمل من الجوال أولًا.</p>' +
          "</div>" +
          '<aside class="spec">' +
            '<div class="spec-row"><span>المشاريع</span><b class="mono">' + M().digits(M().projects().length) + "</b></div>" +
            '<div class="spec-row"><span>التصنيفات</span><b class="mono">' + M().digits(M().cats().length) + "</b></div>" +
            '<div class="spec-row"><span>المدن</span><b class="mono">' + M().digits(M().cities().length) + "</b></div>" +
            '<div class="spec-row"><span>الإدارة</span><b>' + M().esc(s.owner || "لولو Aura") + "</b></div>" +
            '<div class="spec-row"><span>واتساب</span><b class="mono">' + M().esc(s.phone || "") + "</b></div>" +
          "</aside>" +
        "</div>" +
      "</div></section>" + contactBlock()
    );
  }

  /* ---------- الخدمات ---------- */
  function services() {
    const s = M().settings();
    return (
      '<div class="bhead"><div class="bwrap">' +
        crumbs([["#/services", "الخدمات"]]) +
        '<h1 class="b-h1">اطلب خدمة</h1>' +
        '<p class="b-lead" style="margin-top:10px">تصميم، تصوير، إعلان، وإدارة محتوى. أرسل الطلب ويُحفظ في لوحة الإدارة، ويصلك رد على واتساب.</p>' +
      "</div></div>" +
      '<section class="bsec"><div class="bwrap">' +
        '<div class="pdoc">' +
          '<div>' +
            '<div class="thead" style="grid-template-columns:44px 1.4fr 1fr"><span>#</span><span>الخدمة</span><span>التفصيل</span></div>' +
            [["تصميم جرافيك", "هويات وشعارات ومنشورات"], ["تصوير منتجات", "جلسات للمتاجر الإلكترونية"],
             ["تصوير مناسبات", "تغطية الأعراس والحفلات"], ["إعلان لمشروع", "حملات على المنصات"],
             ["هوية بصرية", "ألوان وخطوط ودليل استخدام"], ["إدارة حساب", "محتوى وتنظيم ونشر"],
             ["فريق متكامل", "تصوير وتصميم وإعلان معًا"]]
              .map(([t, d], i) => '<div class="trow" style="grid-template-columns:44px 1.4fr 1fr"><span class="tnum">' + M().digits(String(i + 1).padStart(2, "0")) + '</span><span class="tname">' + t + '</span><span class="towner">' + d + "</span></div>").join("") +
            '<div class="bactions">' +
              '<a class="btn-b btn-b--wa" href="' + M().attr(M().waLink(s.whatsapp, "السلام عليكم، أرغب بالاستفسار عن خدمات الوكالة.")) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " واتساب مباشر</a>" +
            "</div>" +
          "</div>" +
          '<form id="serviceForm" class="form-b">' +
            '<p class="cap">نموذج الطلب</p>' +
            '<label><span class="cap">الاسم</span><input name="name" maxlength="60" required placeholder="اسمك أو اسم المشروع" /></label>' +
            '<label><span class="cap">رقم التواصل</span><input name="phone" dir="ltr" maxlength="20" required placeholder="77xxxxxxx" /></label>' +
            '<label><span class="cap">الخدمة</span><select name="service">' + SERVICES.map((t) => "<option>" + t + "</option>").join("") + "</select></label>" +
            '<label><span class="cap">التفاصيل</span><textarea name="details" maxlength="800" placeholder="وصف قصير لما تحتاجه…"></textarea></label>' +
            '<button class="btn-b btn-b--accent btn-b--block" type="submit">إرسال الطلب</button>' +
            '<p class="b-small">لا نطلب أي دفع إلكتروني. التفاصيل تُتفق عبر واتساب.</p>' +
          "</form>" +
        "</div>" +
      "</div></section>"
    );
  }

  /* ---------- أضف مشروعك ---------- */
  function join() {
    const s = M().settings();
    const msg = "السلام عليكم، أرغب بإضافة مشروعي إلى دليل " + (s.brand || "المهرة قريب") + ".\nالاسم: \nنوع المشروع: \nالمدينة: \nوصف قصير: ";
    const steps = [
      ["أرسل البيانات", "الاسم، نوع المشروع، المدينة، وصف قصير، وصور."],
      ["نرتب الصفحة", "نختار التصنيف ونرتّب الصور والوصف."],
      ["يظهر في الدليل", "لكل مشروع صفحة ورقم تواصل مباشر."]
    ];
    return (
      '<div class="bhead"><div class="bwrap">' +
        crumbs([["#/join", "أضف مشروعك"]]) +
        '<h1 class="b-h1">أضف مشروعك إلى الدليل</h1>' +
        '<p class="b-lead" style="margin-top:10px">مجانًا. أرسل بياناتك على واتساب وسيُضاف مشروعك إلى التصنيف المناسب.</p>' +
      "</div></div>" +
      '<section class="bsec"><div class="bwrap">' +
        '<div class="thead" style="grid-template-columns:44px 1fr 1.6fr"><span>#</span><span>الخطوة</span><span>ما يلزم</span></div>' +
        steps.map(([t, d], i) => '<div class="trow" style="grid-template-columns:44px 1fr 1.6fr"><span class="tnum">' + M().digits(String(i + 1).padStart(2, "0")) + '</span><span class="tname">' + t + '</span><span class="towner">' + d + "</span></div>").join("") +
        '<div class="bactions">' +
          '<a class="btn-b btn-b--wa" href="' + M().attr(M().waLink(s.whatsapp, msg)) + '" target="_blank" rel="noopener">' + M().icon("whatsapp") + " أرسل بيانات المشروع</a>" +
          '<a class="btn-b" href="#/projects">تصفح الدليل أولًا</a>' +
        "</div>" +
      "</div></section>"
    );
  }

  function notFound() {
    return '<section class="bsec"><div class="bwrap"><div class="empty-b"><h3>الصفحة غير موجودة</h3><p>قد يكون الرابط قديمًا أو تغيّر.</p><a class="btn-b btn-b--solid" href="#/">العودة للدليل</a></div></div></section>';
  }

  /* ---------- بعد الرسم ---------- */
  function after(r) {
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
        if (g) { g.innerHTML = table(out); M().observe(g); M().rows(g); }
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
        form.innerHTML = '<p class="cap">تم</p><h3 class="b-h3" style="margin:8px 0">وصل طلبك</h3><p class="b-small">حُفظ في لوحة الإدارة، وفُتح واتساب برسالة جاهزة.</p>';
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
