// Lastik yeri geriye iter, yer ileri. İlk adımdakinin aynısı.
import * as THREE from 'three';
import { kam, nefes, tanecik, V } from '../core/arac.js';
import { Iz, adim, kar, sik } from '../core/mat.js';
import { sokakKur, arac } from '../ortak/sokak.js';
import { sofor } from '../ortak/sofor.js';
import { huzme, yerIsigi } from '../ortak/kuvvet.js';
export async function kur(ctx) {
  const scene = new THREE.Scene(), camera = kam(34, .01, 400); const O = await sokakKur(ctx, scene), T = await arac('taksi'), S = await sofor(); T.kok.add(S.kok); scene.add(T.kok); const c = new THREE.CatmullRomCurve3([V(0, .012, -.05), V(0, .03, .28), V(0, .05, .75), V(0, .16, 1.35)]); const ye = huzme({ egri: c, renk: [.20, 1, .36], sayi: 110, en: .085, tel: .0034, tohum: 9, hiz: 1.4 }), yY = yerIsigi({ renk: [.2, 1, .36], boy: 1.1 }); scene.add(ye, yY);
  const sic = tanecik({ sayi: 900, yer: () => [(Math.random() - .5) * .16, 0, 0], boy: .006, renk: [.85, .9, 1], bas: 'uniform float uK;', vs: 'float f=fract(uT*(1.5+aR.x)+aR.y);vec3 v=vec3((aR.z-.5)*.9,1.1+aR.w*1.3,-1.6-aR.x*1.6);float t=f*.42;p+=v*t-vec3(0.,4.9*t*t,0.);p.y=max(p.y,.0);a=uK*(1.-f)*1.2;', uni: { uK: { value: 0 } } }); scene.add(sic);
  const tz = t => -19 + .55 * Math.pow(Math.max(0, t + .6), 1.75); const bk = { poz: 2.7, parla: .7, parlaEsik: 1.05, vinyet: .46, gren: .035, kontrast: 1.1, doy: 1.03, diyafram: 6, odakEnB: 13, tonAlt: [.010, .010, .016] };
  return { scene, camera, formulNoktasi(t) { return ye.position.clone().add(V(0,.12,0)); }, bakis: bk, noktalar: [], guncelle(t, s) { const z = s.saat, y = tz(t); O.guncelle(z, V(-1.8, 0, y - 1.2), 4); O.uni.uIsikG.value = 1.15; T.git(-1.8, y, 0, y); T.kok.position.y = 0; T.kok.rotation.x = -.010; S.guncelle(z); const wz = y - 1.27, wx = -2.5; const k = adim(.8, 2.4, t); ye.position.set(wx, .004, wz); ye.userData.u.uG.value = k * .85; ye.userData.u.uT.value = z; yY.position.set(wx, .006, wz + .12); yY.userData.u.uG.value = k * .4; yY.userData.u.uE.value.set(.5, 1.1); sic.position.set(wx, .02, wz - .12); sic.material.uniforms.uT.value = z; sic.material.uniforms.uK.value = adim(0, 2, t); O.uni.uEkG.value.setRGB(.2, 1, .36).multiplyScalar(k * 2.2); O.uni.uEkP.value.set(wx, .1, wz + .2, .28);
      const a = kar(0, 1, adim(0, 7, t)); camera.position.set(wx - kar(1.05, 1.55, a), kar(.20, .42, a), wz + kar(1.35, 1.9, a)); camera.up.set(0, 1, 0); const h = V(wx, kar(.20, .30, a), wz + kar(.10, .35, a)); camera.lookAt(h); camera.fov = 34; nefes(camera, z, 1.3); bk.odak = camera.position.distanceTo(h); } };
}
