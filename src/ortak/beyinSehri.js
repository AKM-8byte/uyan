// Beyin şehri: gerçek kortex yüzeyi üstünde gece ışıkları. Bölüm 1 (uyanış) ve 7 (uyku) kullanır.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tanecik, isilti, tup, V, ORTAK } from '../core/arac.js';
import { GURULTU } from '../core/glsl.js';
import { rasgele } from '../core/mat.js';
let veri;
export async function beyinVeri() {
  if (veri) return veri;
  const tipler = { float32: Float32Array, int8: Int8Array, uint8: Uint8Array, uint32: Uint32Array };
  const [h, ilk] = await Promise.all([
    fetch('assets/models/beyin.json').then(r => r.json()),
    fetch('assets/models/beyin.bin').then(r => r.arrayBuffer())
  ]);
  const alanlar = Object.entries(h).map(([ad, [tip, boyut, ofset]]) =>
    [ad, tipler[tip], ofset, boyut.reduce((x, y) => x * y)]);
  const gereken = Math.max(...alanlar.map(([, A, ofset, n]) => ofset + A.BYTES_PER_ELEMENT * n));
  let b = ilk;
  // Boş veya eksik yanıtı önbelleğe alma. Uyku da aynı veriyi kullanıyor.
  for (let i = 1; b.byteLength < gereken && i <= 2; i++) {
    const r = await fetch('assets/models/beyin.bin?tekrar=' + i, { cache: 'no-store' });
    b = await r.arrayBuffer();
  }
  if (b.byteLength < gereken) throw new Error('Eksik beyin.bin (' + b.byteLength + '/' + gereken + ')');
  const sonuc = {};
  for (const [ad, A, ofset, n] of alanlar) sonuc[ad] = new A(b, ofset, n);
  veri = sonuc;
  return veri;
}
export const O_BINA = 'OB'; // dolgu: kur() içinde bulunur
const SAP = V(0, -3.4, -2);
// yanma anı: her yerde aynı fonksiyon. uM: 0 uyanış (t'de yanar), 1 uyku (t'de söner)
const AKT = `uniform float uZ,uT,uM;uniform vec4 uBol;uniform float uBas,uHizD,uGen,uOT;uniform vec3 uOC;
 float yan(vec3 p,vec4 r,float h){float d=distance(p,vec3(0.,-3.4,-2.));float T=uBas+d*uHizD+(vn(p*1.3)-.5)*2.4+h*1.6;
  float b=dot(r,vec4(1.));vec4 w=r/max(b,.001);T=mix(T,dot(w,uBol)+h*1.8+(vn(p*2.)-.5)*1.5,smoothstep(.05,.4,b));
  T=mix(T,uOT+h*3.+distance(p,uOC)*1.1,smoothstep(2.3,1.5,distance(p,uOC)));
  float k=smoothstep(T,T+.5,uZ);float parla=1.+2.2*exp(-max(uZ-T,0.)*1.6)*step(T,uZ);return uM<.5?k*parla:(1.-smoothstep(T,T+1.3,uZ))*(1.+1.2*exp(-pow((uZ-T)*1.6,2.)));}`;
