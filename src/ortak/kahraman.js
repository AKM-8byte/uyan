// Kahraman: iki kıyafet, tek iskelet, klip karıştırma
import * as THREE from 'three';
import { glb } from '../core/arac.js';
const ONB = {};
export async function kahraman(kiyafet, scene) { const k = await (ONB[kiyafet] ||= kurGercek(kiyafet)); // İskelet ortak, görünürlük ve dönüş her sahnenin kendi kökünde.
  const kok = new THREE.Group();
  kok.userData.kalici = true;
  scene.add(kok);
  return { ...k, kok, guncelle(x = 0, z = 0, ry = 0, y = 0) { if (k.kok.parent !== kok) kok.add(k.kok);
    kok.position.set(x, y, z);
    kok.rotation.y = ry;
    kok.updateMatrixWorld(true); } }; }
async function kurGercek(kiyafet) {
  let g; try { g = await glb(`kahraman_${kiyafet}.glb`); } catch { return { yok: true, kok: new THREE.Group(), oynat() { }, karistir() { }, guncelle() { }, kemik: () => null }; }
  const kok = new THREE.Group(); kok.add(g.scene); const m = new THREE.AnimationMixer(g.scene), A = {}; for (const c of g.animations) { const a = m.clipAction(c); a.play(); a.enabled = true; a.setEffectiveWeight(0); A[c.name] = a; } const kem = {}; g.scene.traverse(x => { if (x.isBone || x.name) kem[x.name] = x; if (x.isMesh) { x.castShadow = true; x.receiveShadow = true; x.frustumCulled = false; if (x.material.map) x.material.map.anisotropy = 8; if (x.material.name === 'sac') { x.material.roughness = .85; x.material.envMapIntensity = .18; x.material.metalness = 0; x.material.color.setScalar(.22); x.material.roughnessMap = null; } } });
  // Klip sabit bir kanalı yeniden yazmayabilir. Son poz düzeltmesini
  // mikser çalışmadan geri al, böylece ileri/geri sarma aynı pozu verir.
  const duzeltmeler = new Map();
  function pozKaydet(k) {
    if (!duzeltmeler.has(k)) duzeltmeler.set(k, [k.position.clone(), k.quaternion.clone()]);
  }
  return globalThis.KAHR = { kok, pozKaydet, A, mix: m, sure: k => A[k]?.getClip().duration ?? 1, kemik: k => kem[k], oynat(k, t) { this.karistir([[k, t, 1]]); }, karistir(l) {
    for (const [k, [p, q]] of duzeltmeler) {
      k.position.copy(p);
      k.quaternion.copy(q);
    }
    duzeltmeler.clear();
    kem.head?.scale.setScalar(1); for (const k in A) A[k].setEffectiveWeight(0); for (const [k, t, w] of l) if (A[k]) { A[k].time = t; A[k].setEffectiveWeight(w); } m.update(0); }, guncelle() { kok.updateMatrixWorld(true); } };
}
// avuç: ortası, parmak yönü, avuçtan dışarı bakan yön (dünya)
export function avuc(K, y) { const q = a => K.kemik(a + '_' + y).getWorldPosition(new THREE.Vector3()); const h = q('hand'), m = q('middle_01'), i = q('index_01'), p = q('pinky_01'); const u = m.clone().sub(h).normalize(), b = i.clone().sub(p).normalize(); const n = u.clone().cross(b).multiplyScalar(y === 'l' ? 1 : -1).normalize(); const t = n.clone().cross(u); return { h, m, u, n, b: t, c: h.clone().lerp(m, .8) }; }
