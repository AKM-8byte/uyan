// Baraj, arıtma, karanlık borular, şehrin altı: tek nefeste
import * as THREE from 'three';
import { kam, nefes, isilti, V } from '../core/arac.js';
import { Iz, adim, kar, rasgele } from '../core/mat.js';
import { boruIci } from '../ortak/borular.js';
export async function kur() {
  const scene = new THREE.Scene(), camera = kam(78, .01, 120), R = rasgele(17); scene.userData.zemin = new THREE.Color(.001, .002, .004); const P = [V(0, 14, 0), V(0, 4, 0), V(0, -2, -3)]; let p = V(0, -3, -9), d = V(0, 0, -1); for (let i = 0; i < 17; i++) { P.push(p.clone()); d.add(V((R() - .5) * 1.5, (R() - .5) * 1.0, 0)).normalize(); if (d.z > -.35) d.z = -.5; p = p.clone().addScaledVector(d.normalize(), 8.5); } const B = boruIci({ noktalar: P, r: 1.25, bolum: 900 }); scene.add(B.g); const s1 = isilti([.45, .75, .95], 2.4, .07), s2 = isilti([1, .78, .50], 2.6, 0); scene.add(s1, s2); s2.position.copy(B.eg.getPointAt(1)); const U = new Iz([[-1.2, -.02], [1, .07], [3, .33], [5, .70], [6.6, .985]], { mono: true }); const bk = { poz: 1.5, parla: .8, parlaEsik: .8, vinyet: .6, gren: .05, kontrast: 1.12, doy: 1.0, diyafram: 3, odak: 3, harBulanik: .9 };
  return { scene, camera, bakis: bk, noktalar: [], guncelle(t, s) { B.guncelle(s.saat); B.U.uHz.value = 9; const u = Math.min(.975, Math.max(0, U.al(t))); const q = B.eg.getPointAt(u), h = B.eg.getPointAt(Math.min(1, u + .022)); camera.position.copy(q); camera.up.set(Math.sin(t * 1.1) * .4, 1, u < .05 ? -1 : 0).normalize(); camera.lookAt(h); camera.fov = kar(84, 70, adim(0, 6, t)); nefes(camera, s.saat, 2.2); s1.position.copy(B.eg.getPointAt(Math.min(1, u + .06))); s2.material.uniforms.uG.value = 1.6 * adim(4.6, 6.2, t); bk.poz = 1.5 + 2 * adim(5.6, 6.5, t); } };
}
