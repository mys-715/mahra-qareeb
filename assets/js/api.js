/* =========================================================
   طبقة البيانات: Supabase REST + احتياطي محلي
   ========================================================= */

const CFG = window.MQ_CONFIG || {};
const SB = {
  url: (CFG.supabaseUrl || "").replace(/\/$/, ""),
  key: CFG.supabaseKey || "",
  bucket: CFG.bucket || "media"
};

const SESSION_KEY = "mq_session_v2";
const CACHE_KEY = "mq_cache_v2";

const Data = {
  categories: [],
  projects: [],
  settings: {},
  online: false,
  session: null
};

/* ---------- جلسة الأدمن ---------- */
function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!s || !s.access_token) return null;
    return s;
  } catch (e) { return null; }
}
function writeSession(s) {
  Data.session = s;
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  } catch (e) {}
}
function token() {
  const s = Data.session || readSession();
  return s && s.access_token ? s.access_token : SB.key;
}
function isAdmin() {
  const s = Data.session || readSession();
  return !!(s && s.access_token);
}

async function refreshSession() {
  const s = Data.session || readSession();
  if (!s || !s.refresh_token) return null;
  try {
    const r = await fetch(SB.url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: SB.key, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    });
    if (!r.ok) return null;
    const j = await r.json();
    const next = {
      access_token: j.access_token,
      refresh_token: j.refresh_token,
      expires_at: Date.now() + (j.expires_in || 3600) * 1000,
      email: (j.user && j.user.email) || s.email
    };
    writeSession(next);
    return next;
  } catch (e) { return null; }
}

async function authHeaders() {
  let s = Data.session || readSession();
  if (s && s.expires_at && Date.now() > s.expires_at - 60000) {
    const refreshed = await refreshSession();
    if (refreshed) s = refreshed;
  }
  const t = s && s.access_token ? s.access_token : SB.key;
  return {
    apikey: SB.key,
    Authorization: "Bearer " + t,
    "Content-Type": "application/json"
  };
}

/* ---------- REST ---------- */
async function rest(path, opts = {}) {
  const headers = await authHeaders();
  if (opts.prefer) headers.Prefer = opts.prefer;
  const res = await fetch(SB.url + "/rest/v1/" + path, {
    method: opts.method || "GET",
    headers: headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  if (!res.ok) {
    let msg = "HTTP " + res.status;
    try {
      const e = await res.json();
      msg = e.message || e.hint || msg;
    } catch (err) {}
    throw new Error(msg);
  }
  if (res.status === 204) return null;
  const txt = await res.text();
  return txt ? JSON.parse(txt) : null;
}

/* ---------- تحميل البيانات ---------- */
async function loadData() {
  const fallback = window.MQ_SNAPSHOT || { categories: [], projects: [], settings: {} };
  if (!SB.url || !SB.key) {
    Data.categories = fallback.categories;
    Data.projects = fallback.projects;
    Data.settings = fallback.settings || {};
    Data.online = false;
    return Data;
  }
  try {
    const [cats, projs, sets] = await Promise.all([
      rest("categories?select=*&order=sort.asc"),
      rest("projects?select=*&order=created_at.desc"),
      rest("settings?select=key,value")
    ]);
    Data.categories = cats || [];
    Data.projects = projs || [];
    Data.settings = (sets || []).reduce((acc, r) => { acc[r.key] = r.value; return acc; }, {});
    Data.online = true;
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ categories: Data.categories, projects: Data.projects, settings: Data.settings, at: Date.now() })); } catch (e) {}
    return Data;
  } catch (e) {
    // احتياطي: كاش المتصفح ثم اللقطة المدمجة
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (err) {}
    const src = cached && cached.projects && cached.projects.length ? cached : fallback;
    Data.categories = src.categories || [];
    Data.projects = src.projects || [];
    Data.settings = src.settings || {};
    Data.online = false;
    Data.error = e.message;
    return Data;
  }
}

