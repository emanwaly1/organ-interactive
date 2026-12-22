// Truffle's own page: the start of the trip. Full body, four places to go, nine questions he answers.
// Loaded by truffle_guide.js only when this page is opened. When the visitor picks a place he jumps into the corner and becomes the small head.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { GROUPS, openGroup } from './lab_nav.js';

const STOPS = { body: 'How does he work?', home: 'How does he live?', hurt: 'What can hurt him?', turn: 'Build him a good life' };
const ASK = [                                          // question, recording, where "Show me" goes
  ['What happens when you eat?', 'q_01_eating', ['eating', 0]], ['How do you cool down?', 'q_05_cooling', ['air', 0, 'hot']], ['How do you walk on such small hooves?', 'q_03_walking', ['walk', 0]],
  ['Why do pigs bite each other’s tails?', 'q_07_tail_biting', ['path', 3]], ['Why do pigs get stomach ulcers?', 'q_02_stomach_ulcers', ['path', 2]], ['Why do some pigs become lame?', 'q_04_lameness', ['path', 5]],
  ['How does lung disease affect pigs?', 'q_06_lungs', ['path', 1]], ['What causes shoulder ulcers in sows?', 'q_08_shoulder_ulcers', ['path', 4]], ['What does a good farm look like?', 'q_09_good_farm', ['welfare', 0]]];
const CSS = `
#tf{position:fixed;inset:0;z-index:3;display:none;overflow:hidden;color:var(--text)}#tf.on,#tf.fly{display:block}
#tfG{position:absolute;inset:0;background:radial-gradient(ellipse 60% 26% at 31% 84%,#8fcfa0 0 60%,transparent 100%),linear-gradient(#d9f0e1,#bfe5ca);transition:opacity .45s}
#tfS{position:absolute;left:0;top:var(--itop,64px);bottom:0;width:58%;touch-action:pan-y;cursor:grab;transform-origin:50% 38%}#tfS canvas{position:absolute;inset:0;width:100%;height:100%}
#tfL{position:absolute;left:0;right:0;top:50%;text-align:center;font-weight:700;color:var(--c2)}#tfL:empty{display:none}
#tfB{position:absolute;left:50%;top:18px;transform:translateX(-50%);width:max-content;max-width:min(430px,92%);padding:12px 18px;background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:var(--sh);font-weight:700;font-size:1.08rem;line-height:1.35;text-align:center;opacity:0;transition:opacity .2s;pointer-events:none}
#tfB.open{opacity:1;pointer-events:auto}#tfB::after{content:"";position:absolute;left:50%;bottom:-9px;width:16px;height:16px;margin-left:-8px;background:#fff;border:solid var(--line);border-width:0 1px 1px 0;transform:rotate(45deg)}
#tfN{display:block;margin:9px auto 0;background:var(--c);border-color:var(--c);color:#fff;min-height:36px}#tfN[hidden]{display:none}
#tfM{position:absolute;left:20px;bottom:20px;display:flex;align-items:center;gap:8px;min-width:44px;min-height:44px;padding:0 12px;border-radius:999px;background:#fff}#tfM svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#tfM.ask{background:var(--c);border-color:var(--c);color:#fff}#tfM.ask::after{content:"Hear him"}
#tfP{position:absolute;right:16px;top:calc(var(--itop,64px) + 4px);bottom:16px;width:min(42%,480px);overflow:auto;padding:20px 22px;transition:opacity .15s}
#tfP h2{margin:0 0 12px;font-size:1.35rem;line-height:1.2}#tfP h3{margin:20px 0 8px;font-size:1rem}
#tfT{display:grid;grid-template-columns:1fr 1fr;gap:8px}#tfT button{display:grid;grid-template-columns:30px 1fr;column-gap:9px;align-items:center;text-align:left;border-radius:14px;padding:11px 12px;white-space:normal}
#tfT svg{grid-row:1/3;width:26px;height:26px;fill:none;stroke:var(--c2);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#tfT b{font-size:.95rem}#tfT small{font-weight:500;color:var(--muted);line-height:1.25;font-size:.78rem}
#tfT button:first-child{background:var(--c);border-color:var(--c);color:#fff}#tfT button:first-child svg{stroke:#fff}#tfT button:first-child small{color:#fff}
#tfW{margin:-4px 0 12px;font-size:.82rem;font-weight:600;color:var(--muted)}#tfW i{display:block;height:6px;margin-top:5px;border-radius:6px;background:#d9e7e0;overflow:hidden}#tfW b{display:block;height:100%;width:4%;border-radius:6px;background:var(--c);transition:width .25s}#tfW.go{color:var(--c2)}
#tfQ{display:grid;gap:5px}#tfQ button{text-align:left;border-radius:12px;padding:8px 12px;font-size:.88rem;min-height:36px;white-space:normal}#tfQ button.done:not(.on){color:var(--muted)}
#tf.fly{pointer-events:none}#tf.fly #tfG,#tf.fly #tfP,#tf.fly #tfB,#tf.fly #tfM{opacity:0}#tf.fly #tfS{transition:transform .58s cubic-bezier(.5,-.25,.6,1)}
body.tfon #viewer,body.tfon #info,body.tfon #layers,body.tfon #bLay,body.tfon #bEye,body.tfon #legend,body.tfon #axis,body.tfon #pick,body.tfon #wxfx,body.tfon #wxhud,body.tfon #airhud,body.tfon #life,body.tfon #wgame{display:none!important}
@media (max-width:820px){#tfS{width:100%;bottom:auto;height:46dvh}#tfG{background:radial-gradient(ellipse 80% 12% at 50% 50%,#8fcfa0 0 60%,transparent 100%),linear-gradient(#d9f0e1,#bfe5ca)}
#tfB{top:4px;font-size:.92rem;padding:8px 14px;border-radius:16px;z-index:2}#tfM{left:10px;bottom:10px}
#tfP{left:0;right:0;width:auto;bottom:0;top:calc(var(--itop,64px) + 46dvh);border-radius:22px 22px 0 0;padding:14px 14px 24px}#tfP h2{font-size:1.1rem;margin-bottom:9px}#tfT button{padding:9px 10px}#tfQ button{min-height:42px}}
@media (prefers-reduced-motion:reduce){#tf *{transition:none!important}}`;

