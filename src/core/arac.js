import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { gur1 } from './mat.js';
const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder); const TL = new THREE.TextureLoader();
export const glb = (ad) => L.loadAsync(`assets/models/${ad}`);
export async function doku(ad, { srgb = true, tekrar = 0, aniso = 8 } = {}) { const t = await TL.loadAsync(`assets/tex/${ad}`); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = aniso; if (tekrar) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.setScalar(tekrar); } return t; }
export function kam(fov = 40, yakin = .05, uzak = 500) { const c = new THREE.PerspectiveCamera(fov, 2.35, yakin, uzak);
  // Yönetmenin hedefini, izleyicinin kamera hareketinden önce sakla.
  const hedef = c.userData.odakNoktasi = new THREE.Vector3();
  c.lookAt = function(x,y,z) {
    if (x?.isVector3) hedef.copy(x); else hedef.set(x,y,z);
    return THREE.PerspectiveCamera.prototype.lookAt.call(this,hedef);
  };
  return c; }
// el kamerası nefesi: çok hafif
export function nefes(cam, t, guc = 1) { cam.rotateY(gur1(t * .23) * .006 * guc + gur1(t * .9 + 9) * .0012 * guc); cam.rotateX(gur1(t * .19 + 40) * .005 * guc + gur1(t * 1.1 + 70) * .0011 * guc); cam.rotateZ(gur1(t * .15 + 80) * .005 * guc); }
export function bak(cam, p, h, up) { cam.position.set(p[0], p[1], p[2]); cam.up.set(...(up || [0, 1, 0])); cam.lookAt(h[0], h[1], h[2]); }
// Işıklı şeyler derinlik bulanıklığından sonra çizilir (katman 1) ve derinliği dokudan okur
export const ORTAK = { tDer: { value: null }, uEkran: { value: new THREE.Vector2(1, 1) }, uYU: { value: new THREE.Vector2(.1, 100) }, uPx: { value: 816 } };
const DER = `uniform sampler2D tDer;uniform vec2 uEkran,uYU;float ortme(float z,float yum){float d=texture2D(tDer,gl_FragCoord.xy/uEkran).r;float l=uYU.x*uYU.y/(uYU.y-d*(uYU.y-uYU.x));return clamp((l-z)/yum+.5,0.,1.);}`;
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// Işıklı tanecikler: bokeh'li, derinlikli
export function tanecik({ sayi, yer, boy = 1, renk = [1, 1, 1], vs = '', bas = '', uni = {}, opak = 1, keskin = 0, fs = '' , ek = null, blend = THREE.AdditiveBlending }) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(sayi * 3), r = new Float32Array(sayi * 4); for (let i = 0; i < sayi; i++) { const q = yer(i); p[i * 3] = q[0]; p[i * 3 + 1] = q[1]; p[i * 3 + 2] = q[2]; for (let j = 0; j < 4; j++) r[i * 4 + j] = Math.random(); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aR', new THREE.BufferAttribute(r, 4)); if (ek) for (const k in ek) g.setAttribute(k, ek[k]);
  const m = new THREE.ShaderMaterial({ uniforms: { uT: { value: 0 }, uBoy: { value: boy }, uRenk: { value: new THREE.Color(...renk) }, uO: { value: opak }, uH: ORTAK.uPx, ...ORTAK, uOdak: { value: 10 }, uDiy: { value: 0 }, ...uni },
    vertexShader: `attribute vec4 aR;uniform float uT,uBoy,uH,uOdak,uDiy;uniform vec3 uRenk;varying vec3 vC;varying float vA,vB,vZ,vYB;\n${bas}\nvoid main(){vec3 p=position;float boy=uBoy;vec3 c=uRenk;float a=1.;\n${vs}\nvec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float z=max(-mv.z,.001);float px=boy*projectionMatrix[1][1]*uH*.5/z;float coc=abs(uDiy*(z-uOdak)/z)*uH/816.;float s=sqrt(px*px+coc*coc*1.6);float mn=max(s,1.3);a*=(px*px)/(mn*mn);gl_PointSize=min(mn,160.);vA=a;vB=clamp(coc/max(px,.001)*.5,0.,1.);vC=c;vZ=z;vYB=boy;}`,
    fragmentShader: DER + `uniform float uO;varying vec3 vC;varying float vA,vB,vZ,vYB;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float g=exp(-r*4.)*(1.-r);float d=smoothstep(1.,.75,r)*.55;float k=mix(g,d,max(vB,${keskin.toFixed(2)}));vec3 c=vC;float a=vA*k*uO*ortme(vZ,max(vYB,.02*vZ));${fs}gl_FragColor=vec4(c*a,a);}`,
    transparent: true, depthWrite: false, depthTest: false, blending: blend }); const o = new THREE.Points(g, m); o.frustumCulled = false; o.layers.set(1); return o;
}
export function halkaGeo(n, R, tup, m = 10) { return new THREE.TorusGeometry(R, tup, m, n); }
// Eğri boyunca değişken yarıçaplı tüp. yar(s,u): s yay uzunluğu, u 0..1. 'aS' özniteliği yay uzunluğunu taşır
export function tup(egri, boyN, cevN, yar) {
  const L = egri.getLength(), fr = egri.computeFrenetFrames(boyN, false), P = [], N = [], S = [], U = [], I = []; const p = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i <= boyN; i++) { const u = i / boyN; egri.getPointAt(u, p); const r = yar(u * L, u), r2 = yar(Math.min(1, u + .0005) * L, Math.min(1, u + .0005)), eg = (r2 - r) / (.0005 * L) || 0; for (let j = 0; j <= cevN; j++) { const a = j / cevN * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); n.copy(fr.normals[i]).multiplyScalar(c).addScaledVector(fr.binormals[i], s); P.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r); n.addScaledVector(fr.tangents[i], -eg).normalize(); N.push(n.x, n.y, n.z); S.push(u * L); U.push(j / cevN, u); } }
  for (let i = 0; i < boyN; i++) for (let j = 0; j < cevN; j++) { const a = i * (cevN + 1) + j, b = a + cevN + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 1)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.userData.uzunluk = L; return g;
}
export function isilti(renk, boy, guc = 1) { // yumuşak ışık lekesi
  const m = new THREE.ShaderMaterial({ uniforms: { ...ORTAK, uC: { value: new THREE.Color(...renk) }, uG: { value: guc }, uB: { value: new THREE.Vector2(boy, boy) } }, vertexShader: `uniform vec2 uB;varying vec2 q;varying float vZ,vB;void main(){q=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0,0,0,1);vZ=-c.z;vB=uB.x;c.xy+=q*uB*.5;gl_Position=projectionMatrix*c;}`, fragmentShader: DER + `uniform vec3 uC;uniform float uG;varying vec2 q;varying float vZ,vB;void main(){float r=dot(q,q);float a=exp(-r*5.)*smoothstep(1.,.4,r);a*=ortme(vZ,vB*.3);gl_FragColor=vec4(uC*a*uG,a);}`, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }); const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); o.frustumCulled = false; o.layers.set(1); return o;
}