export async function beyinSehri({ mod = 0, bol = [14, 17, 11, 28], bas = 9, hizD = .62 } = {}) {
  const v = await beyinVeri(), g = new THREE.Group(), R = rasgele(9);
  const uni = { uZ: { value: 0 }, uT: { value: 0 }, uM: { value: mod }, uBol: { value: new THREE.Vector4(...bol) }, uBas: { value: bas }, uHizD: { value: hizD }, uGen: { value: 1 }, uOT: { value: 39 }, uOC: { value: V(3, 3.35, 4.1) }, uSisR: { value: new THREE.Vector3(.0035, .0075, .016) }, uSisK: { value: .028 }, uUyku: { value: .06 }, uOP: { value: V() }, uOG: { value: 0 }, uKar: { value: 0 } };
  const SIS = `uniform vec3 uSisR;uniform float uSisK,uUyku,uKar;`;
  // --- zemin ---
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(v.P, 3)); geo.setAttribute('aN', new THREE.BufferAttribute(v.N, 4, true)); geo.setAttribute('aS', new THREE.BufferAttribute(v.S, 1)); geo.setAttribute('aR', new THREE.BufferAttribute(v.R, 4, true)); geo.setIndex(new THREE.BufferAttribute(v.F, 1));
  const zem = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: GURULTU + AKT + `attribute vec4 aN,aR;attribute float aS;varying vec3 vP,vN;varying float vS,vA;void main(){vP=position;vN=aN.xyz;vS=aS;vA=yan(position,aR,.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: GURULTU + SIS + `uniform float uT;uniform vec3 uOP;uniform float uOG;varying vec3 vP,vN;varying float vS,vA;void main(){vec3 V=cameraPosition-vP;float z=length(V);V/=z;vec3 N=normalize(vN);
      float f=smoothstep(9.,1.5,z);if(f>0.){vec3 q=vP*9.;float e=.1;float b=fbm3(q);N=normalize(N-(vec3(fbm3(q+vec3(e,0,0)),fbm3(q+vec3(0,e,0)),fbm3(q+vec3(0,0,e)))-b)/e*.25*f);}
      float tep=smoothstep(5.,-6.,vS);float ay=max(dot(N,normalize(vec3(-.45,.75,.35))),0.);float fr=pow(1.-max(dot(N,V),0.),3.5);
      vec3 c=vec3(.012,.023,.043)*(.25+tep)*(.25+1.6*ay)+vec3(.05,.12,.22)*fr*(.3+1.2*ay)*(.4+.6*tep);
      float yay=fbm3(vP*3.1);c+=vec3(1.,.50,.17)*vA*tep*(.014+.085*yay*yay)+vec3(.2,.45,1.)*vA*.006;
      vec3 d=uOP-vP;c+=vec3(1.,.42,.10)*uOG*.05/(1.+dot(d,d)*14.);
      c+=uKar*vec3(.16,.22,.32)*(.2+.8*max(dot(N,normalize(vec3(0.,1.,.2))),0.))*smoothstep(.35,.75,fbm3(vP*5.)+.35*uKar)*(.3+ay);
      gl_FragColor=vec4(mix(c,uSisR,1.-exp(-pow(z*uSisK,1.6))),1.);}` })); zem.frustumCulled = false; g.add(zem);
  // --- ışıklar ---
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(v.iP, 3)); lg.setAttribute('aN', new THREE.BufferAttribute(v.iN, 4, true)); lg.setAttribute('aR', new THREE.BufferAttribute(v.iR, 4, true)); lg.setAttribute('aE', new THREE.BufferAttribute(v.iE, 4, true));
  const lm = new THREE.ShaderMaterial({ uniforms: { ...uni, uPx: ORTAK.uPx, uBoy: { value: .017 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: GURULTU + AKT + SIS + `attribute vec4 aN,aR,aE;uniform float uPx,uBoy;varying vec3 vC;void main(){vec3 p=position+aN.xyz*.022;vec4 mv=modelViewMatrix*vec4(p,1.);float z=-mv.z;vec3 V=normalize(cameraPosition-p);float nv=dot(aN.xyz,V);
      float so=step(.5,aE.y);float h=aE.w;float a=yan(position,aR,mix(aE.z,h,so));float uy=uUyku*step(.86,fract(h*57.3+aE.z*so*13.))*(1.-.7*uM);
      vec3 c=mix(vec3(1.,.50,.16),vec3(1.,.74,.42),fract(h*7.1));c=mix(c,vec3(.55,.78,1.),step(.82,fract(h*31.7)));c=mix(c,vec3(.95,.35,.5),aR.z*.35*step(.5,fract(h*11.)));c=mix(c,vec3(.45,.95,.85),aR.y*.5*step(.55,fract(h*17.)));
      float tr=exp(-pow((fract(aE.z-uT*(.10+.14*h)*(h>.5?1.:-1.))-.5)*9.,2.))*so; // sokaktan geçen ışık
      float gz=.82+.18*sin(uT*(2.+h*5.)+h*90.);float L=(a*(.55+.35*so+2.6*tr)+uy)*gz*(.35+.65*aE.x);L*=smoothstep(-.05,.25,nv);
      float s=uBoy*(.75+.6*fract(h*91.)+.8*tr)*uPx*.5*projectionMatrix[1][1]/z;float m=max(s,1.25);L*=min(1.,s*s/(m*m)*3.);gl_PointSize=min(m*2.2,42.);vC=c*L*exp(-pow(z*uSisK,1.6))*1.5;gl_Position=L<.002?vec4(2.,2.,2.,1.):projectionMatrix*mv;}`, fragmentShader: `varying vec3 vC;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);float a=exp(-r*5.5)*step(r,1.);gl_FragColor=vec4(vC*a,a);}` });
  const isik = new THREE.Points(lg, lm); isik.frustumCulled = false; g.add(isik);
  // --- binalar ---
  const nb = v.bP.length / 4; const bg = new THREE.BoxGeometry(1, 1, 1); bg.translate(0, .5, 0); const bI = new Float32Array(nb * 4), bm = new THREE.ShaderMaterial({ uniforms: uni, vertexShader: GURULTU + AKT + `attribute vec4 aI;varying vec3 vL,vW,vN,vS;varying vec4 vI;varying float vA;void main(){vL=position;vN=normal;vec4 w=instanceMatrix*vec4(position,1.);vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vW=w.xyz;vI=aI;vA=yan(instanceMatrix[3].xyz,vec4(0.,0.,0.,step(2.,instanceMatrix[3].z)*.0),aI.x);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: GURULTU + SIS + `uniform float uT;uniform vec3 uOP;uniform float uOG;varying vec3 vL,vW,vN,vS;varying vec4 vI;varying float vA;void main(){vec3 V=cameraPosition-vW;float z=length(V);float yan=step(abs(vN.y),.5);vec2 u=abs(vN.x)>.5?vec2(vL.z*vS.z,vL.y*vS.y):vec2(vL.x*vS.x,vL.y*vS.y);
      vec2 b=vec2(.0078,.0095);vec2 k=u/b+vec2(.5,0.);vec2 id=floor(k),f=fract(k);float w=fwidth(k.x)+fwidth(k.y);float pen=smoothstep(.16,.26,f.x)*smoothstep(.84,.74,f.x)*smoothstep(.22,.34,f.y)*smoothstep(.86,.76,f.y);pen=mix(pen,.30,smoothstep(.5,1.6,w));
      float h=h21(id+floor(vI.x*777.)+vN.xz*31.);float acik=step(h,.36+.25*vI.y);acik=mix(acik,.4,smoothstep(.9,2.4,w));float tit=.8+.2*sin(uT*(1.+h*3.)+h*70.);
      vec3 wc=mix(vec3(1.,.55,.20),vec3(1.,.80,.52),fract(h*13.));wc=mix(wc,vec3(.5,.75,1.),step(.9,fract(h*29.)));float gec=smoothstep(h*.8,h*.8+.2,vA);
      vec3 c=vec3(.010,.014,.022)*(.6+.8*max(dot(normalize(vN),vec3(-.3,.8,.4)),0.)+.5*vL.y);c+=vec3(1.,.5,.2)*vA*.020*smoothstep(.35,0.,vL.y);
      c+=yan*pen*(acik*wc*gec*tit*.85*min(vA,1.6)+vec3(.02,.03,.045));vec3 d=uOP-vW;c+=vec3(1.,.42,.10)*uOG*.06/(1.+dot(d,d)*420.);
      c+=uKar*(1.-yan)*step(0.,vN.y)*vec3(.25,.33,.46)*.5;gl_FragColor=vec4(mix(c,uSisR,1.-exp(-pow(z*uSisK,1.6))),1.);}` });
  const bina = new THREE.InstancedMesh(bg, bm, nb), M = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), Y = V(0, 1, 0); let ob = null, eb = 9; const hed = V(.45, .5, .74).normalize();
  for (let i = 0; i < nb; i++) { const p = V(v.bP[i * 4], v.bP[i * 4 + 1], v.bP[i * 4 + 2]), n = V(v.bN[i * 4], v.bN[i * 4 + 1], v.bN[i * 4 + 2]).normalize(); const d = p.distanceTo(V(3, 3.35, 4.1)) * .35 + 2.2 * (1 - n.dot(hed)); if (d < eb) { eb = d; ob = i; } }
  const obP = V(v.bP[ob * 4], v.bP[ob * 4 + 1], v.bP[ob * 4 + 2]), obN = V(v.bN[ob * 4], v.bN[ob * 4 + 1], v.bN[ob * 4 + 2]).normalize(); const OH = .30, OW = .062;
  for (let i = 0; i < nb; i++) { const p = V(v.bP[i * 4], v.bP[i * 4 + 1], v.bP[i * 4 + 2]), n = V(v.bN[i * 4], v.bN[i * 4 + 1], v.bN[i * 4 + 2]).normalize(); let h = v.bP[i * 4 + 3]; const dd = p.distanceTo(obP); let w = .022 + R() * .022, w2 = .022 + R() * .022; if (i === ob) { h = OH; w = w2 = OW; } else if (dd < .085) h = 0; else if (dd < .55) h *= .55; q.setFromUnitVectors(Y, n); if (i !== ob) q.multiply(q2.setFromAxisAngle(Y, R() * 6.28)); M.compose(p.addScaledVector(n, -.02), q, V(w, Math.max(h, 1e-5) + .02, w2)); bina.setMatrixAt(i, M); bI.set([R(), R(), R(), R()], i * 4); if (i === ob) bina.userData.M = M.clone(); }
  bg.setAttribute('aI', new THREE.InstancedBufferAttribute(bI, 4)); bina.frustumCulled = false; g.add(bina);
  // --- o mesele: turuncu pencere ---
  const pen = new THREE.Group(); pen.position.copy(obP); pen.quaternion.setFromUnitVectors(Y, obN); const pw = .0125, ph = .0165, py = .232;
  const pm = new THREE.ShaderMaterial({ uniforms: { ...uni, uG: { value: 1 } }, vertexShader: `varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: GURULTU + `uniform float uG,uT;varying vec2 q;void main(){vec2 p=q;float cer=smoothstep(.0,.04,p.x)*smoothstep(1.,.96,p.x)*smoothstep(0.,.035,p.y)*smoothstep(1.,.965,p.y);float kay=smoothstep(.018,.026,abs(p.x-.5))*smoothstep(.012,.02,abs(p.y-.62));
      float isik=.55+.65*exp(-dot(p-vec2(.62,.66),p-vec2(.62,.66))*7.);float per=smoothstep(.0,.03,p.x-.14-.02*sin(p.y*9.))*smoothstep(0.,.03,.86+.015*sin(p.y*7.)-p.x);isik*=mix(.62+.10*sin(p.x*95.+sin(p.y*5.)*2.),1.,per);
      vec2 h=p-vec2(.40+.006*sin(uT*.5),.40);float bas=length(h*vec2(1.,1.15))-.085;vec2 o=p-vec2(.40+.004*sin(uT*.5),.10);float gov=max(length(o*vec2(1.,.62))-.185,-(p.y+.1));float boy=max(abs(p.x-.40)-.035,abs(p.y-.30)-.08);float sil=smoothstep(.03,-.012,min(min(bas,gov),boy));
      vec3 c=vec3(1.,.40,.085)*isik*cer*kay*2.1;c*=1.-.86*sil*per;c+=vec3(.02,.012,.006);gl_FragColor=vec4(c*uG,1.);}` });
  const pe = new THREE.Mesh(new THREE.PlaneGeometry(pw * 1.5, ph * 1.5), pm); pe.position.set(0, py, OW / 2 + .0006); pen.add(pe); const ce = new THREE.Mesh(new THREE.BoxGeometry(pw * 1.72, .0014, .003), new THREE.MeshBasicMaterial({ color: 0x0a0806 })); ce.position.set(0, py - ph * .79, OW / 2 + .0012); pen.add(ce);
  const pI = isilti([1, .40, .09], .14, .8); pI.position.set(0, py, OW / 2 + .006); pen.add(pI); g.add(pen); g.updateMatrixWorld(true); const pK = pe.getWorldPosition(V()), pY = V(0, 0, 1).applyQuaternion(pen.quaternion); uni.uOC.value.copy(pK); uni.uOP.value.copy(pK).addScaledVector(pY, .02);
  // --- yollar: noradrenalin, histamin, oreksin ---
  const yollar = []; const yolYap = (kay, renk, n, tohum) => { const r = rasgele(tohum), gs = []; for (let i = 0; i < n; i++) { let j, hp, hn; do { j = Math.floor(r() * v.iP.length / 3); hp = V(v.iP[j * 3], v.iP[j * 3 + 1], v.iP[j * 3 + 2]); hn = V(v.iN[j * 4], v.iN[j * 4 + 1], v.iN[j * 4 + 2]).normalize(); } while (v.iE[j * 4] < 130 || hp.y < -2.5); const s = kay.clone().add(V((r() - .5) * .25, (r() - .5) * .3, (r() - .5) * .25)); const o = V(hp.x * .16, kay.y + 1.6 + r() * 1.4, kar3(kay.z, hp.z, .18)); const o2 = V(hp.x * .55, o.y + (hp.y - o.y) * .62 + .7, kar3(kay.z, hp.z, .6)); const c = new THREE.CatmullRomCurve3([s, o, o2, hp.clone().addScaledVector(hn, -.45), hp.clone().addScaledVector(hn, .02)], false, 'centripetal'); const t = tup(c, 64, 4, (x, u) => .015 * (1 - .55 * u) + .010 * Math.exp(-u * 12)); t.deleteAttribute('uv'); const f = new Float32Array(t.attributes.position.count).fill(r()); t.setAttribute('aF', new THREE.BufferAttribute(f, 1)); gs.push(t); }
    const m = new THREE.ShaderMaterial({ uniforms: { ...ORTAK, uT: uni.uT, uB: { value: -1 }, uG: { value: 1 }, uC: { value: new THREE.Color(...renk) } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, vertexShader: `attribute float aS,aF;varying float vS,vF,vZ;void main(){vS=aS;vF=aF;vec4 m=modelViewMatrix*vec4(position,1.);vZ=-m.z;gl_Position=projectionMatrix*m;}`, fragmentShader: `uniform sampler2D tDer;uniform vec2 uEkran,uYU;uniform float uT,uB,uG;uniform vec3 uC;varying float vS,vF,vZ;void main(){float d=texture2D(tDer,gl_FragCoord.xy/uEkran).r;float l=uYU.x*uYU.y/(uYU.y-d*(uYU.y-uYU.x));float o=mix(.30,1.,clamp((l-vZ)*8.+1.,0.,1.));float b=uB*(.8+.4*vF)-vF*1.2;float k=smoothstep(0.,-.25,vS-b);float bas=exp(-pow((vS-b)*2.2,2.));float ak=exp(-pow((fract(vS*.22-uT*.55+vF*7.)-.5)*7.,2.));float a=k*(.16+.55*ak)+bas*1.6*step(0.,uB);gl_FragColor=vec4(uC*a*o*uG*.75,1.);}` });
    const o = new THREE.Mesh(mergeGeometries(gs), m); o.frustumCulled = false; o.layers.set(1); g.add(o); const is = isilti(renk, 1.5, 0); is.position.copy(kay); g.add(is); const y = { m, is, u: m.uniforms }; yollar.push(y); return y; };
  const kar3 = (a, b, k) => a + (b - a) * k; if (!mod) { yolYap(V(.0, -3.5, -2.9), [.16, 1, .66], 120, 1); yolYap(V(0, -1.15, -1.2), [1, .22, .55], 90, 2); yolYap(V(.0, -.8, -.4), [.45, .42, 1], 90, 3); }
  // --- damarlar: kortizol ---
  const dg = []; { let o = 0; for (let i = 0; i < v.dL.length; i++) { const n = v.dL[i], P = [], rr = [], ss = v.dS[o]; for (let j = 0; j < n; j++) { P.push(V(v.dP[(o + j) * 4], v.dP[(o + j) * 4 + 1], v.dP[(o + j) * 4 + 2])); rr.push(v.dP[(o + j) * 4 + 3]); } o += n; const c = new THREE.CatmullRomCurve3(P, false, 'centripetal'); const t = tup(c, Math.min(220, n * 3), 8, (s, u) => { const x = u * (n - 1), k = Math.min(n - 2, Math.floor(x)); return rr[k] + (rr[k + 1] - rr[k]) * (x - k); }); const a = t.attributes.aS; for (let j = 0; j < a.count; j++) a.setX(j, a.getX(j) + ss); dg.push(t); } }
  const dm = new THREE.ShaderMaterial({ uniforms: { ...uni, uA: { value: 0 }, uB: { value: -5 } }, vertexShader: `attribute float aS;varying float vS;varying vec3 vP,vN;varying vec2 vU;void main(){vS=aS;vU=uv;vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: GURULTU + SIS + `uniform float uT,uA,uB;varying float vS;varying vec3 vP,vN;varying vec2 vU;void main(){vec3 V=cameraPosition-vP;float z=length(V);V/=z;vec3 N=normalize(vN);float nv=max(dot(N,V),0.);float fr=pow(1.-nv,2.5);float ay=max(dot(N,normalize(vec3(-.45,.75,.35))),0.);vec3 c=vec3(.06,.010,.016)*(.3+ay)+vec3(.22,.06,.08)*fr*.5;vec3 H=normalize(normalize(vec3(-.45,.75,.35))+V);c+=vec3(.3,.35,.5)*pow(max(dot(N,H),0.),60.)*.4;
      float on=smoothstep(uB,uB-1.2,vS);float ak=fbm3(vec3(vS*3.2-uT*2.6,vU.x*6.283,vS*.7));float da=smoothstep(.35,.75,ak);float bl=exp(-pow((vS-uB)*1.1,2.));c+=uA*(on*(vec3(1.,.60,.16)*(.16+1.5*da*da)*nv+vec3(1.,.66,.2)*fr*.25)+bl*vec3(1.,.7,.3)*1.4);gl_FragColor=vec4(mix(c,uSisR,1.-exp(-pow(z*uSisK,1.6))),1.);}` });
  const damar = new THREE.Mesh(mergeGeometries(dg), dm); damar.frustumCulled = false; g.add(damar);
  // --- adenozin: uyku karı ---
  const an = 16000, aI = new Float32Array(an * 3); const aden = tanecik({ sayi: an, yer: i => { const j = Math.floor(R() * v.iP.length / 3), y = .03 + R() * R() * .10; aI.set([v.iN[j * 4] / 127, v.iN[j * 4 + 1] / 127, v.iN[j * 4 + 2] / 127], i * 3); return [v.iP[j * 3] + aI[i * 3] * y, v.iP[j * 3 + 1] + aI[i * 3 + 1] * y, v.iP[j * 3 + 2] + aI[i * 3 + 2] * y]; }, boy: .020, renk: [.50, .72, 1], ek: { aN: new THREE.BufferAttribute(aI, 3) }, bas: 'attribute vec3 aN;uniform float uK,uYon;', vs: `
      float g;if(uYon<.5){g=max(uK-aR.x*9.,0.);float k=g*g*.06+g*.05;p+=aN*k*1.6+vec3(sin(uT*.7+aR.y*40.),0.,cos(uT*.6+aR.z*40.))*.10*min(g*.5,1.);a=step(aR.w,.55)*.8*(1.-smoothstep(1.5,4.5,g))*(1.+1.6*smoothstep(0.,.3,g)*exp(-g));}
      else{g=uK-aR.x*16.;float dus=fract(uT*.07+aR.y);p+=aN*(1.-dus)*1.3+vec3(sin(uT*.5+aR.y*40.),0.,cos(uT*.4+aR.z*40.))*.16*(1.-dus);a=smoothstep(0.,2.,g)*smoothstep(0.,.1,dus)*.75;boy*=1.1;}`, uni: { uK: { value: 0 }, uYon: { value: mod } } }); g.add(aden);
  return { g, uni, yollar, dm, pm, pI, aden, pK, pY, obP, obN, isik, zem, bina,
    guncelle(z, t) { uni.uZ.value = t; uni.uT.value = z; aden.material.uniforms.uT.value = z; } };
}
