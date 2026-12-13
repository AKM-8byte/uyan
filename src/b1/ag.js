// Ağ: tek hücreden geri çekil, zincirleme yanan binlercesi
import * as THREE from 'three';
import { glb, kam, nefes, tanecik, isilti, V } from '../core/arac.js';
import { GURULTU } from '../core/glsl.js';
import { Iz, adim, rasgele, kar } from '../core/mat.js';
import { hucreMat, SIS } from './hucre.js';
export async function kur() {
  const scene = new THREE.Scene(), camera = kam(42, .1, 900), R = rasgele(5); scene.userData.zemin = new THREE.Color(.002, .008, .015);
  const G = await Promise.all(['a', 'b', 'c', 'd'].map(k => glb(`noron_${k}.glb`))); const geo = (g, k) => { let r; g.scene.traverse(o => { if (o.isMesh && o.name.endsWith('_' + k)) r = o.geometry; }); return r; };
  const mats = [], som = []; const HIZ = 8.5;
  const ekle = (g, n, yer, det) => { const m = hucreMat({ ornekli: true, detay: det, sis: .0105 }); m.uniforms.uF = { value: 0 }; m.fragmentShader = m.fragmentShader.replace('uniform float uT,', 'uniform float uF,uT,').replace('// yakındaki ışığın vurması', `{float g=uF-vO.z*60.;float at=step(0.,g)*(exp(-g*.55)*1.5+.32*(.6+.4*sin(uT*(1.5+vO.w*3.)+vO.x*40.)));float yy=g*9.-vS;c+=vec3(1.,.56,.22)*at*(exp(-vS*.28)*(.35+1.5*ic*ic*2.+fr)+.10)+vec3(1.,.7,.38)*exp(-yy*yy*.25)*step(0.,g)*1.1;}`);
    const gg = g.clone(), O = new Float32Array(n * 4), im = new THREE.InstancedMesh(gg, m, n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); for (let i = 0; i < n; i++) { const [p, s] = yer(i); e.set(R() * 6.28, R() * 6.28, R() * 6.28); M.compose(p, q.setFromEuler(e), V(s, s, s)); im.setMatrixAt(i, M); O.set([R(), R(), (p.length() / HIZ + R() * .9) / 60, R()], i * 4); } for (let i = 0; i < n; i++) { im.getMatrixAt(i, M); som.push(M.elements[12], M.elements[13], M.elements[14]); } gg.setAttribute('aO', new THREE.InstancedBufferAttribute(O, 4)); im.frustumCulled = false; scene.add(im); mats.push(m); };
  ekle(geo(G[0], 0), 1, () => [V(0, 0, 0), 1.3], 1);
  const yer = (a, b) => () => { let p; do { p = V((R() - .5) * 2, (R() - .5) * 2, (R() - .5) * 2); } while (p.length() > 1); p.multiplyScalar(b); if (p.length() < a) p.setLength(a + R() * 8); if (p.z > 4 && Math.hypot(p.x, p.y - p.z * .14) < 10 + p.z * .04) p.z = -p.z; return [p, 1.1 + R() * 1.1]; };
  for (const g of G) ekle(geo(g, 1), 7, yer(10, 32), 0); for (const g of G) ekle(geo(g, g === G[0] ? 2 : 1), 34, yer(22, 88), 0);
  // uzaktakiler: yalnız ışık
  const N = 60000; const uz = tanecik({ sayi: N, yer: () => { const r = 34 + Math.pow(R(), .7) * 260, a = R() * 6.28, y = (R() * 2 - 1); const s = Math.sqrt(1 - y * y); return [Math.cos(a) * s * r, y * r * .75, Math.sin(a) * s * r * .8]; }, boy: 1.25, renk: [1, .6, .28], bas: GURULTU + 'uniform float uF;', vs: `float d=length(p);float kume=smoothstep(.42,.62,fbm3(p*.018))*1.3+.12;float g=uF-d/17.-aR.y*1.5;float at=smoothstep(0.,.4,g)*(.35+.65*smoothstep(.2,1.,sin(uT*(1.+aR.x*2.5)+aR.z*50.))+1.6*exp(-g*1.2));a=(at+.05)*kume;c=mix(c,mix(vec3(1.,.8,.55),vec3(.4,.75,1.),step(.82,aR.w)),step(.55,aR.w));boy*=.5+aR.x*1.1;`, uni: { uF: { value: 0 } } }); scene.add(uz);
  const sm = tanecik({ sayi: som.length / 3, yer: i => som.slice(i * 3, i * 3 + 3), boy: 5.5, renk: [1, .5, .2], opak: .5, bas: 'uniform float uF;', vs: 'float g=uF-length(p)/8.5-.6;a=step(0.,g)*(exp(-g*.5)*1.4+.35+.2*sin(uT*(1.5+aR.x*2.)+aR.y*30.));', uni: { uF: { value: 0 } } }); scene.add(sm);
  const ick = isilti([1, .5, .18], 30, 0); scene.add(ick);
  const kP = new Iz([[-1.5, [.3, .5, 5]], [1.5, [.8, 1.1, 8.5]], [5, [0, 3, 24]], [9, [-4, 9, 56]], [13, [-4, 17, 105]], [18.5, [0, 30, 185]]]);
  return { scene, camera, bakis: { poz: 1.1, parla: .9, parlaEsik: .8, vinyet: .5, gren: .04, kontrast: 1.1, doy: 1.1, tonAlt: [0, .004, .012], odakEnB: 12 },
    noktalar: [],
    guncelle(t, s) { const z = s.saat, f = t + .6; for (const m of mats) { const u = m.uniforms; u.uT.value = z; u.uF.value = f; u.uSisK.value = kar(.016, .0055, adim(4, 13, t)); } sm.material.uniforms.uT.value = z; sm.material.uniforms.uF.value = f; uz.material.uniforms.uT.value = z; uz.material.uniforms.uF.value = f; ick.material.uniforms.uG.value = .28 * Math.exp(-Math.max(t, 0) * .35);
      const p = kP.al(t); const a = t * .035; camera.position.set(p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], p[2] * Math.cos(a) - p[0] * Math.sin(a)); camera.up.set(0, 1, 0); camera.lookAt(0, 0, 0); camera.fov = 42; nefes(camera, z, .9); this.bakis.odak = camera.position.length(); this.bakis.diyafram = kar(8, 0, adim(5, 10, t)); uz.material.uniforms.uOdak.value = this.bakis.odak; } };
}
