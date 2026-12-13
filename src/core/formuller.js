import * as THREE from 'three';
import { adim, sik } from './mat.js';

// Yerel film zamanı, olay, bağıntı, odaktan uzaklık (kare en ve boyuna oran).
// İşaretin başlangıcı sahnenin dünya uzayındaki odağı veya hareketli bir nesne.
export const olaylar = {
  orman: [[17,24,'Sinir iletimi','v = Δx / Δt', .21,-.18]],
  sinaps: [[12,19,'Difüzyon · tek eksen','⟨Δx²⟩ = 2Dt',-.22,.16]],
  ag: [[5,11,'Ağ · yönsüz model','⟨k⟩ = 2E / N',.2,-.2]],
  sehir: [[10,17,'Ateşleme sıklığı','f = N / Δt',-.23,-.19]],
  goz: [[21,28.5,'İnce mercek','1/f = 1/u + 1/v',.22,-.2]],
  retina: [[2,7.4,'Foton enerjisi','E = hν',-.2,-.18]],
  molekul: [[4,11,'Retinal · ışıkla dönüşüm','11-cis  →  all-trans',.22,.18]],
  uyandi: [[15.05,19.88,'Alarm · ses dalgası','v = λf',.19,-.21]],
  kas: [[10.4,17.9,'Kasılma · mekanik iş','W = F Δx',-.21,-.21]],
  kalkis: [[2,7.7,'Dikey denge','N = mg',.19,-.2],[9.1,15.9,'Ayağa kalkış','N − mg = ma',-.23,-.17]],
  damar: [[1.7,7.3,'Akış · debi','Q = A ⟨v⟩',.19,.19]],
  kalp: [[3,9,'Kapak · basınç farkı','Δp = p₁ − p₂',-.21,-.2],[17,24,'Kalp döngüsü','f = 1 / T',.22,-.15]],
  ayakta: [[1.5,6.1,'Ağırlık','G = mg',-.19,-.16]],
  kulak: [[2.8,9.4,'Denge · açısal ivme','α = dω / dt',.22,-.18]],
  adim: [[3.1,8.6,'İtme · momentum','J = Δp',-.21,-.22]],
  surtunme: [[3.8,10.6,'Statik sürtünme','Fₛ ≤ μₛ N',.21,-.19]],
  mutfak: [[9.3,15.8,'Perde · ışık akısı','Eᵥ = Φᵥ / A',-.23,-.2]],
  cam: [[1.6,7.5,'Kırılma','n₁ sin θ₁ = n₂ sin θ₂',.22,-.18],[8.5,14.3,'Camda ışık hızı','v = c / n',-.22,.17]],
  yukselis: [[13,21.5,'Güneş → Dünya','Δt = d / c ≈ 499 s',-.22,-.18]],
  gunes: [[3.5,10.1,'Isıl ışınım · kara cisim','P = σAT⁴',.21,.17]],
  cekirdek: [[5.1,12.5,'Füzyon · kütle farkı','E = Δm c²',-.2,-.19]],
  donus: [[1.1,5.8,'Boşlukta ışık','c = λν',.18,-.2]],
  sacilma: [[3.1,10.7,'Rayleigh saçılması','I ∝ 1 / λ⁴',.18,-.2]],
  inis: [[1.5,6.7,'Yükseklik farkı','ΔEₚ ≈ mg Δh',-.22,.16]],
  sokak: [[13.1,18.55,'Doppler · yaklaşma','f′ = f v / (v − u)',.18,-.21],
    [19.6,25.5,'Doppler · uzaklaşma','f′ = f v / (v + u)',-.2,-.19],
    [42,48.6,'Hava · dinamik basınç','q = ½ ρv²',.2,-.2]],
  led: [[5.6,12.2,'LED · enerji geçişi','ΔE = hν',-.21,-.16],[17,22.5,'Foton · dalga boyu','E = hc / λ',.2,.16]],
  gecit: [[2.4,7.1,'Ortalama sürat','v = Δs / Δt',.19,-.18],[10.1,13.65,'Menteşe · tork','τ = rF sin θ',.2,-.22]],
  kaput: [[4.4,8.7,'İvmelenme','ΣF = ma',-.2,-.19]],
  motor: [[10.7,15.7,'Silindir · ideal gaz','pV = nRT',.22,-.17],[16,21.7,'İdeal adyabatik sıkıştırma','pVᵞ = sabit',-.21,.15],
    [22.35,28.9,'Piston · net kuvvet','F = Δp A',.2,-.2],[33,39.2,'Krank mili · güç','P = τω',-.22,-.16]],
  sanziman: [[3,9.7,'Dişli oranı · büyüklük','ω₁ / ω₂ = Z₂ / Z₁',-.22,-.19],[11.9,17.7,'Senkromeç','Δω → 0',.2,.16]],
  tekerlek: [[1.1,5.9,'Kaymadan yuvarlanma','v = ωr',.18,-.2]],
  egzoz: [[4,10.8,'Katalizör · redoks','2CO + 2NO → 2CO₂ + N₂',-.22,-.18]],
  duman: [[1.4,6.3,'Yoğuşma','H₂O (g) → H₂O (sıvı)',.2,-.2]],
  bulut: [[4.1,11.8,'Bağıl nem','φ = pᵥ / pₛₐₜ',-.2,-.18]],
  yagmur: [[2,8.4,'Damla · hava direnci','Fᴅ = ½ ρ Cᴅ A v²',.2,-.19]],
  borular: [[1.05,5.5,'Hidrostatik basınç','Δp = ρg Δh',-.2,-.16]],
  aksam: [[4.65,8.55,'Elektrik gücü · DC','P = VI',.19,-.2]],
  makine: [[2,7.9,'Su jeti · debi','Q = A ⟨v⟩',-.2,-.2]],
  leke: [[7.5,14.6,'Yüzey gerilimi','γ = ΔW / ΔA',.22,-.17]],
  enzim: [[2.3,8.9,'Enzim · tepkime','E + S ⇌ ES → E + P',-.22,.17]],
  temiz: [[2,7.6,'Durulama · derişim','c = n / V',.19,-.2]],
  gider: [[6.7,13.4,'Süreklilik · su akışı','A₁v₁ = A₂v₂',-.2,-.17],[16.1,23.7,'Türbülans · Reynolds sayısı','Re = ρvD / μ',.21,.17]],
  deniz: [[9.5,16.8,'Yüzey dalgası','v = λf',.22,-.16],[25,31.3,'Yansıma','θᵢ = θᵣ',-.19,-.2]],
  bardak: [[1.8,6.9,'Dolum · ortalama debi','Q = ΔV / Δt',-.2,-.19]],
  telefon: [[9.45,14.35,'Dokunmatik · kapasitans','C = Q / V',.19,.17]],
  su: [[1.5,7.1,'Ozmoz · seyreltik çözelti','Π ≈ icRT',-.21,-.18]],
  kan: [[.95,5.05,'Hacimsel akış','Q = ΔV / Δt',.19,-.16]],
  uyku: [[6.3,13.7,'Adenozin · birikim','Δc = c₂ − c₁',.21,-.17]]
};


