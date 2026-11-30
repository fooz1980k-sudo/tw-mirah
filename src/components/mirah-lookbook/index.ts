import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, money, ids, byIds, smart, type Prod } from '../../shared/salla';
import { addAll } from '../../shared/bundle';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
interface S { x: number; y: number; p: Prod | null; label: string }
/** Shoppable image: numbered or pulsing hotspots tied to products (merchant picks or automatic from the store), a synced list with prices, per-item add and «add the whole look». */
export default class MirahLookbook extends Smart {
  @state() private spots: S[] = [];
  @state() private act = -1;
  private seq = 0;
  static styles = [Smart.base, css`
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
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return; const n = ++this.seq; const raw = list<R>(this.c.spots);
    (async () => {
      const picked = await byIds(raw.flatMap((s) => ids(s.product))); const auto = (await smart([], opt(this.c.auto_source, 'best_selling'), raw.length + 2)).items; let k = 0;
      const sp = raw.map((s) => { const id = ids(s.product)[0]; let p = id ? picked.find((x) => x.id === id) ?? null : null; if (!p) p = auto[k++] ?? null; return { x: num(s.x, 50), y: num(s.y, 50), p, label: L(s.label) }; });
      if (n === this.seq) this.spots = sp;
    })();
  }
  render() {
    const c = this.c; const sp = this.spots.filter((s) => s.p); const img = String((innerWidth < 760 && c.image_m) || c.image || sp[0]?.p?.image || '');
    if (!img) return this.hints([t('أضف صورة الإطلالة.', 'Add the look image.')]) || nothing;
    const total = sp.reduce((a, s) => a + (s.p?.price ?? 0), 0); const dot = opt(c.dot, 'pulse'); const a = this.act >= 0 ? sp[this.act] : null;
    return this.shell(html`<div class=${`ly-${opt(c.layout, 'side')} d-${dot}`}><div class="g">
      <div class="pic" style=${`--ratio:${num(c.ratio, 70)}`} @mouseleave=${() => (this.act = -1)}><img src=${img} alt="" loading="lazy" />
        ${sp.map((s, i) => html`<button class="dot ${this.act === i ? 'on' : ''}" style=${`left:${s.x}%;top:${s.y}%`} aria-label=${s.label || s.p!.name} @mouseenter=${() => (this.act = i)} @click=${() => (this.act = this.act === i ? -1 : i)}>${dot === 'number' ? i + 1 : dot === 'plus' ? icon('plus', 16) : ''}</button>`)}
        ${a?.p ? html`<a class="tip" href=${a.p.url} style=${`left:${Math.min(80, Math.max(20, a.x))}%;top:${Math.max(28, a.y)}%`}><img src=${a.p.image} alt="" /><div><b>${a.label || a.p.name}</b><span>${money(a.p.price)}</span></div></a>` : ''}</div>
      ${bool(c.list, true) && sp.length ? html`<div class="side">${sp.map((s, i) => html`<div class="row ${this.act === i ? 'on' : ''}" @mouseenter=${() => (this.act = i)}><span class="n">${i + 1}</span><img src=${s.p!.image} alt="" loading="lazy" />
          <div><a href=${s.p!.url}>${s.label || s.p!.name}</a><div class="pr"><b>${money(s.p!.price)}</b>${s.p!.regular > s.p!.price ? html`<s>${money(s.p!.regular)}</s>` : ''}</div></div>
          <button class="btn sm" ?disabled=${!s.p!.available} @click=${() => this.add(s.p!)}>${icon('plus', 16)}</button></div>`)}
        ${bool(c.add_all, true) ? html`<div class="tot">${bool(c.total, true) ? html`<span>${t('مجموع الإطلالة', 'Look total')}: ${money(total)}</span>` : html`<span></span>`}<button class="btn" @click=${() => addAll(sp.filter((s) => s.p!.available).map((s) => ({ p: s.p! })), '')}>${t('أضف الإطلالة كاملة', 'Add the whole look')}</button></div>` : ''}</div>` : ''}
    </div></div>`);
  }
}
