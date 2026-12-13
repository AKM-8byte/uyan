import { Quaternion } from 'three';
import { V } from '../core/arac.js';
import { adim, Iz, sik, tepe } from '../core/mat.js';

// Taksi +Z'ye bakar. Sağ arka kapının yerel orijini ön menteşesidir.
// Aynı zaman eğrisini tersten okuyarak inişte de kapıyı dışarı aç.
const PI = Math.PI;
const aci = new Iz([[10.55, 0], [10.78, .09], [11.62, 1.21], [11.85, 1.26],
  [14.68, 1.26], [15.12, .94], [15.57, .05], [15.66, 0]], {mono:true});
// x ve z taksi merkezine göre. Kapının süpürdüğü yay boyunca geri çekil,
// sonra kalçayı eşikten içeri taşı, ayakları koltuğun önüne döndür.
const hareket = new Iz([
  [10.1, [-1.15, -1.23, 0, .01]], [10.55, [-1.15, -1.23, 0, .01]],
  [11.02, [-1.34, -1.34, 0, -.24]], [11.61, [-1.71, -1.11, 0, -1.04]],
  [12.12, [-1.61, -1.02, 0, -1.63]], [12.63, [-1.27, -.90, 0, -2.67]],
  [13.04, [-1.06, -.85, 0, -3.04]], [13.49, [-.76, -.84, .19, -3.10]],
  [13.91, [-.49, -.85, .38, -2.96]], [14.42, [-.37, -.85, .40, -2.24]],
  [14.91, [-.36, -.85, .40, -.5*PI]], [16, [-.36, -.85, .40, -.5*PI]]
], {mono:true});

function cevir(K, kemik, uc, hedef, etki) {
  const p = kemik.getWorldPosition(V());
  const a = uc.getWorldPosition(V()).sub(p).normalize();
  const b = hedef.clone().sub(p).normalize();
  const q = kemik.parent.getWorldQuaternion(new Quaternion());
  const d = new Quaternion().setFromUnitVectors(a, b);
  K.pozKaydet(kemik);
  kemik.quaternion.premultiply(new Quaternion().slerp(q.clone().invert().multiply(d).multiply(q), etki));
}

// Omuz-dirsek-bilek zincirini uzatmadan kolu kapı koluna yönelt.
function uzan(K, taraf, hedef, etki) {
  if (!etki) return;
  const omuz = K.kemik('upperarm_'+taraf), dirsek = K.kemik('lowerarm_'+taraf), el = K.kemik('hand_'+taraf);
  const parmak = K.kemik('middle_01_'+taraf);
  const temas = hedef.clone();
  const a = omuz.getWorldPosition(V()), b = dirsek.getWorldPosition(V()), c = el.getWorldPosition(V());
  hedef.lerp(a,.145);
  const l = a.distanceTo(b), r = b.distanceTo(c), n = hedef.clone().sub(a).normalize();
  const d = sik(a.distanceTo(hedef), Math.abs(l-r)+.001, l+r-.002);
  const h = (d*d+l*l-r*r)/(2*d);
  const yon = b.sub(a); yon.addScaledVector(n,-yon.dot(n)).normalize();
  const eklem = a.clone().addScaledVector(n,h).addScaledVector(yon,Math.sqrt(Math.max(0,l*l-h*h)));
  cevir(K,omuz,dirsek,eklem,etki);
  cevir(K,dirsek,el,hedef,etki);
  cevir(K,el,parmak,temas,etki);
}

export function kapi(T, t) {
  const sk = T.o.door_RR;
  sk.rotation.y = aci.al(t);
  sk.updateWorldMatrix(true,true);
  return sk;
}

export function yolcu(K,T,t,z) {
  const sk = kapi(T,t), [x,d,y,yon] = hareket.al(t);
  const otur = adim(12.77,13.99,t), adimAt = tepe(10.52,10.94,12.47,12.77,t)*.59;
  const zaman = ((z%6)+6)%6;
  K.karistir([['dur',zaman,1-otur-adimAt],['yuru',((10.5-t)*.87+12)%1.17,adimAt],['arkakoltuk',zaman,otur]]);
  K.guncelle();
  const egil = tepe(10.1,10.56,11.25,12.17,t)*.50 + tepe(12.47,13.43,13.95,14.7,t)*.91;
  for (const ad of ['spine_01','spine_02','spine_03','neck_01']) {
    const k = K.kemik(ad);
    if (!k) continue;
    K.pozKaydet(k);
    const q = k.parent.getWorldQuaternion(new Quaternion());
    const eksen = V(0,0,1).applyQuaternion(q.invert());
    k.quaternion.premultiply(new Quaternion().setFromAxisAngle(eksen,-egil*.25));
    k.updateMatrixWorld(true);
  }
  const p = T.kok.position;
  K.guncelle(p.x+x,p.z+d,yon,y+p.y);
  // Ayağın yere gömülmesini engelle. Eşiği geçerken önce sağ diz yükselir.
  const ayaklar = ['foot_l','foot_r'].map(n=>K.kemik(n).getWorldPosition(V()));
  const taban = .097 + .14*adim(3.1,3.54,-K.kok.position.x);
  K.kok.position.y += Math.max(0,taban-Math.min(...ayaklar.map(v=>v.y)));
  K.kok.updateMatrixWorld(true);
  for(const taraf of ['l','r']) {
    const kaldir = taraf==='r' ? 13.64 : 13.78;
    const yukseklik = .205*tepe(kaldir-.18,kaldir+.16,kaldir+.39,kaldir+.77,t);
    if(yukseklik>0) {
      const ust=K.kemik('thigh_'+taraf), diz=K.kemik('calf_'+taraf), ayak=K.kemik('foot_'+taraf);
      const hedef=ayak.getWorldPosition(V()); hedef.y+=yukseklik;
      const d=diz.getWorldPosition(V()); d.y+=yukseklik;
      cevir(K,ust,diz,d,1);
      cevir(K,diz,ayak,hedef,1);
    }
  }
  uzan(K,'r',sk.localToWorld(V(-.04,.20,-.76)),tepe(10.1,10.56,11.16,11.69,t));
  uzan(K,'r',sk.localToWorld(V(.15,.09,-.37)),tepe(14.26,14.83,15.55,15.97,t));
  K.kok.updateMatrixWorld(true);
}