// Doku yalnız olay değişince çizilir. Dünya noktasını son kamera
// matrisiyle yansıttığımız için sürükleme, yakınlaşma ve kayıt aynı görünür.
export class Formuller {
  constructor() {
    this.acik = true;
    this.kat = new THREE.Scene();
    this.kamera = new THREE.OrthographicCamera(0, 1, 1, 0, 0, 2);
    this.kamera.position.z = 1;
    this.c = document.createElement('canvas');
    this.c.width = 960; this.c.height = 224;
    const doku = new THREE.CanvasTexture(this.c);
    doku.generateMipmaps = false;
    doku.minFilter = THREE.LinearFilter;
    const malzeme = new THREE.MeshBasicMaterial({map:doku, transparent:true, depthWrite:false, depthTest:false, toneMapped:false});
    this.etiket = new THREE.Mesh(new THREE.PlaneGeometry(1,1),malzeme);
    this.kat.add(this.etiket);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(9),3));
    this.cizgi = new THREE.Line(g,new THREE.LineBasicMaterial({color:0xe6d3ac,transparent:true,depthTest:false,depthWrite:false}));
    this.nokta = new THREE.Mesh(new THREE.RingGeometry(.53,1,32),new THREE.MeshBasicMaterial({color:0xffe8bd,transparent:true,depthTest:false,depthWrite:false}));
    this.kat.add(this.cizgi,this.nokta);
    this.p = new THREE.Vector3();
  }

  yaz(olay, soguk) {
    const ctx = this.c.getContext('2d');
    ctx.clearRect(0,0,960,224);
    ctx.shadowColor='rgba(0,0,0,.98)'; ctx.shadowBlur=11; ctx.shadowOffsetY=3;
    ctx.textAlign='center'; ctx.lineJoin='round';
    const satir=(y,metin,font,renk,aralik)=>{
      ctx.font=font;
      ctx.letterSpacing=aralik+'px';
      ctx.strokeStyle='rgba(9,12,17,.58)';
      ctx.lineWidth=4;
      ctx.strokeText(metin,480,y,906);
      ctx.fillStyle=renk;
      ctx.fillText(metin,480,y,906);
    };
    satir(58,olay[2].toLocaleUpperCase('tr-TR'),'600 39px "Segoe UI", sans-serif',soguk?'#aee7ea':'#ffdc9d',4);
    satir(168,olay[3],'italic 94px "Cambria Math", Georgia, serif','#fff9e9',1);
    this.etiket.material.map.needsUpdate=true;
    this.son=olay;
  }

  ciz(film,s) {
    if (!this.acik || film.dal || !s?.o) return;
    const t=film.t-s.bas;
    const olay=olaylar[s.id]?.find(([a,b])=>t>a && t<b);
    if (!olay) return;
    const [a,b,,,dx,dy]=olay, o=s.o;
    const merkez=o.formulNoktasi?.(t) ?? o.camera.userData.odakNoktasi;
    if (!merkez) return;
    const p=this.p.copy(merkez).project(o.camera);
    if (!Number.isFinite(p.x+p.y+p.z) || Math.abs(p.z)>1) return;
    const kenar=Math.max(Math.abs(p.x),Math.abs(p.y));
    const alfa=adim(a,a+.52,t)*(1-adim(b-.56,b,t))*(1-adim(.86,.99,kenar));
    if (alfa<.005) return;
    const soguk=[1,4,6].includes(s.bolum);
    if (this.son!==olay) this.yaz(olay,soguk);
    const w=film.W,h=film.H;
    const en=Math.min(w*.43,Math.max(315,w*.30)), boy=en*224/960;
    const x=(p.x+1)*w*.5, y=(1-p.y)*h*.5;
    // Kenara sıkışırsa yazıyı olayın karşı yanına geçir.
    const sx=(dx>0 && x>.77*w)||(dx<0 && x<.23*w) ? -dx : dx;
    const sy=(dy>0 && y>.63*h)||(dy<0 && y<.23*h) ? -dy : dy;
    const tx=sik(x+sx*w,en*.54,w-en*.54), ty=sik(y+sy*h+7*(1-alfa),boy*.68,h*.78-boy*.5);
    const bitis=ty+(y>ty?1:-1)*boy*.45;
    const dugum=this.cizgi.geometry.attributes.position;
    dugum.setXYZ(0,x,h-y,0);
    dugum.setXYZ(1,tx-(tx-x)*.19,h-bitis,0);
    dugum.setXYZ(2,tx,h-bitis,0); dugum.needsUpdate=true;
    this.cizgi.frustumCulled=false;
    const r=Math.max(2,w*.0023);
    this.nokta.position.set(x,h-y,0); this.nokta.scale.set(r,r,1);
    this.etiket.position.set(tx,h-ty,0); this.etiket.scale.set(en,boy,1);
    this.cizgi.material.opacity=.49*alfa; this.nokta.material.opacity=.85*alfa;
    this.etiket.material.opacity=alfa;
    this.kamera.right=w; this.kamera.top=h; this.kamera.updateProjectionMatrix();
    film.r.render(this.kat,this.kamera);
  }
}

