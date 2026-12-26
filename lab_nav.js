// The 11 tabs, told as one story in 5 groups. The page's own tab buttons are kept (same clicks, same #links):
// this file only shows the ones that belong to the open group. Without this file the page falls back to the full tab row.
const $ = (i) => document.getElementById(i);
const svg = (p) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
const PIG = svg('<path d="M5 9 4 3.5 9 5.2a9 9 0 0 1 6 0L20 3.5 19 9a8 8 0 1 1-14 0Z"/><rect x="5.6" y="9" width="5.2" height="4.4" rx="1"/><rect x="13.2" y="9" width="5.2" height="4.4" rx="1"/><path d="M10.8 10.8h2.4M10.3 17h.01M13.7 17h.01"/>');
export const GROUPS = [
  { id: 'me', n: 'Truffle', ic: PIG, tabs: [] },
  { id: 'body', n: 'His body', ic: svg('<path d="M7 4a3 3 0 1 0-3 3 3 3 0 0 0 3 0l10 10a3 3 0 1 0 3-3 3 3 0 0 0-3 0L10 7a3 3 0 0 0-3-3Z"/>'), tabs: ['overview', 'eating', 'air', 'walk'] },
  { id: 'home', n: 'On the farm', ic: svg('<path d="M3 11 12 4l9 7M5.5 9.5V20h13V9.5M10 20v-6h4v6"/>'), tabs: ['life', 'pen', 'crowd'] },
  { id: 'hurt', n: 'What hurts', ic: svg('<path d="M3 12h4l3-7 4 14 3-7h4"/>'), tabs: ['path', 'castration'], star: true },
  { id: 'turn', n: 'Your turn', ic: svg('<path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>'), tabs: ['welfare', 'play'] }
];
const css = document.createElement('style');
css.textContent = `
#grp{pointer-events:auto;display:flex;align-items:center;gap:3px;padding:4px;margin:0 auto;min-width:0}
#grp>button{border:0;background:transparent;display:flex;align-items:center;gap:6px;padding:7px 13px;font-size:.84rem;white-space:nowrap;flex:none}
#grp>button svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#grp>button.on{background:var(--c);color:#fff}#grp>button.on.has{background:none;color:var(--c2);cursor:default}
#grp>button[data-g=hurt]{color:#7d1d39}#grp>button[data-g=hurt].on{color:#9e2a4b}
#grp .star{font-size:.68rem;font-style:normal;font-weight:800;letter-spacing:.05em;text-transform:uppercase;background:#9e2a4b;color:#fff;border-radius:999px;padding:2px 6px;line-height:1.15}
#grp>button.on .star{display:none}
#tabs button.nogrp{display:none!important}#tabs.empty{display:none!important}
#tabs button[data-s=path]{order:1}#tabs button[data-s=castration]{order:2}#tabs button[data-s=walk]{order:4}#tabs button[data-s=air]{order:3}#tabs button[data-s=crowd]{order:3}#tabs button[data-s=pen]{order:2}
#grp #tabs{margin:0;padding:3px;gap:2px;flex-wrap:nowrap;background:#e6f2ec;border:0;border-radius:999px;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
#grp #tabs button{font-size:.82rem;padding:6px 12px}#grp #tabs button svg{display:none}
#tabs button[data-s=castration]{animation:none}#grp #tabs .feat-badge{display:none!important}
#wxhud,#airhud,#welhud{top:var(--itop,64px)}
@media (min-width:821px) and (max-width:1180px){#grp>button:not(.on){font-size:0;gap:0;padding:8px 11px}#grp .star{width:7px;height:7px;padding:0;font-size:0;margin:-10px 0 0 1px}#bEye{font-size:0;padding:0 8px}}
@media (max-width:820px){
  #top{flex-wrap:wrap;row-gap:6px}
  #grp{flex:1 1 0;margin:0;justify-content:space-between;gap:0}
  #grp>button{font-size:0;gap:0;padding:9px 10px;min-height:36px}#grp>button svg{width:19px;height:19px}
  #grp>button.on{font-size:.8rem;gap:5px;padding:8px 8px}
  #grp .star{width:7px;height:7px;padding:0;font-size:0;margin:-10px 0 0 1px}
  #top>#tabs{order:9;flex:0 1 auto;margin:0 auto;max-width:100%;padding:3px}
  #top>#tabs button,#top>#tabs button.on{font-size:.79rem;gap:0;padding:7px 10px;min-height:34px}
  #top>#tabs button svg{display:none}
  #top>#tabs button[data-s=castration]:not(.on){font-size:.8rem;padding:7px 12px}#top>#tabs button[data-s=castration]:not(.on) .feat-lbl{display:inline;max-width:none}
  #tabs button[data-s=castration] .feat-badge{display:none!important}
  #grp>button[data-g=hurt].on{background:#9e2a4b;color:#fff}
  #top>#bLay{order:10;margin-right:0;padding:0 11px}#top>#tabs button{letter-spacing:-.01em}
  #top::after{content:"";order:8;flex:0 0 100%;height:0;margin-top:-6px}
}`;
const tabs = $('tabs'), top = $('top'), grp = document.createElement('nav'); grp.id = 'grp'; grp.className = 'card'; grp.setAttribute('aria-label', 'Parts of the lab');
const mq = matchMedia('(max-width:820px)'), btn = {}, last = {};
const cur = () => { if (document.body.classList.contains('tfon')) return 'me'; const b = tabs.querySelector('button.on'); return b ? b.dataset.s : null; };
export const groupOf = (s) => (GROUPS.find((g) => g.id === s || g.tabs.includes(s)) || GROUPS[1]).id;
export function openGroup(id) {
  const g = GROUPS.find((x) => x.id === id); if (!g) return;
  if (id === 'me') { document.dispatchEvent(new CustomEvent('truffle:home')); return; }
  const s = last[id] || g.tabs[0], b = tabs.querySelector('[data-s=' + s + ']'); if (b) b.click();
}
let shown = '';
function paint() {
  const s = cur(), id = s ? groupOf(s) : 'body', key = id + s + mq.matches; if (key === shown) return; shown = key;
  const g = GROUPS.find((x) => x.id === id); if (g.tabs.includes(s)) last[id] = s;
  GROUPS.forEach((x) => { btn[x.id].classList.toggle('on', x.id === id); btn[x.id].classList.toggle('has', x.id === id && x.tabs.length > 0 && !mq.matches); btn[x.id].setAttribute('aria-expanded', x.id === id); });
  tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('nogrp', !g.tabs.includes(b.dataset.s)));
  tabs.classList.toggle('empty', !g.tabs.length);
  if (mq.matches) { if (tabs.parentNode !== top) top.append(tabs); } else if (btn[id].nextSibling !== tabs) btn[id].after(tabs);
}
document.head.append(css); top.insertBefore(grp, tabs);
GROUPS.forEach((g) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.g = g.id; b.innerHTML = g.ic + '<span>' + g.n + '</span>' + (g.star ? '<i class="star">Featured</i>' : ''); b.setAttribute('aria-label', g.n); b.addEventListener('click', () => { if (!b.classList.contains('on')) openGroup(g.id); }); btn[g.id] = b; grp.append(b); });
new MutationObserver(paint).observe(tabs, { subtree: true, attributes: true, attributeFilter: ['class'] });
new MutationObserver(paint).observe(document.body, { attributes: true, attributeFilter: ['class'] });
mq.addEventListener('change', () => { shown = ''; paint(); });
paint();
import('./lab_phone.js').catch((e) => console.warn('Phone layout not loaded', e));      // under 820 px: one button on top, Truffle at the bottom
