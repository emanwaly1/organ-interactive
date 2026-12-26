// Truffle, the travel companion of the Pig Virtual Lab.
// One line in pig.html loads this file; it reads and presses the page's own controls, so nothing else in the page has to change.
// Rule for every tab: ONE short sentence, then ONE thing to do ("problem -> look at the pig -> help him").
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { fur as furCoat, trim } from './truffle_fur.js';

const $ = (i) => document.getElementById(i);
const press = (s) => { const b = document.querySelector(s); if (b) b.click(); };
const go = (t) => press('#tabs [data-s=' + t + ']');
const next = () => $('next').click();
const w = (k, v) => () => press('#extra [data-a="w:' + k + '"][data-v="' + v + '"]');
const airp = (v) => () => press('#extra [data-a=airp][data-v=' + v + ']');
const pen = (i) => () => press('#extra [data-a=pn][data-v="' + i + '"]');
const popt = (v) => () => press('#extra [data-a=popt][data-v=' + v + ']');
const XRAY = '#skinSeg button[data-k="1"]', solid = () => !!document.querySelector('#skinSeg button[data-k="0"].on');
const full = () => slide(+($('crN') || {}).max || 16), room = () => slide(8);
/* ============ WHAT HE SAYS ============
   Words, length and acting marks: sounds/truffle/lines.json. Sound: sounds/truffle/<id>.mp3.
   Here: the ONE button that goes with a line. */
const DO = {
  walk_hello: ['Make it rain', w('weather', 'rain')], walk_hot: ['Cool him down', w('weather', 'cool')], walk_wet: ['Dry, soft ground', w('ground', 'soil')], walk_concrete: ['Soft ground', w('ground', 'soil')],
  walk_lame: ['Let him heal', w('pig', 'healthy')], walk_rain: ['Stop the rain', w('weather', 'cool')], walk_warm: ['Cool him down', w('weather', 'cool')], walk_fast: ['Slow down', w('pace', 'calm')], walk_idle: () => pick('weather') === 'hot' ? ['Cool him down', w('weather', 'cool')] : ['Make it hot', w('weather', 'hot')],
  crowd_hello: ['Fill the pen', full], crowd_3: ['Give them space', room], crowd_2: ['Give them space', room], crowd_1: ['Give them space', room], crowd_idle: ['Fill it up!', full],
  overview_0: ['Peel him', next], overview_10: ['Follow the lunch', () => go('eating')], overview_idle: ['Show me bones', () => { for (let i = 0; i < 7; i++) if (step() < 7) next(); }],
  eating_0: ['Turn on X-ray', () => press(XRAY)], eating_need: ['Turn on X-ray', () => press(XRAY)], eating_xray: ['Follow it', next], eating_1: ['Swallow!', next], eating_scraps: ['Real food, please', () => press('#extra [data-a=stage][data-v=' + (stageWas || 'grow') + ']')], eating_idle: ['Try it', () => { toStep(0); setTimeout(() => press('#extra [data-a=feed][data-v=scraps]'), 60); }],
  pen_hello: ['See the next home', next], pen_0: ['Next home', next], pen_1: ['Next home', next], pen_2: ['Give him toys', popt('enrich')], pen_3: ['Try the crate', popt('crate')], pen_enrich: ['Next home', next], pen_crate: ['Let her out', popt('crate')], pen_dirty: ['Clean it', popt('dirty')], pen_nowallow: ['Give it back', popt('wallow')], pen_idle: ['Show me', pen(3)],
  air_hello: ['Make it stinky', airp('stale')], air_stale: ['Fresh air!', airp('calm')], air_hot: ['Cool him down', airp('calm')], air_cold: ['Warm him up', airp('calm')], air_worst: ['Help him!', airp('calm')], air_idle: ['Make it cold', airp('cold')],
  path_hello: ['Show me one', () => dz(5)()], path_1: ['Find the cause', () => cause()], path_3: ['Give him toys', () => { go('pen'); setTimeout(() => { pen(2)(); setTimeout(() => { const b = document.querySelector('#extra [data-a=popt][data-v=enrich]'); if (b && !b.classList.contains('on')) b.click(); }, 80); }, 80); }], path_4: ['Find a soft bed', () => { go('pen'); setTimeout(pen(1), 80); }], path_5: ['Find the cause', () => cause()], path_6: ['Find the cause', () => cause()], path_7: ['Find the cause', () => cause()], path_idle: ['Show me', () => dz(5)()],
  play_hello: ['Go!', () => press('#extra [data-a=pstart]')]
};
for (let i = 1; i < 10; i++) DO['overview_' + i] = ['Peel more', next];
DO.overview_11 = ['One more', next]; for (let i = 2; i < 5; i++) DO['eating_' + i] = ['Keep going', next];
const STAY = /_hello$|_0$|^idle|_idle$/;
const step = () => (parseInt($('cnt').textContent, 10) || 1) - 1;
const toStep = (n) => { let k = 0; while (step() !== n && k++ < 15) (step() > n ? $('prev') : $('next')).click(); };
let stageWas = null, TXT = {};
/* ============ HOW HE ACTS: each mark in the recording moves his face and head at that moment ============ */
const REST = { smile: 0.45 };
const ACT = {
  joy: { k: { smile: 1, happyEyes: 0.3 }, a: 'bounce' }, wow: { k: { surprised: 0.95, smile: 0.35 }, a: 'pop' }, say: { k: { smile: 0.45 }, a: 'nod' }, ask: { k: { smile: 0.6, surprised: 0.35 }, a: 'tilt' },
  sad: { k: { sad: 0.95 }, a: 'droop' }, watch: { k: { sad: 1, mouthClosed: 0.5, blink_L: 0.12, blink_R: 0.12 }, a: 'watch' }, aww: { k: { sad: 0.45, smile: 0.25 }, a: 'soft' }, shh: { k: { smile: 0.35, blink_L: 0.35, blink_R: 0.35, mouthO: 0.25 }, a: 'lean' }, shh2: { k: { smile: 0.5, blink_L: 0.25, blink_R: 0.25 }, a: 'lean' }, calm: { k: { sad: 0.15 }, a: 'still' },
  cold: { k: { sad: 0.55, mouthClosed: 0.3 }, a: 'shiver' }, brrr: { k: { sad: 0.5, cheekPuff: 0.5, blink_L: 0.8, blink_R: 0.8 }, a: 'shake' }, hot: { k: { sad: 0.35, blink_L: 0.35, blink_R: 0.35 }, a: 'droop' }, pant: { k: { jawOpen: 0.5, sad: 0.25 }, a: 'pant' },
  ugh: { k: { angry: 0.45, snoutUp: 0.9, sad: 0.35 }, a: 'back' }, uh: { k: { mouthO: 0.2, surprised: 0.25 }, a: 'think' }, giggle: { k: { smile: 1, happyEyes: 1 }, a: 'giggle' }, cough: { k: { sad: 0.5, blink_L: 1, blink_R: 1, jawOpen: 0.4 }, a: 'cough' },
  sigh: { k: { smile: 0.4, blink_L: 0.7, blink_R: 0.7, mouthO: 0.4 }, a: 'soft' }, gasp: { k: { surprised: 1, mouthO: 0.8, jawOpen: 0.45 }, a: 'back' }, sniff: { k: { snoutUp: 1, smile: 0.4 }, a: 'sniff' }, psst: { k: { smile: 0.6, mouthClosed: 0.4 }, a: 'lean' },
  squash: { k: { surprised: 0.5, cheekPuff: 1, mouthClosed: 0.8 }, a: 'squash' }, busy: { k: { sad: 0.5, cheekPuff: 0.4 }, a: 'nudge' }, wobble: { k: { surprised: 0.9, mouthO: 0.8, jawOpen: 0.4 }, a: 'wobble' }
};
const TABS = ['castration', 'life', 'overview', 'eating', 'walk', 'crowd', 'pen', 'air', 'path', 'welfare', 'play'];
const castBar = () => { try { return document.querySelector('#castrationPane iframe').contentDocument.getElementById('timeline').offsetHeight + 6 || 128; } catch (e) { return 128; } };   // real height of the pain timeline, so he never sits on its buttons
const HURT = ['castration'];                                                  // here he is small, silent and sad, and only watches the pig
const dz = (i) => () => press('#extra [data-a=dz][data-v="' + i + '"]');
const cause = () => press('#extra [data-a=cause]');
const lifeAt = () => { const b = document.querySelector('#life .lf-st.on'); return b ? +b.dataset.l.split(':')[1] : 0; };
const lifeNext = () => press('#life [data-l="st:' + (lifeAt() + 1) % 6 + '"]');
const lifeBetter = () => !!document.querySelector('#life [data-l="mode:1"].on');
for (let i = 0; i < 5; i++) DO['life_' + i] = () => (lifeBetter() ? ['Next stop', lifeNext] : ['Show a better life', () => press('#life [data-l="mode:1"]')]);
DO.life_hello = ['Next stop', lifeNext]; DO.life_better = ['Next stop', lifeNext];
const COMPACT = ['overview', 'eating', 'walk', 'crowd', 'pen', 'air', 'path'];     // tabs whose long text waits behind "Read more"

