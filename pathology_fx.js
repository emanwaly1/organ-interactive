// How each disease LOOKS on the 3D pig. Every lesion is painted on the healthy anatomy, in its real place, and grows in stages (t = 0 healthy ... 1 severe).
// References for place, colour and order of the stages:
//   Enzootic pneumonia: Merck Veterinary Manual, Mycoplasmal Pneumonia in Pigs; Vet Res 2023, doi 10.1186/s13567-023-01136-2 (cranial, middle, accessory lobes, then the cranial part of the caudal lobes; purple to grey, sharply lobular)
//   Gastric ulcer: Merck Veterinary Manual, Gastric Ulcers in Pigs (inside the stomach, white pars esophagea -> yellow, rough keratin -> fissures -> crater around the esophageal opening)
//   Tail biting: Harley et al. scale (0 none, 1 punctures, 2 swelling and infection, 3 partial loss, 4 total loss), Porcine Health Management 2024, doi 10.1186/s40813-024-00374-w
//   Shoulder ulcer: Lund / Jensen stages 1-4 over the tuber of the scapular spine, Porcine Health Management 2019, doi 10.1186/s40813-018-0108-3
//   Claw lesions: outer hind claw; long toe, wall cracks, heel erosion, white line, Iowa State University Claw Lesions; Zinpro swine lesion guide
//   Hock: lesions of the talus, medial side, Vet Pathol 2017, doi 10.1177/0300985816688743; marginal osteophytes, Acta Vet Scand, PMC2268693
//   Congestion and edema: Merck Veterinary Manual, Acute left heart failure (enlarged lung, rib marks, wide interlobular septa); 3tres3 Atlas of swine pathology
import * as THREE from 'three';

const NOISE = `
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){return vec3(h13(p),h13(p+17.3),h13(p+41.7));}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*vn(p)+.27*vn(p*2.1+3.)+.15*vn(p*4.3+7.)+.08*vn(p*8.9+1.);}
vec4 cells(vec3 p){vec3 i=floor(p),f=fract(p),c=vec3(0);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),o=g+h33(i+g)-f;float d=dot(o,o);if(d<a){b=a;a=d;c=p+o;}else if(d<b)b=d;}return vec4(c,sqrt(b)-sqrt(a));}
`;
const ON = { value: 0 };                                                          // 0 = every part healthy: the painting is skipped, so it costs nothing in the other tabs
// one patch for all: "code" may change col (colour), rough (wetness) and hgt (relief in metres)
function patch(m, id, U, vert, code, extra = '') {
  m.onBeforeCompile = (s) => {
    U = Object.assign({ uOn: ON }, U); Object.assign(s.uniforms, U); const decl = Object.keys(U).map((k) => 'uniform ' + (U[k].value.isVector3 ? 'vec3 ' : 'float ') + k + ';').join('');
    s.vertexShader = decl + 'varying vec3 vL;\n' + (vert.head || '') + '\n' + s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nif(uOn>.5){' + (vert.normal || '') + '}').replace('#include <begin_vertex>', '#include <begin_vertex>\nvL=position;\nif(uOn>.5){' + (vert.body || '') + '}');
    s.fragmentShader = decl + 'varying vec3 vL;float gH;float gR;float gE;\n' + (vert.fhead || '') + NOISE + extra + '\n' + s.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\ngH=0.;gR=-1.;gE=0.;\nif(uOn>.5){vec3 col=pow(max(diffuseColor.rgb,0.),vec3(1./2.2));float rough=-1.,hgt=0.,glow=0.;\n' + code + '\ndiffuseColor.rgb=pow(max(col,0.),vec3(2.2));gH=hgt;gR=rough;gE=glow;}')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(gR>=0.)roughnessFactor=gR;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*gE;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(uOn>.5){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2);normal=normalize(abs(dt)*normal-gr);}');
  };
  m.customProgramCacheKey = () => 'lesion-' + id; m.needsUpdate = true;
}

