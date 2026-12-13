// Işının geldiği yere: sokak, şehir, bulutlar, Dünya'nın kavisi, sessiz karanlık
import * as THREE from 'three';
import { kam, nefes, V } from '../core/arac.js';
import { Iz, adim, adim5, kar, sik } from '../core/mat.js';
import { dunyaKur, RD } from '../ortak/dunya.js';
export async function kur() {
  const scene = new THREE.Scene(), camera = kam(50, .001, 400); const D = await dunyaKur(scene, { gunes: V(.12, .34, -1) }); const sd = D.sd;
  const lY = new Iz([[-1.2, Math.log(.012)], [1, Math.log(.020)], [2.6, Math.log(.075)], [4.4, Math.log(.55)], [6.2, Math.log(3.2)], [8, Math.log(26)], [10, Math.log(260)], [12.2, Math.log(2600)], [14.5, Math.log(16000)], [17, Math.log(7e4)], [24, Math.log(3e5)]], { mono: true });
  const pit = new Iz([[-1.2, .10], [1, .04], [2.6, -.30], [4.4, -.78], [6.2, -.92], [8, -.62], [9.6, -.40], [12.2, -1.0], [14.4, -1.30], [16, -1.2], [18.5, .2], [20, .33], [24, .335]]), yaw = new Iz([[-1.2, .3], [3, .12], [7, -.25], [11, .25], [14, .55], [18, .12], [24, .12]]);
  const bk = { poz: 1.0, parla: .8, parlaEsik: 1, vinyet: .45, gren: .035, kontrast: 1.08, doy: 1.06, harBulanik: .4, tonAlt: [0, .002, .008] };
  return { scene, camera, bakis: bk, noktalar: [], guncelle(t, s) { const z = s.saat; const h = Math.exp(lY.al(t)); const il = h * .42; const a = Math.min(il / (RD + h), 1.1); camera.position.set(Math.sin(a) * (RD + h) * .12, Math.cos(a) * (RD + h) - RD + (h < 1 ? 0 : 0), -Math.sin(a) * (RD + h)); if (h < 5) camera.position.set(il * .10, h, -il); const u = camera.position.clone().add(V(0, RD, 0)).normalize(); const p = pit.al(t), y = yaw.al(t); const ile = V(Math.sin(y), 0, -Math.cos(y)); ile.addScaledVector(u, -ile.dot(u)).normalize(); const d = ile.multiplyScalar(Math.cos(p)).addScaledVector(u, Math.sin(p)); const k = adim(16, 19, t); d.lerp(sd, k).normalize(); camera.up.copy(u); camera.lookAt(camera.position.clone().addScaledVector(d, Math.max(h, 1))); camera.fov = kar(kar(58, 46, adim(0, 8, t)), 34, adim(15, 20, t)); camera.near = Math.max(.0008, h * .02); camera.far = Math.max(40, h * 4); nefes(camera, z, kar(1.2, .4, adim(8, 13, t)));
      D.U.uYil.value = adim(9, 13, t) * .9; D.U.uBul.value = 1; D.U.uGB.value = kar(1, 1.6, 0) * (1 + 9 * Math.pow(sik((t - 17.5) / 6.5), 2.4)) * kar(1, 1.7, adim(14, 17, t)); D.U.uGP.value = kar(.55, 1, adim(12, 16, t)); bk.poz = kar(kar(.95, .8, adim(5, 9, t)), 1.0, adim(13, 17, t)); D.guncelle(camera, z); } };
}
