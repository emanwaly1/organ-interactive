// The phone layout: the 3D pig gets the whole screen and Truffle IS the interface.
//   top    = one button with the name of the place you are in. It opens the trip map (all the places in one screen).
//   bottom = Truffle, what he says, and ONE thing to do. Beside him: back, next, and a button that brings the controls when they are wanted.
//   slider = while a finger is on it, everything else steps aside, so the pig is seen changing.
// Only active under 820 px. It presses the page's own buttons, so nothing in the page has to know about it.
import { GROUPS } from './lab_nav.js';
const $ = (i) => document.getElementById(i), mq = matchMedia('(max-width:820px)'), B = document.body;
const NAME = { life: 'Life', pen: 'Pens', crowd: 'Crowding', overview: 'Anatomy', eating: 'Eating', air: 'Breathing', walk: 'Walking', castration: 'Castration: pain', path: 'Pathology', welfare: 'Welfare', play: 'Play', me: 'Truffle' };
const PANEL = ['overview', 'eating', 'air', 'walk', 'pen', 'crowd', 'path', 'play', 'life'];
const I = (p) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
const css = document.createElement('style');
css.textContent = `
#pmTop,#pmMap,#pmNav,#pmMenu{display:none}
#pmTop svg,#pmMap svg,#pmNav svg,#pmMenu svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
@media (max-width:820px){
  #top{flex-wrap:nowrap!important;justify-content:space-between}#top::after{display:none!important}
  #top>#grp,#top>#tabs,#top>#bEye,#top>#bSrc,#top>#bLay{display:none!important}
  #pmTop{display:flex;flex:1;justify-content:space-between;gap:8px;pointer-events:none}
  #pmTop button{pointer-events:auto;display:flex;align-items:center;gap:8px;min-height:44px;border-radius:999px;background:rgba(255,255,255,.94);border:1px solid var(--line);box-shadow:var(--sh);font-weight:700;font-size:.92rem;padding:0 16px 0 12px}
  #pmTop #pmDots{width:44px;padding:0;justify-content:center}#pmTop #pmPlace svg:last-child{width:15px;height:15px;opacity:.6}
  #pmMenu.on{display:block;position:fixed;right:10px;top:calc(var(--itop,60px) - 2px);z-index:9;background:#fff;border-radius:18px;box-shadow:0 12px 34px rgba(20,50,40,.24);padding:6px;min-width:190px}
  #pmMenu button{display:flex;width:100%;align-items:center;gap:12px;min-height:46px;border:0;background:none;border-radius:12px;font-size:.92rem;font-weight:600;padding:0 12px;text-align:left}
  #pmMap{position:fixed;inset:0;z-index:12;background:#eef6f1;overflow:auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom));opacity:0;transform:translateY(14px);transition:opacity .2s,transform .2s;visibility:hidden}
  #pmMap{display:block}#pmMap.on{opacity:1;transform:none;visibility:visible}
  #pmMap header{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px}#pmMap h2{margin:0;font-size:1.35rem}
  #pmMap header button{width:44px;height:44px;padding:0;display:grid;place-items:center;background:#fff}
  #pmMap h3{display:flex;align-items:center;gap:8px;margin:20px 0 8px;font-size:1rem;color:var(--text)}#pmMap h3 svg{color:var(--c2)}
  #pmMap .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}#pmMap .g button,#pmMap>button{min-height:54px;border-radius:16px;background:#fff;font-size:.95rem;font-weight:700;text-align:left;padding:8px 14px}
  #pmMap>button{width:100%;display:flex;align-items:center;gap:10px;margin-top:10px}#pmMap button.here{background:var(--c);border-color:var(--c);color:#fff}
  #pmMap .g button.star{border:1.5px solid #9e2a4b;color:#7d1d39}#pmMap .g button.star.here{background:#9e2a4b;color:#fff}

  body:not(.pmopen) #info,body:not(.pmopen) #life .lf-card{display:none!important}
  body.pmopen #info{height:var(--shh,48%)}body.pmopen #pmNav{display:none!important}
  #tg{left:10px;right:10px!important;bottom:calc(10px + env(safe-area-inset-bottom));align-items:flex-end;gap:10px;--s:68px!important}
  #tg #tgW{order:0}#tg #tgB{order:1;flex:1 1 0;min-width:0;width:auto;max-width:none;margin:0;border-radius:20px 20px 20px 6px;transform-origin:0 100%;font-size:.95rem;padding:11px 14px}
  #tg:not(.open) #tgB{display:none}#tg #tgA{width:100%;min-height:44px;margin-top:9px;font-size:.92rem}#tg.talk{--s:74px!important}
  #tg #tgM{left:auto;right:-7px;bottom:-4px}
  #pmNav{display:flex;order:2;gap:8px;margin-left:auto;pointer-events:none}#tg.open #pmNav{flex-direction:column;margin-left:0}#tg.open #pmNav .st{display:none}
  #pmNav button{pointer-events:auto;width:48px;height:48px;padding:0;display:grid;place-items:center;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:var(--sh)}#pmNav button[hidden]{display:none}
  #pmNav.solo{visibility:hidden}
  body.pmopen #tg #tgA{display:none}body.pmopen #tg{--s:54px!important}
  #tg.quiet{--s:46px!important}#tg.quiet #pmNav{display:none}
  body.pmpeek #info{visibility:hidden;background:none;box-shadow:none;border:0;backdrop-filter:none;-webkit-backdrop-filter:none}body.pmpeek .pmhot,body.pmpeek .pmhot *{visibility:visible}
  body.pmpeek .pmhot{background:rgba(255,255,255,.72)!important;border-radius:18px}body.pmpeek #tg,body.pmpeek #pmTop{opacity:0;pointer-events:none}
  .wg-painlink,.wg-coach.said{display:none!important}
  #life .lf-strip{height:150px}#life .lf-stages{gap:6px}#life .lf-arr{display:none}#life .lf-st{flex:0 0 104px;padding:7px 9px!important}#life .lf-st small{display:none}#life .lf-st .wgi{width:22px;height:22px}#life .lf-st b{font-size:.78rem}#life .lf-card{bottom:158px;max-height:52%}#life .lf-strip .pain-cue-btn{width:32px;overflow:hidden;white-space:nowrap;padding:4px 8px;justify-content:flex-start}
  #layers.open{top:calc(var(--itop,60px) + 2px);z-index:8}
}`;
const cur = () => { if (B.classList.contains('tfon')) return 'me'; const b = document.querySelector('#tabs button.on'); return b ? b.dataset.s : 'life'; };
const DOWN = I('<path d="m6 9 6 6 6-6"/>');
const top = document.createElement('div'); top.id = 'pmTop';
top.innerHTML = '<button id="pmPlace" type="button" aria-haspopup="dialog"></button><button id="pmDots" type="button" aria-label="More">' + I('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/>') + '</button>';
const menu = document.createElement('div'); menu.id = 'pmMenu';
menu.innerHTML = '<button data-m="bLay" type="button">' + I('<path d="m12 3 9 5-9 5-9-5zM3 13l9 5 9-5"/>') + 'Skin and layers</button><button data-m="bEye" type="button">' + I('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>') + 'Pig’s eye view</button><button data-m="bSrc" type="button">' + I('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7M8 11h7"/>') + 'Sources</button>';
const map = document.createElement('div'); map.id = 'pmMap'; map.setAttribute('role', 'dialog'); map.setAttribute('aria-label', 'Trip map');
map.innerHTML = '<header><h2>Where do we go?</h2><button type="button" id="pmX" aria-label="Close">' + I('<path d="M6 6l12 12M18 6 6 18"/>') + '</button></header>' + GROUPS.map((g) => g.tabs.length ? '<h3>' + g.ic + g.n + '</h3><div class="g">' + g.tabs.map((t) => '<button type="button" data-go="' + t + '"' + (t === 'castration' ? ' class="star"' : '') + '>' + NAME[t] + '</button>').join('') + '</div>' : '<button type="button" data-go="me">' + g.ic + 'Truffle: ask him anything</button>').join('');
const nav = document.createElement('div'); nav.id = 'pmNav';
nav.innerHTML = '<button type="button" class="st" id="pmPrev" aria-label="Back">' + I('<path d="m15 6-6 6 6 6"/>') + '</button><button type="button" class="st" id="pmNext" aria-label="Next">' + I('<path d="m9 6 6 6-6 6"/>') + '</button><button type="button" id="pmCtl" aria-label="Controls">' + I('<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>') + '</button>';
document.head.append(css); $('top').append(top); B.append(menu, map);
(function mount() { const tg = $('tg'); if (tg) tg.append(nav); else setTimeout(mount, 200); })();