export function create({ items, model }) {
  const U = {}; ['uTail', 'uSho', 'uClaw', 'uHock', 'uPneu', 'uCong', 'uGas', 'uCut', 'uBone'].forEach((k) => { U[k] = { value: 0 }; });
  const of = (re) => items.filter((i) => re.test(i.name));

  /* ---------- SKIN: tail, shoulder, claw, hock ---------- */
  const body = of(/^Pig_Body$/).find((i) => i.mesh.geometry.attributes.position.count > 20000) || of(/^Pig_Body/).sort((a, b) => b.mesh.geometry.attributes.position.count - a.mesh.geometry.attributes.position.count)[0];
  const plain = body.mesh.geometry, geo = plain.clone(), P = geo.attributes.position, n = P.count, tail = tailMap(geo, body.mesh.skeleton);
  geo.setAttribute('aLes', new THREE.BufferAttribute(tail.a, 2)); geo.morphAttributes = plain.morphAttributes; geo.morphTargetsRelative = plain.morphTargetsRelative; body.mesh.geometry = geo; Object.defineProperty(body.mesh.userData, 'plainGeo', { value: plain });      // hidden from copying: a plain entry made every copied pig write the whole body out as text
  const skinVert = {
    head: 'attribute vec2 aLes;varying vec2 vT;uniform vec3 uTailC;',
    fhead: 'varying vec2 vT;',
    normal: 'if(aLes.x>.5&&aLes.y>1.-.62*smoothstep(.55,1.,uTail))objectNormal=normalize(mix(uTailN,objectNormal,exp(-(aLes.y-(1.-.62*smoothstep(.55,1.,uTail)))*160.)*.8));',
    body: `vT=aLes;
if(aLes.x>.5){
 float tc=1.-.62*smoothstep(.55,1.,uTail);
 if(aLes.y>=0.){transformed+=objectNormal*.0042*smoothstep(.12,.5,uTail)*smoothstep(.25,.6,aLes.y)*(1.-smoothstep(tc-.02,tc+.02,aLes.y)*.6);if(aLes.y>tc){float kc=exp(-(aLes.y-tc)*160.)*.9;transformed=mix(uTailC,transformed,kc);vL=mix(uTailC,position,kc);}}
 vec3 hk=(position-vec3(-.553,.212,-.113))/vec3(.075,.062,.06);transformed+=objectNormal*.0135*uHock*exp(-dot(hk,hk)*1.6);
 if(position.z<-.1125&&position.x<-.44&&position.x>-.6&&position.y<.075){float g=smoothstep(-.522,-.470,position.x)*smoothstep(.052,.012,position.y);transformed+=vec3(.030,.0125*g,-.003)*g*uClaw;}
}` };
  const skinU = { uTail: U.uTail, uSho: U.uSho, uClaw: U.uClaw, uHock: U.uHock }, uTailC = { value: new THREE.Vector3() }, uTailN = { value: new THREE.Vector3(0, 1, 0) };
  const skinCode = `
if(vT.x>.5){
 // ---- TAIL BITING: tooth marks, then a red swollen tip with crusts, then the tip is lost
 if(uTail>.005&&vT.y>=0.){float t=uTail,u=vT.y,tc=1.-.62*smoothstep(.55,1.,t);vec4 c=cells(vL*165.);float nz=fbm(vL*150.),zone=smoothstep(mix(.78,.38,smoothstep(0.,.6,t)),1.,u+.12*nz);
  col=mix(col,vec3(.80,.40,.38),zone*.85*smoothstep(.06,.4,t));col=mix(col,vec3(.62,.16,.17),zone*zone*.7*smoothstep(.3,.6,t));
  vec3 e=(vL*150.-c.xyz*150./165.)*vec3(1.,.55,1.);float bite=smoothstep(.40,.26,length(e)+.22*(nz-.45))*step(mix(.93,.70,smoothstep(.1,.6,t)),h13(floor(c.xyz*3.1)))*smoothstep(.62-.25*t,.86-.25*t,u)*smoothstep(.02,.12,t);
  col=mix(col,vec3(.36,.05,.055),bite*.95);hgt-=.0009*bite;
  float crust=smoothstep(.47,.60,nz)*smoothstep(.28,.5,t)*smoothstep(.62,.9,u+.1*nz);col=mix(col,vec3(.23,.10,.075),crust*.9);hgt+=.0008*crust;
  float cutz=smoothstep(.58,.70,t)*smoothstep(tc-.10,tc-.03,u+.05*(nz-.5));vec3 raw=mix(vec3(.60,.09,.10),vec3(.27,.07,.065),smoothstep(.40,.62,nz));raw=mix(raw,vec3(.80,.66,.45),.7*smoothstep(.60,.74,vn(vL*300.)));col=mix(col,raw,cutz);hgt+=.0003*cutz*nz;float wet=max(cutz,bite);if(wet>.05)rough=mix(.6,.34,wet);}
 // ---- SHOULDER ULCER over the tuber of the scapular spine: redness, scab, open dermis, deep crater with a thick rim
 if(uSho>.005&&vL.z<-.09&&vL.x<.17&&vL.x>.0){float t=uSho;vec2 q=(vL.xy-vec2(.088,.602))*vec2(1.,1.12);float nz=fbm(vL*85.),d=length(q)+(nz-.42)*.016,R=mix(.010,.032,smoothstep(.1,1.,t));
  float halo=(1.-smoothstep(R*.7,R+.020,d))*smoothstep(0.,.18,t);col=mix(col,vec3(.80,.38,.36),halo*.72);
  float ep=smoothstep(.22,.38,t)*(1.-smoothstep(R*.86,R*.98,d)),de=smoothstep(.45,.62,t)*(1.-smoothstep(R*.70,R*.82,d)),dp=smoothstep(.74,.95,t)*(1.-smoothstep(R*.36,R*.50,d));
  vec3 scab=mix(vec3(.28,.14,.10),vec3(.46,.26,.17),vn(vL*420.)),gran=mix(vec3(.60,.10,.11),vec3(.80,.28,.26),smoothstep(.3,.7,vn(vL*520.))),deep=mix(vec3(.86,.77,.55),vec3(.40,.05,.07),smoothstep(.42,.66,vn(vL*260.)));
  col=mix(col,scab,ep);col=mix(col,gran,de);col=mix(col,deep,dp);
  float rim=smoothstep(.35,.7,t)*exp(-pow((d-R*.97)/.0036,2.));col=mix(col,vec3(.86,.62,.58),rim*.75);
  hgt+=.0035*rim+.0010*ep*(vn(vL*420.)-.3)-.0045*de-.0060*dp+.0008*de*vn(vL*520.);if(de>.05)rough=mix(.6,.30,de);}
 // ---- CLAW of the outer hind digit: long toe (vertex part), wall cracks, bruised horn, worn heel, open white line
 if(uClaw>.005&&vL.z<-.1125&&vL.x<-.44&&vL.x>-.6&&vL.y<.045){float t=uClaw,cor=.038+(vL.x+.497)*.386,dn=cor-vL.y,nz=fbm(vL*170.);if(dn>-.004&&vL.x>-.548){
  float horn=smoothstep(-.001,.002,dn);col=mix(col,col*vec3(.80,.72,.60),horn*.45*t);col*=1.-.08*horn*t*sin(dn*1500.+nz*5.);hgt+=.00022*horn*t*sin(dn*1500.+nz*5.);
  float L1=smoothstep(.10,.75,t)*.034,x1=vL.x+.5135+.0035*sin(dn*260.)+.002*(nz-.5),k1=(1.-smoothstep(.0003,.0011,abs(x1)))*step(dn,L1)*horn*smoothstep(.08,.2,t);
  float x2=vL.x+.4955-.0025*sin(dn*310.+1.),k2=(1.-smoothstep(.0003,.0009,abs(x2)))*step(dn,smoothstep(.55,1.,t)*.022)*horn;
  float hz=dn-.0125-.0025*sin(vL.x*330.)-.002*nz,k3=(1.-smoothstep(.0003,.0011,abs(hz)))*smoothstep(-.538,-.530,vL.x)*(1.-smoothstep(-.522+.036*smoothstep(.35,.9,t)-.004,-.522+.036*smoothstep(.35,.9,t),vL.x))*smoothstep(.35,.45,t);
  float br=max(exp(-pow(x1/.0055,2.))*step(dn,L1+.004),exp(-pow(hz/.0045,2.))*smoothstep(.45,.7,t)*step(-.54,vL.x)*step(vL.x,-.49))*horn*smoothstep(.2,.5,t);col=mix(col,vec3(.48,.15,.13),br*.62);
  float k=max(k1,max(k2,k3));col=mix(col,vec3(.12,.06,.05),k);hgt-=.0014*k;
  float heel=smoothstep(-.522,-.538,vL.x)*smoothstep(.020,.006,vL.y)*smoothstep(.25,.7,t),pit=smoothstep(.46,.58,nz);col=mix(col,mix(vec3(.60,.50,.40),vec3(.26,.17,.13),pit),heel*.9);hgt-=.0025*heel*pit;
  float wl=smoothstep(.0052,.0036,abs(vL.y-.0055+.0015*nz))*smoothstep(.45,.85,t)*smoothstep(-.54,-.52,vL.x)*(1.-smoothstep(-.487,-.477,vL.x));col=mix(col,vec3(.17,.10,.08),wl*.8);hgt-=.0016*wl;}
  if(dn<.003&&dn>-.014&&vL.x>-.55)col=mix(col,vec3(.82,.42,.38),.55*smoothstep(.4,.85,t)*(1.-smoothstep(.003,.014,-dn)));}
 // ---- HOCK: warm, stretched skin over the swollen joint
 if(uHock>.005){vec3 hk=(vL-vec3(-.553,.212,-.113))/vec3(.07,.055,.055);col=mix(col,vec3(.88,.58,.55),.42*uHock*exp(-dot(hk,hk)*1.7));}
}`;
  const skinMats = Array.isArray(body.mesh.material) ? body.mesh.material : [body.mesh.material];
  skinMats.forEach((m) => patch(m, 'skin', Object.assign({ uTailC, uTailN }, skinU), { ...skinVert, head: skinVert.head.replace('uniform vec3 uTailC;', '') }, skinCode));
  const cutAt = (t) => 1 - 0.62 * THREE.MathUtils.smoothstep(t, 0.55, 1), tailCut = (t) => { const c = cutAt(t), p = tail.at(c), n = tail.at(Math.min(1, c + 0.04)).sub(tail.at(Math.max(0, c - 0.1))).normalize(); return [p.addScaledVector(n, 0.004), n]; };

  // a pig with a bitten tail in a crowded pen: same lesion, own copy of the skin
  let bitGeo = geo, bitMat = null;
  function bitten(mesh, t) {
    if (!mesh.userData.les0) mesh.userData.les0 = [mesh.geometry, mesh.material]; const [g0, m0] = mesh.userData.les0;
    if (t < 0.02) { mesh.geometry = g0; mesh.material = m0; return; }
    if (!bitMat) { bitMat = skinMats[0].clone(); patch(bitMat, 'skinbit', { uOn: { value: 1 }, uTail: { value: 0.86 }, uSho: { value: 0 }, uClaw: { value: 0 }, uHock: { value: 0 }, uTailC: { value: tailCut(0.86)[0] }, uTailN: { value: tailCut(0.86)[1] } }, { ...skinVert, head: skinVert.head.replace('uniform vec3 uTailC;', '') }, skinCode); }
    mesh.geometry = bitGeo; mesh.material = bitMat;
  }

  /* ---------- LUNGS ---------- */
  const lungU = { uPneu: U.uPneu, uCong: U.uCong };
  of(/^Organ_Lung_/).forEach((it) => it.mats.forEach(({ m }) => patch(m, 'lung', lungU, { body: 'transformed+=objectNormal*(.0075*uCong);' }, `
 if(uPneu+uCong>.005){vec4 lb=cells(vL*78.);vec3 q=lb.xyz/78.;float sep=1.-smoothstep(.03,.11,lb.w),nz=fbm(vL*60.),nf=fbm(vL*210.);
 if(uPneu>.005){float s=.60*(q.x+.19)/.38+.46*(.592-q.y)/.21+.16*(vn(q*31.)-.5);float th=mix(1.02,.50,pow(uPneu,.8)),on=smoothstep(th,th+.02,s),old=smoothstep(th+.06,th+.34,s);
  vec3 fresh=vec3(.60,.22,.26),chron=mix(vec3(.37,.16,.24),vec3(.46,.34,.40),h13(floor(lb.xyz*5.3)));vec3 cc=mix(fresh,chron,old)*(.86+.28*nf);cc=mix(cc,vec3(.66,.48,.51),sep*.35);
  float ons=smoothstep(th-.03,th+.05,.60*(vL.x+.19)/.38+.46*(.592-vL.y)/.21);col=mix(col,cc,on);hgt-=.0022*ons-.0004*ons*nz;hgt-=.00035*sep*ons;if(on>.5)rough=.42;}
 if(uCong>.005){float t=uCong,low=clamp((.60-vL.y)/.21,0.,1.);float am=clamp(t*1.25-.35*(1.-low)*(1.-t)+.25*(nz-.5),0.,1.);vec3 cc=mix(vec3(.60,.12,.15),vec3(.36,.05,.10),low*.7+.5*(nz-.4));col=mix(col,cc*(.9+.25*nf),am*.93);
  float es=(1.-smoothstep(.02,mix(.04,.115,t),lb.w))*smoothstep(.35,.8,t);col=mix(col,vec3(.80,.52,.49),es*.55);hgt+=.0004*es;
  float rib=sin((vL.x-.35*vL.y)*165.);hgt-=.0016*smoothstep(.2,1.,rib)*smoothstep(.45,.95,t);col*=1.-.13*smoothstep(.3,1.,rib)*smoothstep(.45,.95,t);rough=mix(.42,.14,t);}}`)));
  // the dilated heart: the front part of the heart-and-vessels mesh
  of(/^Organ_Heart_Vessels/).forEach((it) => it.mats.forEach(({ m }) => patch(m, 'heart', { uCong: U.uCong }, { body: '{vec3 hc=(position-vec3(.075,.395,.01))/vec3(.075,.06,.06);transformed+=objectNormal*.0075*uCong*exp(-dot(hc,hc)*1.2);}' }, 'if(uCong>.005){vec3 hc=(vL-vec3(.075,.395,.01))/vec3(.07,.06,.06);col=mix(col,col*vec3(.62,.38,.46),.75*uCong*exp(-dot(hc,hc)*.9));}')));

  /* ---------- STOMACH: opened on the visitor's side, because the ulcer is INSIDE ---------- */
  const stoM = [], O = 'vec3(-.262,.508,-.022)';
  of(/^Organ_Stomach_Esophagus$/).forEach((it) => it.mats.forEach(({ m }) => { m.side = THREE.DoubleSide; stoM.push(m);
    patch(m, 'stomach', { uGas: U.uGas, uCut: U.uCut }, {}, `
 if(uCut>.01&&vL.x<-.255){vec3 cn=normalize(vec3(-.52,.12,1.));float cp=dot(vL-vec3(-.315,.45,-.004),cn)+.0025*(vn(vL*60.)-.5),lim=mix(.10,0.,uCut);if(cp>lim)discard;float t=uGas;
  if(!gl_FrontFacing){vec3 o=vL-${O};float nz=fbm(vL*95.),n2=vn(vL*260.);float low=clamp((.50-vL.y)/.14,0.,1.);
   float ru=sin((o.y*1.2+o.z*.5+.012*fbm(vL*45.))*330.+3.*nz);vec3 muc=mix(vec3(.93,.72,.67),vec3(.83,.52,.47),smoothstep(.15,.6,low));muc=mix(muc,vec3(.88,.68,.62),smoothstep(.75,1.,low));col=muc*(.92+.10*ru);hgt=.0008*ru;rough=.52;glow=.42;
   float d=max(abs(dot(o,vec3(.25,.9,.2)))*.92,length(o)*.80)+.004*(nz-.5),W=.040,pe=1.-smoothstep(W-.0022,W,d);
   vec3 sq=vec3(.97,.95,.91);col=mix(col,sq,pe);hgt=mix(hgt,.0009,pe);if(pe>.5)rough=.34;
   float kt=smoothstep(.04,.34,t)*pe,fis=smoothstep(.075,.02,cells(vL*150.).w);vec3 ker=mix(vec3(.88,.76,.45),vec3(.72,.55,.28),smoothstep(.35,.65,nz));col=mix(col,ker,kt*.92);hgt+=kt*(.0024*nz+.0008*n2)-.0016*fis*kt;col=mix(col,vec3(.50,.33,.18),fis*kt*.75);if(kt>.4)rough=.78;
   float er=smoothstep(.30,.52,t)*pe*smoothstep(.60-.12*t,.66-.12*t,fbm(vL*70.+4.)+.10*(1.-d/W));col=mix(col,vec3(.74,.20,.18),er);hgt-=.0022*er;if(er>.4)rough=.45;
   float R=mix(.0,.031,smoothstep(.52,1.,t)),dd=length(o*vec3(1.,1.,.92))+.007*(nz-.45),cr=(1.-smoothstep(R*.86,R,dd))*step(.001,R);vec3 base=mix(vec3(.45,.06,.07),vec3(.66,.17,.15),n2);base=mix(base,vec3(.20,.05,.05),smoothstep(.50,.68,fbm(vL*120.+9.)));col=mix(col,base,cr);hgt-=.0060*cr;if(cr>.4)rough=.40;
   float rm=step(.001,R)*exp(-pow((dd-R*1.03)/.0030,2.))*pe;col=mix(col,vec3(.90,.80,.60),rm*.85);hgt+=.0030*rm;
   float ho=1.-smoothstep(.0068,.0085,length(o));col=mix(col,vec3(.22,.08,.08),ho);hgt-=.004*ho;
   float bl=smoothstep(.72,.98,t);float run=bl*smoothstep(.006+.01*bl,.002,abs(o.z*.9+o.x*.7+.004*sin(vL.y*120.)))*step(vL.y,.495)*step(.40,vL.y);float pool=bl*smoothstep(.392+.022*bl,.386+.022*bl,vL.y+.004*nz);col=mix(col,vec3(.34,.03,.045),max(run*.9,pool));if(max(run,pool)>.3){rough=.36;hgt=0.;glow=.25;}
  }else{float wall=1.-smoothstep(.0028,.0042,lim-cp);col=mix(col,mix(vec3(.80,.44,.40),vec3(.93,.78,.72),step(.0016,lim-cp)),wall*uCut);}
 }`); }));

  /* ---------- HOCK JOINT: eroded joint edges and new bone (osteophytes) at the joint margins ---------- */
  const tar = of(/^Skeleton_Hindfoot_Tarsus/).find((i) => i.key === 'Skeleton_Hindfoot_TarsusL'), spurs = new THREE.Group();
  if (tar) {
    tar.mats.forEach(({ m }) => patch(m, 'tarsus', { uBone: U.uBone }, {}, `if(uBone>.005){float nz=fbm(vL*140.),j=max(exp(-pow((vL.y-.2195)/.0065,2.)),max(exp(-pow((vL.y-.1870)/.0058,2.)),.8*exp(-pow((vL.y-.1620)/.0052,2.))))*smoothstep(-.573,-.560,vL.x);
      float er=j*smoothstep(.42,.62,nz+.18*uBone)*uBone;col=mix(col,vec3(.70,.34,.29),er*.75);hgt-=.0022*er;float ro=j*uBone;col=mix(col,vec3(.80,.70,.50),ro*.35);hgt+=.0022*ro*vn(vL*300.);if(ro>.1)rough=.8;}`));
    const mt = tar.mats[0].m.clone(); mt.vertexColors = false; mt.color.set(0xe6d6b0); mt.roughness = 0.82; mt.onBeforeCompile = () => {}; mt.customProgramCacheKey = () => 'spur';
    const V = tar.mesh.geometry.attributes.position, N = tar.mesh.geometry.attributes.normal, v = new THREE.Vector3(), nn = new THREE.Vector3(), rnd = seeded(11), pts = [];
    [[0.2195, 8], [0.1870, 12], [0.1620, 6]].forEach(([y, c]) => { const L = []; for (let i = 0; i < V.count; i++) if (Math.abs(V.getY(i) - y) < 0.0055 && V.getX(i) > -0.562) L.push(i); L.sort((a, b) => (V.getZ(b) + 0.6 * V.getX(b)) - (V.getZ(a) + 0.6 * V.getX(a))); let k = 0; for (const i of L) { v.fromBufferAttribute(V, i); if (pts.some((p) => p.v.distanceTo(v) < 0.0070)) continue; pts.push({ v: v.clone(), n: nn.fromBufferAttribute(N, i).clone(), at: 0.12 + 0.6 * rnd(), s: 0.7 + 0.7 * rnd() }); if (++k >= c) break; } });   // the medial and dorsal edges come first
    pts.forEach((p) => { const g = new THREE.SphereGeometry(1, 16, 12), a = g.attributes.position; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i); const up = Math.max(0, v.y), w = 1 + 0.22 * Math.sin(v.x * 3 + p.s * 9) * Math.cos(v.z * 2.6 + p.s * 5); a.setXYZ(i, v.x * w * (1 - 0.35 * up), v.y * (v.y > 0 ? 1.05 : 0.6) * w, v.z * w * (1 - 0.35 * up)); } g.computeVertexNormals(); const m = new THREE.Mesh(g, mt); m.position.copy(p.v).addScaledVector(p.n, -0.0016); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.n.clone().add(new THREE.Vector3(0, (p.v.y > 0.21 ? 0.5 : -0.4), 0)).normalize()); m.userData = p; spurs.add(m); });
    spurs.position.copy(tar.mesh.position); spurs.quaternion.copy(tar.mesh.quaternion); spurs.scale.copy(tar.mesh.scale); (tar.mesh.parent || model).add(spurs); spurs.visible = false; spurs.userData = { tar, mt };
  }

  const shut = () => { U.uCut.value = 0; };
  const ALL = { tail: 'uTail', shoulder: 'uSho', claw: 'uClaw', tarsus: 'uHock', pneu: 'uPneu', cardio: 'uCong', gastric: 'uGas' };
  return {
    bitten,
    reset() { ON.value = 0; for (const k in U) U[k].value = 0; shut(); spurs.visible = false; },
    set(id, t) {
      t = THREE.MathUtils.clamp(t || 0, 0, 1); U[ALL[id]].value = t;
      ON.value = Object.values(U).some((u) => u.value > 0) ? 1 : 0;
      if (id === 'tail') { const q = tailCut(t); uTailC.value.copy(q[0]); uTailN.value.copy(q[1]); }
      if (id === 'gastric') shut();
      if (id === 'tarsus') { U.uBone.value = t; spurs.visible = t > 0.03; spurs.children.forEach((m) => { const g = THREE.MathUtils.smoothstep(t, m.userData.at, m.userData.at + 0.3); m.visible = g > 0.02; m.scale.set(0.0052, 0.0044, 0.0036).multiplyScalar(g * m.userData.s); }); }
    },
    open(k) { U.uCut.value = k; if (k > 0) ON.value = 1; },                                                    // open the stomach wall (Pathology only)
    follow() {
      stoM.forEach((m) => { if (m.userData.was !== m.transparent) { m.userData.was = m.transparent; m.needsUpdate = true; } });      // see-through and solid use different lighting of the inner wall
      if (spurs.visible && spurs.userData.tar) { const o = spurs.userData.tar.op; spurs.userData.mt.opacity = o; spurs.userData.mt.transparent = o < 0.99; } }
  };
}
const seeded = (a) => () => { a = (a * 16807) % 2147483647; return a / 2147483647; };

