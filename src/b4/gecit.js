// Yeşil: karşıya geçer, en önde bekleyen eski taksiye biner, kapı kapanır
import * as THREE from 'three';
import { kam, nefes, V } from '../core/arac.js';
import { Iz, adim, tepe, kar, sik } from '../core/mat.js';
import { sokakKur, arac } from '../ortak/sokak.js';
import { kahraman } from '../ortak/kahraman.js';
import { sofor } from '../ortak/sofor.js';
import { yayaLambasi } from '../ortak/lamba.js';
import { yolcu } from '../ortak/taksi.js';
export async function kur(ctx) {
  const scene = new THREE.Scene(), camera = kam(40, .02, 400); const O = await sokakKur(ctx, scene), K = await kahraman('disari', scene), T = await arac('taksi'); scene.add(T.kok); const L = yayaLambasi(); L.g.position.set(-3.95, .14, 1.4); scene.add(L.g); const S = await sofor(); T.kok.add(S.kok);
  const TZ = -4.9;
  // Simit arabasının cadde kenarı x=-3.608, taksinin dışı x=-2.642.
  const yol = new Iz([[0,[4,-.9]],[1.35,[4,-.9]],[2.15,[3.22,-.87]],[6.4,[-2.54,-.93]],
    [7.08,[-3.03,-1.57]],[8.69,[-3.08,-4.17]],[9.66,[-3.07,-5.74]],
    [10.1,[-2.95,-6.13]],[18,[-2.95,-6.13]]],{mono:true});
  // Yay uzunluğunu bir kez hesapla, adım evresi kare hızına bağlı kalmasın.
  const mesafe = [0];
  for (let i=1;i<=611;i++) {
    const a=yol.al((i-1)/60), b=yol.al(i/60);
    mesafe.push(mesafe[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1]));
  }
  const kP = new Iz([[-1.5,[-3.74,2.42,1.4]],[.6,[-3.40,2.42,1.42]],[2.8,[-.6,2.5,3.4]],
    [5.2,[1.6,1.75,4.6]],[7.2,[-.8,1.8,1.4]],[8.52,[-3.03,1.62,-1.5]],
    [9.55,[-3.11,1.56,-4.46]],[10.58,[-4.57,1.49,-5.09]],[11.8,[-5.04,1.35,-6.37]],
    [13.5,[-4.82,1.31,-7.22]],[15.25,[-4.17,1.17,-6.91]],[16.4,[-3.74,1.14,-6.26]],
    [18.6,[-3.04,1.1,-5.74]]],{mono:true});
  const kB = new Iz([[-1.5,[-3.85,2.41,1.4]],[.6,[-3.85,2.41,1.4]],[2.8,[2.6,1,-1]],
    [5.2,[-.4,1.05,-1]],[7.2,[-3.04,1,-1.83]],[8.52,[-3.06,1.03,-4]],
    [9.55,[-2.98,1.15,-5.94]],[10.62,[-2.87,1.08,-5.98]],[11.85,[-3.28,1.11,-5.94]],
    [12.91,[-2.94,.98,-5.74]],[14.3,[-2.36,.86,-5.78]],[16,[-2.24,.99,-5.73]],
    [18.6,[-1.91,1,-5.48]]],{mono:true});
  const bk = { poz: 2.6, parla: .65, parlaEsik: 1.1, vinyet: .42, gren: .035, kontrast: 1.08, doy: 1.02, diyafram: 4, odakEnB: 12, tonAlt: [.010, .010, .016] };
  return { scene, camera, bakis: bk, noktalar: [], guncelle(t, s) { const z = s.saat; O.guncelle(z, V(-.5, 0, -2.6), 7); O.isik('red'); O.uni.uIsikG.value = 1.15; L.durum(1 - adim(-.5, -.2, t), adim(-.4, -.1, t), z); T.git(-1.8, TZ, 0, 0);
      S.guncelle(z);
      T.kok.position.y = -.013*tepe(13.38,13.99,14.05,14.94,t) + Math.sin(z*60)*.0006;
      if (t < 10.1) {
        const [x,hz] = yol.al(t), a=yol.al(t-.06), b=yol.al(t+.06);
        const dx=b[0]-a[0], dz=b[1]-a[1], hiz=Math.hypot(dx,dz)/.12;
        const at=sik(t*60,0,609), i=Math.floor(at);
        const d=kar(mesafe[i],mesafe[i+1],at-i);
        const yr=sik(hiz/1.28)*(1-adim(9.64,10.1,t));
        const aci=t<1.42?Math.PI:kar(Math.atan2(-dz,dx),.01,adim(9.55,10.1,t));
        K.karistir([['yuru',(d/1.41*1.17)%1.17,yr],['dur',((z%6)+6)%6,1-yr]]);
        K.guncelle(x,hz,aci,.14*adim(3.1,3.55,x));
        T.o.door_RR.rotation.y=0;
      } else yolcu(K,T,t,z);
      camera.position.set(...kP.al(t));
      const h=V(...kB.al(t));
      camera.up.set(0,1,0); camera.lookAt(h);
      camera.fov=kar(30,45,adim(0,3,t))+15*tepe(8,9.3,12.24,13.95,t);
      nefes(camera,z,.8); bk.odak=camera.position.distanceTo(h);
    },
    formulNoktasi(t) { return t<9 ? K.kemik('pelvis').getWorldPosition(V()) : T.o.door_RR.localToWorld(V(0,.15,0)); }
  };
}
