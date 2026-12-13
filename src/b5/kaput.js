// Arka koltuk, aynada sallanan tavşan. Arabalara yeşil; kamera camdan kaputa, ızgaradan içeri
import * as THREE from 'three';
import { kam, nefes, V } from '../core/arac.js';
import { Iz, adim, kar, sik } from '../core/mat.js';
import { sokakKur, arac } from '../ortak/sokak.js';
import { sofor } from '../ortak/sofor.js';
export async function kur(ctx) {
  const scene = new THREE.Scene(), camera = kam(50, .008, 400); const O = await sokakKur(ctx, scene), T = await arac('taksi'), S = await sofor(); T.kok.add(S.kok); scene.add(T.kok); const ic = new THREE.PointLight(0xffc890, .35, 2.2, 1.6); T.kok.add(ic); ic.position.set(0, 1.05, -.5);
  const tz = t => -4.9 + .40 * Math.pow(Math.max(0, t - 4.6), 2); const kP = new Iz([[-1.4, [-.30, 1.06, -.86]], [2.6, [-.16, 1.05, -.62]], [4.6, [-.06, 1.07, -.28]], [6, [.02, 1.08, .45]], [7, [.08, 1.22, 1.45]], [7.9, [.10, 1.06, 2.45]], [8.6, [.05, .78, 2.80]], [9.3, [0, .64, 2.42]], [10, [0, .62, 2.0]]]), kB = new Iz([[-1.4, [.05, 1.00, .4]], [2.6, [.02, 1.08, .4]], [4.6, [0, 1.06, .9]], [6, [0, 1.0, 2.2]], [7, [.05, .85, 3.2]], [7.9, [.02, .62, 2.2]], [8.6, [0, .60, 1.4]], [10, [0, .58, .5]]]);
  const bk = { poz: 2.7, parla: .65, parlaEsik: 1.1, vinyet: .46, gren: .035, kontrast: 1.08, doy: 1.02, diyafram: 5, odakEnB: 13, tonAlt: [.010, .010, .016] };
  return { scene, camera, bakis: bk, noktalar: [], guncelle(t, s) { const z = s.saat; const y = tz(t); O.guncelle(z, V(-1.8, 0, y), 5); O.uni.uIsikG.value = 1.15; O.isik(t < 2.9 ? 'red' : t < 3.9 ? 'yellow' : 'green'); T.git(-1.8, y, 0, y); const tit = .0011; T.kok.position.y = Math.sin(z * 67) * tit; T.kok.rotation.x = -.012 * adim(4.5, 5.2, t) * (1 - adim(6.4, 7.6, t)); S.guncelle(z); if (T.o.rabbit) { const g = t < 4.6 ? 0 : Math.exp(-(t - 4.6) * .8) * Math.sin((t - 4.6) * 7.5); T.o.rabbit.rotation.x = -.10 * Math.sin(z * 2.1) * .5 + g * .5 - .25 * adim(4.5, 5.1, t); T.o.rabbit.rotation.z = .07 * Math.sin(z * 1.7 + 1); } if (T.o.needle_rpm) T.o.needle_rpm.rotation.z = kur.r0 ??= T.o.needle_rpm.rotation.z; if (T.o.gear_lever) T.o.gear_lever.rotation.x = -.16 * adim(4.0, 4.5, t);
      T.kok.updateMatrixWorld(true); const p = V(...kP.al(t)).applyMatrix4(T.kok.matrixWorld), h = V(...kB.al(t)).applyMatrix4(T.kok.matrixWorld); camera.position.copy(p); camera.up.set(0, 1, 0); camera.lookAt(h); camera.fov = kar(54, 46, adim(3, 8, t)); nefes(camera, z, 1); bk.odak = t < 4.4 ? kar(1.15, 1.0, adim(0, 3, t)) : Math.max(.3, camera.position.distanceTo(h)); bk.karart = adim(8.9, 9.5, t) * .6; } };
}