// How far along the tail is each skin point? (0 = root, 1 = tip; -1 = not tail.) Measured over the surface, so it follows the curl.
function tailMap(geo, skel) {
  const P = geo.attributes.position, K = geo.attributes.skinIndex, W = geo.attributes.skinWeight, n = P.count, a = new Float32Array(n * 2), tb = skel.bones.map((b) => /^Tail_?[234]/.test(b.name) || /^Tail[234]/.test(b.name)), inT = new Uint8Array(n), key = new Map(), rep = new Int32Array(n);
  for (let i = 0; i < n; i++) { a[i * 2] = 1; a[i * 2 + 1] = -1; let w = 0; for (let k = 0; k < 4; k++) if (tb[K.getComponent(i, k)]) w += W.getComponent(i, k); if (w > 0.45 && P.getX(i) < -0.655) inT[i] = 1; const s = Math.round(P.getX(i) * 2e4) + ',' + Math.round(P.getY(i) * 2e4) + ',' + Math.round(P.getZ(i) * 2e4); if (!key.has(s)) key.set(s, i); rep[i] = key.get(s); }
  const adj = new Map(), I = geo.index, add = (x, y) => { if (!adj.has(x)) adj.set(x, new Set()); adj.get(x).add(y); };
  for (let i = 0; i < I.count; i += 3) { const q = [0, 1, 2].map((k) => rep[I.getX(i + k)]); if (!q.some((x) => inT[x])) continue; add(q[0], q[1]); add(q[1], q[0]); add(q[1], q[2]); add(q[2], q[1]); add(q[0], q[2]); add(q[2], q[0]); }
  const dist = new Map(), Q = []; adj.forEach((s, x) => { if (!inT[x]) { dist.set(x, 0); Q.push(x); } });
  const D = (x, y) => Math.hypot(P.getX(x) - P.getX(y), P.getY(x) - P.getY(y), P.getZ(x) - P.getZ(y));
  for (let h = 0; h < Q.length; h++) { const x = Q[h], d = dist.get(x); (adj.get(x) || []).forEach((y) => { const e = d + D(x, y); if (e < (dist.has(y) ? dist.get(y) : 1e9) - 1e-6) { dist.set(y, e); Q.push(y); } }); if (Q.length > 4e5) break; }
  let mx = 0; dist.forEach((d, x) => { if (inT[x] && d > mx) mx = d; }); const B = 40, C = Array.from({ length: B + 1 }, () => [0, 0, 0, 0]);
  for (let i = 0; i < n; i++) { if (!inT[i]) continue; const u = (dist.get(rep[i]) || 0) / (mx || 1); a[i * 2 + 1] = u; const c = C[Math.round(u * B)]; c[0] += P.getX(i); c[1] += P.getY(i); c[2] += P.getZ(i); c[3]++; }
  const at = (u) => { let k = Math.round(Math.min(1, Math.max(0, u)) * B); while (k > 0 && !C[k][3]) k--; const c = C[k]; return new THREE.Vector3(c[0] / (c[3] || 1), c[1] / (c[3] || 1), c[2] / (c[3] || 1)); };
  return { a, at, len: mx };
}
