import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, t, money, smart, type Prod } from '../../shared/salla';
import { addAll } from '../../shared/bundle';
import { icon } from '../../shared/icons';

/** Complete the look: the look image next to its pieces (merchant picks or automatic from the store), tick the ones you want, live total, add the selection in one tap. */
export default class MirahShopLook extends Smart {
  @state() private prods: Prod[] = [];
  @state() private sel = new Set<number>();
  @state() private loaded = false;
  @state() private busy = false;
  static styles = [Smart.base, css`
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
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return;
    smart(this.c.products, opt(this.c.auto_source, 'best_selling'), num(this.c.limit, 4)).then((r) => { this.prods = r.items.filter((p) => p.available); this.sel = new Set(bool(this.c.preselect, true) ? this.prods.map((p) => p.id) : []); this.loaded = true; });
  }
  private tog(id: number) { const s = new Set(this.sel); s.has(id) ? s.delete(id) : s.add(id); this.sel = s; }
  render() {
    const c = this.c; const ps = this.prods; const img = String(c.image || ps[0]?.image || '');
    if (!this.loaded) return this.shell(html`<div class="g"><div class="pic skel"></div><div class="ls">${[1, 2, 3].map(() => html`<div class="row skel" style="height:98px"></div>`)}</div></div>`);
    if (!ps.length) return this.hints([t('لا توجد منتجات متاحة: اختر منتجات للإطلالة أو غيّر المصدر التلقائي.', 'No products available: pick products or change the automatic source.')]) || nothing;
    const chosen = ps.filter((p) => this.sel.has(p.id)); const total = chosen.reduce((a, p) => a + p.price, 0);
    return this.shell(html`<div class=${`${opt(c.layout, 'side')} ${bool(c.sticky_image, true) ? 'stick' : ''}`}><div class="g">
      ${img ? html`<div class="pic"><img src=${img} alt="" loading="lazy" /></div>` : ''}
      <div><div class="ls">${ps.map((p) => { const on = this.sel.has(p.id); return html`<div class="row ${on ? 'on' : 'off'}" role="checkbox" aria-checked=${on} tabindex="0" @click=${(e: Event) => (e.target as HTMLElement).closest('a') ? null : this.tog(p.id)} @keydown=${(e: KeyboardEvent) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), this.tog(p.id))}>
          <span class="ck">${on ? icon('check', 14) : ''}</span><img src=${p.image} alt="" loading="lazy" /><div><a href=${p.url}>${p.name}</a><b>${money(p.price)}</b>${p.regular > p.price ? html` <s>${money(p.regular)}</s>` : ''}</div></div>`; })}</div>
        <div class="ft"><div>${t('المختار', 'Selected')} (${chosen.length}): <b>${money(total)}</b></div><button class="btn" ?disabled=${!chosen.length || this.busy} @click=${async () => { this.busy = true; await addAll(chosen.map((p) => ({ p })), ''); this.busy = false; }}>${L(c.button, t('أضف المختار للسلة', 'Add selected to cart'))}</button></div>
        ${L(c.note) ? html`<p class="note">${icon('check', 14)} ${L(c.note)}</p>` : ''}</div>
    </div></div>`);
  }
}
