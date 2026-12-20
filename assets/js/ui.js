/* =========================================================
   الواجهة: أيقونات، أدوات، هيدر، تذييل، موجّه، حركة
   ========================================================= */

(function () {
  "use strict";

  const D = window.MQData;
  const FAV_KEY = "mq_favs_v2";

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

  function norm(s) {
    return String(s || "")
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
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

  /* ---------- بطاقات ---------- */
  function projectCard(p, i) {
    const c = catOf(p.cat);
    const fav = Favs.has(p.id) ? " is-on" : "";
    const cover = p.cover || "assets/img/placeholder.jpg";
    return (
      '<article class="card" data-reveal style="--d:' + ((i || 0) % 6) + '">' +
        '<div class="card-media">' +
          '<a href="#/project/' + attr(p.id) + '" aria-label="' + attr(p.name) + '"><img src="' + attr(cover) + '" alt="' + attr(p.name) + '" loading="lazy" /></a>' +
          (c ? '<a class="card-tag" href="#/category/' + attr(c.slug) + '">' + esc(c.name) + "</a>" : "") +
          '<button class="card-fav' + fav + '" type="button" data-fav="' + attr(p.id) + '" aria-label="حفظ في المفضلة" aria-pressed="' + (fav ? "true" : "false") + '">' + icon("heart") + "</button>" +
          (p.city ? '<span class="card-city">' + icon("pin") + esc(p.city) + "</span>" : "") +
        "</div>" +
        '<div class="card-body">' +
          "<h3><a href=\"#/project/" + attr(p.id) + '">' + esc(p.name) + "</a></h3>" +
          (p.owner ? '<span class="card-owner">' + esc(p.owner) + "</span>" : "") +
          '<p class="card-desc">' + esc(p.description || "") + "</p>" +
          '<div class="card-foot">' +
            '<span class="card-price">' + (p.price ? "<b>" + esc(p.price) + "</b>" : "السعر عند التواصل") + "</span>" +
            '<a class="card-more" href="#/project/' + attr(p.id) + '">التفاصيل' + icon("arrow") + "</a>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function catCard(c, i) {
    return (
      '<a class="cat-card" href="#/category/' + attr(c.slug) + '" data-reveal style="--d:' + ((i || 0) % 6) + '">' +
        "<i>" + icon(c.icon) + "</i>" +
        "<h3>" + esc(c.name) + "</h3>" +
        "<p>" + esc(c.subtitle || "") + "</p>" +
        '<span class="cnt">' + digits(countCat(c.id)) + " مشروع</span>" +
      "</a>"
    );
  }

  function emptyState(title, text, action) {
    return (
      '<div class="empty">' +
        "<i>" + icon("search") + "</i>" +
        "<h3>" + esc(title) + "</h3>" +
        "<p>" + esc(text) + "</p>" +
        (action || "") +
      "</div>"
    );
  }

  /* ---------- الهيدر والتذييل ---------- */
  function paintChrome() {
    const s = settings();
    const wa = document.getElementById("waFloat");
    if (wa) wa.href = waLink(s.whatsapp || "967734442479", "السلام عليكم، أرغب بالاستفسار عن منصة " + (s.brand || "المهرة قريب") + ".");

    const foot = document.getElementById("foot");
    if (foot) {
      foot.innerHTML =
        '<div class="shell">' +
          '<div class="foot-grid">' +
            "<div>" +
              '<div class="foot-brand"><img src="assets/img/logo-192.png" alt="" width="44" height="44" />' +
                "<div><b>" + esc(s.brandFull || "منصة المهرة قريب") + "</b><span>" + esc(s.tagline || "من المهرة لأهلها") + "</span></div></div>" +
              "<p>منصة محلية تجمع مشاريع وخدمات المهرة في مكان واحد، وتقرّب أصحاب المشاريع من عملائهم في الغيضة وبقية مدن المحافظة.</p>" +
              '<div class="socials">' +
                '<a href="' + attr(waLink(s.whatsapp)) + '" target="_blank" rel="noopener" aria-label="واتساب">' + icon("whatsapp") + "</a>" +
                '<a href="https://www.instagram.com/' + attr(s.instagram || "") + '" target="_blank" rel="noopener" aria-label="إنستغرام">' + icon("instagram") + "</a>" +
                '<a href="https://www.snapchat.com/add/' + attr(s.snapchat || "") + '" target="_blank" rel="noopener" aria-label="سناب شات">' + icon("snapchat") + "</a>" +
              "</div>" +
            "</div>" +
            '<div><h4>تصفح</h4><ul>' +
              '<li><a href="#/">الرئيسية</a></li><li><a href="#/categories">التصنيفات</a></li>' +
              '<li><a href="#/projects">المشاريع</a></li><li><a href="#/favorites">المفضلة</a></li>' +
              '<li><a href="#/search">البحث</a></li></ul></div>' +
            '<div><h4>تصنيفات</h4><ul>' +
              activeCats().slice(0, 6).map((c) => '<li><a href="#/category/' + attr(c.slug) + '">' + esc(c.name) + "</a></li>").join("") +
            "</ul></div>" +
            '<div><h4>تواصل</h4><ul>' +
              '<li><a href="' + attr(waLink(s.whatsapp)) + '" target="_blank" rel="noopener">واتساب: ' + esc(s.phone || "") + "</a></li>" +
              '<li><a href="https://www.instagram.com/' + attr(s.instagram || "") + '" target="_blank" rel="noopener">إنستغرام: ' + esc(s.instagram || "") + "</a></li>" +
              '<li><a href="#/join">إضافة مشروع</a></li>' +
              '<li><a href="#/admin">لوحة الإدارة</a></li></ul></div>' +
          "</div>" +
          '<div class="foot-bottom"><span>&copy; ' + new Date().getFullYear() + " " + esc(s.brandFull || "منصة المهرة قريب") + " — جميع الحقوق محفوظة.</span><span>صُنع بعناية في المهرة.</span></div>" +
        "</div>";
    }

    const dn = document.getElementById("drawerNav");
    if (dn) {
      dn.innerHTML = [
        ["#/", "الرئيسية", "home"], ["#/categories", "التصنيفات", "categories"],
        ["#/projects", "المشاريع", "projects"], ["#/services", "خدماتنا", "services"],
        ["#/about", "عن المنصة", "about"], ["#/favorites", "المفضلة", "favorites"]
      ].map(([href, label, key]) => '<a href="' + href + '" data-nav="' + key + '">' + label + icon("chevron") + "</a>").join("");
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
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    }
    items.forEach((el) => io.observe(el));
  }

  function counters(root) {
    (root || document).querySelectorAll("[data-count]").forEach((el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const target = Number(el.dataset.count || 0);
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / 1200);
        el.textContent = digits(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function cardSpotlight() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    }, { passive: true });
  }

  function parallax() {
    const tiles = document.querySelectorAll(".hero-tile");
    if (!tiles.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = null;
    window.addEventListener("scroll", () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        tiles.forEach((t, i) => {
          const depth = (i + 1) * 0.06;
          t.style.transform = "translate3d(0," + (y * depth) + "px,0)";
        });
        raf = null;
      });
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

  function render() {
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
        case "admin": html = A.render ? A.render() : ""; break;
        default: html = P.notFound();
      }
    } catch (e) {
      html = '<div class="shell" style="padding:120px 0"><div class="empty"><h3>حدث خطأ</h3><p>' + esc(e.message) + "</p></div></div>";
    }

    app.innerHTML = '<div class="page-enter">' + html + "</div>";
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
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function go(hash) {
    if (document.startViewTransition) {
      document.startViewTransition(() => { location.hash = hash; });
    } else {
      location.hash = hash;
    }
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
      setTimeout(() => fav.classList.remove("pop"), 460);
      toast(on ? "أُضيف إلى المفضلة" : "أُزيل من المفضلة");
      if (parse().name === "favorites") render();
      return;
    }
    const act = e.target.closest("[data-act]");
    if (act) {
      const a = act.getAttribute("data-act");
      if (a === "close-drawer") { closeDrawer(); return; }
      if (a === "dismiss-notice") {
        const n = document.getElementById("notice");
        if (n) n.hidden = true;
        try { localStorage.setItem("mq_notice_hidden", "1"); } catch (err) {}
        return;
      }
    }
    if (e.target.closest("#burger")) { openDrawer(); return; }
    const link = e.target.closest('a[href^="#/"]');
    if (link && !e.metaKey && !e.ctrlKey) {
      // انتقال سلس عبر View Transitions
      e.preventDefault();
      go(link.getAttribute("href"));
    }
  });

  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  window.addEventListener("scroll", () => {
    const m = document.getElementById("masthead");
    if (m) m.classList.toggle("is-scrolled", window.scrollY > 10);
  }, { passive: true });

  window.addEventListener("hashchange", render);

  /* ---------- الإقلاع ---------- */
  async function boot() {
    D.consumeHashSession();
    await D.loadData();
    paintChrome();
    const n = document.getElementById("notice");
    if (n) {
      const hidden = localStorage.getItem("mq_notice_hidden") === "1";
      if (!hidden && !D.Data.online) {
        document.getElementById("noticeText").textContent = "وضع بلا اتصال: تُعرض نسخة محفوظة من البيانات. التعديلات من اللوحة تحتاج اتصالًا.";
        n.hidden = false;
      }
    }
    render();
    cardSpotlight();
    parallax();
  }

  window.MQ = {
    icon, esc, attr, digits, waLink, toast, go,
    settings, cats, projects, catOf, catBySlug, projectOf, countCat, activeCats, emptyCats, cities, norm,
    projectCard, catCard, emptyState, Favs, render, observe, counters, paintChrome, paintFavDot
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