let slideT = 0;
function slide(to) {                                  // moves the page's own slider step by step, so the visitor sees the pen fill up
  const stop = () => { clearInterval(slideT); slideT = 0; };
  stop();
  slideT = setInterval(() => { const r = $('crN'); if (!r) return stop(); const v = +r.value, n = v < to ? Math.min(to, v + 2) : Math.max(to, v - 2); if (v === to) return stop(); r.value = n; r.dispatchEvent(new Event('input', { bubbles: true })); }, 260);
}
try { localStorage.removeItem('truffle_voice'); } catch (_) { /* private mode */ }      // every visit starts with his voice: a mute lasts until the page is closed
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============ UI ============ */
const css = document.createElement('style');
css.textContent = `
#tg{position:fixed;right:26px;bottom:16px;z-index:6;transition:bottom .3s;display:none;align-items:flex-end;gap:12px;pointer-events:none;--s:96px}
#tg.show{display:flex}
#tgW{position:relative;flex:none}#tgH{display:block;pointer-events:auto;position:relative;width:var(--s);height:var(--s);padding:0;border:0;background:none;border-radius:50%;flex:none;transition:width .25s,height .25s}
#tgH::before{content:"";position:absolute;inset:22% 6% -2% 6%;border-radius:50%;background:#fff;border:2px solid var(--c);box-shadow:var(--sh)}
#tgH:active{transform:none}#tg.talk{--s:116px}
#tgH canvas{position:absolute;left:-28%;top:-36%;width:156%;height:156%;pointer-events:none}
#tg.ask #tgH::before{animation:tgp 1.8s ease-out infinite}@keyframes tgp{0%{box-shadow:0 0 0 0 rgba(47,154,90,.55)}100%{box-shadow:0 0 0 16px rgba(47,154,90,0)}}
#tgB{pointer-events:auto;position:relative;margin-bottom:30px;width:max-content;max-width:250px;padding:10px 14px;background:#fff;border:1px solid var(--line);border-radius:16px 16px 4px 16px;box-shadow:var(--sh);font-weight:700;font-size:.92rem;line-height:1.35;color:var(--text);opacity:0;transform:translateY(6px) scale(.97);transform-origin:100% 100%;transition:opacity .2s,transform .2s;visibility:hidden}
#tg.open #tgB{opacity:1;transform:none;visibility:visible}
#tgA{display:block;margin-top:8px;background:var(--c);border-color:var(--c);color:#fff;min-height:36px}#tgA[hidden]{display:none}
#tgM{pointer-events:auto;position:absolute;left:-8px;bottom:-6px;width:28px;height:28px;padding:0;display:none;place-items:center;background:#fff}#tg.v #tgM{display:grid}#tgM svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#tgM::after{content:"";position:absolute;inset:-7px}
@media (max-width:820px){body:has(#layers.open) #tg{z-index:3}}
#skinSeg button.tgglow,#bLay.tgglow{background:#ffe27a!important;border-color:#f0a800!important;color:#3b2a00!important;box-shadow:0 0 0 5px rgba(255,190,20,.45)!important;animation:tgglow 1.3s ease-in-out infinite}@keyframes tgglow{0%,100%{filter:drop-shadow(0 0 1px rgba(255,180,0,.6))}50%{filter:drop-shadow(0 0 9px rgba(255,180,0,1))}}@media (prefers-reduced-motion:reduce){.tgglow{animation:none!important;box-shadow:0 0 0 4px rgba(255,190,20,.6)!important}}
body.tgany #axis{display:none}
body:has(.wg-modal) #tg{flex-direction:column;align-items:flex-end;gap:4px}body:has(.wg-modal) #tgB{max-width:158px;margin-bottom:0}
#tg.quiet{--s:62px!important}#tg.quiet #tgB,#tg.quiet #tgM{display:none!important}#tg.quiet #tgH{pointer-events:none}#tg.quiet #tgH::before{animation:none!important}
#tg.left{flex-direction:row-reverse;right:auto!important}#tg.left #tgB{border-radius:16px 16px 16px 4px;transform-origin:0 100%}#tg.left #tgM{left:auto;right:-8px}
#tgR{display:none;width:100%;margin-top:12px;min-height:36px}body.tgon #tgR{display:block}
body.tgon:not(.tgmore) #sp,body.tgon:not(.tgmore) #extra h3:has(+ ul),body.tgon:not(.tgmore) #extra .score small,body.tgon:not(.tgmore) #extra .pain-cue-row,body.tgon:not(.tgmore) #extra ul,body.tgon:not(.tgmore) #extra .mini,body.tgon:not(.tgmore) #extra .disc{display:none}
@media (max-width:820px){#tg.quiet{--s:46px!important}#tg{right:14px;gap:9px;--s:62px}#tg.talk{--s:74px}#tgB{max-width:min(230px,62vw);margin-bottom:12px;padding:8px 12px;font-size:.84rem}#tgM{left:-12px;bottom:-6px;width:26px;height:26px}}
@media (prefers-reduced-motion:reduce){#tg *,#tg.ask #tgH::before{animation:none;transition:none}}`;
document.head.append(css);
const root = document.createElement('div'); root.id = 'tg';
root.innerHTML = '<div id="tgB"><span id="tgT" aria-live="polite"></span><button id="tgA" type="button" hidden></button></div><div id="tgW"><button id="tgH" type="button" aria-label="Truffle, your guide. Tap to hear him"></button><button id="tgM" type="button"></button></div>';
document.body.append(root);
const more = document.createElement('button'); more.id = 'tgR'; more.type = 'button'; $('ibody').append(more);
const moreLabel = () => { const on = document.body.classList.contains('tgmore'); more.textContent = on ? 'Show less' : 'Read more'; more.setAttribute('aria-expanded', on); };
more.addEventListener('click', () => { document.body.classList.toggle('tgmore'); moreLabel(); }); moreLabel();

