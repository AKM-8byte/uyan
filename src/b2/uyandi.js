// Gözün açıldığı an: tavan. Sonra odada süzülüş, telefon, kolun içine.
import * as THREE from 'three';
import { kam, nefes, V } from '../core/arac.js';
import { Iz, adim, adim5, kar, tepe, sik } from '../core/mat.js';
import { odaKur } from '../ortak/oda.js';
import { kahraman } from '../ortak/kahraman.js';
export async function kur(ctx) {
  const scene = new THREE.Scene(), camera = kam(50, .01, 60); const O = await odaKur(ctx, scene, {}); const K = await kahraman('ev', scene);
  const t0 = new THREE.Box3().setFromObject(O.o.phone).getCenter(V());
  const isiI = new THREE.PointLight(0xa8c4ff, 0, 1.2, 2);
  scene.add(isiI);
  // kamera
  const kP = new Iz([[-1, [-.52, .74, -1.60]], [6.4, [-.50, .76, -1.56]], [8.2, [-.34, 1.12, -1.22]], [10.6, [-.10, 1.52, -.35]], [13.2, [.62, 1.30, .35]], [15.6, [.80, .98, -.75]], [18, [.70, .80, -1.18]], [20, [.60, .74, -1.22]], [22.4, [.30, .80, -1.10]], [24.2, [.08, .70, -1.22]], [25.5, [.0, .64, -1.26]]], { mono: true });
  const kB = new Iz([[-1, [-.05, 2.75, -.62]], [5.2, [0, 2.7, -.35]], [6.6, [.05, 2.6, -.05]], [8.2, [.5, 2.1, .9]], [10.6, [.9, 1.3, 1.6]], [13.2, [1.75, 1.35, -.45]], [15.6, [.40, .62, -1.70]], [18, [.32, .60, -1.70]], [20, [.30, .62, -1.68]], [22.4, [.10, .60, -1.55]], [24.2, [-.06, .58, -1.48]], [25.5, [-.08, .57, -1.46]]], { mono: true });
  const bk = { poz: 1.25, parla: .5, parlaEsik: 1.1, vinyet: .45, gren: .035, kontrast: 1.08, doy: 1.02, diyafram: 5, odakEnB: 12, tonAlt: [.004, .006, .012] };
  return { scene, camera, formulNoktasi(t) { return t0; }, bakis: bk, noktalar: [{ ad: 'telefon', ara: [12, 18], konum: () => t0, yaricap: .16, sure: 6, ses: [{ d: 'voice/d_telefon.mp3', t: 2.4 }], kamera: u => ({ p: t0.clone().add(V(.18, .24, .16)), h: t0, fov: 42, odak: .32 }) }],
    guncelle(t, s) { const z = s.saat; O.guncelle(z); O.dis.material.uniforms.uG.value = 3.4; if (O.o.slippers) O.o.slippers.visible = true; K.oynat('alarm', sik(t - 15.4, 0, 4.95)); K.kok.visible = t > 16.2; K.kemik('head')?.scale.setScalar(.001); // Alarmı susturan el sesle aynı anda komodine değsin.
      const uzan = adim(16.2, 17.55, t), bas = tepe(18.03, 18.4, 18.48, 18.91, t);
      K.guncelle(-.62 * (1 - uzan) - .081 * uzan, .105 * uzan, 0, -.012 * bas);
      const acik = adim(.3, 1.2, t); const kirp = Math.max(tepe(2.2, 2.34, 2.40, 2.62, t), tepe(3.5, 3.62, 3.68, 3.95, t) * .95, tepe(5.0, 5.09, 5.12, 5.28, t) * .8); bk.kapak = Math.max(1 - acik * .62 - .38 * adim(2.4, 3.4, t), kirp); if (bk.kapak < .02) bk.kapak = 0; bk.bulanik = 1.5 * Math.pow(1 - adim(.8, 5.0, t), 1.4); bk.cift = 1.15 * Math.pow(1 - adim(1.6, 4.8, t), 1.2); bk.poz = 2.1 + 1.8 * (1 - adim(.2, 2.6, t));
      const p = kP.al(t), h = kB.al(t); camera.position.set(...p); const yu = adim(6, 9.5, t); camera.up.set(0, yu, -(1 - yu) * 1).normalize(); if (t < 7) camera.up.set(.12, .2, -1).normalize().lerp(V(0, 1, 0), adim(5.6, 8.6, t)).normalize(); else camera.up.copy(V(.12, .2, -1).normalize().lerp(V(0, 1, 0), adim(5.6, 8.6, t)).normalize()); camera.lookAt(...h); camera.fov = kar(62, 44, adim(6, 15, t)); nefes(camera, z, t < 6 ? 1.6 : .8); bk.odak = camera.position.distanceTo(V(...h)); bk.diyafram = kar(2, 6, adim(12, 16, t));
      const cal = t < 18.4; isiI.position.copy(t0).add(V(0, -.005, .05)); isiI.intensity = cal ? .05 * (.6 + .4 * Math.sin(z * 5.2)) : 0; } };
}
