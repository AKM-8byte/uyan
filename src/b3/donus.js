// Işıkla birlikte geri: Dünya büyür, ince mavi kabuk
import * as THREE from 'three';
import { kam, nefes, tanecik, V } from '../core/arac.js';
import { Iz, adim, kar } from '../core/mat.js';
import { dunyaKur, RD } from '../ortak/dunya.js';
export async function kur() {
  const scene = new THREE.Scene(), camera = kam(40, 1, 1e6); const D = await dunyaKur(scene, { gunes: V(-.75, .55, .50), sehir: false }); D.U.uYil.value = .9; D.U.uGP.value = .6;
  const isin = tanecik({ sayi: 900, yer: () => [(Math.random() - .5) * 2, (Math.random() - .5) * 1.4, -Math.random()], boy: .0035, renk: [1, .86, .58], vs: 'p.z=-fract(aR.x+uT*(.5+aR.y*.8))*1.;p.xy*=.25+1.2*aR.zw;a=.5*smoothstep(0.,-.12,p.z)*smoothstep(-1.,-.6,p.z);' }); camera.add(isin); scene.add(camera); isin.material.vertexShader = isin.material.vertexShader.replace('vec4 mv=modelViewMatrix*vec4(p,1.);', 'vec4 mv=vec4(p*vec3(1.,1.,2.)*2000.,1.);boy*=2000.;');
  const lh = new Iz([[-1.5, Math.log(4e5)], [1, Math.log(6.5e4)], [3, Math.log(1.3e4)], [5, Math.log(1500)], [6.4, Math.log(190)], [8.5, Math.log(48)]], { mono: true }); const bk = { poz: 1.0, parla: .8, vinyet: .45, gren: .035, kontrast: 1.1, doy: 1.1, harBulanik: .5 };
  return { scene, camera, bakis: bk, noktalar: [{ ad: 'ozon', ara: [2, 6.5], konum: () => camera.position.clone().addScaledVector(camera.getWorldDirection(V()), 1000), yaricap: .35, sure: 7, ses: [{ d: 'voice/d_ozon.mp3', t: .8 }], kamera: u => { const n = V(.25, .80, .55).normalize(); const p = n.clone().multiplyScalar(RD + 420).add(V(0, -RD, 0)); return { p, h: p.clone().add(V(-.5, -.18 + u * .008, -.8).multiplyScalar(2000)), fov: 40, odak: 100, up: n }; } }],
    guncelle(t, s) { const z = s.saat; isin.material.uniforms.uT.value = z; const h = Math.exp(lh.al(t)); const n = V(kar(-.25, .02, adim(0, 6, t)), .92, kar(.42, .06, adim(0, 6, t))).normalize(); camera.position.copy(n).multiplyScalar(RD + h).add(V(0, -RD, 0)); const k = adim(3.6, 6.4, t); const hed = V(0, -RD * (1 - k * .0), 0).lerp(V(-1400, -260, -4200), k); camera.up.copy(V(0, .4, -1).normalize().lerp(n, k)).normalize(); camera.lookAt(hed); camera.near = Math.max(1, h * .01); camera.far = h * 6 + 4e4; camera.fov = kar(38, 52, adim(3, 7, t)); nefes(camera, z, .5); isin.material.uniforms.uO.value = .9 * (1 - adim(5, 6.5, t)); D.guncelle(camera, z); } };
}
