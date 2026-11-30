import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t } from '../../shared/salla';

type R = Record<string, unknown>;
const yt = (u: string) => u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? '';
/** Cinematic hero: a muted looping MP4 or YouTube video, or (with no video) the merchant's images in a slow Ken Burns crossfade; headline, two buttons, sound toggle and scroll cue. */
export default class MirahVideoHero extends Smart {
  @state() private i = 0;
  @state() private muted = true;
  private timer?: number;
  static styles = [Smart.base, css`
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
  private imgs(): string[] { return [String(this.c.poster || ''), ...list<R>(this.c.slides).map((s) => String(s.image || ''))].filter(Boolean); }
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return; clearInterval(this.timer); this.i = 0;
    if (!this.c.video && this.imgs().length > 1) this.timer = window.setInterval(() => (this.i = (this.i + 1) % this.imgs().length), num(this.c.slide_seconds, 6) * 1000);
  }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this.timer); }
  render() {
    const c = this.c; const vid = String(c.video || ''); const id = yt(vid); const imgs = this.imgs(); const sd = num(c.slide_seconds, 6) + 2;
    const media = id ? html`<iframe src=${`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=${this.muted ? 1 : 0}&loop=1&playlist=${id}&controls=0&playsinline=1&modestbranding=1`} allow="autoplay; encrypted-media" title=""></iframe>`
      : vid ? html`<video src=${vid} poster=${String(c.poster || '')} autoplay ?muted=${this.muted} .muted=${this.muted} loop playsinline></video>`
      : imgs.map((s, k) => html`<img class="sl ${k === this.i ? 'on' : ''}" src=${s} alt="" style=${`--sd:${sd}s`} loading=${k ? 'lazy' : 'eager'} />`);
    return this.shell(html`<div class=${`al-${opt(c.align, 'start')}`}><div class="v" style=${`--h:${num(c.height, 85)}vh;--ov:${num(c.overlay, 45) / 100}`}>${media}
      <div class="in">${L(c.eyebrow) ? html`<span class="eb">${L(c.eyebrow)}</span>` : ''}<h1>${L(c.title, t('أناقة تتحرك معك', 'Style in motion'))}</h1>${L(c.subtitle) ? html`<p>${L(c.subtitle)}</p>` : ''}
        <div class="cta"><a class="btn" href=${String(c.link || '/')}>${L(c.button, t('اكتشف الآن', 'Discover'))}</a>${L(c.button2) ? html`<a class="btn ghost" href=${String(c.link2 || '/')}>${L(c.button2)}</a>` : ''}</div></div>
      ${vid && bool(c.sound_toggle, true) ? html`<button class="snd" aria-label=${t('الصوت', 'Sound')} @click=${() => (this.muted = !this.muted)}>${this.muted ? '🔇' : '🔊'}</button>` : ''}
      ${!vid && imgs.length > 1 ? html`<div class="dots">${imgs.map((_, k) => html`<i class=${k === this.i ? 'on' : ''}></i>`)}</div>` : ''}
      ${bool(c.scroll_cue, true) ? html`<span class="cue" aria-hidden="true"></span>` : ''}
      </div></div>`, {}, opt(c.s_width, 'normal') === 'full' ? 'full' : '', '', false);
  }
}
