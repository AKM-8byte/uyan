// Akşamın son ışığı camda. Musluk, bardak, suda bulanık bir yüz.
import * as THREE from 'three';
import { kam, nefes, tanecik, V } from '../core/arac.js';
import { Iz, adim, kar, sik } from '../core/mat.js';
import { mutfakKur } from '../ortak/mutfak.js';
import { aksamIsik } from '../b6/aksam.js';
import { kahraman, avuc } from '../ortak/kahraman.js';
import { bardak, akis } from '../ortak/bardak.js';
export async function kur(ctx) {
  const scene = new THREE.Scene(), camera = kam(30, .01, 60); const O = await mutfakKur(ctx, scene, {}), K = await kahraman('ev', scene); const l = new THREE.PointLight(0xffb070, 2.2, 6, 1.6); l.position.set(.1, 2.05, -.1); scene.add(l); const gl = new THREE.DirectionalLight(0xff7a30, 2.6); gl.position.set(.5, 1.5, 3); scene.add(gl, gl.target); gl.target.position.set(-.9, 1, .6);
  const X = -.982, Z = .71, B = bardak({ yuz: true }); scene.add(B.g); const A = akis(.1); scene.add(A.m); const dam = tanecik({ sayi: 160, yer: () => [0, 0, 0], boy: .0016, renk: [1, .72, .45], keskin: .5, vs: 'float f=fract(uT*(2.2+aR.x)+aR.y);float an=aR.z*6.283;float r=f*.030*(.3+aR.w);p=vec3(cos(an)*r,.035*f*(1.2-1.5*f)*(.4+aR.x),sin(an)*r);a=step(f,.85)*.8;' }); scene.add(dam);
  const kP = new Iz([[-1.4, [-.905, 1.13, 1.06]], [2.5, [-.895, 1.10, 1.01]], [5.2, [-.875, 1.15, .955]], [8.2, [-.850, 1.285, .80]], [10.6, [-.858, 1.315, .735]], [13.6, [-.870, 1.265, .722]]]), kB = new Iz([[-1.4, [X + .01, 1.06, Z]], [2.5, [X, 1.04, Z]], [5.4, [X, 1.035, Z]], [8.4, [X, 1.04, Z]], [13.6, [X, 1.045, Z]]]);
  const bk = { poz: 1.9, parla: .75, parlaEsik: 1.0, vinyet: .52, gren: .04, kontrast: 1.1, doy: 1.04, diyafram: 7, odakEnB: 14, tonAlt: [.004, .005, .014] };
  return { scene, camera, formulNoktasi(t) { return dam.position; }, bakis: bk, noktalar: [], guncelle(t, s) { const z = s.saat; O.guncelle(z); aksamIsik(O, scene, z, .75); O.dis.material.uniforms.uG.value = 1.7; O.dis.material.uniforms.uC.value.setRGB(1.5, .50, .16); O.pm.uniforms.uG.value = .5; if (O.o.plate_dirt) O.o.plate_dirt.visible = false;
      K.karistir([['bardak', 2.6 + .25 * Math.sin(z * .6), 1]]); K.guncelle(0, 0, 0, 0); const a0 = avuc(K, 'r'); const m0 = a0.c.clone().addScaledVector(a0.n, .042); const ry = Math.PI + .10; const c = Math.cos(ry), q = Math.sin(ry); const rx = m0.x * c + m0.z * q, rz = -m0.x * q + m0.z * c; const GY = .985; K.guncelle(X - rx, Z - rz, ry, GY + .060 - m0.y); B.g.position.set(X, GY, Z);
      const dol = kar(.10, .84, Math.pow(sik((t + 1) / 7.2), .9)); const ak = 1 - adim(6.0, 6.35, t); const h = B.doluluk(dol); B.U.uT.value = A.U.uT.value = dam.material.uniforms.uT.value = z; B.U.uG.value = kar(.05, .55, ak) * Math.max(ak, Math.exp(-Math.max(0, t - 6.2) * .9)); B.U.uY.value = adim(5.4, 8.4, t); const ust = 1.145; A.m.position.set(X, ust, Z); A.m.scale.y = Math.max(.001, ust - (GY + h)); A.U.uA.value = ak; A.m.visible = ak > .01; dam.position.set(X, GY + h, Z); dam.material.uniforms.uO.value = ak * .8;
      camera.position.set(...kP.al(t)); const b = kB.al(t); camera.up.set(0, 1, 0); camera.lookAt(...b); camera.fov = kar(34, 19, adim(3, 10.5, t)); nefes(camera, z, .8); bk.odak = camera.position.distanceTo(V(X, kar(1.04, GY + h, adim(5, 8, t)), Z)) - .03 * (1 - adim(5, 8, t)); } };
}
