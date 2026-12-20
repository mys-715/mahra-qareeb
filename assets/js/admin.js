/* =========================================================
   لوحة الإدارة — بيانات حقيقية
   ========================================================= */

(function () {
  "use strict";

  const M = () => window.MQ;
  const D = () => window.MQData;
  let TAB = "overview";
  let bound = false;
  let pendingFiles = [];

  const ICONS = ["sparkle", "palette", "bottle", "dress", "bag", "candy", "cake", "food", "leaf", "box", "truck", "phone", "camera", "camera-sparkle", "star", "grid"];

  /* ---------- الدخول ---------- */
  function loginView(msg) {
    return (
      '<section class="section" style="padding-top:calc(var(--header-h) + 40px)"><div class="shell">' +
        '<div class="auth">' +
          '<div class="auth-mark">' + M().icon("lock") + "</div>" +
          "<h1>لوحة إدارة المنصة</h1>" +
          '<p class="small">الدخول بحساب الإدارة. كل تعديل هنا يُحفظ في قاعدة البيانات ويظهر لكل الزوار مباشرة.</p>' +
          (msg ? '<p class="auth-msg">' + M().esc(msg) + "</p>" : "") +
          '<form id="loginForm" class="auth-form">' +
            '<label><span class="tiny">البريد الإلكتروني</span><input class="select" name="email" type="email" dir="ltr" required autocomplete="username" placeholder="you@example.com" /></label>' +
            '<label><span class="tiny">كلمة المرور</span><input class="select" name="password" type="password" dir="ltr" required autocomplete="current-password" placeholder="••••••••" /></label>' +
            '<button class="btn btn-block" type="submit">دخول</button>' +
          "</form>" +
          '<div class="auth-alt">' +
            '<button class="btn btn-ghost btn-sm" type="button" data-act="magic">أرسل لي رابط دخول على البريد</button>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-act="reset">نسيت كلمة المرور</button>' +
          "</div>" +
          '<p class="tiny" style="margin-top:18px">الحساب يُدار من مشروع Supabase. لإضافة إدارة أخرى، أضف بريدها من صفحة Users في لوحة Supabase.</p>' +
        "</div>" +
      "</div></section>"
    );
  }

  /* ---------- نظرة عامة ---------- */
  function overview() {
    const projects = M().projects();
    const cats = M().cats();
    const featured = projects.filter((p) => p.featured).length;
    const uncat = projects.filter((p) => !p.cat || Number(p.cat) === 0).length;
    const byCat = cats.map((c) => ({ name: c.name, n: M().countCat(c.id) })).sort((a, b) => b.n - a.n);
    const maxN = Math.max(1, ...byCat.map((x) => x.n));

    return (
      '<div class="kpis">' +
        kpi("box", M().digits(projects.length), "مشروع") +
        kpi("grid", M().digits(cats.length), "تصنيف") +
        kpi("star", M().digits(featured), "مميز") +
        kpi("tag", M().digits(uncat), "بلا تصنيف") +
      "</div>" +
      '<div class="panel">' +
        '<div class="panel-head"><h2>المشاريع حسب التصنيف</h2><span class="tiny">' + (D().Data.online ? "متصل بقاعدة البيانات" : "نسخة محفوظة") + "</span></div>" +
        '<div class="bars">' + byCat.map((x) =>
          '<div class="bar"><span>' + M().esc(x.name) + '</span><span class="track"><span class="fill" style="width:' + Math.round((x.n / maxN) * 100) + '%"></span></span><span class="n">' + M().digits(x.n) + "</span></div>").join("") +
        "</div>" +
      "</div>" +
      '<div class="panel">' +
        '<div class="panel-head"><h2>آخر الإضافات</h2><button class="btn btn-outline btn-sm" data-tab="projects">كل المشاريع</button></div>' +
        '<div class="table-wrap"><table><thead><tr><th>المشروع</th><th>التصنيف</th><th>المدينة</th></tr></thead><tbody>' +
          projects.slice(0, 6).map((p) => {
            const c = M().catOf(p.cat);
            return '<tr><td><div class="row"><img src="' + M().attr(M().img(p.cover || "assets/img/placeholder.jpg")) + '" alt="" /><div><b>' + M().esc(p.name) + "</b><small>" + M().esc(p.owner || "") + "</small></div></div></td>" +
              "<td>" + M().esc(c ? c.name : "—") + "</td><td>" + M().esc(p.city || "—") + "</td></tr>";
          }).join("") +
        "</tbody></table></div>" +
      "</div>"
    );
  }

  function kpi(icon, num, label) {
    return '<div class="kpi"><i>' + M().icon(icon) + "</i><strong>" + num + "</strong><span>" + label + "</span></div>";
  }

  /* ---------- المشاريع ---------- */
  function projectsTab() {
    const list = M().projects();
    return (
      '<div class="panel">' +
        '<div class="panel-head"><h2>المشاريع (' + M().digits(list.length) + ')</h2>' +
          '<button class="btn btn-sm" data-act="new-project">' + M().icon("plus") + " مشروع جديد</button></div>" +
        '<div class="filters" style="margin-bottom:14px">' +
          '<input class="select" id="adminSearch" type="search" placeholder="ابحث باسم المشروع أو صاحبه…" style="max-width:280px" />' +
          '<select class="select" id="adminCat"><option value="">كل التصنيفات</option>' +
            '<option value="0">بلا تصنيف</option>' +
            M().cats().map((c) => '<option value="' + c.id + '">' + M().esc(c.name) + "</option>").join("") + "</select>" +
        "</div>" +
        '<div class="table-wrap"><table id="pTable"><thead><tr><th>المشروع</th><th>التصنيف</th><th>المدينة</th><th>واتساب</th><th>مميز</th><th></th></tr></thead><tbody>' +
          list.map(projectRow).join("") +
        "</tbody></table></div>" +
      "</div>"
    );
  }

  function projectRow(p) {
    const c = M().catOf(p.cat);
    return '<tr data-id="' + M().attr(p.id) + '" data-name="' + M().attr(p.name) + '" data-cat="' + M().attr(p.cat || 0) + '">' +
      '<td><div class="row"><img src="' + M().attr(M().img(p.cover || "assets/img/placeholder.jpg")) + '" alt="" loading="lazy" /><div><b>' + M().esc(p.name) + "</b><small>" + M().esc(p.owner || "—") + "</small></div></div></td>" +
      "<td>" + (c ? M().esc(c.name) : '<span class="tag-pill">بلا تصنيف</span>') + "</td>" +
      "<td>" + M().esc(p.city || "—") + "</td>" +
      '<td dir="ltr" style="font-size:0.75rem">' + M().esc(p.whatsapp || "—") + "</td>" +
      '<td><button class="mini' + (p.featured ? " is-on" : "") + '" data-act="star" data-id="' + M().attr(p.id) + '" title="مميز">' + M().icon("star") + "</button></td>" +
      '<td><div class="row-actions">' +
        '<button class="mini" data-act="edit-project" data-id="' + M().attr(p.id) + '" title="تعديل">' + M().icon("edit") + "</button>" +
        '<button class="mini danger" data-act="del-project" data-id="' + M().attr(p.id) + '" title="حذف">' + M().icon("trash") + "</button>" +
      "</div></td></tr>";
  }

  /* ---------- التصنيفات ---------- */
  function catsTab() {
    const cats = M().cats();
    return (
      '<div class="panel">' +
        '<div class="panel-head"><h2>التصنيفات (' + M().digits(cats.length) + ')</h2>' +
          '<button class="btn btn-sm" data-act="new-cat">' + M().icon("plus") + " تصنيف جديد</button></div>" +
        '<div class="table-wrap"><table><thead><tr><th>التصنيف</th><th>الرابط</th><th>المشاريع</th><th></th></tr></thead><tbody>' +
          cats.map((c) =>
            "<tr><td><b>" + M().esc(c.name) + '</b><br><small class="tiny">' + M().esc(c.subtitle || "") + "</small></td>" +
            '<td dir="ltr" class="tiny">#/category/' + M().esc(c.slug) + "</td>" +
            "<td>" + M().digits(M().countCat(c.id)) + "</td>" +
            '<td><div class="row-actions"><button class="mini" data-act="edit-cat" data-id="' + c.id + '">' + M().icon("edit") + "</button>" +
            '<button class="mini danger" data-act="del-cat" data-id="' + c.id + '">' + M().icon("trash") + "</button></div></td></tr>").join("") +
        "</tbody></table></div>" +
      "</div>"
    );
  }

  /* ---------- الطلبات ---------- */
  function requestsTab() {
    return (
      '<div class="panel">' +
        '<div class="panel-head"><h2>طلبات الخدمة</h2><span class="tiny">تصل هنا مباشرة من نموذج «اطلب خدمة»</span></div>' +
        '<div id="reqBox" class="tiny">جارٍ التحميل…</div>' +
      "</div>"
    );
  }

  /* ---------- الإعدادات ---------- */
  function settingsTab() {
    const s = M().settings();
    return (
      '<div class="panel">' +
        '<div class="panel-head"><h2>بيانات المنصة</h2></div>' +
        '<form id="settingsForm" class="form-grid">' +
          f("اسم المنصة", '<input class="select" name="brand" value="' + M().attr(s.brand || "") + '" maxlength="40" />') +
          f("الاسم الكامل", '<input class="select" name="brandFull" value="' + M().attr(s.brandFull || "") + '" maxlength="60" />') +
          f("العبارة التعريفية", '<input class="select" name="tagline" value="' + M().attr(s.tagline || "") + '" maxlength="60" />') +
          f("اسم صاحبة المنصة", '<input class="select" name="owner" value="' + M().attr(s.owner || "") + '" maxlength="40" />') +
          f("واتساب (دولي)", '<input class="select" name="whatsapp" dir="ltr" value="' + M().attr(s.whatsapp || "") + '" maxlength="20" />') +
          f("رقم العرض", '<input class="select" name="phone" dir="ltr" value="' + M().attr(s.phone || "") + '" maxlength="20" />') +
          f("إنستغرام", '<input class="select" name="instagram" dir="ltr" value="' + M().attr(s.instagram || "") + '" maxlength="40" />') +
          f("سناب شات", '<input class="select" name="snapchat" dir="ltr" value="' + M().attr(s.snapchat || "") + '" maxlength="40" />') +
          '<div style="grid-column:1/-1"><button class="btn" type="submit">' + M().icon("check") + " حفظ الإعدادات</button></div>" +
        "</form>" +
      "</div>" +
      '<div class="panel">' +
        '<div class="panel-head"><h2>الحساب</h2></div>' +
        '<p class="small">مسجّل الدخول: <b>' + M().esc((D().Data.session && D().Data.session.email) || "—") + "</b></p>" +
        '<button class="btn btn-outline btn-sm" style="margin-top:12px" data-act="logout">' + M().icon("logout") + " خروج</button>" +
      "</div>"
    );
  }

  function f(label, control) {
    return "<label><span class=\"tiny\" style=\"display:block;margin-bottom:6px;font-weight:600;color:var(--ink-2)\">" + M().esc(label) + "</span>" + control + "</label>";
  }

  /* ---------- نافذة المشروع ---------- */
  function projectModal(p) {
    const isNew = !p;
    p = p || { id: "", name: "", owner: "", cat: "", city: "الغيضة", description: "", price: "", whatsapp: "", instagram: "", cover: "", gallery: [], featured: false };
    return (
      '<div class="modal" id="modal"><div class="modal-card">' +
        '<div class="modal-head"><h2>' + (isNew ? "مشروع جديد" : "تعديل مشروع") + '</h2><button class="icon-btn" data-act="close-modal">' + M().icon("close") + "</button></div>" +
        '<form id="projectForm" class="form-grid">' +
          '<input type="hidden" name="id" value="' + M().attr(p.id) + '" />' +
          f("اسم المشروع", '<input class="select" name="name" required maxlength="80" value="' + M().attr(p.name) + '" />') +
          f("صاحب المشروع", '<input class="select" name="owner" maxlength="60" value="' + M().attr(p.owner || "") + '" />') +
          f("التصنيف", '<select class="select" name="cat">' + M().cats().map((c) => '<option value="' + c.id + '"' + (String(c.id) === String(p.cat) ? " selected" : "") + ">" + M().esc(c.name) + "</option>").join("") + "</select>") +
          f("المدينة", '<input class="select" name="city" maxlength="40" value="' + M().attr(p.city || "") + '" />') +
          f("واتساب المشروع", '<input class="select" name="whatsapp" dir="ltr" maxlength="20" placeholder="9677xxxxxxxx" value="' + M().attr(p.whatsapp || "") + '" />') +
          f("السعر (اختياري)", '<input class="select" name="price" maxlength="80" value="' + M().attr(p.price || "") + '" />') +
          '<label style="grid-column:1/-1"><span class="tiny" style="display:block;margin-bottom:6px;font-weight:600">الوصف</span><textarea class="select" name="description" rows="5" maxlength="1500" style="width:100%;line-height:1.9">' + M().esc(p.description || "") + "</textarea></label>" +
          '<label style="grid-column:1/-1"><span class="tiny" style="display:block;margin-bottom:6px;font-weight:600">صور المشروع</span>' +
            '<input type="file" id="files" accept="image/*" multiple />' +
            '<div id="filePreview" class="previews"></div>' +
            '<span class="tiny">تُرفع الصور إلى قاعدة البيانات وتُضغط تلقائيًا. الصورة الأولى هي الغلاف.</span></label>' +
          '<label style="grid-column:1/-1;display:flex;align-items:center;gap:10px"><input type="checkbox" name="featured"' + (p.featured ? " checked" : "") + ' style="width:18px;height:18px" /> يظهر في «مشاريع مميزة»</label>' +
          '<div style="grid-column:1/-1;display:flex;gap:10px;justify-content:flex-end">' +
            '<button class="btn btn-ghost" type="button" data-act="close-modal">إلغاء</button>' +
            '<button class="btn" type="submit">حفظ المشروع</button>' +
          "</div>" +
        "</form>" +
      "</div></div>"
    );
  }

  function catModal(c) {
    const isNew = !c;
    c = c || { id: "", name: "", subtitle: "", slug: "", icon: "sparkle", sort: 99 };
    return (
      '<div class="modal" id="modal"><div class="modal-card" style="max-width:520px">' +
        '<div class="modal-head"><h2>' + (isNew ? "تصنيف جديد" : "تعديل تصنيف") + '</h2><button class="icon-btn" data-act="close-modal">' + M().icon("close") + "</button></div>" +
        '<form id="catForm" class="form-grid">' +
          '<input type="hidden" name="id" value="' + M().attr(c.id) + '" />' +
          '<input type="hidden" name="sort" value="' + M().attr(c.sort || 99) + '" />' +
          '<div style="grid-column:1/-1">' + f("اسم التصنيف", '<input class="select" name="name" required maxlength="40" value="' + M().attr(c.name) + '" />') + "</div>" +
          '<div style="grid-column:1/-1">' + f("وصف قصير", '<input class="select" name="subtitle" maxlength="60" value="' + M().attr(c.subtitle || "") + '" />') + "</div>" +
          '<div style="grid-column:1/-1">' + f("الرابط (إنجليزي)", '<input class="select" name="slug" dir="ltr" maxlength="40" value="' + M().attr(c.slug || "") + '" />') + "</div>" +
          '<div style="grid-column:1/-1">' + f("الأيقونة", '<select class="select" name="icon">' + ICONS.map((i) => '<option value="' + i + '"' + (i === c.icon ? " selected" : "") + ">" + i + "</option>").join("") + "</select>") + "</div>" +
          '<div style="grid-column:1/-1;display:flex;gap:10px;justify-content:flex-end">' +
            '<button class="btn btn-ghost" type="button" data-act="close-modal">إلغاء</button>' +
            '<button class="btn" type="submit">حفظ</button>' +
          "</div>" +
        "</form>" +
      "</div></div>"
    );
  }

  /* ---------- الرسم ---------- */
  function render() {
    if (!D().isAdmin()) return loginView("");

    const tabs = [["overview", "نظرة عامة"], ["projects", "المشاريع"], ["categories", "التصنيفات"], ["requests", "الطلبات"], ["settings", "الإعدادات"]];
    let body = "";
    if (TAB === "overview") body = overview();
    else if (TAB === "projects") body = projectsTab();
    else if (TAB === "categories") body = catsTab();
    else if (TAB === "requests") body = requestsTab();
    else body = settingsTab();

    return (
      '<section class="section" style="padding-top:calc(var(--header-h) + 30px)"><div class="shell">' +
        '<div class="admin-head">' +
          "<div><h1>لوحة إدارة المنصة</h1><p class=\"small\">" +
            (D().Data.online ? "متصل بقاعدة البيانات — كل تعديل يظهر لكل الزوار." : "غير متصل: تُعرض نسخة محفوظة ولن تُحفظ التعديلات.") +
          "</p></div>" +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<a class="btn btn-outline btn-sm" href="#/">' + M().icon("external") + " عرض الموقع</a>" +
            '<button class="btn btn-ghost btn-sm" data-act="logout">' + M().icon("logout") + " خروج</button>" +
          "</div>" +
        "</div>" +
        '<div class="tabs">' + tabs.map(([k, l]) => '<button data-tab="' + k + '" class="' + (TAB === k ? "is-on" : "") + '">' + l + "</button>").join("") + "</div>" +
        body +
      "</div></section>"
    );
  }

  /* ---------- أحداث ---------- */
  function after() {
    if (!bound) {
      document.addEventListener("click", onClick);
      document.addEventListener("submit", onSubmit);
      document.addEventListener("change", onChange);
      bound = true;
    }
    if (TAB === "requests" && D().isAdmin()) loadRequests();
  }

  function closeModal() {
    const m = document.getElementById("modal");
    if (m) m.remove();
    pendingFiles = [];
  }

  async function loadRequests() {
    const box = document.getElementById("reqBox");
    if (!box) return;
    try {
      const rows = await D().fetchRequests();
      if (!rows || !rows.length) { box.innerHTML = '<div class="empty" style="padding:34px"><h3>لا طلبات بعد</h3><p>كل طلب من نموذج «اطلب خدمة» يظهر هنا.</p></div>'; return; }
      box.innerHTML = '<div class="table-wrap"><table><thead><tr><th>الاسم</th><th>الخدمة</th><th>الرقم</th><th>التفاصيل</th><th>التاريخ</th><th></th></tr></thead><tbody>' +
        rows.map((r) => "<tr><td><b>" + M().esc(r.name) + "</b></td><td>" + M().esc(r.service || "") + '</td><td dir="ltr" class="tiny">' + M().esc(r.phone) + "</td>" +
          '<td style="max-width:280px" class="tiny">' + M().esc(r.details || "—") + "</td>" +
          '<td class="tiny">' + (r.created_at ? new Date(r.created_at).toLocaleDateString("ar-EG") : "—") + "</td>" +
          '<td><div class="row-actions"><a class="mini" target="_blank" rel="noopener" href="' + M().attr(M().waLink("967" + String(r.phone).replace(/\D/g, "").replace(/^967/, ""), "السلام عليكم " + r.name + "، بخصوص طلبك من المنصة.")) + '">' + M().icon("whatsapp") + "</a>" +
          '<button class="mini danger" data-act="del-req" data-id="' + r.id + '">' + M().icon("trash") + "</button></div></td></tr>").join("") +
        "</tbody></table></div>";
    } catch (e) {
      box.innerHTML = '<p class="tiny">تعذر تحميل الطلبات: ' + M().esc(e.message) + "</p>";
    }
  }

  function onClick(e) {
    const tab = e.target.closest("[data-tab]");
    if (tab) { TAB = tab.getAttribute("data-tab"); M().render(); return; }

    const act = e.target.closest("[data-act]");
    if (!act) return;
    const a = act.getAttribute("data-act");
    const id = act.getAttribute("data-id");

    if (a === "logout") { D().logout(); M().render(); return; }
    if (a === "close-modal") { closeModal(); return; }
    if (a === "new-project") { pendingFiles = []; document.body.insertAdjacentHTML("beforeend", projectModal(null)); return; }
    if (a === "edit-project") {
      const p = M().projectOf(id);
      if (p) { pendingFiles = []; document.body.insertAdjacentHTML("beforeend", projectModal(p)); }
      return;
    }
    if (a === "del-project") {
      const p = M().projectOf(id);
      if (!p || !confirm("حذف «" + p.name + "»؟")) return;
      D().deleteProject(id).then(() => { M().toast("تم الحذف"); return D().loadData(); }).then(() => { M().paintChrome(); M().render(); })
        .catch((err) => M().toast("تعذر الحذف: " + err.message));
      return;
    }
    if (a === "star") {
      const p = M().projectOf(id);
      if (!p) return;
      D().upsertProject(Object.assign({}, p, { featured: !p.featured }))
        .then(() => D().loadData()).then(() => { M().paintChrome(); M().render(); })
        .catch((err) => M().toast("تعذر التحديث: " + err.message));
      return;
    }
    if (a === "new-cat") { document.body.insertAdjacentHTML("beforeend", catModal(null)); return; }
    if (a === "edit-cat") {
      const c = M().catOf(id);
      if (c) document.body.insertAdjacentHTML("beforeend", catModal(c));
      return;
    }
    if (a === "del-cat") {
      const c = M().catOf(id);
      if (!c || !confirm("حذف تصنيف «" + c.name + "»؟ ستصبح مشاريعه بلا تصنيف.")) return;
      D().deleteCategory(id).then(() => D().loadData()).then(() => { M().paintChrome(); M().render(); })
        .catch((err) => M().toast("تعذر الحذف: " + err.message));
      return;
    }
    if (a === "del-req") {
      D().deleteRequest(id).then(loadRequests).catch((err) => M().toast("تعذر الحذف: " + err.message));
      return;
    }
    if (a === "magic") {
      const form = document.getElementById("loginForm");
      const email = form ? form.querySelector('[name=email]').value.trim() : "";
      if (!email) return M().toast("اكتب بريدك أولًا");
      D().sendMagicLink(email).then(() => M().toast("أرسلنا رابط الدخول على بريدك")).catch((err) => M().toast(err.message));
      return;
    }
    if (a === "reset") {
      const form = document.getElementById("loginForm");
      const email = form ? form.querySelector('[name=email]').value.trim() : "";
      if (!email) return M().toast("اكتب بريدك أولًا في خانة البريد");
      D().sendReset(email).then(() => M().toast("أرسلنا رابط استعادة كلمة المرور")).catch((err) => M().toast(err.message));
      return;
    }
  }

  function onSubmit(e) {
    const t = e.target;
    if (!t || !t.id) return;

    if (t.id === "loginForm") {
      e.preventDefault();
      const email = t.querySelector("[name=email]").value.trim();
      const pass = t.querySelector("[name=password]").value;
      const btn = t.querySelector("button[type=submit]");
      btn.disabled = true; btn.textContent = "جارٍ الدخول…";
      D().loginPassword(email, pass).then(() => D().loadData()).then(() => { M().paintChrome(); M().render(); })
        .catch((err) => { btn.disabled = false; btn.textContent = "دخول"; M().toast(err.message); });
      return;
    }

    if (t.id === "projectForm") {
      e.preventDefault();
      const fd = new FormData(t);
      const id = String(fd.get("id") || "").trim() || "p" + Date.now().toString(36);
      const btn = t.querySelector("button[type=submit]");
      btn.disabled = true; btn.textContent = "جارٍ الحفظ…";
      (async () => {
        let uploaded = [];
        for (const file of pendingFiles) {
          const url = await D().uploadImage(file);
          uploaded.push(url);
        }
        const row = {
          id,
          name: String(fd.get("name") || "").trim().slice(0, 80),
          owner: String(fd.get("owner") || "").trim().slice(0, 60),
          cat: Number(fd.get("cat") || 0),
          city: String(fd.get("city") || "").trim().slice(0, 40),
          description: String(fd.get("description") || "").trim().slice(0, 1500),
          price: String(fd.get("price") || "").trim().slice(0, 80),
          whatsapp: String(fd.get("whatsapp") || "").replace(/[^\d]/g, "").slice(0, 20),
          featured: fd.get("featured") === "on"
        };
        const existing = M().projectOf(id);
        const gallery = (existing && Array.isArray(existing.gallery) ? existing.gallery : []).concat(uploaded);
        row.gallery = gallery;
        row.cover = uploaded[0] || (existing && existing.cover) || "assets/img/placeholder.jpg";
        await D().upsertProject(row);
        await D().loadData();
        closeModal();
        M().paintChrome();
        M().toast("تم حفظ المشروع");
        M().render();
      })().catch((err) => { btn.disabled = false; btn.textContent = "حفظ المشروع"; M().toast("تعذر الحفظ: " + err.message); });
      return;
    }

    if (t.id === "catForm") {
      e.preventDefault();
      const fd = new FormData(t);
      const id = String(fd.get("id") || "").trim();
      const row = {
        id: id ? Number(id) : Date.now(),
        name: String(fd.get("name") || "").trim().slice(0, 40),
        subtitle: String(fd.get("subtitle") || "").trim().slice(0, 60),
        slug: (String(fd.get("slug") || "").trim() || ("cat" + Date.now())).replace(/[^a-zA-Z0-9-]/g, ""),
        icon: String(fd.get("icon") || "sparkle"),
        sort: Number(fd.get("sort") || 99)
      };
      D().upsertCategory(row).then(() => D().loadData()).then(() => { closeModal(); M().paintChrome(); M().render(); M().toast("تم حفظ التصنيف"); })
        .catch((err) => M().toast("تعذر الحفظ: " + err.message));
      return;
    }

    if (t.id === "settingsForm") {
      e.preventDefault();
      const fd = new FormData(t);
      const pairs = {};
      ["brand", "brandFull", "tagline", "owner", "whatsapp", "phone", "instagram", "snapchat"].forEach((k) => { pairs[k] = String(fd.get(k) || "").trim(); });
      D().saveSettings(pairs).then(() => D().loadData()).then(() => { M().paintChrome(); M().render(); M().toast("تم حفظ الإعدادات"); })
        .catch((err) => M().toast("تعذر الحفظ: " + err.message));
    }
  }

  function onChange(e) {
    if (e.target && e.target.id === "files") {
      pendingFiles = Array.prototype.slice.call(e.target.files || []).slice(0, 6);
      const box = document.getElementById("filePreview");
      if (box) {
        box.innerHTML = pendingFiles.map((f) => '<img src="' + URL.createObjectURL(f) + '" alt="" />').join("");
      }
    }
    if (e.target && e.target.id === "adminSearch") {
      filterTable();
    }
    if (e.target && e.target.id === "adminCat") {
      filterTable();
    }
  }

  function filterTable() {
    const q = (document.getElementById("adminSearch") || {}).value || "";
    const cat = (document.getElementById("adminCat") || {}).value || "";
    const term = q.trim().toLowerCase();
    document.querySelectorAll("#pTable tbody tr").forEach((tr) => {
      const name = (tr.getAttribute("data-name") || "").toLowerCase();
      const c = tr.getAttribute("data-cat") || "0";
      const okName = !term || name.indexOf(term) > -1;
      const okCat = !cat || String(c) === String(cat);
      tr.style.display = okName && okCat ? "" : "none";
    });
  }

  window.MQAdmin = { render, after };
})();
