// Truffle's short soft fur: thin copies of his skin, each a little further out. The light on the fur changes slowly over the body, so it is worked out once per point
// of the model (the same formula as the skin: one sky light, one sun, fully rough) and not again for every pixel of every layer. That is what makes it fast.
// o: { len, drop, hairs, hemi: [sky, ground, strength], sun: [colour, strength, x, y, z] }
export function fur(T, base, layer, mask, o) {
  const m = new T.MeshBasicMaterial({ map: base.map, color: base.color, transparent: true, depthWrite: false, side: base.side }); m.name = base.name + '_Fur';
  m.forceSinglePass = true;                                                      // front and back of a layer in one go, not two
  const c = (h, k) => new T.Color(h).multiplyScalar(k), U = { uL: { value: layer }, uM: { value: mask }, uSky: { value: c(o.hemi[0], o.hemi[2]) }, uGr: { value: c(o.hemi[1], o.hemi[2]) }, uSun: { value: c(o.sun[0], o.sun[1]) }, uDir: { value: new T.Vector3(o.sun[2], o.sun[3], o.sun[4]).normalize() } };
  const f0 = 0.04 * (base.specularIntensity ?? 1), f90 = base.specularIntensity ?? 1;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = `uniform float uL;uniform vec3 uSky,uGr,uSun,uDir;varying vec2 vF;varying vec3 vDf,vDb,vSf,vSb;
void lit(vec3 n,vec3 v,out vec3 d,out vec3 sp){float nl=clamp(dot(n,uDir),0.,1.),nv=clamp(dot(n,v),0.,1.),vh=clamp(dot(v,normalize(v+uDir)),0.,1.),f=exp2((-5.55473*vh-6.98316)*vh);
 d=(mix(uGr,uSky,.5*n.y+.5)+uSun*nl)*.3183099;sp=uSun*nl*(${f0.toFixed(4)}*(1.-f)+${f90.toFixed(4)}*f)*.5/max(nl+nv,1e-4)*.3183099;}
` + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvF=vMapUv;').replace('#include <project_vertex>', `vec3 fN=normalize(mat3(modelMatrix)*objectNormal);vec4 fW=modelMatrix*vec4(transformed,1.);fW.xyz+=(fN+vec3(0.,-${o.drop}*uL,0.))*uL*${o.len};vec4 mvPosition=viewMatrix*fW;gl_Position=projectionMatrix*mvPosition;
vec3 fV=normalize(cameraPosition-fW.xyz);lit(fN,fV,vDf,vSf);lit(-fN,fV,vDb,vSb);`);
    s.fragmentShader = `uniform float uL;uniform sampler2D uM;varying vec2 vF;varying vec3 vDf,vDb,vSf,vSb;float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
` + s.fragmentShader.replace('#include <map_fragment>', `float k=texture2D(uM,vF).r;if(k<.04)discard;vec2 g=vF*${o.hairs.toFixed(1)};float px=length(fwidth(g)),R=.47*(1.-uL*.72),avg=min(1.,3.6*R*R)*clamp((k-uL)/(.65*k)+.08,0.,1.),far=smoothstep(.35,1.1,px),al=avg;
if(far<1.){vec2 id=floor(g);float a=hh(id),b=hh(id+7.7);vec2 q=fract(g)-.5-(vec2(a,b)-.5)*.4;float cov=smoothstep(uL-.14,uL+.05,(.35+.65*a)*k)*(1.-smoothstep(R-px*.6-.05,R+px*.6+.05,length(q)));al=mix(cov,avg,far);}
if(al<.015)discard;
#include <map_fragment>
diffuseColor.a*=al;diffuseColor.rgb*=mix(.93,1.12,uL);`).replace('#include <opaque_fragment>', 'outgoingLight=gl_FrontFacing?diffuseColor.rgb*vDf+vSf:diffuseColor.rgb*vDb+vSb;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'truffur' + o.hairs; return m;
}

// Bare skin (snout, inside of the ears, under the bandana) has no hair: those triangles are put last in the list and the fur layers stop before them. The skin itself draws all of them.
// skins: the skin meshes; coats: all fur layers on them
export function trim(mask, skins, coats) {
  const go = () => {
    const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); let D;
    try { g.drawImage(mask.image, 0, 0, N, N); D = g.getImageData(0, 0, N, N).data; } catch (e) { return; }
    const hair = new Map();
    skins.forEach((m) => {
      const G = m.geometry; if (hair.has(G) || !G.index || !G.attributes.uv) return; const I = G.index, U = G.attributes.uv, a = [], b = [];
      for (let t = 0; t < I.count; t += 3) {
        let x0 = 9, x1 = -9, y0 = 9, y1 = -9; const v = [I.getX(t), I.getX(t + 1), I.getX(t + 2)];
        for (const k of v) { const x = U.getX(k), y = U.getY(k); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        let hit = x0 < 0 || y0 < 0 || x1 > 1 || y1 > 1;                          // outside the picture: keep it
        for (let y = Math.max(0, Math.floor(y0 * N) - 2), Y = Math.min(N - 1, Math.ceil(y1 * N) + 2); y <= Y && !hit; y++) for (let x = Math.max(0, Math.floor(x0 * N) - 2), X = Math.min(N - 1, Math.ceil(x1 * N) + 2); x <= X; x++) if (D[(y * N + x) * 4] > 5) { hit = true; break; }
        (hit ? a : b).push(...v);
      }
      I.array.set(a); I.array.set(b, a.length); I.needsUpdate = true; hair.set(G, a.length); const was = m.onBeforeRender; m.onBeforeRender = function (...q) { G.setDrawRange(0, Infinity); was.apply(this, q); };
    });
    coats.forEach((m) => { const n = hair.get(m.geometry); if (n !== undefined) m.onBeforeRender = () => m.geometry.setDrawRange(0, n); });
  };
  let n = 0; const wait = () => { if (mask.image && mask.image.width) go(); else if (n++ < 100) setTimeout(wait, 100); }; wait();
}
