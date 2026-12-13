// Yatağın kenarı, gece. Ters duran telefon çevrilir. Bir kelime eklenir. Bu sefer yüzü yukarıda kalır.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { kam, nefes, isilti, V } from '../core/arac.js';
import { Iz, adim, adim5, kar, sik, tepe } from '../core/mat.js';
import { odaKur, ekranDoku } from '../ortak/oda.js';
import { kahraman, avuc } from '../ortak/kahraman.js';
import { bardak } from '../ortak/bardak.js';
export function geceOda(O, scene, g = 1) { O.uni.uTon.value.set(.050, .085, .19).multiplyScalar(g); O.isik.color.set(0x6f8fd8); O.isik.intensity = .30 * g; O.hz.material.uniforms.uR.value.setRGB(.30, .45, 1); O.hz.material.uniforms.uG.value = .05; O.toz.material.uniforms.uRenk.value.setRGB(.35, .5, 1); O.toz.material.uniforms.uO.value = .25; O.dis.material.uniforms.uC.value.setRGB(.05, .08, .22); O.dis.material.uniforms.uG.value = .5; O.uni.uEkG.value.setRGB(1, .52, .20).multiplyScalar(3.4 * g); O.uni.uEkP.value.set(.20, .93, -1.78, .42); scene.environmentIntensity = .10; }
export async function kur(ctx) {
  const scene = new THREE.Scene(), camera = kam(34, .01, 60); const O = await odaKur(ctx, scene, {}), K = await kahraman('ev', scene);
  const l = new THREE.SpotLight(0xff9a48, 1.0, 5, 1.22, .55, 1.7); l.position.set(.205, .94, -1.80); l.target.position.set(.42, .35, -1.25); scene.add(l.target); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.002; l.shadow.radius = 5; l.shadow.camera.near = .10; scene.add(l); const am = isilti([1, .62, .30], .36, .55); am.position.set(.205, .87, -1.905); scene.add(am); const el = new THREE.PointLight(0x9fc0ff, 0, .9, 1.8); scene.add(el); const par = new THREE.PointLight(0xbcd4ff, 0, .16, 2); scene.add(par);
  const B = bardak({}); B.g.position.set(.505, .5845, -1.66); B.doluluk(.84); B.U.uG.value = 0; scene.add(B.g);
  // telefon
  const T = new THREE.Group(); const gv = new THREE.Mesh(new RoundedBoxGeometry(.071, .0082, .147, 5, .0036), new THREE.MeshPhysicalMaterial({ color: 0x14161b, roughness: .32, metalness: .7, envMapIntensity: 3 })); gv.castShadow = gv.receiveShadow = true; T.add(gv); const ek = ekranDoku(); const cam = new THREE.Mesh(new THREE.PlaneGeometry(.0665, .1425), new THREE.MeshPhysicalMaterial({ color: 0x020203, roughness: .06, envMapIntensity: 4, emissiveMap: ek, emissive: 0xffffff, emissiveIntensity: 1 })); cam.rotation.x = -Math.PI / 2; cam.position.y = .00415; T.add(cam); for (const [x, z] of [[-.020, -.055], [-.004, -.055]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.0068, .0068, .0022, 24), new THREE.MeshPhysicalMaterial({ color: 0x05060a, roughness: .08, metalness: .3, envMapIntensity: 5 })); c.position.set(x, -.0048, z); T.add(c); } scene.add(T);
  const YER = V(.335, .5915, -1.66), qY = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -1.25, 0)); const M = new THREE.Matrix4(), qe = new THREE.Quaternion();
  // klip zamanı: uzan(6.4->5.4), al, yazma duruşu, bekle, bırak(4->5.4), çek
  const kl = new Iz([[-1.4, 6.9], [.6, 6.5], [2.2, 5.45], [2.7, 5.4], [4.9, 4.0], [6.1, 3.5], [8, 2.6], [10.5, 1.2], [13.6, .9], [15.2, 2.2], [16.6, 3.6], [18.8, 5.36], [19.4, 5.45], [21, 6.6], [24, 7.2]], { mono: true });
  const kP = new Iz([[-1.4, [.86, .80, -1.40]], [2.2, [.80, .80, -1.36]], [4.6, [.72, 1.06, -1.12]], [6.3, [.50, 1.13, -1.21]], [8.2, [.345, 1.10, -1.10]], [10, [.318, 1.075, -1.02]], [14.6, [.326, 1.050, -1.01]], [15.8, [.42, 1.10, -1.16]], [17, [.64, 1.04, -1.14]], [19.2, [.74, .86, -1.30]], [21.6, [.66, .78, -1.36]], [24.5, [.555, .80, -1.58]]]);
  const bk = { poz: 2.9, parla: .7, parlaEsik: 1.0, vinyet: .58, gren: .05, kontrast: 1.12, doy: 1.02, diyafram: 6, odakEnB: 13, tonAlt: [.003, .006, .018] };
  return { scene, camera, formulNoktasi(t) { return K.kemik('index_03_r').getWorldPosition(V()); }, bakis: bk, noktalar: [], guncelle(t, s) { const z = s.saat; O.guncelle(z); geceOda(O, scene); for (const k of ['phone', 'glass_cup', 'water', 'charger']) if (O.o[k]) O.o[k].visible = false; l.intensity = 1.0 * (1 + .02 * Math.sin(z * 9)); O.uni.uAO.value.forEach(v => v.set(0, -9, 0, .1));
      K.karistir([['telefon', sik(kl.al(t), 0, 7.95), 1]]); if (t > 8.4 && t < 15.5) K.kemik('head')?.scale.setScalar(.001); K.guncelle(); const a = avuc(K, 'l'); const el0 = a.c.clone().addScaledVector(a.n, .034).addScaledVector(a.u, .026).addScaledVector(a.b, -.010); const uz = a.u.clone().multiplyScalar(.92).addScaledVector(a.b, .38).normalize(), yu = a.n.clone().addScaledVector(uz, -a.n.dot(uz)).normalize(), xx = yu.clone().cross(uz.clone().negate()).normalize(); M.makeBasis(xx, yu, uz.clone().negate()); qe.setFromRotationMatrix(M);
      // Avuç ve cihaz aynı eksende döner. Önkol dönüşü bilekle paylaşır.
      const al = adim(2.68, 3.65, t), birak = adim(18.04, 18.9, t);
      const cevir = 1 - adim(3.05, 4.32, t);
      const masa = 1 - al + birak;
      const yon = qe.clone().slerp(qY, masa);
      const hedef = yon.multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.PI * cevir));
      const cihaz = el0.clone().lerp(YER, masa);
      cihaz.y += .045 * Math.sin(al * Math.PI);
      const geri = adim(18.52, 18.96, t);
      const serbest = adim(21.55, 22.7, t);
      const yaklas = 1 - adim(.15, 2.66, t);
      // Bırakırken avucu camın altından uzun kenar boyunca çek.
      const ofset = V(0, -.095 * yaklas - .008 * geri, .155 * yaklas + .205 * geri).applyQuaternion(hedef);
      ofset.y += .105 * adim(18.89, 19.25, t);
      // El çekilirken son 6 cm'yi yaklaşık 110 ms'de tamamla.
      const inis = sik((t - 18.79) / .11);
      cihaz.y += .060 * adim(18.05, 18.71, t) * (1 - inis * inis);
      ofset.y += .060 * inis * inis * (1 - adim(18.9, 19.25, t));
      const kavrama = cihaz.clone().add(ofset).lerp(el0, serbest);
      if (cevir > 0 || masa > 0) {
        const el = K.kemik('hand_l'), kol = K.kemik('lowerarm_l');
        const yeni = hedef.clone().slerp(qe, serbest);
        const qEl = yeni.clone().multiply(qe.clone().invert()).multiply(el.getWorldQuaternion(new THREE.Quaternion()));
        K.pozKaydet(kol);
        K.pozKaydet(el);
        kol.rotateY(-2.1 * cevir);
        el.quaternion.copy(el.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(qEl));
        const av = avuc(K, 'l');
        const p = av.c.clone().addScaledVector(av.n, .034).addScaledVector(av.u, .026).addScaledVector(av.b, -.010);
        K.kok.position.add(kavrama).sub(p);
        K.kok.updateMatrixWorld(true);
        qe.copy(yeni);
      }
      T.position.copy(cihaz);
      T.quaternion.copy(hedef);
      tutus(K, qe, t, kavrama);
      const acik = adim(3.4, 4.0, t) * (1 - adim(15.0, 15.35, t)); const ekl = adim(12.35, 12.95, t); const im = Math.sin(z * 5.4) > -.15 && acik > .5, ea = Math.round(ekl * 10) / 10, an = im + '/' + ea; if (an !== ek.userData.an) { ek.userData.an = an; ek.userData.ciz(im, ea, 1); } cam.material.emissiveIntensity = 1.5 * acik; const e = T.position.clone().addScaledVector(V(0, 1, 0).applyQuaternion(T.quaternion), .07); el.position.copy(e); el.intensity = .050 * acik; const ic = K.kemik('index_03_r').getWorldPosition(V()); par.position.copy(ic).addScaledVector(V(0, 1, 0).applyQuaternion(T.quaternion), -.02); par.intensity = .004 * acik * (1 + 1.6 * tepe(12.2, 12.4, 12.6, 13.2, t));
      camera.position.set(...kP.al(t)); const tp = T.position.clone(); const h = V(...new Iz([[-1.4, [.36, .60, -1.66]], [2.4, [.36, .62, -1.64]]]).al(t)).lerp(tp, adim(2.2, 4.2, t)); h.lerp(V(.40, .60, -1.66), adim(17, 19, t)); h.lerp(B.g.position.clone().add(V(0, .075, 0)), adim(20.4, 23, t)); camera.up.set(0, 1, 0); if (t > 5 && t < 17) { const k = tepe(5, 7.4, 14.6, 16.8, t); camera.up.lerp(uz, k * .85).normalize(); } camera.lookAt(h); camera.fov = kar(kar(36, 33, adim(7, 12, t)), kar(36, 26, adim(20, 24, t)), adim(15, 18, t)); nefes(camera, z, .9); bk.odak = camera.position.distanceTo(h); } };
}
// Eksenler telefonun yerel uzayında. Eklem boylarını koruyarak tutuşu düzelt.
function tutus(K, q, t, merkez) {
  const kavra = adim(.1, 1.05, t) * (1 - adim(19.1, 20.2, t));
  if (!kavra) return;
  const Q = THREE.Quaternion;
  function yon(ad, no, v, oran = kavra) {
    const k = K.kemik(ad.replace('#', no)), uc = K.kemik(ad.replace('#', no + 1));
    const eski = uc.getWorldPosition(V()).sub(k.getWorldPosition(V())).normalize();
    const hedef = V(...v).normalize().applyQuaternion(q);
    const p = k.parent.getWorldQuaternion(new Q());
    const don = new Q().setFromUnitVectors(eski, hedef);
    const yerel = p.clone().invert().multiply(don).multiply(p);
    K.pozKaydet(k);
    k.quaternion.premultiply(new Q().slerp(yerel, oran));
  }
  yon('middle_0#_l', 1, [24, 11, -24]);
  yon('middle_0#_l', 2, [27, 2, -12]);
  yon('ring_0#_l', 1, [23, 12, -15]);
  yon('ring_0#_l', 2, [23, 5, -6]);
  yon('pinky_0#_l', 1, [23, 3, -10]);
  const ac = 1 - tepe(2.58, 3.3, 17.4, 18.04, t);
  yon('thumb_0#_l', 1, [5 - 14 * ac, 31, -17]);
  yon('thumb_0#_l', 2, [5 - 18 * ac, 16, -33]);
  const yaz = adim(4.5, 5.7, t) * (1 - adim(16.6, 17.4, t));
  if (yaz) {
    yon('middle_0#_r', 1, [10, 2, 35], yaz);
    yon('ring_0#_r', 1, [10, 5, 31], yaz);
    const el = K.kemik('hand_r');
    const dokun = tepe(12.05, 12.39, 12.43, 12.8, t);
    const pay = .021 - .006 * dokun; // işaret parmağının son ekleminden cama kadar
    const parmak = K.kemik('index_03_r').getWorldPosition(V());
    const n = V(0, 1, 0).applyQuaternion(q);
    const fark = pay - parmak.sub(merkez).dot(n);
    const cik = tepe(4.45, 5, 5.14, 5.8, t) + tepe(16.55, 17, 17.12, 17.6, t);
    const delta = V(.065 * cik, Math.min(.055, fark * yaz), 0).applyQuaternion(q);
    K.pozKaydet(el);
    el.position.add(delta.applyQuaternion(el.parent.getWorldQuaternion(new Q()).invert()));
  }
  K.kok.updateMatrixWorld(true);
}