/* ---------- كتابة (أدمن) ---------- */
async function upsertProject(p) {
  const rows = await rest("projects?on_conflict=id", {
    method: "POST",
    prefer: "resolution=merge-duplicates,return=representation",
    body: p
  });
  return rows && rows[0];
}
async function deleteProject(id) {
  await rest("projects?id=eq." + encodeURIComponent(id), { method: "DELETE" });
}
async function upsertCategory(c) {
  const rows = await rest("categories?on_conflict=id", {
    method: "POST",
    prefer: "resolution=merge-duplicates,return=representation",
    body: c
  });
  return rows && rows[0];
}
async function deleteCategory(id) {
  await rest("categories?id=eq." + encodeURIComponent(id), { method: "DELETE" });
}
async function saveSettings(pairs) {
  const rows = Object.keys(pairs).map((k) => ({ key: k, value: String(pairs[k]) }));
  await rest("settings?on_conflict=key", {
    method: "POST",
    prefer: "resolution=merge-duplicates,return=minimal",
    body: rows
  });
}
async function fetchRequests() {
  return rest("requests?select=*&order=created_at.desc&limit=200");
}
async function updateRequest(id, patch) {
  await rest("requests?id=eq." + encodeURIComponent(id), {
    method: "PATCH",
    prefer: "return=minimal",
    body: patch
  });
}
async function deleteRequest(id) {
  await rest("requests?id=eq." + encodeURIComponent(id), { method: "DELETE" });
}
async function sendRequest(payload) {
  await rest("requests", { method: "POST", prefer: "return=minimal", body: payload });
}

/* ---------- رفع الصور ---------- */
async function uploadImage(file) {
  if (!file) throw new Error("لا يوجد ملف");
  if (!/^image\//.test(file.type)) throw new Error("الملف ليس صورة");
  if (file.size > 5 * 1024 * 1024) throw new Error("حجم الصورة أكبر من 5 ميجابايت");
  const blob = await shrink(file, 1600, 0.85);
  const ext = blob.type === "image/png" ? "png" : "jpg";
  const name = "p/" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
  const s = Data.session || readSession();
  const res = await fetch(SB.url + "/storage/v1/object/" + SB.bucket + "/" + name, {
    method: "POST",
    headers: {
      apikey: SB.key,
      Authorization: "Bearer " + (s ? s.access_token : SB.key),
      "Content-Type": blob.type,
      "x-upsert": "true"
    },
    body: blob
  });
  if (!res.ok) throw new Error("تعذر رفع الصورة (" + res.status + ")");
  return SB.url + "/storage/v1/object/public/" + SB.bucket + "/" + name;
}

function shrink(file, maxW, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("تعذر قراءة الملف"));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error("ملف صورة غير صالح"));
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
        const cv = document.createElement("canvas");
        cv.width = w; cv.height = h;
        cv.getContext("2d").drawImage(img, 0, 0, w, h);
        cv.toBlob((b) => b ? resolve(b) : reject(new Error("تعذر تجهيز الصورة")), "image/jpeg", quality);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- الدخول ---------- */
async function loginPassword(email, password) {
  const r = await fetch(SB.url + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers: { apikey: SB.key, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error_description || j.msg || j.message || "بيانات الدخول غير صحيحة");
  writeSession({
    access_token: j.access_token,
    refresh_token: j.refresh_token,
    expires_at: Date.now() + (j.expires_in || 3600) * 1000,
    email: (j.user && j.user.email) || email
  });
  return true;
}

async function sendMagicLink(email) {
  const r = await fetch(SB.url + "/auth/v1/otp", {
    method: "POST",
    headers: { apikey: SB.key, "Content-Type": "application/json" },
    body: JSON.stringify({ email, create_user: false })
  });
  if (!r.ok) {
    const j = await r.json().catch(() => ({}));
    throw new Error(j.msg || j.message || "تعذر إرسال الرابط");
  }
  return true;
}

async function sendReset(email) {
  const r = await fetch(SB.url + "/auth/v1/recover", {
    method: "POST",
    headers: { apikey: SB.key, "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  });
  if (!r.ok) {
    const j = await r.json().catch(() => ({}));
    throw new Error(j.msg || j.message || "تعذر إرسال رابط الاستعادة");
  }
  return true;
}

function consumeHashSession() {
  // Supabase يعيد الرموز في الهاش بعد رابط البريد
  const h = location.hash || "";
  if (h.indexOf("access_token=") === -1) return false;
  const params = new URLSearchParams(h.replace(/^#/, ""));
  const access = params.get("access_token");
  const refresh = params.get("refresh_token");
  const expires = params.get("expires_in");
  if (!access) return false;
  writeSession({
    access_token: access,
    refresh_token: refresh,
    expires_at: Date.now() + Number(expires || 3600) * 1000,
    email: params.get("email") || ""
  });
  history.replaceState(null, "", location.pathname + "#/admin");
  return true;
}

function logout() {
  writeSession(null);
}

window.MQData = {
  Data, SB, loadData, loginPassword, sendMagicLink, sendReset, logout,
  isAdmin, consumeHashSession, upsertProject, deleteProject, upsertCategory,
  deleteCategory, saveSettings, fetchRequests, updateRequest, deleteRequest,
  sendRequest, uploadImage
};
