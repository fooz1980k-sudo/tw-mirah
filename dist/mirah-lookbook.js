import { LitElement as Z, nothing as N, html as d, css as T, svg as c } from "lit";
import { property as tt, state as W } from "lit/decorators.js";
const b = () => window.salla ?? window.Salla, D = async () => {
  var t, a;
  try {
    await ((a = (t = b()) == null ? void 0 : t.onReady) == null ? void 0 : a.call(t));
  } catch {
  }
}, V = () => {
  var t, a, r, e, i;
  try {
    const s = ((a = (t = b()) == null ? void 0 : t.lang) == null ? void 0 : a.locale) ?? ((i = (e = (r = b()) == null ? void 0 : r.config) == null ? void 0 : e.get) == null ? void 0 : i.call(e, "user.language_code"));
    if (typeof s == "string" && s) return s.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, at = () => V() === "en", x = (t, a) => at() ? a : t, k = (t, a = "") => {
  if (t == null) return a;
  if (typeof t == "string") {
    const r = t.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return k(JSON.parse(r), a);
      } catch {
      }
    return r || a;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const r = t, e = r[V()] ?? r.ar ?? r.en ?? Object.values(r).find((i) => typeof i == "string" && i);
    return typeof e == "string" && e.trim() ? e : a;
  }
  return a;
}, f = (t, a = "") => {
  const r = Array.isArray(t) ? t[0] : t, e = typeof r == "object" && r ? r.value : r;
  return e == null || e === "" ? a : String(e);
}, u = (t, a = 0) => {
  const r = Number(t);
  return t === "" || t == null || !Number.isFinite(r) ? a : r;
}, m = (t, a = !1) => t == null || t === "" ? a : t === !0 || t === "true" || t === 1 || t === "1", rt = (t) => Array.isArray(t) ? t : [], v = (t) => {
  const a = typeof t == "object" && t ? t.amount : t, r = Number(a);
  return Number.isFinite(r) ? r : 0;
}, et = (t) => {
  if (!t) return null;
  const a = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(a) && a > Date.now() ? a : null;
};
function J(t) {
  var h, g, o, l, p, C, A, q, R;
  const a = v(t == null ? void 0 : t.sale_price), r = v((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), e = a && a < r ? a : v(t == null ? void 0 : t.price) || r, i = Math.max(v(t == null ? void 0 : t.regular_price), v(t == null ? void 0 : t.price), e), s = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((M) => String((M == null ? void 0 : M.url) ?? M ?? "")).filter(Boolean), n = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((h = t == null ? void 0 : t.image) == null ? void 0 : h.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? s[0] ?? ""),
    images: s,
    price: e,
    regular: i,
    discount: i > e ? Math.round((1 - e / i) * 100) : 0,
    rating: v(((g = t == null ? void 0 : t.rating) == null ? void 0 : g.stars) ?? ((o = t == null ? void 0 : t.rating) == null ? void 0 : o.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: v((l = t == null ? void 0 : t.rating) == null ? void 0 : l.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : v(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: n == null || n === "" || !Number.isFinite(Number(n)) ? null : Number(n),
    endsAt: et((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((p = t == null ? void 0 : t.category) == null ? void 0 : p.name) ?? ((A = (C = t == null ? void 0 : t.categories) == null ? void 0 : C[0]) == null ? void 0 : A.name) ?? ""),
    brand: String(((q = t == null ? void 0 : t.brand) == null ? void 0 : q.name) ?? ""),
    promo: String(((R = t == null ? void 0 : t.promotion) == null ? void 0 : R.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const j = (t) => (Array.isArray(t) ? t : []).map((a) => Number(typeof a == "object" && a ? a.value : a)).filter((a) => Number.isFinite(a) && a > 0), w = /* @__PURE__ */ new Map();
async function it(t) {
  var e, i, s;
  const a = (e = b()) == null ? void 0 : e.product;
  if (!a) return null;
  const r = a.getDetails ? a.getDetails.bind(a) : (s = (i = a.api) == null ? void 0 : i.getDetails) == null ? void 0 : s.bind(a.api);
  if (!r) return null;
  try {
    const n = await r(t, ["images", "sold_quantity", "category"]), h = J((n == null ? void 0 : n.data) ?? n);
    return h.name ? h : null;
  } catch {
    return null;
  }
}
async function U(t) {
  await D();
  const a = "ids:" + t.join(",");
  return w.has(a) || w.set(a, Promise.all(t.map(it)).then((r) => r.filter((e) => !!e))), w.get(a);
}
async function B(t, a = [], r = 12) {
  await D();
  const e = `src:${t}:${a.join(",")}:${r}`;
  return w.has(e) || w.set(e, (async () => {
    var n, h, g, o;
    const i = (n = b()) == null ? void 0 : n.product, s = i != null && i.fetch ? i.fetch.bind(i) : (g = (h = i == null ? void 0 : i.api) == null ? void 0 : h.fetch) == null ? void 0 : g.bind(i.api);
    if (!s) return [];
    try {
      const l = { source: t, per_page: r };
      a.length && (l.source_value = a);
      const p = await s(l);
      return (Array.isArray(p == null ? void 0 : p.data) ? p.data : Array.isArray(p) ? p : ((o = p == null ? void 0 : p.data) == null ? void 0 : o.products) ?? []).map(J).filter((A) => A.name).slice(0, r);
    } catch {
      return [];
    }
  })()), w.get(e);
}
async function nt(t, a = "best_selling", r = 12) {
  const e = j(t);
  if (e.length) return { items: (await U(e)).slice(0, r), auto: !1 };
  let i = await B(a, [], r);
  return !i.length && a !== "latest" && (i = await B("latest", [], r)), { items: i, auto: !0 };
}
const y = (t) => {
  var a, r;
  try {
    const e = (r = (a = b()) == null ? void 0 : a.money) == null ? void 0 : r.call(a, t);
    if (e) return String(e);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${x("ر.س", "SAR")}`;
};
async function Y(t, a = 1, r) {
  var e, i, s;
  await D();
  try {
    return await ((s = (i = (e = b()) == null ? void 0 : e.cart) == null ? void 0 : i.addItem) == null ? void 0 : s.call(i, r ? { id: t, quantity: a, notes: r } : { id: t, quantity: a })), !0;
  } catch {
    return !1;
  }
}
async function ot(t) {
  var a, r, e;
  if (!t) return !1;
  try {
    return await ((e = (r = (a = b()) == null ? void 0 : a.cart) == null ? void 0 : r.addCoupon) == null ? void 0 : e.call(r, t)), !0;
  } catch {
    return !1;
  }
}
function K(t, a = !0) {
  var r, e, i;
  try {
    (i = a ? (r = b()) == null ? void 0 : r.success : (e = b()) == null ? void 0 : e.error) == null || i(t);
  } catch {
  }
}
const st = (t, a) => {
  var r, e, i;
  try {
    (i = (e = (r = b()) == null ? void 0 : r.event) == null ? void 0 : e.on) == null || i.call(e, t, a);
  } catch {
  }
}, z = "tw_smart_mem_v1", F = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function X() {
  try {
    return { ...F(), ...JSON.parse(localStorage.getItem(z) || "{}") };
  } catch {
    return F();
  }
}
function ct(t) {
  try {
    localStorage.setItem(z, JSON.stringify(t));
  } catch {
  }
}
function G(t) {
  const a = X();
  return t(a), ct(a), a;
}
function lt() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(z), sessionStorage.setItem(z, "1");
  } catch {
  }
  return t ? G((a) => {
    a.visits += 1, a.last = Date.now();
  }) : X();
}
const S = (t, a = 1) => G((r) => {
  r.seen[t.id] = (r.seen[t.id] || 0) + a, r.prices = [...r.prices.slice(-29), t.price], t.category && (r.tags[t.category] = (r.tags[t.category] || 0) + a);
});
let L = !1;
function dt() {
  L || (L = !0, st("cart::item.added", (t) => {
    var r;
    const a = Number(((r = t == null ? void 0 : t.data) == null ? void 0 : r.product_id) ?? 0);
    a && G((e) => {
      e.carted.includes(a) || (e.carted = [...e.carted.slice(-40), a]);
    });
  }));
}
const ht = () => {
  const t = innerWidth, a = navigator.userAgent;
  return /iPad|Tablet/i.test(a) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(a) || t < 700 ? "mobile" : "desktop";
}, gt = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var pt = Object.defineProperty, ut = (t, a, r, e) => {
  for (var i = void 0, s = t.length - 1, n; s >= 0; s--)
    (n = t[s]) && (i = n(a, r, i) || i);
  return i && pt(a, r, i), i;
};
const ft = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, O = /* @__PURE__ */ new Set();
function bt(t) {
  const a = ft[t];
  if (!a || O.has(a)) return a;
  O.add(a);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(a)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), a;
}
const mt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, xt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], E = class E extends Z {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), dt(), lt();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((a) => {
      var r;
      a.some((e) => e.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var a;
    super.disconnectedCallback(), (a = this.io) == null || a.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const a = this.c, r = ht();
    return !!(m(a.s_hide_mobile) && r === "mobile" || m(a.s_hide_desktop) && r !== "mobile");
  }
  vars(a = "") {
    const r = this.c, e = [], i = (n, h) => {
      h !== "" && h != null && e.push(`${n}:${h}`);
    };
    m(r.s_custom_colors) && (i("--a", r.s_accent || ""), i("--a2", r.s_accent2 || ""), i("--bgc", r.s_bg || ""), i("--fgc", r.s_text || ""), i("--cardc", r.s_card || "")), i("--r", `${u(r.s_radius, 22)}px`), i("--gap", `${u(r.s_gap, 18)}px`), i("--ts", `${u(r.s_title_size, 38)}px`), i("--fs", `${u(r.s_text_size, 16)}px`), i("--pt", `${u(r.s_pad_top, 56)}px`), i("--pb", `${u(r.s_pad_bottom, 56)}px`), i("--maxw", mt[f(r.s_width, "normal")] ?? "1240px"), i("--sh", xt[Math.max(0, Math.min(5, u(r.s_shadow, 2)))]), i("--ms", `${u(r.s_anim_ms, 700)}ms`), i("--ov", String(u(r.s_overlay, 45) / 100)), r.s_bg_image && i("--bgimg", `url("${String(r.s_bg_image)}")`);
    const s = bt(f(r.s_font, "inherit"));
    return s && i("font-family", `'${s}', inherit`), e.join(";") + (a ? ";" + a : "");
  }
  cls() {
    const a = this.c;
    return [
      "sec",
      `th-${f(a.s_theme, "auto")}`,
      `al-${f(a.s_align, "start")}`,
      `an-${f(a.s_anim, "rise")}`,
      `pt-${f(a.s_pattern, "none")}`,
      `bs-${f(a.s_btn_style, "pill")}`,
      m(a.s_border) ? "bordered" : "",
      m(a.s_stagger, !0) ? "stagger" : "",
      a.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(a, r = {}, e = "", i = "", s = !0) {
    if (this.hiddenNow()) return N;
    const n = this.c, h = k(n.eyebrow, r.eyebrow ?? ""), g = k(n.title, r.title ?? ""), o = k(n.subtitle, r.sub ?? ""), l = s && m(n.s_show_head, !0) && (h || g || o);
    return d`<section class="${this.cls()} ${e}" style=${this.vars(i)} id=${String(n.s_anchor || "") || N}>
      <div class="wrap">${l ? d`<header class="head">${h ? d`<span class="eyebrow">${h}</span>` : ""}${g ? d`<h2 class="title">${g}</h2>` : ""}${o ? d`<p class="sub">${o}</p>` : ""}</header>` : ""}
      ${a}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(a) {
    const r = a.filter(Boolean);
    return !r.length || !gt() || !m(this.c.s_hints, !0) ? "" : d`<aside class="hints" role="note"><b>💡 ${x("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((e) => d`<li>${e}</li>`)}</ul></aside>`;
  }
  card(a, r = {}) {
    var e;
    return d`<article class="pc ${a.available ? "" : "oos"}">
      <a class="ph" href=${a.url} @click=${() => S(a)}><img src=${a.image} alt=${a.name} loading="lazy" />${(e = r.badges) != null && e.length ? d`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${a.url} @click=${() => S(a)}>${a.name}</a>
        <div class="pr"><b>${y(a.price)}</b>${a.regular > a.price ? d`<s>${y(a.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && a.rating > 0 ? d`<div class="rt">★ ${a.rating.toFixed(1)}${a.ratingCount ? d` <small>(${a.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? d`<button class="btn sm" ?disabled=${!a.available} @click=${() => this.add(a)}>${a.available ? x("أضف للسلة", "Add to cart") : x("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(a, r = 1, e) {
    S(a, 3), await Y(a.id, r, e) ? K(x("تمت الإضافة للسلة", "Added to cart")) : location.href = a.url;
  }
};
E.base = T`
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
let _ = E;
ut([
  tt({ type: Object })
], _.prototype, "config");
async function vt(t, a = "") {
  let r = 0;
  for (const { p: e, q: i } of t) e.available && await Y(e.id, i ?? 1) && r++;
  return a && await ot(a), K(r ? x(`أضفنا ${r} منتج للسلة${a ? " وطبّقنا الكود" : ""}`, `Added ${r} items${a ? " and applied the code" : ""}`) : x("تعذّرت الإضافة", "Could not add"), !!r), r;
}
const P = {
  truck: c`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: c`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: c`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: c`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: c`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: c`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: c`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: c`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: c`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: c`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: c`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: c`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: c`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: c`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: c`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: c`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: c`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: c`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: c`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: c`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: c`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: c`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: c`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: c`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: c`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: c`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: c`<path d="M12 5v14M5 12h14"/>`,
  close: c`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: c`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: c`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function H(t, a = 24) {
  const r = f(t, "check"), e = P[r] ?? P.check;
  return d`<svg class="ic-svg" width=${a} height=${a} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;
}
var yt = Object.defineProperty, Q = (t, a, r, e) => {
  for (var i = void 0, s = t.length - 1, n; s >= 0; s--)
    (n = t[s]) && (i = n(a, r, i) || i);
  return i && yt(a, r, i), i;
};
const I = class I extends _ {
  constructor() {
    super(...arguments), this.spots = [], this.act = -1, this.seq = 0;
  }
  willUpdate(a) {
    if (!a.has("config")) return;
    const r = ++this.seq, e = rt(this.c.spots);
    (async () => {
      const i = await U(e.flatMap((g) => j(g.product))), s = (await nt([], f(this.c.auto_source, "best_selling"), e.length + 2)).items;
      let n = 0;
      const h = e.map((g) => {
        const o = j(g.product)[0];
        let l = o ? i.find((p) => p.id === o) ?? null : null;
        return l || (l = s[n++] ?? null), { x: u(g.x, 50), y: u(g.y, 50), p: l, label: k(g.label) };
      });
      r === this.seq && (this.spots = h);
    })();
  }
  render() {
    var h, g;
    const a = this.c, r = this.spots.filter((o) => o.p), e = String(innerWidth < 760 && a.image_m || a.image || ((g = (h = r[0]) == null ? void 0 : h.p) == null ? void 0 : g.image) || "");
    if (!e) return this.hints([x("أضف صورة الإطلالة.", "Add the look image.")]) || N;
    const i = r.reduce((o, l) => {
      var p;
      return o + (((p = l.p) == null ? void 0 : p.price) ?? 0);
    }, 0), s = f(a.dot, "pulse"), n = this.act >= 0 ? r[this.act] : null;
    return this.shell(d`<div class=${`ly-${f(a.layout, "side")} d-${s}`}><div class="g">
      <div class="pic" style=${`--ratio:${u(a.ratio, 70)}`} @mouseleave=${() => this.act = -1}><img src=${e} alt="" loading="lazy" />
        ${r.map((o, l) => d`<button class="dot ${this.act === l ? "on" : ""}" style=${`left:${o.x}%;top:${o.y}%`} aria-label=${o.label || o.p.name} @mouseenter=${() => this.act = l} @click=${() => this.act = this.act === l ? -1 : l}>${s === "number" ? l + 1 : s === "plus" ? H("plus", 16) : ""}</button>`)}
        ${n != null && n.p ? d`<a class="tip" href=${n.p.url} style=${`left:${Math.min(80, Math.max(20, n.x))}%;top:${Math.max(28, n.y)}%`}><img src=${n.p.image} alt="" /><div><b>${n.label || n.p.name}</b><span>${y(n.p.price)}</span></div></a>` : ""}</div>
      ${m(a.list, !0) && r.length ? d`<div class="side">${r.map((o, l) => d`<div class="row ${this.act === l ? "on" : ""}" @mouseenter=${() => this.act = l}><span class="n">${l + 1}</span><img src=${o.p.image} alt="" loading="lazy" />
          <div><a href=${o.p.url}>${o.label || o.p.name}</a><div class="pr"><b>${y(o.p.price)}</b>${o.p.regular > o.p.price ? d`<s>${y(o.p.regular)}</s>` : ""}</div></div>
          <button class="btn sm" ?disabled=${!o.p.available} @click=${() => this.add(o.p)}>${H("plus", 16)}</button></div>`)}
        ${m(a.add_all, !0) ? d`<div class="tot">${m(a.total, !0) ? d`<span>${x("مجموع الإطلالة", "Look total")}: ${y(i)}</span>` : d`<span></span>`}<button class="btn" @click=${() => vt(r.filter((o) => o.p.available).map((o) => ({ p: o.p })), "")}>${x("أضف الإطلالة كاملة", "Add the whole look")}</button></div>` : ""}</div>` : ""}
    </div></div>`);
  }
};
I.styles = [_.base, T`
    .g { display: grid; grid-template-columns: 1.5fr 1fr; gap: var(--gap); align-items: start; } .ly-full .g { grid-template-columns: 1fr; }
    @media (max-width: 860px) { .g { grid-template-columns: 1fr; } }
    .pic { position: relative; border-radius: var(--r); overflow: hidden; box-shadow: var(--sh); aspect-ratio: 100 / var(--ratio); background: #8881; }
    .pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .dot { all: unset; cursor: pointer; position: absolute; transform: translate(-50%, -50%); width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: #111; font-weight: 800; font-size: 14px; box-shadow: 0 6px 16px -4px #0007; transition: transform .25s; }
    .dot:hover, .dot.on { transform: translate(-50%, -50%) scale(1.15); background: var(--A); color: #fff; }
    .d-pulse .dot::after { content: ''; position: absolute; inset: -6px; border-radius: 50%; border: 2px solid #fff; animation: pu 1.8s ease-out infinite; } @keyframes pu { to { transform: scale(1.7); opacity: 0; } }
    .tip { position: absolute; transform: translate(-50%, calc(-100% - 26px)); background: #fff; color: #111; border-radius: 14px; padding: 8px; display: flex; gap: 10px; align-items: center; box-shadow: 0 18px 40px -14px #0008; width: max-content; max-width: 260px; z-index: 2; text-decoration: none; }
    .tip img { width: 48px; height: 48px; border-radius: 10px; object-fit: cover; } .tip b { display: block; font-size: 13px; line-height: 1.4; } .tip span { color: var(--A); font-weight: 800; font-size: 13px; }
    .side { display: grid; gap: 10px; }
    .row { display: grid; grid-template-columns: 30px 64px 1fr auto; gap: 12px; align-items: center; padding: 10px; border-radius: calc(var(--r) * .7); background: var(--CARD); box-shadow: var(--sh); border: 1.5px solid transparent; transition: border-color .25s; }
    .row.on { border-color: var(--A); } .row .n { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--A) 14%, transparent); color: var(--A); font-weight: 800; font-size: 13px; }
    .row img { width: 64px; height: 64px; border-radius: 12px; object-fit: cover; } .row a { color: inherit; text-decoration: none; font-weight: 700; font-size: 14px; line-height: 1.5; }
    .row .pr { font-size: 14px; } .tot { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 16px; border-radius: calc(var(--r) * .7); background: color-mix(in srgb, var(--A) 9%, var(--CARD)); font-weight: 800; flex-wrap: wrap; }
  `];
let $ = I;
Q([
  W()
], $.prototype, "spots");
Q([
  W()
], $.prototype, "act");
typeof $ < "u" && $.registerSallaComponent("salla-mirah-lookbook");
export {
  $ as default
};
