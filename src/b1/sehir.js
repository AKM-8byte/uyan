import * as THREE from 'three';
import { kam, nefes, V, isilti } from '../core/arac.js';
import { Iz, adim, adim5, kar, tepe, sik } from '../core/mat.js';
import { beyinSehri } from '../ortak/beyinSehri.js';
export async function kur() {
  const scene = new THREE.Scene(), camera = kam(36, .01, 120); scene.userData.zemin = new THREE.Color(.0022, .005, .011);
  const b = await beyinSehri({ bas: 9.5, hizD: .60, bol: [15, 18.5, 12, 33] }); scene.add(b.g); const u = b.uni;
  const K = b.pK, Y = b.pY, N = b.obN; const yan = V().crossVectors(N, Y).normalize(); const kt = (y, n, s) => K.clone().addScaledVector(Y, y).addScaledVector(N, n).addScaledVector(yan, s).toArray();
  // kamera: alttan geniş -> üstten uçuş -> damar -> turuncu pencere -> kaçış
  const kP = new Iz([[-1.5, [-8, -3.5, 27]], [5, [-10, -3, 17.5]], [11, [-14, 2.5, 12]], [16, [-9.6, 8.2, 1]], [20.5, [-3.4, 8.3, -5.2]], [25, [4.5, 7.6, -3]], [29, [8.3, 4.6, .6]], [33, kt(2.3, .95, .9)], [37.5, kt(.62, .07, .10)], [41, kt(.20, .012, .012)], [42.6, kt(.24, .03, -.03)], [44.6, kt(1.5, -.2, -.9)], [47.5, [1.2, -.6, 7.2]], [49.5, [.5, -1.15, 4.2]]]);
  const kB = new Iz([[-1.5, [0, -1, -2]], [5, [0, -1, -2]], [11, [0, 1, -2]], [16, [-1, 4.5, -3.5]], [20.5, [2, 4.8, -1.2]], [25, [3.4, 3.7, 1.0]], [29, [3.7, 3.0, 2.8]], [33, K.toArray()], [37.5, K.toArray()], [41, K.toArray()], [42.6, K.toArray()], [44.6, kt(.6, -1.2, -1.2)], [47.5, [.2, -1.4, 2]], [49.5, [.1, -1.3, 0]]]);
  const ust = new Iz([[-1.5, [0, 1, 0]], [16, [0, 1, 0]], [20.5, [0, 1, .1]], [29, [.5, .8, .2]], [33, N.toArray()], [42.6, N.toArray()], [47.5, [0, 1, 0]], [49.5, [0, 1, 0]]]);
  let kapali = -99; const bk = { poz: 1.15, parla: .85, parlaEsik: .7, vinyet: .5, gren: .045, kontrast: 1.1, doy: 1.12, tonAlt: [0, .004, .014], odakEnB: 16, sapma: .0006 };
  return { scene, camera, bakis: bk, noktalar: [
      { ad: 'pencere', ara: [34, 42], konum: () => K, yaricap: .14, tik: f => { kapali = f.saat; f.ses.vur('voice/d_pencere.mp3', 1, 'ses'); } },
      { ad: 'kortizol', ara: [21, 30], konum: () => V(5.6, 2.6, 1.6), yaricap: .2, sure: 8, kamera: q => ({ p: V(7.6 - q * .1, 2.4 + q * .12, 3.2 - q * .28), h: V(5.2, 2.0, 1 - q * .2), fov: 34, odak: 2.4 }) }],
    guncelle(t, s) {
      const z = s.saat; b.guncelle(z, t);
      b.yollar.forEach((y, i) => { const b0 = [1.6, 8.2, 11.2][i]; y.u.uB.value = t < b0 ? -1 : (t - b0) * 1.75; const g = [.9, .8, .85][i] * adim(b0, b0 + 1, t); y.u.uG.value = g * kar(1, .16, adim(17, 24, t)); y.is.material.uniforms.uG.value = g * (.35 + .12 * Math.sin(z * 3 + i)) * kar(1, .0, adim(20, 26, t)); });
      b.aden.material.uniforms.uK.value = Math.max(0, t - 13); b.dm.uniforms.uA.value = adim(20.5, 22.5, t); b.dm.uniforms.uB.value = (t - 21) * 2.6;
      const kp = z - kapali; const ac = kp < 2.6 ? adim(2.0, 2.6, kp) * (kp < 2.35 ? .5 + .5 * Math.sign(Math.sin(kp * 60)) : 1) : 1; const G = ac * (.92 + .08 * Math.sin(z * 1.3)) * adim(18, 21, t); b.pm.uniforms.uG.value = G; b.pI.material.uniforms.uG.value = G * .75; u.uOG.value = G;
      u.uSisK.value = kar(.018, .040, adim(12, 20, t)) * kar(1, .7, adim(43, 46, t)); b.isik.material.uniforms.uBoy.value = kar(.024, .015, adim(8, 18, t));
      camera.position.set(...kP.al(t)); camera.up.set(...ust.al(t)).normalize(); const h = kB.al(t); camera.lookAt(h[0], h[1], h[2]); camera.fov = kar(36, 42, adim(12, 18, t)); nefes(camera, z, kar(.8, .35, adim(34, 39, t)));
      const d = camera.position.distanceTo(V(...h)); bk.odak = Math.max(d, .02); bk.diyafram = kar(0, 9, adim(30, 36, t)) * (1 - adim(43, 45, t)) + 2 * tepe(13, 16, 28, 31, t); bk.karart = 0;
    } };
}
