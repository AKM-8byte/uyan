// Işık geri gelir. "Tamam. Geldim." Bir an sallanır; kulağına yaklaşırız.
import * as THREE from 'three';
import { kam, nefes, V } from '../core/arac.js';
import { Iz, adim, kar, sik } from '../core/mat.js';
import { odaKur } from '../ortak/oda.js';
import { kahraman } from '../ortak/kahraman.js';
export async function kur(ctx) {
  const scene = new THREE.Scene(), camera = kam(40, .01, 60); const O = await odaKur(ctx, scene, {}), K = await kahraman('ev', scene); const q = V();
  const kP = new Iz([[-1.4, [-.85, 1.38, .42]], [3, [-.62, 1.46, .55]], [5.6, [-.05, 1.60, .42]], [7.4, [.36, 1.63, -.18]], [8.4, [.44, 1.63, -.30]]]); const bk = { poz: 2.2, parla: .6, parlaEsik: 1.05, vinyet: .48, gren: .035, kontrast: 1.08, doy: 1.02, diyafram: 5, odakEnB: 12, tonAlt: [.004, .006, .012] };
  return { scene, camera, bakis: bk, noktalar: [], guncelle(t, s) { const z = s.saat; O.guncelle(z); if (O.o.slippers) O.o.slippers.visible = true; K.karistir([['sallan', sik((t - .6) * .82, 0, 4.95), 1]]); K.guncelle(); const b = K.kemik('head')?.getWorldPosition(q) || V(.48, 1.6, -.45); const g = K.kemik('spine_03')?.getWorldPosition(V()) || V(.4, 1.2, -.45); ['l', 'r'].forEach((k, i) => { const f = K.kemik('foot_' + k)?.getWorldPosition(V()); if (f) O.uni.uAO.value[i].set(f.x + .06, 0, f.z, .10); });
      const kk = adim(3.4, 6.6, t); camera.position.set(...kP.al(t)); camera.up.set(Math.sin(t * 1.3) * .03 * (1 - adim(4, 6, t)), 1, 0); const h = g.lerp(b.clone().add(V(.02, .03, .06)), .35 + .65 * kk); camera.lookAt(h); camera.fov = kar(40, 30, adim(4, 7.5, t)); nefes(camera, z, 1.6); bk.odak = camera.position.distanceTo(h); const ac = 1 - adim(-.3, 2.6, t); bk.poz = 2.2 * (1 - .5 * ac) + 1.4 * ac * adim(.2, 1, t) * (1 - adim(1, 2.6, t)); bk.vinyet = .48 + 1.6 * ac; bk.doy = 1.02 - .6 * ac; bk.bulanik = .5 * ac; bk.dalga = .6 * ac; } };
}
