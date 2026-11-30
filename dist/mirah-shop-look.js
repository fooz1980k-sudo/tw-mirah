import { LitElement as X, nothing as j, html as l, css as V, svg as o } from "lit";
import { property as Q, state as C } from "lit/decorators.js";
const u = () => window.salla ?? window.Salla, E = async () => {
  var t, r;
  try {
    await ((r = (t = u()) == null ? void 0 : t.onReady) == null ? void 0 : r.call(t));
  } catch {
  }
}, W = () => {
  var t, r, a, i, e;
  try {
    const s = ((r = (t = u()) == null ? void 0 : t.lang) == null ? void 0 : r.locale) ?? ((e = (i = (a = u()) == null ? void 0 : a.config) == null ? void 0 : i.get) == null ? void 0 : e.call(i, "user.language_code"));
    if (typeof s == "string" && s) return s.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, Z = () => W() === "en", b = (t, r) => Z() ? r : t, w = (t, r = "") => {
  if (t == null) return r;
  if (typeof t == "string") {
    const a = t.trim();
    if (a.startsWith("{") && a.endsWith("}"))
      try {
        return w(JSON.parse(a), r);
      } catch {
      }
    return a || r;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const a = t, i = a[W()] ?? a.ar ?? a.en ?? Object.values(a).find((e) => typeof e == "string" && e);
    return typeof i == "string" && i.trim() ? i : r;
  }
  return r;
}, f = (t, r = "") => {
  const a = Array.isArray(t) ? t[0] : t, i = typeof a == "object" && a ? a.value : a;
  return i == null || i === "" ? r : String(i);
}, p = (t, r = 0) => {
  const a = Number(t);
  return t === "" || t == null || !Number.isFinite(a) ? r : a;
}, m = (t, r = !1) => t == null || t === "" ? r : t === !0 || t === "true" || t === 1 || t === "1", x = (t) => {
  const r = typeof t == "object" && t ? t.amount : t, a = Number(r);
  return Number.isFinite(a) ? a : 0;
}, tt = (t) => {
  if (!t) return null;
  const r = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(r) && r > Date.now() ? r : null;
};
function J(t) {
  var n, d, h, y, g, N, A, B, F;
  const r = x(t == null ? void 0 : t.sale_price), a = x((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), i = r && r < a ? r : x(t == null ? void 0 : t.price) || a, e = Math.max(x(t == null ? void 0 : t.regular_price), x(t == null ? void 0 : t.price), i), s = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((M) => String((M == null ? void 0 : M.url) ?? M ?? "")).filter(Boolean), c = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((n = t == null ? void 0 : t.image) == null ? void 0 : n.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? s[0] ?? ""),
    images: s,
    price: i,
    regular: e,
    discount: e > i ? Math.round((1 - i / e) * 100) : 0,
    rating: x(((d = t == null ? void 0 : t.rating) == null ? void 0 : d.stars) ?? ((h = t == null ? void 0 : t.rating) == null ? void 0 : h.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: x((y = t == null ? void 0 : t.rating) == null ? void 0 : y.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : x(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: c == null || c === "" || !Number.isFinite(Number(c)) ? null : Number(c),
    endsAt: tt((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((g = t == null ? void 0 : t.category) == null ? void 0 : g.name) ?? ((A = (N = t == null ? void 0 : t.categories) == null ? void 0 : N[0]) == null ? void 0 : A.name) ?? ""),
    brand: String(((B = t == null ? void 0 : t.brand) == null ? void 0 : B.name) ?? ""),
    promo: String(((F = t == null ? void 0 : t.promotion) == null ? void 0 : F.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const rt = (t) => (Array.isArray(t) ? t : []).map((r) => Number(typeof r == "object" && r ? r.value : r)).filter((r) => Number.isFinite(r) && r > 0), k = /* @__PURE__ */ new Map();
async function at(t) {
  var i, e, s;
  const r = (i = u()) == null ? void 0 : i.product;
  if (!r) return null;
  const a = r.getDetails ? r.getDetails.bind(r) : (s = (e = r.api) == null ? void 0 : e.getDetails) == null ? void 0 : s.bind(r.api);
  if (!a) return null;
  try {
    const c = await a(t, ["images", "sold_quantity", "category"]), n = J((c == null ? void 0 : c.data) ?? c);
    return n.name ? n : null;
  } catch {
    return null;
  }
}
async function et(t) {
  await E();
  const r = "ids:" + t.join(",");
  return k.has(r) || k.set(r, Promise.all(t.map(at)).then((a) => a.filter((i) => !!i))), k.get(r);
}
async function q(t, r = [], a = 12) {
  await E();
  const i = `src:${t}:${r.join(",")}:${a}`;
  return k.has(i) || k.set(i, (async () => {
    var c, n, d, h;
    const e = (c = u()) == null ? void 0 : c.product, s = e != null && e.fetch ? e.fetch.bind(e) : (d = (n = e == null ? void 0 : e.api) == null ? void 0 : n.fetch) == null ? void 0 : d.bind(e.api);
    if (!s) return [];
    try {
      const y = { source: t, per_page: a };
      r.length && (y.source_value = r);
      const g = await s(y);
      return (Array.isArray(g == null ? void 0 : g.data) ? g.data : Array.isArray(g) ? g : ((h = g == null ? void 0 : g.data) == null ? void 0 : h.products) ?? []).map(J).filter((A) => A.name).slice(0, a);
    } catch {
      return [];
    }
  })()), k.get(i);
}
async function it(t, r = "best_selling", a = 12) {
  const i = rt(t);
  if (i.length) return { items: (await et(i)).slice(0, a), auto: !1 };
  let e = await q(r, [], a);
  return !e.length && r !== "latest" && (e = await q("latest", [], a)), { items: e, auto: !0 };
}
const $ = (t) => {
  var r, a;
  try {
    const i = (a = (r = u()) == null ? void 0 : r.money) == null ? void 0 : a.call(r, t);
    if (i) return String(i);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${b("ر.س", "SAR")}`;
};
async function U(t, r = 1, a) {
  var i, e, s;
  await E();
  try {
    return await ((s = (e = (i = u()) == null ? void 0 : i.cart) == null ? void 0 : e.addItem) == null ? void 0 : s.call(e, a ? { id: t, quantity: r, notes: a } : { id: t, quantity: r })), !0;
  } catch {
    return !1;
  }
}
async function nt(t) {
  var r, a, i;
  if (!t) return !1;
  try {
    return await ((i = (a = (r = u()) == null ? void 0 : r.cart) == null ? void 0 : a.addCoupon) == null ? void 0 : i.call(a, t)), !0;
  } catch {
    return !1;
  }
}
function Y(t, r = !0) {
  var a, i, e;
  try {
    (e = r ? (a = u()) == null ? void 0 : a.success : (i = u()) == null ? void 0 : i.error) == null || e(t);
  } catch {
  }
}
const st = (t, r) => {
  var a, i, e;
  try {
    (e = (i = (a = u()) == null ? void 0 : a.event) == null ? void 0 : i.on) == null || e.call(i, t, r);
  } catch {
  }
}, z = "tw_smart_mem_v1", L = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function K() {
  try {
    return { ...L(), ...JSON.parse(localStorage.getItem(z) || "{}") };
  } catch {
    return L();
  }
}
function ot(t) {
  try {
    localStorage.setItem(z, JSON.stringify(t));
  } catch {
  }
}
function G(t) {
  const r = K();
  return t(r), ot(r), r;
}
function ct() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(z), sessionStorage.setItem(z, "1");
  } catch {
  }
  return t ? G((r) => {
    r.visits += 1, r.last = Date.now();
  }) : K();
}
const D = (t, r = 1) => G((a) => {
  a.seen[t.id] = (a.seen[t.id] || 0) + r, a.prices = [...a.prices.slice(-29), t.price], t.category && (a.tags[t.category] = (a.tags[t.category] || 0) + r);
});
let O = !1;
function lt() {
  O || (O = !0, st("cart::item.added", (t) => {
    var a;
    const r = Number(((a = t == null ? void 0 : t.data) == null ? void 0 : a.product_id) ?? 0);
    r && G((i) => {
      i.carted.includes(r) || (i.carted = [...i.carted.slice(-40), r]);
    });
  }));
}
const dt = () => {
  const t = innerWidth, r = navigator.userAgent;
  return /iPad|Tablet/i.test(r) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(r) || t < 700 ? "mobile" : "desktop";
}, ht = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var gt = Object.defineProperty, ut = (t, r, a, i) => {
  for (var e = void 0, s = t.length - 1, c; s >= 0; s--)
    (c = t[s]) && (e = c(r, a, e) || e);
  return e && gt(r, a, e), e;
};
const pt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, P = /* @__PURE__ */ new Set();
function ft(t) {
  const r = pt[t];
  if (!r || P.has(r)) return r;
  P.add(r);
  const a = document.createElement("link");
  return a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(r)}:wght@400;500;700;800&display=swap`, document.head.appendChild(a), r;
}
const bt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, mt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], I = class I extends X {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), lt(), ct();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((r) => {
      var a;
      r.some((i) => i.isIntersecting) && (this.setAttribute("in", ""), (a = this.io) == null || a.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var r;
    super.disconnectedCallback(), (r = this.io) == null || r.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const r = this.c, a = dt();
    return !!(m(r.s_hide_mobile) && a === "mobile" || m(r.s_hide_desktop) && a !== "mobile");
  }
  vars(r = "") {
    const a = this.c, i = [], e = (c, n) => {
      n !== "" && n != null && i.push(`${c}:${n}`);
    };
    m(a.s_custom_colors) && (e("--a", a.s_accent || ""), e("--a2", a.s_accent2 || ""), e("--bgc", a.s_bg || ""), e("--fgc", a.s_text || ""), e("--cardc", a.s_card || "")), e("--r", `${p(a.s_radius, 22)}px`), e("--gap", `${p(a.s_gap, 18)}px`), e("--ts", `${p(a.s_title_size, 38)}px`), e("--fs", `${p(a.s_text_size, 16)}px`), e("--pt", `${p(a.s_pad_top, 56)}px`), e("--pb", `${p(a.s_pad_bottom, 56)}px`), e("--maxw", bt[f(a.s_width, "normal")] ?? "1240px"), e("--sh", mt[Math.max(0, Math.min(5, p(a.s_shadow, 2)))]), e("--ms", `${p(a.s_anim_ms, 700)}ms`), e("--ov", String(p(a.s_overlay, 45) / 100)), a.s_bg_image && e("--bgimg", `url("${String(a.s_bg_image)}")`);
    const s = ft(f(a.s_font, "inherit"));
    return s && e("font-family", `'${s}', inherit`), i.join(";") + (r ? ";" + r : "");
  }
  cls() {
    const r = this.c;
    return [
      "sec",
      `th-${f(r.s_theme, "auto")}`,
      `al-${f(r.s_align, "start")}`,
      `an-${f(r.s_anim, "rise")}`,
      `pt-${f(r.s_pattern, "none")}`,
      `bs-${f(r.s_btn_style, "pill")}`,
      m(r.s_border) ? "bordered" : "",
      m(r.s_stagger, !0) ? "stagger" : "",
      r.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(r, a = {}, i = "", e = "", s = !0) {
    if (this.hiddenNow()) return j;
    const c = this.c, n = w(c.eyebrow, a.eyebrow ?? ""), d = w(c.title, a.title ?? ""), h = w(c.subtitle, a.sub ?? ""), y = s && m(c.s_show_head, !0) && (n || d || h);
    return l`<section class="${this.cls()} ${i}" style=${this.vars(e)} id=${String(c.s_anchor || "") || j}>
      <div class="wrap">${y ? l`<header class="head">${n ? l`<span class="eyebrow">${n}</span>` : ""}${d ? l`<h2 class="title">${d}</h2>` : ""}${h ? l`<p class="sub">${h}</p>` : ""}</header>` : ""}
      ${r}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(r) {
    const a = r.filter(Boolean);
    return !a.length || !ht() || !m(this.c.s_hints, !0) ? "" : l`<aside class="hints" role="note"><b>💡 ${b("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${a.map((i) => l`<li>${i}</li>`)}</ul></aside>`;
  }
  card(r, a = {}) {
    var i;
    return l`<article class="pc ${r.available ? "" : "oos"}">
      <a class="ph" href=${r.url} @click=${() => D(r)}><img src=${r.image} alt=${r.name} loading="lazy" />${(i = a.badges) != null && i.length ? l`<span class="badges">${a.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${r.url} @click=${() => D(r)}>${r.name}</a>
        <div class="pr"><b>${$(r.price)}</b>${r.regular > r.price ? l`<s>${$(r.regular)}</s>` : ""}</div>
        ${a.rating !== !1 && r.rating > 0 ? l`<div class="rt">★ ${r.rating.toFixed(1)}${r.ratingCount ? l` <small>(${r.ratingCount})</small>` : ""}</div>` : ""}
        ${a.extra ?? ""}
        ${a.quick !== !1 ? l`<button class="btn sm" ?disabled=${!r.available} @click=${() => this.add(r)}>${r.available ? b("أضف للسلة", "Add to cart") : b("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(r, a = 1, i) {
    D(r, 3), await U(r.id, a, i) ? Y(b("تمت الإضافة للسلة", "Added to cart")) : location.href = r.url;
  }
};
I.base = V`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let _ = I;
ut([
  Q({ type: Object })
], _.prototype, "config");
async function xt(t, r = "") {
  let a = 0;
  for (const { p: i, q: e } of t) i.available && await U(i.id, e ?? 1) && a++;
  return r && await nt(r), Y(a ? b(`أضفنا ${a} منتج للسلة${r ? " وطبّقنا الكود" : ""}`, `Added ${a} items${r ? " and applied the code" : ""}`) : b("تعذّرت الإضافة", "Could not add"), !!a), a;
}
const H = {
  truck: o`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: o`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: o`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: o`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: o`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: o`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: o`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: o`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: o`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: o`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: o`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: o`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: o`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: o`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: o`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: o`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: o`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: o`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: o`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: o`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: o`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: o`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: o`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: o`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: o`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: o`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: o`<path d="M12 5v14M5 12h14"/>`,
  close: o`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: o`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: o`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function T(t, r = 24) {
  const a = f(t, "check"), i = H[a] ?? H.check;
  return l`<svg class="ic-svg" width=${r} height=${r} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`;
}
var vt = Object.defineProperty, S = (t, r, a, i) => {
  for (var e = void 0, s = t.length - 1, c; s >= 0; s--)
    (c = t[s]) && (e = c(r, a, e) || e);
  return e && vt(r, a, e), e;
};
const R = class R extends _ {
  constructor() {
    super(...arguments), this.prods = [], this.sel = /* @__PURE__ */ new Set(), this.loaded = !1, this.busy = !1;
  }
  willUpdate(r) {
    r.has("config") && it(this.c.products, f(this.c.auto_source, "best_selling"), p(this.c.limit, 4)).then((a) => {
      this.prods = a.items.filter((i) => i.available), this.sel = new Set(m(this.c.preselect, !0) ? this.prods.map((i) => i.id) : []), this.loaded = !0;
    });
  }
  tog(r) {
    const a = new Set(this.sel);
    a.has(r) ? a.delete(r) : a.add(r), this.sel = a;
  }
  render() {
    var c;
    const r = this.c, a = this.prods, i = String(r.image || ((c = a[0]) == null ? void 0 : c.image) || "");
    if (!this.loaded) return this.shell(l`<div class="g"><div class="pic skel"></div><div class="ls">${[1, 2, 3].map(() => l`<div class="row skel" style="height:98px"></div>`)}</div></div>`);
    if (!a.length) return this.hints([b("لا توجد منتجات متاحة: اختر منتجات للإطلالة أو غيّر المصدر التلقائي.", "No products available: pick products or change the automatic source.")]) || j;
    const e = a.filter((n) => this.sel.has(n.id)), s = e.reduce((n, d) => n + d.price, 0);
    return this.shell(l`<div class=${`${f(r.layout, "side")} ${m(r.sticky_image, !0) ? "stick" : ""}`}><div class="g">
      ${i ? l`<div class="pic"><img src=${i} alt="" loading="lazy" /></div>` : ""}
      <div><div class="ls">${a.map((n) => {
      const d = this.sel.has(n.id);
      return l`<div class="row ${d ? "on" : "off"}" role="checkbox" aria-checked=${d} tabindex="0" @click=${(h) => h.target.closest("a") ? null : this.tog(n.id)} @keydown=${(h) => (h.key === " " || h.key === "Enter") && (h.preventDefault(), this.tog(n.id))}>
          <span class="ck">${d ? T("check", 14) : ""}</span><img src=${n.image} alt="" loading="lazy" /><div><a href=${n.url}>${n.name}</a><b>${$(n.price)}</b>${n.regular > n.price ? l` <s>${$(n.regular)}</s>` : ""}</div></div>`;
    })}</div>
        <div class="ft"><div>${b("المختار", "Selected")} (${e.length}): <b>${$(s)}</b></div><button class="btn" ?disabled=${!e.length || this.busy} @click=${async () => {
      this.busy = !0, await xt(e.map((n) => ({ p: n })), ""), this.busy = !1;
    }}>${w(r.button, b("أضف المختار للسلة", "Add selected to cart"))}</button></div>
        ${w(r.note) ? l`<p class="note">${T("check", 14)} ${w(r.note)}</p>` : ""}</div>
    </div></div>`);
  }
};
R.styles = [_.base, V`
    .g { display: grid; grid-template-columns: 1fr 1.1fr; gap: clamp(18px, 4vw, 46px); align-items: start; } .top .g { grid-template-columns: 1fr; }
    @media (max-width: 860px) { .g { grid-template-columns: 1fr; } .pic, .top .pic { aspect-ratio: 4 / 3; } .stick .pic { position: static; } }
    .pic { border-radius: var(--r); overflow: hidden; box-shadow: var(--sh); aspect-ratio: 4 / 5; } .top .pic { aspect-ratio: 16 / 7; } .stick .pic { position: sticky; top: 90px; }
    .pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .ls { display: grid; gap: 10px; }
    .row { display: grid; grid-template-columns: 26px 78px 1fr; gap: 14px; align-items: center; padding: 10px; border-radius: calc(var(--r) * .7); background: var(--CARD); box-shadow: var(--sh); cursor: pointer; border: 1.5px solid transparent; transition: border-color .2s, opacity .2s; }
    .row.on { border-color: var(--A); } .row.off { opacity: .55; }
    .ck { width: 24px; height: 24px; border-radius: 8px; border: 2px solid var(--LINE); display: grid; place-items: center; color: #fff; } .on .ck { background: var(--A); border-color: var(--A); }
    .row img { width: 78px; height: 78px; border-radius: 12px; object-fit: cover; } .row a { color: inherit; text-decoration: none; font-weight: 700; font-size: 14px; line-height: 1.5; display: block; }
    .ft { margin-top: 14px; display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding: 16px; border-radius: calc(var(--r) * .7); background: color-mix(in srgb, var(--A) 9%, var(--CARD)); }
    .ft b { font-size: 20px; } .note { font-size: 13px; opacity: .75; margin: 10px 0 0; display: flex; gap: 6px; align-items: center; }
  `];
let v = R;
S([
  C()
], v.prototype, "prods");
S([
  C()
], v.prototype, "sel");
S([
  C()
], v.prototype, "loaded");
S([
  C()
], v.prototype, "busy");
typeof v < "u" && v.registerSallaComponent("salla-mirah-shop-look");
export {
  v as default
};