export async function create(api) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const el = document.createElement('section'); el.id = 'tf'; el.setAttribute('aria-label', 'Truffle, your guide');
  el.innerHTML = '<div id="tfG"></div><div id="tfS"><div id="tfL">Waking Truffle up…</div><div id="tfB"><span id="tfC" aria-live="polite"></span><button id="tfN" type="button" hidden>Show me</button></div><button id="tfM" type="button"></button></div><div id="tfP" class="card"><h2>Where do we go?</h2><div id="tfW"><span>Getting the farm ready…</span><i><b></b></i></div><div id="tfT"></div><h3>Or ask me something</h3><div id="tfQ"></div></div>';
  document.body.append(el); const $ = (i) => document.getElementById(i), box = $('tfS');
  let qi = -1, open = false, spin = 0, spinTo = 0, on = false, cur = null, mix = null, segs = null, t0 = 0; const acts = {}, bones = {}, rest = {}, pose = {}, morphs = [];
  const labUp = () => !document.body.classList.contains('labwait'); let wish = null;
  const travel = (f) => { api.wake(); if (labUp()) return f(); wish = f; $('tfW').classList.add('go'); };                       // picked before the farm is ready: go there as soon as it is
  document.addEventListener('lab:ready', () => { $('tfW').remove(); if (wish) { const f = wish; wish = null; setTimeout(f, 60); } });
  GROUPS.filter((g) => STOPS[g.id]).forEach((g) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = g.ic + '<b>' + g.n + '</b><small>' + STOPS[g.id] + '</small>'; b.addEventListener('click', () => travel(() => openGroup(g.id))); $('tfT').append(b); });
  const mark = () => [...$('tfQ').children].forEach((b, i) => { b.classList.toggle('on', i === qi); b.setAttribute('aria-pressed', i === qi); });
  ASK.forEach((q, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q[0]; b.addEventListener('click', () => { if (qi === i) return api.close(); api.wake(); api.say(q[1]); b.classList.add('done'); }); $('tfQ').append(b); });
  $('tfN').addEventListener('click', () => { const g = ASK[qi][2]; api.close(); travel(() => { api.goStep(g[0], g[1]); if (g[2]) setTimeout(() => api.press('#extra [data-a=airp][data-v=' + g[2] + ']'), 90); }); });
  $('tfM').addEventListener('click', () => { if (api.voice() === 'ask') { api.wake(); api.say('me_hello'); } else api.toggleVoice(); });

  if (labUp()) $('tfW').remove(); else { const src = document.getElementById('pbi'), iv = setInterval(() => { const b = document.querySelector('#tfW b'); if (!b) return clearInterval(iv); b.style.width = src && src.style.width || '4%'; }, 200); }
  const R = new T.WebGLRenderer({ antialias: true, alpha: true }); R.setPixelRatio(Math.min(Math.max(devicePixelRatio || 1, 1.5), 2)); R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.2; box.prepend(R.domElement); R.domElement.setAttribute('aria-hidden', 'true');
  const S = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 1, 120);
  S.add(new T.HemisphereLight(0xfff6ee, 0xcfe3cc, 2.2)); const sun = new T.DirectionalLight(0xfff1e0, 2.2); sun.position.set(6, 15, 14); S.add(sun);
  const sh = document.createElement('canvas'); sh.width = sh.height = 128; { const c = sh.getContext('2d'), g = c.createRadialGradient(64, 64, 8, 64, 64, 62); g.addColorStop(0, 'rgba(30,80,50,.42)'); g.addColorStop(1, 'rgba(30,80,50,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
  const blob = new T.Mesh(new T.PlaneGeometry(9, 7), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sh), transparent: true, depthWrite: false })); blob.rotation.x = -Math.PI / 2; blob.position.y = 0.02; S.add(blob);
  const man = new T.Group(); S.add(man);
  const fit = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; const k = Math.tan(13 * Math.PI / 180), lo = -1.1, hi = w < 600 ? 15 : 14.6, d = Math.max((hi - lo) / 2 / k, 10.5 / 2 / k / cam.aspect) + 2; cam.position.set(0, 8.2, d); cam.lookAt(0, (hi + lo) / 2, 0); cam.updateProjectionMatrix(); };   // feet at the bottom, free room above the hair for the words
  new ResizeObserver(() => requestAnimationFrame(fit)).observe(box);
  const mask = new T.TextureLoader().load('models/truffle_fur_mask.png'); mask.flipY = false; mask.anisotropy = 4;
  const fur = (base, l) => { const m = base.clone(); m.normalMap = null; m.transparent = true; m.depthWrite = false; if ('sheen' in m) m.sheen = 0; m.onBeforeCompile = (s) => { s.uniforms.uL = { value: l }; s.uniforms.uM = { value: mask };
    s.vertexShader = 'uniform float uL;varying vec2 vF;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvF=vMapUv;').replace('#include <project_vertex>', 'vec3 fN=normalize(mat3(modelMatrix)*objectNormal);vec4 fW=modelMatrix*vec4(transformed,1.);fW.xyz+=(fN+vec3(0.,-.55*uL,0.))*uL*.17;vec4 mvPosition=viewMatrix*fW;gl_Position=projectionMatrix*mvPosition;');
    s.fragmentShader = 'uniform float uL;uniform sampler2D uM;varying vec2 vF;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nvec2 g=vF*620.;vec2 id=floor(g);float a=hh(id),b=hh(id+7.7),k=texture2D(uM,vF).r;if(k<.04)discard;float px=length(fwidth(g)),R=.47*(1.-uL*.72);vec2 q=fract(g)-.5-(vec2(a,b)-.5)*.4;float cov=smoothstep(uL-.14,uL+.05,(.35+.65*a)*k)*(1.-smoothstep(R-px*.6-.05,R+px*.6+.05,length(q))),avg=min(1.,3.6*R*R)*clamp((k-uL)/(.65*k)+.08,0.,1.);float al=mix(cov,avg,smoothstep(.35,1.1,px));if(al<.015)discard;diffuseColor.a*=al;diffuseColor.rgb*=mix(.93,1.12,uL);'); }; m.customProgramCacheKey = () => 'tffur'; return m; };
  const play = (n, once) => { const a = acts[n]; if (!a || (a === cur && !once)) return; a.reset(); a.setLoop(once ? T.LoopOnce : T.LoopRepeat, Infinity); a.clampWhenFinished = true; a.fadeIn(0.3).play(); if (cur && cur !== a) cur.fadeOut(0.3); cur = a; };
  let hold = 0, loaded; const ready = new Promise((ok) => { loaded = ok; });
  new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load('models/truffle_full.glb', (g) => {
    const skin = []; man.add(g.scene);
    g.scene.traverse((o) => { if (o.isBone) bones[o.name] = o; if (!o.isMesh) return; o.frustumCulled = false; if (o.material.map) o.material.map.anisotropy = 8; if (o.morphTargetDictionary) morphs.push(o); if (o.material.name === 'Truffle_Skin' && o.isSkinnedMesh) skin.push(o); });
    const N = innerWidth < 700 ? 5 : 9, mats = Array.from({ length: N }, () => null);
    skin.forEach((o) => { for (let i = 0; i < N; i++) { const c = new T.SkinnedMesh(o.geometry, mats[i] || (mats[i] = fur(o.material, (i + 1) / N))); c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); c.bind(o.skeleton, o.bindMatrix); if (o.morphTargetDictionary) { c.morphTargetInfluences = o.morphTargetInfluences; c.morphTargetDictionary = o.morphTargetDictionary; } c.frustumCulled = false; c.renderOrder = i + 1; o.parent.add(c); } });
    man.updateMatrixWorld(true); ['head', 'eye_L', 'eye_R', 'ear_L', 'ear_R'].forEach((n) => { if (bones[n]) { rest[n] = bones[n].parent.getWorldQuaternion(new T.Quaternion()); pose[n] = bones[n].quaternion.clone(); } });
    mix = new T.AnimationMixer(g.scene); g.animations.forEach((c) => { acts[c.name] = mix.clipAction(c); }); play('Wave', true); hold = 2.7; $('tfL').textContent = ''; loaded();
  }, undefined, () => { loaded(); $('tfL').textContent = 'Truffle could not load. You can still pick a place to go.'; });
  let dragX = null; box.addEventListener('pointerdown', (e) => { if (e.target.tagName === 'CANVAS') dragX = e.clientX; }); addEventListener('pointermove', (e) => { if (dragX === null) return; spinTo += (e.clientX - dragX) * 0.009; dragX = e.clientX; }); addEventListener('pointerup', () => { dragX = null; spinTo = Math.round(spinTo / 6.2832) * 6.2832; });
  const E = new T.Euler(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), look = { x: 0, y: 0 };
  const turn = (n, p, y, r) => { if (!bones[n]) return; q1.setFromEuler(E.set(p, y, r)); bones[n].quaternion.premultiply(q2.copy(rest[n]).invert().multiply(q1).multiply(rest[n])); };
  const caption = () => { if (!open || !segs) return; const c = api.talking() ? api.time() : (performance.now() - t0) / 1000; let x = segs[0][1]; for (const [a, s] of segs) if (c >= a - 0.05) x = s; if ($('tfC').textContent !== x) $('tfC').textContent = x; };
  function frame(dt) {
    if (!mix) return; for (const n in pose) bones[n].quaternion.copy(pose[n]); mix.update(dt); for (const n in pose) pose[n].copy(bones[n].quaternion);     // the look is added fresh every frame, so it never piles up
    hold -= dt; if (hold < 0) play(api.talking() ? 'Talk' : 'Idle');
    const { tg, mv, key } = api.acting(dt); morphs.forEach((m) => api.morph(m, tg, dt, 'full' + m.name)); caption();
    const L = api.look || look; look.x += (L.tx - look.x || 0) * Math.min(1, dt * 5); look.y += (L.ty - look.y || 0) * Math.min(1, dt * 5); const up = key === 'uh' ? 0.25 : 0;
    turn('head', -look.y * 0.1 + mv.pitch * 0.8, look.x * 0.22 + mv.yaw, mv.roll * 0.8); turn('eye_L', -look.y * 0.2 - up, look.x * 0.3 + up, 0); turn('eye_R', -look.y * 0.2 - up, look.x * 0.3 + up, 0); turn('ear_L', 0, 0, mv.ear * 0.7); turn('ear_R', 0, 0, -mv.ear * 0.7);
    spin += (spinTo - spin) * Math.min(1, dt * 7); man.rotation.y = spin; man.position.set(mv.x, mv.y * 1.1, 0); man.scale.set(1 + mv.sq * 0.2, 1 - mv.sq * 0.35, 1 + mv.sq * 0.2); blob.scale.setScalar(1 - mv.y * 0.15);
    R.render(S, cam);
  }
  let last = 0; const loop = (now) => { if (!on) return; requestAnimationFrame(loop); if (document.hidden || now - last < 14) return; const dt = Math.min((now - last) / 1000, 0.06); last = now; frame(dt); };
  // his look follows the pointer from the middle of his own stage
  const home = {
    ready,
    mute: $('tfM'), open: () => open,
    say(t, id) { qi = ASK.findIndex((q) => q[1] === id); mark(); open = !!t; $('tfB').classList.toggle('open', open); $('tfN').hidden = qi < 0; segs = open && qi >= 0 ? api.text(id).s : null; t0 = performance.now(); if (open) $('tfC').textContent = segs ? segs[0][1] : t; },
    show() { el.classList.remove('fly'); box.style.transform = ''; el.classList.add('on'); fit(); if (!on) { on = true; last = performance.now(); requestAnimationFrame(loop); } if (mix) { play('Wave', true); hold = 2.7; } },
    hide(to) { el.classList.remove('on'); const end = () => { el.classList.remove('fly'); box.style.transform = ''; on = false; };
      if (!to || matchMedia('(prefers-reduced-motion: reduce)').matches) return end();
      el.classList.add('fly'); play('Happy', true); const a = box.getBoundingClientRect(), p = matchMedia('(max-width:820px)').matches, x = innerWidth - (p ? 42 : 66), y = innerHeight * (p ? 0.5 : 0.88); void box.offsetWidth;
      box.style.transform = 'translate(' + (x - a.left - a.width / 2) + 'px,' + (y - a.top - a.height * 0.38) + 'px) scale(' + (p ? 0.16 : 0.2) + ')'; setTimeout(end, 600); },
    frame
  };
  setInterval(() => { if (on) $('tfM').classList.toggle('ask', api.voice() === 'ask'); }, 250);
  return home;
}
