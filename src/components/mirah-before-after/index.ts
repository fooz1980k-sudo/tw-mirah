import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, money, ids, byIds, type Prod } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
/** Before / after comparison: drag (mouse, touch or keyboard) horizontally or vertically, with a hint animation, key differences beside it and an optional linked product price. */
export default class MirahBeforeAfter extends Smart {
  @state() private pos = -1;
  @state() private prod: Prod | null = null;
  private drag = false;
  static styles = [Smart.base, css`
    .g { display: grid; grid-template-columns: 1.4fr 1fr; gap: clamp(20px, 4vw, 48px); align-items: center; } @media (max-width: 860px) { .g { grid-template-columns: 1fr; } }
    .ba { position: relative; aspect-ratio: 100 / var(--ratio); border-radius: var(--r); overflow: hidden; box-shadow: var(--sh); user-select: none; touch-action: none; cursor: ew-resize; background: #8881; direction: ltr; }
    .v .ba { cursor: ns-resize; }
    .ba img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
    .af { clip-path: inset(0 0 0 var(--p)); } .v .af { clip-path: inset(var(--p) 0 0 0); }
    .ln { position: absolute; top: 0; bottom: 0; left: var(--p); width: 3px; background: #fff; transform: translateX(-50%); box-shadow: 0 0 12px #0006; }
    .v .ln { top: var(--p); bottom: auto; left: 0; right: 0; width: auto; height: 3px; transform: translateY(-50%); }
    .kn { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 48px; height: 48px; border-radius: 50%; background: #fff; color: #111; display: grid; place-items: center; box-shadow: 0 8px 22px -6px #0008; font-weight: 800; }
    .lb { position: absolute; top: 14px; padding: 6px 14px; border-radius: 999px; background: #000a; color: #fff; font-size: 13px; font-weight: 700; } .lb.b { left: 14px; } .lb.a { right: 14px; }
    .v .lb.a { top: auto; bottom: 14px; left: 14px; right: auto; }
    .hint .ln { animation: hn 2.2s ease-in-out 1; } @keyframes hn { 30% { left: calc(var(--p) - 12%); } 70% { left: calc(var(--p) + 12%); } }
    ul { list-style: none; margin: 0 0 22px; padding: 0; display: grid; gap: 12px; } li { display: flex; gap: 12px; align-items: center; font-weight: 700; }
    li span { width: 42px; height: 42px; border-radius: 14px; display: grid; place-items: center; background: color-mix(in srgb, var(--A) 13%, transparent); color: var(--A); flex: none; }
    .buy { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; } .buy b { font-size: 20px; color: var(--A); }
  `];
  willUpdate(ch: Map<string, unknown>) { if (ch.has('config')) { this.pos = -1; const id = ids(this.c.product)[0]; if (id) byIds([id]).then((r) => (this.prod = r[0] ?? null)); else this.prod = null; } }
  private move(e: PointerEvent) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); const v = opt(this.c.direction, 'h') === 'v';
    this.pos = Math.max(0, Math.min(100, v ? ((e.clientY - r.top) / r.height) * 100 : ((e.clientX - r.left) / r.width) * 100));
  }
  render() {
    const c = this.c; const b = String(c.before || ''); const a = String(c.after || '');
    if (!b || !a) return this.hints([t('أضف صورتي «قبل» و«بعد».', 'Add the before and after images.')]) || nothing;
    const p = this.pos < 0 ? num(c.start, 50) : this.pos; const v = opt(c.direction, 'h') === 'v'; const pts = list<R>(c.points).filter((x) => L(x.text));
    return this.shell(html`<div class=${v ? 'v' : ''}><div class="g">
      <div class=${`ba ${bool(c.hint_anim, true) && this.pos < 0 ? 'hint' : ''}`} style=${`--p:${p}%;--ratio:${num(c.ratio, 75)}`} role="slider" tabindex="0" aria-valuenow=${Math.round(p)} aria-valuemin="0" aria-valuemax="100" aria-label=${t('اسحب للمقارنة', 'Drag to compare')}
        @pointerdown=${(e: PointerEvent) => { this.drag = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); this.move(e); }} @pointermove=${(e: PointerEvent) => this.drag && this.move(e)} @pointerup=${() => (this.drag = false)}
        @keydown=${(e: KeyboardEvent) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') this.pos = Math.max(0, p - 5); if (e.key === 'ArrowRight' || e.key === 'ArrowDown') this.pos = Math.min(100, p + 5); }}>
        <img src=${b} alt=${L(c.before_label, t('قبل', 'Before'))} /><img class="af" src=${a} alt=${L(c.after_label, t('بعد', 'After'))} />
        <span class="lb b">${L(c.before_label, t('قبل', 'Before'))}</span><span class="lb a">${L(c.after_label, t('بعد', 'After'))}</span>
        <div class="ln"><span class="kn">${v ? '⇅' : '⇆'}</span></div></div>
      ${pts.length || L(c.button) ? html`<div>${pts.length ? html`<ul>${pts.map((x) => html`<li><span>${icon(x.icon, 20)}</span>${L(x.text)}</li>`)}</ul>` : ''}
        <div class="buy">${this.prod ? html`<b>${money(this.prod.price)}</b>` : ''}${L(c.button) ? html`<a class="btn" href=${String(c.link || this.prod?.url || '/')}>${L(c.button)}</a>` : ''}</div></div>` : ''}
    </div></div>`);
  }
}