let ready = false;
/* ============ VOICE ============ */
let voice = 'on', wokeAt = -1e9, blocked = false, touched = false;     // he always talks. A browser may forbid sound before the first touch: then he starts with that touch, wherever it is
const au = new Audio(); au.preload = 'auto'; let line = null, fade = 0, hideT = 0, talking = false, spoke = 0, startAt = 0, queue = [], playT = 0;
// The sound goes straight from the file to the speaker. It is never moved to another audio path while he talks (that cut the first words), and his mouth reads a loudness line that was measured beforehand (L.v).
const SPK = '<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/>', ICON = { on: SPK + '<path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>', off: SPK + '<path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>' };
function voiceUI() { root.classList.add('v'); root.classList.toggle('ask', blocked && voice === 'on'); [$('tgM'), home && home.mute].forEach((b) => { if (!b) return; b.innerHTML = ICON[voice === 'off' ? 'off' : 'on']; b.classList.toggle('ask', blocked && voice === 'on'); b.setAttribute('aria-label', voice === 'off' ? 'Turn Truffle’s voice on' : 'Mute Truffle'); }); }
const setTalk = (on) => { talking = on; spoke = performance.now(); root.classList.toggle('talk', on); };
const stopSound = () => {                             // a sound cut in the middle of a wave clicks: let it sink for a moment first
  if (au.paused || au.ended) return 0; clearInterval(fade); let n = 6; fade = setInterval(() => { n -= 1; au.volume = Math.max(0, n / 6); if (n <= 0) { clearInterval(fade); fade = 0; au.pause(); au.volume = 1; } }, 9); return 70;
};
function hush() { queue = []; au.onended = null; clearTimeout(playT); stopSound(); setTalk(false); clearTimeout(hideT); }
function close() { hush(); root.classList.remove('open'); if (home) home.say(''); }
const doOf = (id) => { const d = DO[id]; return typeof d === 'function' ? d() : d; };
function say(...ids) {                                // one line, or a short chain ("Wait, wait!" + the news)
  const id = ids[0], L = TXT[id]; if (!L) return; const wait = au.paused || au.ended ? 0 : 75; hush(); queue = ids.slice(1); line = id; startAt = performance.now();
  const D = doOf(id), end = (ms) => { const q = queue; if (q.length) { queue = []; hideT = setTimeout(() => say(...q), 120); } else hideT = setTimeout(close, STAY.test(id) ? 16000 : ms); };
  if (tab === 'me') home.say(L.t, id); else { $('tgT').textContent = L.t; const A = $('tgA'); A.hidden = !D; if (D) A.textContent = D[0]; root.classList.add('open'); }
  if (voice === 'on') { const go = () => { clearInterval(fade); fade = 0; au.volume = 1; au.src = 'sounds/truffle/' + id + '.mp3'; au.onended = () => { setTalk(false); end(D ? 7000 : 2600); }; setTalk(true); au.play().catch((e) => { if (e && e.name === 'AbortError') return; setTalk(false); if (e && e.name === 'NotAllowedError') { blocked = true; touched = false; voiceUI(); clearTimeout(hideT); if (tab !== 'me') end(12000); return; } end(9000); }); }; if (wait) playT = setTimeout(go, wait); else go(); }
  else end(Math.max(5000, L.d * 1600));
}
const wake = () => { touched = true; if (blocked) { blocked = false; wokeAt = performance.now(); voiceUI(); } };
['pointerup', 'touchend', 'click', 'keydown'].forEach((e) => addEventListener(e, () => { if (touched || gate || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return; /* a scroll is not a touch the browser accepts: keep waiting for a real one */ const was = blocked, id = line; wake(); if (was && voice === 'on') setTimeout(() => { if (!talking && line === id && id && !HURT.includes(tab)) say(id); }, 80); }, { capture: true, passive: true }));      // the first touch anywhere gives him his voice
/* The first screen: no browser lets a page speak before the visitor touches it. So the loading screen ends with one friendly tap, and his first word comes with it.
   Where the browser already allows sound (a visitor it knows), the tap is skipped and he starts talking by himself. */
let gate = false;
function startGate(splash, text, out) {
  let over = false; const pass = () => { over = true; gate = false; au.volume = 1; out(); };
  const ask = () => {
    if (over) return; over = true; au.pause(); au.volume = 1; splash.classList.add('tap');
    text.innerHTML = '<button type="button">' + ICON.on + 'Say hi to Truffle</button>'; text.firstChild.focus({ preventScroll: true });
    splash.addEventListener('click', () => {
      gate = false; touched = true; blocked = false; voiceUI(); out(); poll(); clearTimeout(sayT);
      if (TXT.poke) say('me_hello'); else { tab = null; au.play().then(() => au.pause()).catch(() => {}); }      // his words are not here yet: open the speaker now, poll() starts him as soon as they are
    }, { once: true });
  };
  if (!au.src) au.src = 'sounds/truffle/me_hello.mp3'; au.volume = 0.01;
  au.play().then(() => { if (over) return; au.pause(); au.currentTime = 0; pass(); }, ask); setTimeout(ask, 1500);
}
const toggleVoice = () => { if (performance.now() - wokeAt < 700) { wokeAt = -1e9; return; }      // the press that wakes him up must never mute him, even when it lands on this button
  voice = voice === 'off' ? 'on' : 'off'; voiceUI(); if (voice === 'off') hush(); else if (line) say(line); };
let pokes = [];
$('tgH').addEventListener('click', () => { if (HURT.includes(tab)) return; const n = performance.now(); pokes = pokes.filter((t) => n - t < 1700).concat(n); if (pokes.length >= 3) { pokes = []; wake(); return say('poke'); } if (talking) return close(); wake(); say(line && line !== 'poke' && line !== 'int' ? line : hello(tab)); });
$('tgA').addEventListener('click', () => { const D = doOf(line) || nudgeDo; wake(); close(); if (D) D[1](); });
$('tgM').addEventListener('click', toggleVoice);

/* ============ WATCH THE PAGE: which tab, and what did the visitor change? ============ */
let tab = null, prev = null, mood = null, sayT = 0, lastAct = performance.now(), nudges = 0, asked = false, waited = false, nudgeDo = null, hops = [], hurried = false, needed = false, cutAt = 0, rained = false, playing = false, home = null, leaving = 0; const met = new Set();
['pointerdown', 'keydown', 'wheel', 'input', 'touchmove'].forEach((e) => addEventListener(e, (ev) => { if (ev.isTrusted !== false) lastAct = performance.now(); }, { capture: true, passive: true }));
const pick = (k) => { const b = document.querySelector('#extra [data-a="w:' + k + '"].on'); return b ? b.dataset.v : null; };
const isOn = (a, v) => { const b = document.querySelector('#extra [data-a=' + a + '][data-v="' + v + '"]'); return b ? b.classList.contains('on') : null; };
const LV = ['Enough space', 'Tight, below the minimum', 'Crowded', 'Severely crowded'];
const steps = () => ({ step: step() });
const read = {
  walk: () => { const weather = pick('weather'); if (weather === 'rain') rained = true; return { weather, ground: pick('ground'), pig: pick('pig'), pace: pick('pace') }; },
  crowd: () => { const b = document.querySelector('#crV .badge'); return { lvl: b ? LV.indexOf(b.textContent.trim()) : -1 }; },
  overview: steps, path: steps,
  eating: () => { const st = document.querySelector('#extra [data-a=stage].on'); if (st) stageWas = st.dataset.v; return { step: step(), scraps: !!isOn('feed', 'scraps'), solid: solid() }; },
  pen: () => ({ step: step(), enrich: isOn('popt', 'enrich'), crate: isOn('popt', 'crate'), dirty: isOn('popt', 'dirty'), wallow: isOn('popt', 'wallow'), double: isOn('popt', 'double') }),
  air: () => { const t = ($('airV') || {}).textContent || '', c = /Coughing/.test(t), p = /Open mouth|panting/i.test(t.split('What it means')[0]); return { air: c && p ? 'worst' : c ? 'stale' : p ? 'hot' : /Shivering/.test(t) ? 'cold' : 'good' }; },
  welfare: () => { const c = document.querySelector('.wg-coach span'), m = c && /Step (\d)/.exec(c.textContent), r = document.querySelector('.wg-res b'); return { res: r ? parseInt(r.textContent, 10) : null, step: m ? +m[1] : 0 }; },
  play: () => ({}), castration: () => ({}), life: () => ({ step: lifeAt(), better: lifeBetter() })
};
const hello = (t) => t === 'me' ? 'me_hello' : t === 'eating' && !step() && !solid() ? 'eating_xray' : t === 'overview' || t === 'eating' ? t + '_' + step() : t === 'welfare' ? 'welfare_' + (read.welfare().step || 1) : t === 'path' && step() ? 'path_' + step() : t === 'pen' && step() ? 'pen_' + step() : t + '_hello';
const NORMAL = { weather: 'cool', ground: 'soil', pig: 'healthy', pace: 'calm' };
const WALK_MOOD = { hot: 'pant', warm: 'hot', rain: 'cold', wet: 'wobble', concrete: 'aww', lame: 'sad', fast: 'aww', heavy: 'aww' };
function judge(st) {                                  // while he is quiet, his face follows what is on screen
  if (tab === 'walk') { const bad = ['pig', 'weather', 'ground', 'pace'].map((k) => st[k]).find((v) => v in WALK_MOOD); return bad ? WALK_MOOD[bad] : null; }
  if (tab === 'crowd') return [null, 'busy', 'busy', 'squash'][st.lvl] || null;
  if (tab === 'air') return { worst: 'pant', stale: 'aww', hot: 'pant', cold: 'cold' }[st.air] || null;
  if (tab === 'path') return st.step ? 'aww' : null;
  if (tab === 'life') return st.better ? null : st.step === 5 ? 'calm' : null;
  if (tab === 'pen') return st.crate || st.dirty ? 'aww' : null;
  return null;
}
const BAD = /^(crowd_3|air_(stale|hot|cold|worst)|walk_(hot|rain|wet|fast)|eating_scraps|pen_(crate|dirty))$/;
function lineFor(st, k) {
  if (tab === 'walk') return st[k] === NORMAL[k] ? (Object.keys(NORMAL).every((q) => st[q] === NORMAL[q]) ? 'walk_good' : null) : 'walk_' + st[k];
  if (tab === 'crowd') return st.lvl >= 0 ? 'crowd_' + st.lvl : null;
  if (tab === 'air') return 'air_' + st.air;
  if (tab === 'path') return st.step ? 'path_' + st.step : null;
  if (tab === 'life') return k === 'better' ? (st.better ? 'life_better' : null) : 'life_' + st.step;
  if (tab === 'eating' && k === 'solid') return st.solid ? null : step() ? 'eating_' + step() : 'eating_xray';
  if (tab === 'eating' && k === 'step' && st.step > 1 && st.solid && !needed) { needed = true; return 'eating_need'; }       // inside the body with the skin still closed
  if (tab === 'eating' && k === 'scraps') return st.scraps ? 'eating_scraps' : null;
  if (tab === 'pen' && k !== 'step') return { enrich: st.enrich && 'pen_enrich', crate: st.crate ? 'pen_crate' : 'pen_free', dirty: st.dirty ? 'pen_dirty' : 'pen_clean', wallow: st.wallow ? null : 'pen_nowallow', double: st.double && 'pen_double' }[k] || null;
  if (tab === 'welfare') return k === 'res' ? (st.res === null ? null : st.res >= 75 ? 'welfare_top' : st.res >= 50 ? 'welfare_mid' : 'welfare_low') : st.step > 1 ? 'welfare_' + st.step : null;
  return tab + '_' + st.step;
}
function react(st, k) {
  mood = judge(st); clearTimeout(sayT); const id = lineFor(st, k), n = performance.now(); nudges = 0;
  if (k === 'step') { hops = hops.filter((t) => n - t < 5000).concat(n); if (hops.length >= 4 && !hurried) { hurried = true; hops = []; close(); sayT = setTimeout(() => say('fast', id), 250); return; } }
  if (!id) { if (line && root.classList.contains('open')) close(); return; }
  if (talking && BAD.test(id) && n - cutAt > 25000 && n - startAt > 500) { cutAt = n; say('int', id); return; }     // big news: he interrupts himself
  if (talking) hush();
  sayT = setTimeout(() => say(id), tab === 'crowd' || tab === 'welfare' ? 800 : 950);                                  // first let them see it, then he speaks
}
const NUDGE_AT = [22000, 38000, 60000];
function curious() {                                  // nobody touches anything: he asks, at most three times, then waits quietly
  const n = performance.now(); if ((blocked && voice === 'on') || talking || root.classList.contains('open') || document.hidden || nudges > 2 || document.querySelector('.pain-cue-btn.on,.wg-modal')) return;
  if (n - Math.max(lastAct, spoke) < NUDGE_AT[nudges]) return;
  const own = tab + '_idle'; let id = nudges === 0 && !asked ? 'idle_1' : nudges === 2 ? (waited ? null : 'idle_3') : nudges === 1 && asked !== tab ? 'idle_2' : own;
  if (tab === 'me') id = 'me_idle';
  if (!TXT[id] && id) id = TXT[own] ? own : 'idle_2';
  if (id === 'walk_idle' && pick('weather') === 'hot') id = null;                                                         // it is a hot day already
  nudges++; if (!id) return; if (id === 'idle_1') asked = tab; if (id === 'idle_3') waited = true; if (tab === 'me') nudges = 3;
  nudgeDo = null; if (id === 'idle_1' || id === 'idle_2') { const from = tab === 'walk' && !rained ? 'walk_hello' : TXT[own] ? own : hello(tab), D = doOf(from) || doOf(hello(tab)); if (D) { nudgeDo = D; } }
  say(id); if (nudgeDo) { $('tgA').hidden = false; $('tgA').textContent = id === 'idle_1' ? 'Yes, please' : 'Show me'; }
}
const phone = matchMedia('(max-width:820px)');
function anchor(t) {                                  // always beside the page's own panels, never on top of them
  const H = innerHeight, topOf = (q) => { const e = document.querySelector(q), r = e && e.getBoundingClientRect(); return r && r.height ? r.top : H; }; let b = 16, left = false;
  if (phone.matches) {                                // phone: he sits on the bottom edge; only Life, the farm game, Castration and an open sheet push him up
    const open = document.body.classList.contains('pmopen'), y = t === 'castration' ? H - castBar() : t === 'welfare' ? Math.min(topOf('.wg-coach'), topOf('.wg-dock')) : t === 'life' ? (open ? topOf('#life .lf-card') : topOf('.lf-strip')) : open ? topOf('#info') : H;
    root.classList.remove('left'); root.style.left = ''; root.style.bottom = y >= H - 2 ? '' : H - y + 10 + 'px'; return;
  }
  if (t === 'life') b = H - topOf('.lf-strip') + 12; else if (t === 'welfare') b = H - topOf('.wg-dock') + 12; else if (t === 'castration') { b = castBar() + 16; left = true; }
  root.classList.toggle('left', left); root.style.left = left ? '16px' : ''; root.style.bottom = Math.max(8, Math.min(H * 0.62, b)) + 'px';
}
function watchPig() {                                 // eyes on the pig in the middle of the free view, whatever the pointer does
  const b = $('tgH').getBoundingClientRect(), low = phone.matches ? 0.3 : 0.45; look.tx = Math.max(-1, Math.min(1, (innerWidth * 0.5 - b.left - b.width / 2) / (innerWidth * 0.4))); look.ty = Math.max(-1, Math.min(1, (b.top - innerHeight * low) / (innerHeight * 0.6)));
}
let wasOpen = null;
function organs(inEating) {                          // X-ray in Eating is only useful with the organs showing: switch them on once, when X-ray is switched on
  const xr = !!document.querySelector(XRAY + '.on'); if (inEating && xr && wasOpen !== true && !$('cOrg').checked) $('cOrg').click(); wasOpen = inEating ? xr : null;
}
function glow(on) {                                   // light up the page's own X-ray button (on a phone: Layers first, X-ray is inside it)
  const x = document.querySelector(XRAY), l = $('bLay'); x.classList.toggle('tgglow', on); l.classList.toggle('tgglow', on && phone.matches && !$('layers').classList.contains('open'));
  if (on && root.classList.contains('open') && /^eating_(0|need)$/.test(line || '')) { const e = l.classList.contains('tgglow') ? l : x, a = e.getBoundingClientRect(), b = $('tgH').getBoundingClientRect(); look.tx = Math.max(-1, Math.min(1, (a.left + a.width / 2 - b.left - b.width / 2) / (innerWidth * 0.25))); look.ty = 1; }   // and he looks at it
}
function poll() {
  const cl = document.body.classList, me = cl.contains('tfon'), b = document.querySelector('#tabs button.on'), t = me ? 'me' : b ? b.dataset.s : null;
  const up = $('loading').style.display === 'none'; if (!TXT.poke || (!up && !me)) return;
  if (gate || cl.contains('tfboot')) { if (!au.src) au.src = 'sounds/truffle/me_hello.mp3'; return; }      // still behind the loading screen: fetch his first words, but say them only when he can be seen
  const inGame = cl.contains('gameon'), busy = $('bEye').classList.contains('on') || !!document.querySelector('#srcbox[style*="grid"],#srcbox[style*="flex"]') || (phone.matches && !!document.querySelector('.wg-modal'));
  organs(t === 'eating' && !me); glow(t === 'eating' && !me && solid());
  cl.toggle('tgon', COMPACT.includes(t)); cl.toggle('tgany', !me);
  root.classList.toggle('show', ready && !me && !inGame && !busy && performance.now() > leaving);
  if (inGame) { playing = true; if (tab) close(); return; }
  if (busy) { if (talking) close(); return; }
  if (!me && !ready) return;
  if (!me) anchor(t);
  if (playing && t === 'play') { playing = false; tab = t; prev = {}; sayT = setTimeout(() => say('play_back'), 700); return; } playing = false;
  if (t !== tab) {
    const trip = tab === 'me'; close(); root.classList.toggle('quiet', HURT.includes(t)); clearTimeout(sayT); clearInterval(slideT); slideT = 0; tab = t; prev = me ? {} : read[t](); mood = me ? null : judge(prev); line = null; nudges = 0; hops = []; nudgeDo = null; lastAct = performance.now();
    if (HURT.includes(t)) { mood = 'watch'; watchPig(); return; }
    const again = met.has(t), first = !met.size && !me, id = me && again ? 'me_back' : hello(t); met.add(t);
    if (!again || me || /_[1-9]\d*$/.test(id)) sayT = setTimeout(() => (first ? say('hi_first', id) : trip ? say('me_go', id) : say(id)), me ? 500 : trip ? 650 : 1000);
    return;
  }
  if (me) return curious();
  if (HURT.includes(t)) return watchPig();
  const st = read[t]();
  if (slideT) { mood = judge(st); return; }                                   // still filling the pen: change his face, wait with the words
  for (const k in st) if (st[k] !== prev[k]) { prev = st; react(st, k); return; }
  curious();
}
setInterval(poll, 200);
fetch('sounds/truffle/lines.json').then((r) => r.json()).then((j) => { TXT = j; }).catch(() => root.remove());

/* ============ ACTING: what his face and head do right now (shared by the small head and the full body) ============ */
let env = 0, blink = 0, nextBlink = 2, time = 0; const mv = { pitch: 0, yaw: 0, roll: 0, y: 0, x: 0, sq: 0, ear: 0 };
function acting(dt) {
  time += dt; const s = Math.sin; let key = mood, since = 9, L = TXT[line];
  const mute = voice !== 'on' || blocked, showing = talking || (mute && root.classList.contains('open')) || (mute && tab === 'me' && home && home.open());
  if (showing && L) { const c = talking ? au.currentTime : (performance.now() - startAt) / 1000; if (c < L.d + 0.3) for (const [t0, k] of L.m) if (c >= t0 - 0.06) { key = k; since = c - t0; } }
  const A = ACT[key] || { k: REST }, tg = Object.assign({}, A.k), a = CALM ? null : A.a;
  if (talking) { const v = L && L.v, i = au.currentTime * 30; let r = 0; if (v) { const p = parseInt(v[Math.floor(i)] || '0', 36) / 35, q = parseInt(v[Math.floor(i) + 1] || '0', 36) / 35; r = p + (q - p) * (i % 1); } else if (au.currentTime > 0) r = 0.6 + 0.4 * s(time * 17); env += (r - env) * Math.min(1, dt * 24); const o = 0.5 + 0.5 * s(time * 6.1), f = key === 'sad' || key === 'shh' || key === 'calm' ? 0.7 : 1; tg.jawOpen = Math.max(env * f, (tg.jawOpen || 0) * 0.5); tg.mouthO = Math.max(env * o * 0.7, (tg.mouthO || 0) * 0.6); tg.mouthWide = env * (1 - o) * 0.7; tg.mouthClosed = Math.max(0, 0.5 - env * 2.4); }
  else { env = 0; if (a === 'pant') tg.jawOpen = 0.45 + 0.3 * s(time * 14); }
  nextBlink -= dt; if (nextBlink < 0) { blink = 1; nextBlink = 1.8 + Math.random() * 3; } blink = Math.max(0, blink - dt * 5); const bl = (tg.happyEyes || 0) > 0.6 ? 0 : s(Math.PI * blink); tg.blink_L = Math.max(tg.blink_L || 0, bl); tg.blink_R = Math.max(tg.blink_R || 0, bl);
  const hit = Math.exp(-since * 4), m = { pitch: talking ? 0.04 * s(time * 5) + env * -0.05 : 0, yaw: 0.05 * s(time * 0.7), roll: 0.03 * s(time * 1.3), y: 0, x: 0, sq: 0, ear: 0.05 * s(time * 1.7) };
  if (a === 'bounce') { m.y = Math.abs(s(time * 6.5)) * 0.32; m.roll = 0.08 * s(time * 6.5); m.ear = 0.18 * s(time * 11); } else if (a === 'pop') { m.y = hit * 0.6; m.sq = -0.12 * hit; m.pitch -= 0.12 * hit; m.ear = 0.3; }
  else if (a === 'nod') m.pitch += 0.05 * s(time * 4.2); else if (a === 'tilt') m.roll = 0.15; else if (a === 'droop') { m.pitch += 0.2; m.ear = -0.5; m.roll = 0.03 * s(time * 1.1); } else if (a === 'watch') { const br = s(time * 1.5); m.pitch = 0.1 + 0.025 * br; m.yaw = 0; m.roll = 0.07 + 0.015 * s(time * 0.5); m.y = 0.05 * br; m.ear = -0.6; } else if (a === 'soft') { m.roll = -0.12; m.pitch += 0.05; m.ear = -0.2; }
  else if (a === 'lean') { m.pitch += 0.12; m.roll = 0.12; m.sq = -0.05; } else if (a === 'still') { m.roll = 0; m.yaw = 0; m.pitch = 0.04; m.ear = -0.2; } else if (a === 'shiver') { m.roll = 0.035 * s(time * 44); m.ear = -0.4; m.sq = 0.04; } else if (a === 'shake') { m.yaw = 0.16 * s(time * 34); m.sq = 0.06; m.ear = 0.35 * s(time * 34); }
  else if (a === 'back') { m.pitch -= 0.16 * Math.min(1, since * 6); m.y = 0.15 * hit; m.ear = 0.25; } else if (a === 'think') { m.roll = -0.17; m.pitch -= 0.1; m.yaw = 0.22; } else if (a === 'giggle') { m.y = Math.abs(s(time * 15)) * 0.16; m.roll = 0.09 * s(time * 7); m.ear = 0.25 * s(time * 15); } else if (a === 'cough') { m.pitch += 0.28 * Math.exp(-since * 7); m.sq = 0.08 * hit; }
  else if (a === 'sniff') { m.pitch -= 0.1; m.y = 0.06 * Math.abs(s(time * 16)); } else if (a === 'wobble') m.roll = 0.17 * s(time * 7); else if (a === 'squash') m.sq = 0.16 + 0.04 * s(time * 9); else if (a === 'nudge') { m.x = 0.25 * s(time * 5); m.roll = 0.07 * s(time * 5); } else if (a === 'pant') { m.y = 0.05 * s(time * 14); m.ear = -0.3; }
  const quick = /shiver|shake|giggle|cough|bounce|pant|nudge/.test(a || '') ? 30 : 8; for (const k in mv) mv[k] += (m[k] - mv[k]) * Math.min(1, dt * quick);
  return { tg, mv, key };
}
const val = {};
function morph(m, tg, dt, tagId) { for (const k in m.morphTargetDictionary) { const id = tagId + k; val[id] = (val[id] || 0) + ((tg[k] || 0) - (val[id] || 0)) * Math.min(1, dt * (/jaw|mouth|blink/.test(k) ? 26 : 10)); m.morphTargetInfluences[m.morphTargetDictionary[k]] = val[id]; } }

/* ============ HIS OWN PAGE (full body, loaded only when it is opened) ============ */
export const api = { say, close, wake, acting, morph, toggleVoice, voiceUI, look: null, text: (id) => TXT[id] || {}, line: () => line, talking: () => talking, state: () => tab, time: () => au.currentTime, voice: () => (blocked && voice === 'on' ? 'ask' : voice), press, go, goStep: (t, i) => { go(t); if (i) setTimeout(() => toStep(i), 60); } };
let opening = null, want = false;
async function openHome() {
  const boot = document.body.classList.contains('tfboot'); if (document.body.classList.contains('tfon') && !boot) return; want = true;
  if (!opening) opening = import('./truffle_home.js').then((m) => m.create(api)); home = await opening; if (boot) { await home.ready; gate = true; window.__start = startGate; } document.body.classList.remove('tfboot'); if (!want) { gate = false; window.__start = null; return; }                                        // the visitor picked a tab while his page was still loading
  if (['castration', 'welfare', 'play'].some((t) => document.querySelector('#tabs [data-s=' + t + '].on'))) go('overview');       // stops their own sounds and games first
  close(); home.show(); document.body.classList.add('tfon', 'tfhome'); if (boot && window.__load) requestAnimationFrame(() => requestAnimationFrame(() => window.__load.done('me'))); voiceUI(); try { history.replaceState(null, '', '#truffle'); } catch (_) {} poll();
}
function closeHome(jump) { want = false; if (!document.body.classList.contains('tfon')) return; if (jump) leaving = performance.now() + 620; document.body.classList.remove('tfon', 'tfhome'); dispatchEvent(new Event('resize')); home.hide(jump && ready ? $('tgH') : null); if (location.hash === '#truffle') try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {} }
document.addEventListener('truffle:home', openHome);
$('tabs').addEventListener('click', (e) => {
  const b = e.target.closest('button'), cl = document.body.classList; if (!b) return;
  if (home && cl.contains('labwait') && cl.contains('tfhome')) { e.stopPropagation(); return home.travel(() => b.click()); }      // the pig is still on its way: remember the place and go there as soon as he is here
  closeHome(true);
}, true);
addEventListener('hashchange', () => { if (location.hash === '#truffle') openHome(); });
const START = document.body.classList.contains('tfboot'); if (START) openHome().catch((e) => { console.warn('Truffle page not loaded', e); opening = null; document.body.classList.remove('tfon', 'tfboot', 'tfhome'); });

/* ============ THE HEAD ============ */
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true }); R.setPixelRatio(Math.max(2, Math.min(devicePixelRatio || 1, 3))); R.setSize(182, 182, false); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.25;
$('tgH').append(R.domElement); R.domElement.setAttribute('aria-hidden', 'true');
const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24.3, 1, 1, 80); cam.position.set(0, 7.3, 27.5); cam.lookAt(0, 7.0, 0);
S.add(new THREE.HemisphereLight(0xfff6ee, 0xe9c9c4, 2.3)); const sun = new THREE.DirectionalLight(0xfff1e0, 2.2); sun.position.set(4, 14, 14); S.add(sun);
const holder = new THREE.Group(); holder.position.y = 4.4; S.add(holder);
const mask = new THREE.TextureLoader().load('models/truffle_fur_mask.png'); mask.flipY = false; mask.anisotropy = 4;
const fur = (base, l) => furCoat(THREE, base, l, mask, { len: 0.2, drop: 0.5, hairs: 300, hemi: [0xfff6ee, 0xe9c9c4, 2.3], sun: [0xfff1e0, 2.2, 4, 14, 14] });
const bones = {}, base = {}, par = {}, morphs = [];
const noHead = () => { root.style.visibility = 'hidden'; };     // no head file: the page simply works without him
window.__load.file('head').then((b) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(b, '', (g) => {
  g.scene.position.y = -4.4; holder.add(g.scene); const skin = [], coats = [];
  g.scene.traverse((o) => { if (o.isBone) bones[o.name] = o; if (!o.isMesh) return; o.frustumCulled = false; if (o.material.map) o.material.map.anisotropy = 8; if (o.morphTargetDictionary) morphs.push(o); if (o.material.name === 'Truffle_Skin') skin.push(o); });
  skin.forEach((o) => { o.boundingSphere = new THREE.Sphere(); for (let i = 1; i <= 5; i++) { const c = new THREE.SkinnedMesh(o.geometry, fur(o.material, i / 5)); c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); c.bind(o.skeleton, o.bindMatrix); c.morphTargetInfluences = o.morphTargetInfluences; c.morphTargetDictionary = o.morphTargetDictionary; c.frustumCulled = false; c.boundingSphere = o.boundingSphere; c.renderOrder = i + 1; o.parent.add(c); coats.push(c); } }); trim(mask, skin, coats);
  S.updateMatrixWorld(true); skin.forEach((o) => o.computeBoundingSphere()); ['head', 'eye_L', 'eye_R', 'ear_L', 'ear_tip_R'].forEach((n) => { base[n] = bones[n].quaternion.clone(); par[n] = bones[n].parent.getWorldQuaternion(new THREE.Quaternion()); });
  ready = true; frame(0.03);
}, noHead), noHead);
const look = { x: 0, y: 0, tx: 0, ty: 0 }, E = new THREE.Euler(), q = new THREE.Quaternion(), qi = new THREE.Quaternion();
api.look = look; addEventListener('pointermove', (e) => { if (HURT.includes(tab)) return; const b = $('tgH').getBoundingClientRect(); look.tx = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / (innerWidth * 0.5))); look.ty = Math.max(-1, Math.min(1, (b.top + b.height / 2 - e.clientY) / (innerHeight * 0.6))); });
const turn = (n, pitch, yaw, roll) => { q.setFromEuler(E.set(pitch, yaw, roll)); bones[n].quaternion.copy(base[n]).premultiply(qi.copy(par[n]).invert().multiply(q).multiply(par[n])); };   // always from the rest pose, so it can never add up
function frame(dt) {
  const { tg, mv, key } = acting(dt); morphs.forEach((m) => morph(m, tg, dt, m.name));
  look.x += (look.tx - look.x) * Math.min(1, dt * 6); look.y += (look.ty - look.y) * Math.min(1, dt * 6);
  turn('head', -look.y * 0.18 + mv.pitch, look.x * 0.4 + mv.yaw, mv.roll); const up = key === 'uh' ? 0.3 : 0; turn('eye_L', -look.y * 0.25 - up, look.x * 0.35 + up, 0); turn('eye_R', -look.y * 0.25 - up, look.x * 0.35 + up, 0);
  turn('ear_L', 0, 0, mv.ear); turn('ear_tip_R', mv.ear, 0, 0);
  holder.scale.set(1 - mv.sq, 1 + mv.sq * 0.45, 1); holder.position.x = mv.x; holder.position.y = 4.4 + mv.y; R.render(S, cam);
}
let last = 0; const loop = (now) => { requestAnimationFrame(loop); const busy = talking || mood || root.classList.contains('open'), gap = busy ? 30 : 60; if (!ready || document.hidden || !root.classList.contains('show') || now - last < gap) return; const dt = Math.min((now - last) / 1000, 0.1); last = now; frame(dt); };   // about 30 frames a second when active, half that when he is quiet
requestAnimationFrame(loop);
window.__truffle = { say, close, api, idle: () => { lastAct = spoke = -1e6; }, state: () => ({ tab, mood, line, voice, talking, nudges, ready, jaw: val.HeadjawOpen || 0 }) };
voiceUI();
