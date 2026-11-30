import { LitElement as j, nothing as _, html as n, css as G } from "lit";
import { property as D, state as I } from "lit/decorators.js";
const u = () => window.salla ?? window.Salla, F = async () => {
  var r, t;
  try {
    await ((t = (r = u()) == null ? void 0 : r.onReady) == null ? void 0 : t.call(r));
  } catch {
  }
}, E = () => {
  var r, t, e, i, a;
  try {
    const o = ((t = (r = u()) == null ? void 0 : r.lang) == null ? void 0 : t.locale) ?? ((a = (i = (e = u()) == null ? void 0 : e.config) == null ? void 0 : i.get) == null ? void 0 : a.call(i, "user.language_code"));
    if (typeof o == "string" && o) return o.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, O = () => E() === "en", f = (r, t) => O() ? t : r, l = (r, t = "") => {
  if (r == null) return t;
  if (typeof r == "string") {
    const e = r.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return l(JSON.parse(e), t);
      } catch {
      }
    return e || t;
  }
  if (typeof r == "number" || typeof r == "boolean") return String(r);
  if (typeof r == "object") {
    const e = r, i = e[E()] ?? e.ar ?? e.en ?? Object.values(e).find((a) => typeof a == "string" && a);
    return typeof i == "string" && i.trim() ? i : t;
  }
  return t;
}, p = (r, t = "") => {
  const e = Array.isArray(r) ? r[0] : r, i = typeof e == "object" && e ? e.value : e;
  return i == null || i === "" ? t : String(i);
}, c = (r, t = 0) => {
  const e = Number(r);
  return r === "" || r == null || !Number.isFinite(e) ? t : e;
}, g = (r, t = !1) => r == null || r === "" ? t : r === !0 || r === "true" || r === 1 || r === "1", L = (r) => Array.isArray(r) ? r : [], A = (r) => {
  var t, e;
  try {
    const i = (e = (t = u()) == null ? void 0 : t.money) == null ? void 0 : e.call(t, r);
    if (i) return String(i);
  } catch {
  }
  return `${Math.round(r * 100) / 100} ${f("ر.س", "SAR")}`;
};
async function P(r, t = 1, e) {
  var i, a, o;
  await F();
  try {
    return await ((o = (a = (i = u()) == null ? void 0 : i.cart) == null ? void 0 : a.addItem) == null ? void 0 : o.call(a, e ? { id: r, quantity: t, notes: e } : { id: r, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function M(r, t = !0) {
  var e, i, a;
  try {
    (a = t ? (e = u()) == null ? void 0 : e.success : (i = u()) == null ? void 0 : i.error) == null || a(r);
  } catch {
  }
}
const T = (r, t) => {
  var e, i, a;
  try {
    (a = (i = (e = u()) == null ? void 0 : e.event) == null ? void 0 : i.on) == null || a.call(i, r, t);
  } catch {
  }
}, x = "tw_smart_mem_v1", C = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function N() {
  try {
    return { ...C(), ...JSON.parse(localStorage.getItem(x) || "{}") };
  } catch {
    return C();
  }
}
function W(r) {
  try {
    localStorage.setItem(x, JSON.stringify(r));
  } catch {
  }
}
function y(r) {
  const t = N();
  return r(t), W(t), t;
}
function Y() {
  let r = !1;
  try {
    r = !sessionStorage.getItem(x), sessionStorage.setItem(x, "1");
  } catch {
  }
  return r ? y((t) => {
    t.visits += 1, t.last = Date.now();
  }) : N();
}
const w = (r, t = 1) => y((e) => {
  e.seen[r.id] = (e.seen[r.id] || 0) + t, e.prices = [...e.prices.slice(-29), r.price], r.category && (e.tags[r.category] = (e.tags[r.category] || 0) + t);
});
let z = !1;
function q() {
  z || (z = !0, T("cart::item.added", (r) => {
    var e;
    const t = Number(((e = r == null ? void 0 : r.data) == null ? void 0 : e.product_id) ?? 0);
    t && y((i) => {
      i.carted.includes(t) || (i.carted = [...i.carted.slice(-40), t]);
    });
  }));
}
const J = () => {
  const r = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || r >= 700 && r < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || r < 700 ? "mobile" : "desktop";
}, U = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var K = Object.defineProperty, X = (r, t, e, i) => {
  for (var a = void 0, o = r.length - 1, s; o >= 0; o--)
    (s = r[o]) && (a = s(t, e, a) || a);
  return a && K(t, e, a), a;
};
const H = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, S = /* @__PURE__ */ new Set();
function Q(r) {
  const t = H[r];
  if (!t || S.has(t)) return t;
  S.add(t);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), t;
}
const Z = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, V = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], $ = class $ extends j {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), q(), Y();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var e;
      t.some((i) => i.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, e = J();
    return !!(g(t.s_hide_mobile) && e === "mobile" || g(t.s_hide_desktop) && e !== "mobile");
  }
  vars(t = "") {
    const e = this.c, i = [], a = (s, d) => {
      d !== "" && d != null && i.push(`${s}:${d}`);
    };
    g(e.s_custom_colors) && (a("--a", e.s_accent || ""), a("--a2", e.s_accent2 || ""), a("--bgc", e.s_bg || ""), a("--fgc", e.s_text || ""), a("--cardc", e.s_card || "")), a("--r", `${c(e.s_radius, 22)}px`), a("--gap", `${c(e.s_gap, 18)}px`), a("--ts", `${c(e.s_title_size, 38)}px`), a("--fs", `${c(e.s_text_size, 16)}px`), a("--pt", `${c(e.s_pad_top, 56)}px`), a("--pb", `${c(e.s_pad_bottom, 56)}px`), a("--maxw", Z[p(e.s_width, "normal")] ?? "1240px"), a("--sh", V[Math.max(0, Math.min(5, c(e.s_shadow, 2)))]), a("--ms", `${c(e.s_anim_ms, 700)}ms`), a("--ov", String(c(e.s_overlay, 45) / 100)), e.s_bg_image && a("--bgimg", `url("${String(e.s_bg_image)}")`);
    const o = Q(p(e.s_font, "inherit"));
    return o && a("font-family", `'${o}', inherit`), i.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${p(t.s_theme, "auto")}`,
      `al-${p(t.s_align, "start")}`,
      `an-${p(t.s_anim, "rise")}`,
      `pt-${p(t.s_pattern, "none")}`,
      `bs-${p(t.s_btn_style, "pill")}`,
      g(t.s_border) ? "bordered" : "",
      g(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, e = {}, i = "", a = "", o = !0) {
    if (this.hiddenNow()) return _;
    const s = this.c, d = l(s.eyebrow, e.eyebrow ?? ""), h = l(s.title, e.title ?? ""), v = l(s.subtitle, e.sub ?? ""), R = o && g(s.s_show_head, !0) && (d || h || v);
    return n`<section class="${this.cls()} ${i}" style=${this.vars(a)} id=${String(s.s_anchor || "") || _}>
      <div class="wrap">${R ? n`<header class="head">${d ? n`<span class="eyebrow">${d}</span>` : ""}${h ? n`<h2 class="title">${h}</h2>` : ""}${v ? n`<p class="sub">${v}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const e = t.filter(Boolean);
    return !e.length || !U() || !g(this.c.s_hints, !0) ? "" : n`<aside class="hints" role="note"><b>💡 ${f("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((i) => n`<li>${i}</li>`)}</ul></aside>`;
  }
  card(t, e = {}) {
    var i;
    return n`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => w(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(i = e.badges) != null && i.length ? n`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => w(t)}>${t.name}</a>
        <div class="pr"><b>${A(t.price)}</b>${t.regular > t.price ? n`<s>${A(t.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && t.rating > 0 ? n`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? n` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? n`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? f("أضف للسلة", "Add to cart") : f("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, e = 1, i) {
    w(t, 3), await P(t.id, e, i) ? M(f("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
$.base = G`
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
let m = $;
X([
  D({ type: Object })
], m.prototype, "config");
var tt = Object.defineProperty, B = (r, t, e, i) => {
  for (var a = void 0, o = r.length - 1, s; o >= 0; o--)
    (s = r[o]) && (a = s(t, e, a) || a);
  return a && tt(t, e, a), a;
};
const et = (r) => {
  var t;
  return ((t = r.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)) == null ? void 0 : t[1]) ?? "";
}, k = class k extends m {
  constructor() {
    super(...arguments), this.i = 0, this.muted = !0;
  }
  imgs() {
    return [String(this.c.poster || ""), ...L(this.c.slides).map((t) => String(t.image || ""))].filter(Boolean);
  }
  willUpdate(t) {
    t.has("config") && (clearInterval(this.timer), this.i = 0, !this.c.video && this.imgs().length > 1 && (this.timer = window.setInterval(() => this.i = (this.i + 1) % this.imgs().length, c(this.c.slide_seconds, 6) * 1e3)));
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this.timer);
  }
  render() {
    const t = this.c, e = String(t.video || ""), i = et(e), a = this.imgs(), o = c(t.slide_seconds, 6) + 2, s = i ? n`<iframe src=${`https://www.youtube-nocookie.com/embed/${i}?autoplay=1&mute=${this.muted ? 1 : 0}&loop=1&playlist=${i}&controls=0&playsinline=1&modestbranding=1`} allow="autoplay; encrypted-media" title=""></iframe>` : e ? n`<video src=${e} poster=${String(t.poster || "")} autoplay ?muted=${this.muted} .muted=${this.muted} loop playsinline></video>` : a.map((d, h) => n`<img class="sl ${h === this.i ? "on" : ""}" src=${d} alt="" style=${`--sd:${o}s`} loading=${h ? "lazy" : "eager"} />`);
    return this.shell(n`<div class=${`al-${p(t.align, "start")}`}><div class="v" style=${`--h:${c(t.height, 85)}vh;--ov:${c(t.overlay, 45) / 100}`}>${s}
      <div class="in">${l(t.eyebrow) ? n`<span class="eb">${l(t.eyebrow)}</span>` : ""}<h1>${l(t.title, f("أناقة تتحرك معك", "Style in motion"))}</h1>${l(t.subtitle) ? n`<p>${l(t.subtitle)}</p>` : ""}
        <div class="cta"><a class="btn" href=${String(t.link || "/")}>${l(t.button, f("اكتشف الآن", "Discover"))}</a>${l(t.button2) ? n`<a class="btn ghost" href=${String(t.link2 || "/")}>${l(t.button2)}</a>` : ""}</div></div>
      ${e && g(t.sound_toggle, !0) ? n`<button class="snd" aria-label=${f("الصوت", "Sound")} @click=${() => this.muted = !this.muted}>${this.muted ? "🔇" : "🔊"}</button>` : ""}
      ${!e && a.length > 1 ? n`<div class="dots">${a.map((d, h) => n`<i class=${h === this.i ? "on" : ""}></i>`)}</div>` : ""}
      ${g(t.scroll_cue, !0) ? n`<span class="cue" aria-hidden="true"></span>` : ""}
      </div></div>`, {}, p(t.s_width, "normal") === "full" ? "full" : "", "", !1);
  }
};
k.styles = [m.base, G`
    .v { position: relative; min-height: var(--h); display: grid; align-items: end; overflow: hidden; color: #fff; border-radius: var(--r); isolation: isolate; background: #111; }
    .full .v { border-radius: 0; }
    .v video, .v iframe, .v .sl { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; z-index: -2; }
    .v iframe { width: 177.8vh; min-width: 100%; height: 56.25vw; min-height: 100%; left: 50%; top: 50%; transform: translate(-50%, -50%); pointer-events: none; }
    .sl { opacity: 0; transition: opacity 1.6s ease; } .sl.on { opacity: 1; animation: kb var(--sd) linear both; } @keyframes kb { from { transform: scale(1.02); } to { transform: scale(1.14) translate(-1.5%, -1%); } }
    .v::after { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(0deg, rgba(0,0,0,var(--ov)) 0, rgba(0,0,0,calc(var(--ov) * .35)) 55%, transparent); }
    .in { padding: clamp(28px, 6vw, 80px); max-width: 720px; } .al-center .in { margin-inline: auto; text-align: center; } .al-center .cta { justify-content: center; } .al-end .in { margin-inline-start: auto; }
    .eb { display: inline-block; padding: 6px 14px; border-radius: 999px; background: #ffffff26; backdrop-filter: blur(8px); font-size: 13px; font-weight: 700; letter-spacing: .08em; }
    h1 { margin: 14px 0 12px; font-size: clamp(34px, 6vw, 76px); line-height: 1.1; font-weight: 800; text-shadow: 0 10px 40px #0006; } p { margin: 0 0 24px; font-size: clamp(15px, 1.8vw, 19px); opacity: .9; line-height: 1.8; }
    .cta { display: flex; gap: 12px; flex-wrap: wrap; } .cta .btn { background: #fff; color: #111; } .cta .ghost { background: transparent; color: #fff; border-color: #fffa; }
    .snd { all: unset; cursor: pointer; position: absolute; top: 18px; inset-inline-end: 18px; width: 42px; height: 42px; border-radius: 50%; background: #0006; display: grid; place-items: center; font-size: 18px; }
    .dots { position: absolute; bottom: 18px; inset-inline-end: 22px; display: flex; gap: 6px; } .dots i { width: 22px; height: 3px; border-radius: 3px; background: #fff6; } .dots i.on { background: #fff; }
    .cue { position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); width: 24px; height: 38px; border: 2px solid #fffa; border-radius: 14px; }
    .cue::after { content: ''; position: absolute; left: 50%; top: 7px; width: 4px; height: 8px; margin-left: -2px; border-radius: 2px; background: #fff; animation: cu 1.6s infinite; } @media (max-width: 760px) { .cue { display: none; } .in { padding-bottom: 44px; } }
    @keyframes cu { to { transform: translateY(12px); opacity: 0; } }
  `];
let b = k;
B([
  I()
], b.prototype, "i");
B([
  I()
], b.prototype, "muted");
typeof b < "u" && b.registerSallaComponent("salla-mirah-video-hero");
export {
  b as default
};