const sheet = (on) => { if (B.classList.contains('pmopen') === on) return; B.classList.toggle('pmopen', on); $('info').classList.remove('collapsed'); if (cur() === 'life') dispatchEvent(new Event('resize')); else if (window.syncSheet) requestAnimationFrame(() => { window.syncSheet(); dispatchEvent(new Event('resize')); }); };
const openMap = (on) => { map.classList.toggle('on', on); if (on) { const c = cur(); map.querySelectorAll('[data-go]').forEach((b) => b.classList.toggle('here', b.dataset.go === c)); } };
$('pmPlace').addEventListener('click', () => { menu.classList.remove('on'); openMap(true); }); $('pmX').addEventListener('click', () => openMap(false));
map.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (!b) return; openMap(false); sheet(false); if (b.dataset.go === 'me') document.dispatchEvent(new CustomEvent('truffle:home')); else { const t = document.querySelector('#tabs [data-s=' + b.dataset.go + ']'); if (t) t.click(); } });
$('pmDots').addEventListener('click', (e) => { e.stopPropagation(); menu.classList.toggle('on'); });
menu.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b) return; e.stopPropagation(); menu.classList.remove('on'); const t = $(b.dataset.m); if (t) t.click(); });
addEventListener('pointerdown', (e) => { if (!mq.matches) return; if (!e.target.closest('#pmMenu,#pmDots')) menu.classList.remove('on'); if (!e.target.closest('#layers,#pmMenu,#bLay')) $('layers').classList.remove('open'); }, true);
nav.querySelector('#pmPrev').addEventListener('click', () => (cur() === 'life' ? life(-1) : $('prev').click())); nav.querySelector('#pmNext').addEventListener('click', () => (cur() === 'life' ? life(1) : $('next').click()));
const life = (d) => { const a = document.querySelector('#life .lf-st.on'); if (!a) return; const i = (+a.dataset.l.split(':')[1] + d + 6) % 6, b = document.querySelector('#life [data-l="st:' + i + '"]'); if (b) b.click(); };
nav.querySelector('#pmCtl').addEventListener('click', () => sheet(true));
document.addEventListener('click', (e) => { if (!mq.matches || !e.isTrusted && !e.target.closest('#fold')) return; if (e.target.closest('#fold') || e.target.closest('#life .lf-head')) { e.preventDefault(); e.stopImmediatePropagation(); sheet(false); } }, true);     // the arrow (or a tap on the header) puts the controls away
// a finger on a slider: only the slider and the pig stay
let hot = null;
$('info').addEventListener('pointerdown', (e) => { if (!mq.matches || e.target.type !== 'range') return; hot = e.target.closest('.sev') || e.target.parentElement; hot.classList.add('pmhot'); B.classList.add('pmpeek'); document.documentElement.style.setProperty('--sheet', '0px'); dispatchEvent(new Event('resize')); });
const calm = () => { if (!hot) return; hot.classList.remove('pmhot'); hot = null; B.classList.remove('pmpeek'); if (window.syncSheet) window.syncSheet(); dispatchEvent(new Event('resize')); };
['pointerup', 'pointercancel', 'touchend'].forEach((t) => addEventListener(t, calm));

let last = '';
setInterval(() => {
  if (!mq.matches) return; const c = cur();
  if (c !== last) { if (last) sheet(false); last = c; const g = GROUPS.find((x) => x.id === c || x.tabs.includes(c)); $('pmPlace').innerHTML = (g ? g.ic : '') + '<span>' + NAME[c] + '</span>' + DOWN; }
  $('pmDots').style.display = c === 'me' || c === 'castration' ? 'none' : ''; menu.querySelector('[data-m=bLay]').style.display = c === 'life' || c === 'welfare' ? 'none' : ''; menu.querySelector('[data-m=bEye]').style.display = c === 'play' ? 'none' : '';
  const steps = c === 'life' || (PANEL.includes(c) && $('nav').style.display !== 'none'); nav.querySelectorAll('.st').forEach((b) => { b.hidden = !steps; }); nav.classList.toggle('solo', !PANEL.includes(c));
  const co = document.querySelector('.wg-coach'); if (co) co.classList.toggle('said', /Step \d/.test(co.textContent));
}, 200);
