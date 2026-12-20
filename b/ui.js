/* =========================================================
   الواجهة — أيقونات، أدوات، هيكل «المجلة»، موجّه، حركة
   ========================================================= */

(function () {
  "use strict";

  const D = window.MQData;
  const FAV_KEY = "mq_favs_v3";
  const RM = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- أيقونات ---------- */
  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.2-3.2"/>',
    heart: '<path d="M12 20s-7-4.4-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.6 12 20 12 20z"/>',
    whatsapp: '<path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L4 20l1.1-4a8.4 8.4 0 1 1 15.4-4.4z"/><path d="M9.2 8.6c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .5a6 6 0 0 0 2.7 2.3c.2.1.4.1.5 0l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.4a1.9 1.9 0 0 1-1.4 1.9 3.5 3.5 0 0 1-2.4-.4 10 10 0 0 1-4.4-4.1 3.6 3.6 0 0 1-.6-2.1c0-.6.3-1.1.6-1.4z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>',
    snapchat: '<path d="M12 3.6c2.6 0 4 1.9 4 4.2 0 1.1-.1 2 .1 2.5.3.2.7-.1 1.1-.1.6 0 1.1.4 1.1.9 0 .7-.9.9-1.5 1.2-.4.2-.5.4-.4.7.4 1 1.3 1.8 2.4 2.2.4.1.5.4.3.7-.3.5-1.5.7-2.1.9-.3.1-.4.3-.5.7-.1.4-.2.6-.6.6-.6 0-1.1-.3-2.1-.3-1 0-1.5.6-2.7.6s-1.7-.6-2.7-.6c-1 0-1.5.3-2.1.3-.4 0-.5-.2-.6-.6-.1-.4-.2-.6-.5-.7-.6-.2-1.8-.4-2.1-.9-.2-.3-.1-.6.3-.7 1.1-.4 2-1.2 2.4-2.2.1-.3 0-.5-.4-.7-.6-.3-1.5-.5-1.5-1.2 0-.5.5-.9 1.1-.9.4 0 .8.3 1.1.1.2-.5.1-1.4.1-2.5 0-2.3 1.4-4.2 4-4.2z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-10.2A6.5 6.5 0 0 1 18.5 10.8C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.3"/>',
    tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0l-6.2-6.2a2 2 0 0 1-.6-1.4V5a2 2 0 0 1 2-2h8a2 2 0 0 1 1.4.6l5.4 5.4a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.4"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L12 16.9l-5.3 2.7 1.1-5.8L3.5 9.7l5.9-.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    edit: '<path d="M4 20h4l10-10-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
    trash: '<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M21 16l-5-5-8 8"/>',
    lock: '<rect x="4.5" y="10" width="15" height="10" rx="3"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    sparkle: '<path d="M12 3l1.8 4.6L18.5 9.4 13.8 11.2 12 15.8l-1.8-4.6L5.5 9.4l4.7-1.8z"/><path d="M18.5 15.5l.9 2.2 2.1.8-2.1.8-.9 2.2-.9-2.2-2.1-.8 2.1-.8z"/>',
    palette: '<path d="M4 20c0-3 1.2-5 3-6.5"/><path d="M13.5 3.5a6.5 6.5 0 0 1 6.5 6.5c0 2-1.5 3-3 3h-1.2c-1 0-1.6.8-1.2 1.7.3.8 0 1.8-1 2.1a6.5 6.5 0 0 1-8.3-6.6 6.5 6.5 0 0 1 8.2-6.7z"/><circle cx="9" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="13.5" cy="7" r="1" fill="currentColor" stroke="none"/>',
    bottle: '<path d="M10 3h4v3l1.6 2.4A4 4 0 0 1 16.3 11v7a3 3 0 0 1-3 3h-2.6a3 3 0 0 1-3-3v-7a4 4 0 0 1 .7-2.6L10 6z"/><path d="M8.6 12.5h6.8"/>',
    dress: '<path d="M9 3l3 2 3-2 1.2 4L14 11l2.6 9.5H7.4L10 11 7.8 7z"/>',
    bag: '<path d="M5 8h14l1 12H4z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    candy: '<circle cx="12" cy="12" r="4.2"/><path d="M8 9.6L4 7l1.4 5L4 17l4-2.6M16 9.6L20 7l-1.4 5L20 17l-4-2.6"/>',
    cake: '<path d="M4 20h16v-6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3z"/><path d="M12 8V5M9 5h6"/>',
    food: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11M15 3c-1.5 1.5-2 3.5-2 5.5S14 12 15 12v9"/>',
    leaf: '<path d="M20 4C10 4 5 8.5 5 15a5 5 0 0 0 5 5c6.5 0 10-5 10-16z"/><path d="M5 20c2-6 6-9 11-11"/>',
    box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    truck: '<path d="M3 7h10v9H3z"/><path d="M13 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M10.5 18h3"/>',
    camera: '<path d="M3 8h3.5L8 5.5h8L17.5 8H21v11H3z"/><circle cx="12" cy="13" r="3.4"/>',
    "camera-sparkle": '<path d="M3 8h3.5L8 5.5h7L16.5 8H20v11H3z"/><circle cx="11.5" cy="13" r="3.2"/><path d="M20 3.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    shield: '<path d="M12 3l7 3v6c0 4-3 7.2-7 9-4-1.8-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    logout: '<path d="M15 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h9"/><path d="M14 12h7M18 8l3 4-3 4"/>',
    download: '<path d="M12 4v10M8 11l4 4 4-4M4 19h16"/>',
    upload: '<path d="M12 20V10M8 13l4-4 4 4M4 5h16"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6M17 14a5.5 5.5 0 0 1 4 6"/>'
  };

  function icon(name, cls) {
    const body = ICONS[name] || ICONS.sparkle;
    return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : "") + ">" + body + "</svg>";
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  const attr = esc;

  function digits(n) {
    return String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
  }

  window.MQ_ASSET_PREFIX = window.MQ_ASSET_PREFIX || "../";
  function imgSrc(u) {
    if (!u) return "";
    if (/^(https?:|blob:|data:)/i.test(u)) return u;
    const pre = window.MQ_ASSET_PREFIX || "";
    return pre && u.indexOf(pre) !== 0 ? pre + u : u;
  }

  function waLink(number, text) {
    const n = String(number || "").replace(/[^0-9]/g, "");
    return "https://wa.me/" + n + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  function settings() { return D.Data.settings || {}; }
  function cats() { return D.Data.categories || []; }
  function projects() { return D.Data.projects || []; }

  function catOf(id) { return cats().find((c) => Number(c.id) === Number(id)) || null; }
  function catBySlug(slug) { return cats().find((c) => c.slug === slug) || null; }
  function projectOf(id) { return projects().find((p) => String(p.id) === String(id)) || null; }
  function countCat(id) { return projects().filter((p) => Number(p.cat) === Number(id)).length; }
  function activeCats() { return cats().filter((c) => countCat(c.id) > 0); }
  function emptyCats() { return cats().filter((c) => countCat(c.id) === 0); }
  function cities() {
    const seen = new Set();
    projects().forEach((p) => { if (p.city) seen.add(p.city); });
    return Array.from(seen);
  }

  /* تطبيع عربي: همزات وألف مقصورة وتاء مربوطة وتشكيل */
  function norm(s) {
    return String(s || "")
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/\s+/g, " ").trim().toLowerCase();
  }

  /* ---------- المفضلة ---------- */
  const Favs = {
    get() { try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { return []; } },
    has(id) { return this.get().indexOf(String(id)) > -1; },
    toggle(id) {
      const list = this.get();
      const i = list.indexOf(String(id));
      if (i > -1) list.splice(i, 1); else list.push(String(id));
      try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) {}
      paintFavDot();
      return i === -1;
    }
  };

  function paintFavDot() {
    const el = document.getElementById("favDot");
    if (!el) return;
    const n = Favs.get().length;
    el.textContent = digits(n);
    if (n === 0) el.setAttribute("hidden", ""); else el.removeAttribute("hidden");
  }

  /* ---------- تنبيه ---------- */
  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-on"), 3000);
  }

  /* ---------- الهيكل: الفهرس والتذييل ---------- */
  function paintChrome() {
    const s = settings();

    const wa = document.getElementById("waFloat");
    if (wa) wa.href = waLink(s.whatsapp || "967734442479", "السلام عليكم، أرغب بالاستفسار عن دليل " + (s.brand || "المهرة قريب") + ".");

    const sc = document.getElementById("sideCats");
    if (sc) {
      sc.innerHTML = '<a href="#/projects">كل المشاريع <span class="n mono">' + digits(projects().length) + "</span></a>" +
        activeCats().map((c) => '<a href="#/category/' + attr(c.slug) + '">' + esc(c.name) + ' <span class="n mono">' + digits(countCat(c.id)) + "</span></a>").join("");
    }
    const cc = document.getElementById("catCount");
    if (cc) cc.textContent = digits(activeCats().length);

    const si = document.getElementById("sideCities");
    if (si) {
      si.innerHTML = cities().map((c) => '<a href="#/search?q=' + encodeURIComponent(c) + '">' + esc(c) + ' <span class="n mono">' + digits(projects().filter((p) => p.city === c).length) + "</span></a>").join("");
    }

    const fc = document.getElementById("favCount");
    if (fc) fc.textContent = Favs.get().length ? digits(Favs.get().length) : "";

    const foot = document.getElementById("foot");
    if (foot) {
      foot.innerHTML =
        '<div class="bwrap">' +
          '<div class="row">' +
            '<div>' +
              '<div style="display:flex;align-items:center;gap:10px"><img src="../assets/img/logo-192.png" alt="" width="30" height="30" style="border:1px solid var(--rule);border-radius:5px" />' +
                '<div><b style="font-size:.9rem">' + esc(s.brandFull || "منصة المهرة قريب") + "</b>" +
                '<div class="cap">' + esc(s.tagline || "من المهرة لأهلها") + "</div></div></div>" +
              '<p class="b-small" style="margin-top:12px;max-width:34ch">دليل محلي لمشاريع وخدمات المهرة. تواصل مباشر مع أصحاب المشاريع، بلا وسيط.</p>' +
            "</div>" +
            '<div class="cols">' +
              "<div><h4>الدليل</h4><ul>" +
                '<li><a href="#/projects">كل المشاريع</a></li><li><a href="#/categories">التصنيفات</a></li>' +
                '<li><a href="#/favorites">المفضلة</a></li><li><a href="#/search">البحث</a></li></ul></div>' +
              "<div><h4>المنصة</h4><ul>" +
                '<li><a href="#/about">عن المنصة</a></li><li><a href="#/services">اطلب خدمة</a></li>' +
                '<li><a href="#/join">أضف مشروعك</a></li><li><a href="#/admin">لوحة الإدارة</a></li></ul></div>' +
              "<div><h4>تواصل</h4><ul>" +
                '<li><a href="' + attr(waLink(s.whatsapp)) + '" target="_blank" rel="noopener">واتساب ' + esc(s.phone || "") + "</a></li>" +
                '<li><a href="https://www.instagram.com/' + attr(s.instagram || "") + '" target="_blank" rel="noopener">إنستغرام</a></li>' +
                '<li><a href="https://www.snapchat.com/add/' + attr(s.snapchat || "") + '" target="_blank" rel="noopener">سناب شات</a></li></ul></div>' +
            "</div>" +
          "</div>" +
          '<div class="end"><span>&copy; ' + new Date().getFullYear() + " " + esc(s.brandFull || "منصة المهرة قريب") + "</span><span>صُنع بعناية في المهرة.</span></div>" +
        "</div>";
    }

    const dn = document.getElementById("drawerNav");
    if (dn) {
      dn.innerHTML =
        '<div class="side-group" style="margin-top:14px"><p class="cap">تصفح</p><div class="side-list">' +
          ["#/|الرئيسية", "#/projects|كل المشاريع", "#/categories|التصنيفات", "#/services|الخدمات", "#/about|عن المنصة", "#/favorites|المفضلة"].map((x) => {
            const parts = x.split("|");
            return '<a href="' + parts[0] + '">' + parts[1] + "</a>";
          }).join("") +
        "</div></div>" +
        '<div class="side-group"><p class="cap">التصنيفات</p><div class="side-list">' +
          activeCats().map((c) => '<a href="#/category/' + attr(c.slug) + '">' + esc(c.name) + ' <span class="n mono">' + digits(countCat(c.id)) + "</span></a>").join("") +
        "</div></div>";
    }
    paintFavDot();
  }

  function setActive(key) {
    document.querySelectorAll("[data-nav]").forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("data-nav") === key);
    });
  }

  /* ---------- الحركة ---------- */
  let io = null;
  function observe(root) {
    const items = (root || document).querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window) || RM()) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    }
    items.forEach((el) => io.observe(el));
  }

  function counters(root) {
    (root || document).querySelectorAll("[data-count]").forEach((el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const target = Number(el.dataset.count || 0);
      if (RM()) { el.textContent = digits(target); return; }
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / 1100);
        el.textContent = digits(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  /* ---------- لوحة المعاينة وتنقل الصفوف ---------- */
  function rows(root) {
    const box = document.getElementById("preview");
    if (!box) return;
    const img = box.querySelector("img");
    const nameEl = document.getElementById("pvName");
    const cityEl = document.getElementById("pvCity");
    const scope = root || document;

    scope.querySelectorAll("[data-row]").forEach((r) => {
      if (r.dataset.bound) return;
      r.dataset.bound = "1";
      const show = () => {
        const src = r.getAttribute("data-peek");
        if (!src) return;
        img.src = src;
        if (nameEl) nameEl.textContent = r.getAttribute("data-name") || "";
        if (cityEl) cityEl.textContent = r.getAttribute("data-city") || "";
        box.classList.add("is-on");
      };
      r.addEventListener("pointerenter", show);
      r.addEventListener("focus", show);
      r.addEventListener("pointerleave", () => box.classList.remove("is-on"));
      r.addEventListener("blur", () => box.classList.remove("is-on"));
    });
  }

  function rowNav(e) {
    const list = Array.from(document.querySelectorAll("[data-row]"));
    if (!list.length) return;
    const cur = list.indexOf(document.activeElement);
    if (cur === -1) return;
    e.preventDefault();
    const next = list[Math.max(0, Math.min(list.length - 1, cur + (e.key === "ArrowDown" ? 1 : -1)))];
    if (next) next.focus();
  }

  /* ---------- عارض الصور بملء الشاشة ---------- */
  let lbItems = [], lbIndex = 0;

  function lbPaint() {
    const stage = document.getElementById("lbStage");
    const count = document.getElementById("lbCount");
    if (!stage) return;
    stage.innerHTML = lbItems.map((src, i) =>
      '<div class="lb-slide"><img src="' + attr(src) + '" alt="صورة ' + (i + 1) + '"' + (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + " /></div>"
    ).join("");
    if (count) count.textContent = digits(lbIndex + 1) + " / " + digits(lbItems.length);
  }

  function lbOpen(items, index) {
    const box = document.getElementById("lightbox");
    const stage = document.getElementById("lbStage");
    if (!box || !stage || !items.length) return;
    lbItems = items.slice();
    lbIndex = Math.max(0, Math.min(items.length - 1, index || 0));
    lbPaint();
    box.hidden = false;
    box.classList.add("is-on");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      stage.scrollLeft = (lbIndex * stage.clientWidth) * (document.dir === "rtl" ? -1 : 1);
      if (document.dir === "rtl") stage.scrollLeft = -(lbIndex * stage.clientWidth);
    });
    bindDrag(stage);
  }

  function lbClose() {
    const box = document.getElementById("lightbox");
    if (!box) return;
    box.classList.remove("is-on");
    box.hidden = true;
    document.body.style.overflow = "";
    const stage = document.getElementById("lbStage");
    if (stage) stage.innerHTML = "";
  }

  function lbStep(dir) {
    const stage = document.getElementById("lbStage");
    if (!stage || !lbItems.length) return;
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    const sign = document.dir === "rtl" ? -1 : 1;
    stage.scrollTo({ left: sign * lbIndex * stage.clientWidth, behavior: "smooth" });
    const count = document.getElementById("lbCount");
    if (count) count.textContent = digits(lbIndex + 1) + " / " + digits(lbItems.length);
  }

  function bindDrag(stage) {
    if (stage.dataset.dragBound) return;
    stage.dataset.dragBound = "1";
    let down = false, startX = 0, startLeft = 0;
    stage.addEventListener("pointerdown", (e) => {
      down = true; startX = e.clientX; startLeft = stage.scrollLeft;
      stage.classList.add("dragging");
    });
    stage.addEventListener("pointermove", (e) => {
      if (!down) return;
      stage.scrollLeft = startLeft - (e.clientX - startX);
    });
    const end = () => { down = false; stage.classList.remove("dragging"); };
    stage.addEventListener("pointerup", end);
    stage.addEventListener("pointercancel", end);
    stage.addEventListener("pointerleave", end);
    stage.addEventListener("scroll", () => {
      if (!stage.clientWidth) return;
      const idx = Math.round(Math.abs(stage.scrollLeft) / stage.clientWidth);
      if (idx !== lbIndex && idx >= 0 && idx < lbItems.length) {
        lbIndex = idx;
        const count = document.getElementById("lbCount");
        if (count) count.textContent = digits(lbIndex + 1) + " / " + digits(lbItems.length);
      }
    }, { passive: true });
  }

  /* ---------- الموجّه ---------- */
  function parse() {
    const raw = (location.hash || "#/").replace(/^#/, "");
    const [path, qs] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    return { name: parts[0] || "home", parts: parts.slice(1), qs: qs || "" };
  }

  function qparam(qs, key) {
    if (!qs) return "";
    const sp = new URLSearchParams(qs);
    return sp.get(key) || "";
  }

  const TITLES = {
    home: "", categories: "التصنيفات", projects: "كل المشاريع", search: "البحث",
    favorites: "المفضلة", services: "اطلب خدمة", about: "عن المنصة", join: "أضف مشروعك", admin: "لوحة الإدارة"
  };

  function paint() {
    const r = parse();
    const app = document.getElementById("app");
    if (!app) return;
    const P = window.MQPages || {};
    const A = window.MQAdmin || {};
    let html = "";
    let navKey = r.name;
    let title = TITLES[r.name] || "";

    try {
      switch (r.name) {
        case "home": html = P.home(); break;
        case "categories": html = P.categories(); break;
        case "category": html = P.category(r.parts[0]); break;
        case "projects": html = P.projects(); break;
        case "project": html = P.project(r.parts[0]); title = ""; break;
        case "search": html = P.search(qparam(r.qs, "q")); break;
        case "favorites": html = P.favorites(); break;
        case "services": html = P.services(); break;
        case "about": html = P.about(); break;
        case "join": html = P.join(); break;
        case "admin": html = '<div class="wrap admin-page">' + (A.render ? A.render() : "") + "</div>"; break;
        default: html = P.notFound();
      }
    } catch (e) {
      html = '<div class="wrap" style="padding:120px 0"><div class="empty-j"><h3>حدث خطأ</h3><p>' + esc(e.message) + "</p></div></div>";
    }

    app.innerHTML = html;
    setActive(navKey);
    closeDrawer();
    if (r.name === "project") {
      const p = projectOf(r.parts[0]);
      title = p ? p.name : "";
    }
    document.title = (title ? title + " — " : "") + "منصة المهرة قريب";

    if (P.after) P.after(r);
    if (r.name === "admin" && A.after) A.after();
    observe(app);
    counters(app);
    rows(app);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function render() {
    if (document.startViewTransition && !RM()) {
      document.startViewTransition(() => { paint(); });
    } else {
      paint();
    }
  }

  function go(hash) {
    if (hash === location.hash) { paint(); return; }
    location.hash = hash;
  }

  /* ---------- الدرج ---------- */
  function openDrawer() {
    const d = document.getElementById("drawer");
    if (!d) return;
    d.hidden = false;
    document.body.style.overflow = "hidden";
    const b = document.getElementById("burger");
    if (b) b.setAttribute("aria-expanded", "true");
  }
  function closeDrawer() {
    const d = document.getElementById("drawer");
    if (!d) return;
    d.hidden = true;
    document.body.style.overflow = "";
    const b = document.getElementById("burger");
    if (b) b.setAttribute("aria-expanded", "false");
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      e.preventDefault();
      const id = fav.getAttribute("data-fav");
      const on = Favs.toggle(id);
      fav.classList.toggle("is-on", on);
      fav.classList.add("pop");
      fav.setAttribute("aria-pressed", on ? "true" : "false");
      const label = fav.querySelector("span");
      if (label) label.textContent = on ? (fav.classList.contains("btn-j") ? "محفوظ في المفضلة" : "محفوظ") : (fav.classList.contains("btn-j") ? "حفظ في المفضلة" : "حفظ");
      setTimeout(() => fav.classList.remove("pop"), 460);
      toast(on ? "أُضيف إلى المفضلة" : "أُزيل من المفضلة");
      if (parse().name === "favorites") render();
      return;
    }

    const shot = e.target.closest("[data-shot]");
    if (shot) {
      e.preventDefault();
      const wrapEl = shot.closest("[data-gallery]");
      const all = wrapEl ? Array.from(wrapEl.querySelectorAll("[data-shot]")).map((b) => b.getAttribute("data-src")) : [];
      lbOpen(all, Number(shot.getAttribute("data-shot")) || 0);
      return;
    }

    const act = e.target.closest("[data-act]");
    if (act) {
      const a = act.getAttribute("data-act");
      if (a === "close-drawer") { closeDrawer(); return; }
      if (a === "lb-close") { lbClose(); return; }
      if (a === "lb-prev") { lbStep(-1); return; }
      if (a === "lb-next") { lbStep(1); return; }
      if (a === "dismiss-notice") {
        const n = document.getElementById("notice");
        if (n) n.hidden = true;
        try { localStorage.setItem("mq_notice_hidden", "1"); } catch (err) {}
        return;
      }
    }

    if (e.target.closest("#burger")) { openDrawer(); return; }

    const link = e.target.closest('a[href^="#/"]');
    if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      go(link.getAttribute("href"));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") rowNav(e);
    const box = document.getElementById("lightbox");
    const open = box && box.classList.contains("is-on");
    if (e.key === "Escape") {
      if (open) lbClose(); else closeDrawer();
      return;
    }
    if (!open) return;
    if (e.key === "ArrowLeft") lbStep(document.dir === "rtl" ? 1 : -1);
    if (e.key === "ArrowRight") lbStep(document.dir === "rtl" ? -1 : 1);
  });

  window.addEventListener("hashchange", render);

  /* ---------- الإقلاع ---------- */
  async function boot() {
    D.consumeHashSession();
    await D.loadData();
    paintChrome();
    const ss = document.getElementById("sideSearch");
    if (ss) ss.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = ss.querySelector("input").value.trim();
      go("#/search" + (q ? "?q=" + encodeURIComponent(q) : ""));
    });
    const n = document.getElementById("notice");
    if (n) {
      const hidden = localStorage.getItem("mq_notice_hidden") === "1";
      if (!hidden && !D.Data.online) {
        document.getElementById("noticeText").textContent = "وضع بلا اتصال: تُعرض نسخة محفوظة من البيانات. التعديلات من اللوحة تحتاج اتصالًا.";
        n.hidden = false;
      }
    }
    paint();
  }

  window.MQ = {
    icon, esc, attr, digits, waLink, img: imgSrc, toast, go, render,
    settings, cats, projects, catOf, catBySlug, projectOf, countCat, activeCats, emptyCats, cities, norm,
    emptyState: function (title, text, action) {
      return '<div class="empty-j"><h3>' + esc(title) + "</h3><p>" + esc(text) + "</p>" + (action || "") + "</div>";
    },
    Favs, observe, counters, rows, paintChrome, paintFavDot, lbOpen, lbClose
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
