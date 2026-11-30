import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
interface G { image: string; caption: string; link: string }
/** Image gallery: masonry, even grid or swipe rail; full-screen lightbox with keyboard/swipe navigation; captions, hover zoom and an Instagram follow button. */
export default class MirahGallery extends Smart {
  @state() private open = -1;
  private sx = 0;
  static styles = [Smart.base, css`
    .ms { columns: var(--cols); column-gap: var(--gap); } .ms .it { break-inside: avoid; margin-bottom: var(--gap); }
    .gr { display: grid; grid-template-columns: repeat(var(--cols), 1fr); gap: var(--gap); } .gr .it img { aspect-ratio: 1; }
    .sl { display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - var(--gap) * (var(--cols) - 1)) / var(--cols)); gap: var(--gap); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; } .sl .it { scroll-snap-align: start; } .sl .it img { aspect-ratio: 4 / 5; }
    @media (max-width: 760px) { .ms { columns: var(--mcols); } .gr { grid-template-columns: repeat(var(--mcols), 1fr); } .sl { grid-auto-columns: 78%; } }
    .it { all: unset; position: relative; display: block; border-radius: var(--r); overflow: hidden; cursor: pointer; box-shadow: var(--sh); background: #8881; width: 100%; }
    .it img { width: 100%; display: block; object-fit: cover; transition: transform .6s ease; } .zoom .it:hover img { transform: scale(1.06); }
    .cap { position: absolute; inset: auto 0 0; padding: 26px 14px 12px; color: #fff; font-weight: 700; font-size: 14px; background: linear-gradient(transparent, #000b); }
    .fol { display: flex; justify-content: center; margin-top: calc(var(--gap) * 1.6); }
    .lb { position: fixed; inset: 0; z-index: 9999; background: #000e; display: grid; place-items: center; padding: 20px; animation: fi .25s ease; } @keyframes fi { from { opacity: 0; } }
    .lb img { max-width: min(1100px, 100%); max-height: 82vh; border-radius: 14px; object-fit: contain; } .lb p { color: #fff; text-align: center; margin: 12px 0 0; font-weight: 700; }
    .lb button { all: unset; cursor: pointer; position: absolute; width: 46px; height: 46px; border-radius: 50%; background: #ffffff1f; color: #fff; display: grid; place-items: center; }
    .x { top: 18px; inset-inline-end: 18px; } .pv { top: 50%; inset-inline-start: 18px; } .nx { top: 50%; inset-inline-end: 18px; } .nx svg { transform: scaleX(-1); } :host-context([dir='ltr']) .nx svg { transform: none; } :host-context([dir='ltr']) .pv svg { transform: scaleX(-1); }
    .ct { position: absolute; bottom: 18px; color: #fffa; font-size: 13px; }
  `];
  private items(): G[] { return list<R>(this.c.images).map((x) => ({ image: String(x.image || ''), caption: L(x.caption), link: String(x.link || '') })).filter((x) => x.image); }
  private go(d: number) { const n = this.items().length; this.open = (this.open + d + n) % n; }
  private key = (e: KeyboardEvent) => { if (this.open < 0) return; if (e.key === 'Escape') this.open = -1; const rtl = document.dir !== 'ltr'; if (e.key === 'ArrowLeft') this.go(rtl ? 1 : -1); if (e.key === 'ArrowRight') this.go(rtl ? -1 : 1); };
  connectedCallback() { super.connectedCallback(); addEventListener('keydown', this.key); }
  disconnectedCallback() { super.disconnectedCallback(); removeEventListener('keydown', this.key); }
  render() {
    const c = this.c; const it = this.items(); if (!it.length) return this.hints([t('أضف صوراً للمعرض.', 'Add gallery images.')]) || nothing;
    const lay = opt(c.layout, 'masonry'); const caps = bool(c.captions, true); const lb = bool(c.lightbox, true); const h = String(c.handle || '').replace(/^@/, '').trim(); const o = it[this.open];
    return this.shell(html`<div class=${`${lay === 'grid' ? 'gr' : lay === 'slider' ? 'sl' : 'ms'} ${bool(c.hover_zoom, true) ? 'zoom' : ''}`} style=${`--cols:${num(c.columns, 3)};--mcols:${num(c.mcolumns, 2)}`}>
        ${it.map((x, i) => x.link && !lb ? html`<a class="it" href=${x.link}><img src=${x.image} alt=${x.caption} loading="lazy" />${caps && x.caption ? html`<span class="cap">${x.caption}</span>` : ''}</a>`
          : html`<button class="it" aria-label=${x.caption || t('عرض الصورة', 'View image')} @click=${() => (lb ? (this.open = i) : null)}><img src=${x.image} alt=${x.caption} loading="lazy" />${caps && x.caption ? html`<span class="cap">${x.caption}</span>` : ''}</button>`)}</div>
      ${h ? html`<div class="fol"><a class="btn ghost" href=${`https://instagram.com/${encodeURIComponent(h)}`} target="_blank" rel="noopener">${L(c.follow_text, t('تابعنا على إنستقرام', 'Follow us on Instagram'))} · @${h}</a></div>` : ''}
      ${o ? html`<div class="lb" role="dialog" aria-modal="true" @click=${(e: Event) => e.target === e.currentTarget && (this.open = -1)} @touchstart=${(e: TouchEvent) => (this.sx = e.touches[0].clientX)} @touchend=${(e: TouchEvent) => { const d = e.changedTouches[0].clientX - this.sx; if (Math.abs(d) > 50) this.go(d > 0 ? 1 : -1); }}>
        <div><img src=${o.image} alt=${o.caption} />${o.caption ? html`<p>${o.caption}${o.link ? html` · <a href=${o.link} style="color:#fff">${t('افتح', 'Open')}</a>` : ''}</p>` : ''}</div>
        <button class="x" aria-label=${t('إغلاق', 'Close')} @click=${() => (this.open = -1)}>${icon('close', 20)}</button>
        ${it.length > 1 ? html`<button class="pv" aria-label=${t('السابق', 'Previous')} @click=${() => this.go(-1)}>${icon('arrow', 20)}</button><button class="nx" aria-label=${t('التالي', 'Next')} @click=${() => this.go(1)}>${icon('arrow', 20)}</button>` : ''}
        <span class="ct">${this.open + 1} / ${it.length}</span></div>` : ''}`);
  }
}
