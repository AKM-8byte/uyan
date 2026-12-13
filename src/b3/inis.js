// Ufuk: uzun yol, mavisi dökülmüş ışık. Turuncu, şehre iner.
import * as THREE from 'three';
import { kam, nefes, V } from '../core/arac.js';
import { Iz, adim, kar } from '../core/mat.js';
import { dunyaKur } from '../ortak/dunya.js';
export async function kur() {
  const scene = new THREE.Scene(), camera = kam(48, .001, 300); const D = await dunyaKur(scene, { gunes: V(.10, .115, -1) }); D.U.uYil.value = 0; D.U.uGP.value = .7; D.U.uGB.value = 1.8;
  const kP = new Iz([[-1.5, [.5, 3.6, 6.5]], [2, [.35, 1.9, 4.4]], [4.5, [.16, .50, 2.2]], [6.6, [.035, .070, .62]], [8.4, [.004, .022, .16]], [9.5, [.002, .016, .08]]]); const kB = new Iz([[-1.5, [0, 3.45, 0]], [2, [0, 1.6, 0]], [4.5, [0, .25, 0]], [6.6, [0, .035, 0]], [8.4, [0, .018, -.3]], [9.5, [0, .016, -.4]]]); const bk = { poz: 1.15, parla: .9, parlaEsik: .9, vinyet: .45, gren: .035, kontrast: 1.08, doy: 1.05, tonUst: [1.07, .985, .93] };
  return { scene, camera, bakis: bk, guncelle(t, s) { const z = s.saat; camera.position.set(...kP.al(t)); camera.up.set(0, 1, 0); camera.lookAt(...kB.al(t)); camera.near = Math.max(.0008, camera.position.y * .02); nefes(camera, z, .8); D.guncelle(camera, z); } };
}
