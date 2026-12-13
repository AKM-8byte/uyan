// Şoför: aynı gövdeden, koyu hırkalı ikinci bir kişi (hep arkadan ya da camın gerisinden)
import * as THREE from 'three';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { glb } from '../core/arac.js';
let G; export async function sofor() {
  G ||= glb('kahraman_disari.glb'); const g = await G.catch(() => null); const kok = new THREE.Group(); if (!g) return { kok, guncelle() { } }; const k = clone(g.scene); kok.add(k); k.traverse(x => { if (!x.isMesh) return; x.frustumCulled = false; x.castShadow = true; x.material = x.material.clone(); const n = x.material.name; if (/mont|yaka/.test(n)) x.material.color.setRGB(.16, .20, .26); if (n === 'sac') { x.material.color.setRGB(.10, .10, .11); x.material.roughness = .9; x.material.envMapIntensity = .2; } });
  const m = new THREE.AnimationMixer(k), a = m.clipAction(g.animations.find(c => c.name === 'arkakoltuk')); a.play(); const kem = {}; k.traverse(x => kem[x.name] = x); k.rotation.y = -Math.PI / 2; kok.position.set(.36, .47, -.24);
  const E = (b, x, y, z) => { const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z)); kem[b]?.quaternion.multiply(q); };
  return { kok, kem, guncelle(z) { a.time = 1 + .4 * Math.sin(z * .6); m.update(0); kok.updateMatrixWorld(true); // kolları direksiyona
      for (const [s, y] of [['l', 1], ['r', -1]]) { const u = kem['upperarm_' + s], l = kem['lowerarm_' + s]; if (!u || !l) continue; const hedef = new THREE.Vector3(.35 - y * -.15, .80, .19).applyMatrix4(kok.parent ? kok.parent.matrixWorld : kok.matrixWorld); ik(u, l, kem['hand_' + s], hedef); } } };
}
// iki kemikli ters kinematik (dünya uzayında)
function ik(u, l, h, t) { const A = new THREE.Vector3(), B = A.clone(), C = A.clone(), q = new THREE.Quaternion(), pw = q.clone(); const don = (b, f, g) => { q.setFromUnitVectors(f, g); b.parent.getWorldQuaternion(pw); const w = new THREE.Quaternion(); b.getWorldQuaternion(w); w.premultiply(q); b.quaternion.copy(pw.invert().multiply(w)); b.updateMatrixWorld(true); }; u.getWorldPosition(A); l.getWorldPosition(B); h.getWorldPosition(C); const a = A.distanceTo(B), c = B.distanceTo(C), d = Math.min(A.distanceTo(t), (a + c) * .995); const yon = t.clone().sub(A).normalize(); const x = (a * a - c * c + d * d) / (2 * d), y = Math.sqrt(Math.max(0, a * a - x * x)); const asg = new THREE.Vector3(0, -1, 0); asg.addScaledVector(yon, -asg.dot(yon)).normalize(); const dir = A.clone().addScaledVector(yon, x).addScaledVector(asg, y); don(u, B.clone().sub(A).normalize(), dir.clone().sub(A).normalize()); l.getWorldPosition(B); h.getWorldPosition(C); don(l, C.clone().sub(B).normalize(), t.clone().sub(B).normalize()); }
export { ik };
