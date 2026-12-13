import * as THREE from 'three';
import { ORTAK } from './arac.js';
import { GURULTU, TAM_VS } from './glsl.js';

const V2 = THREE.Vector2, V3 = THREE.Vector3, M4 = THREE.Matrix4;

// Sahnenin "bakış" değerleri. Her sahne üstüne yazar.
export const BAKIS = () => ({
  poz: 1, parla: .6, parlaEsik: 1.0, parlaYay: .75,
  odak: 10, diyafram: 0, odakEnB: 14,          // derinlik bulanıklığı
  harBulanik: .5,                              // kamera hareket bulanıklığı
  tonAlt: [0, 0, 0], tonUst: [1, 1, 1], doy: 1.05, kontrast: 1.06,
  vinyet: .38, gren: .035, sapma: .0012,
  karart: 0, kararRenk: [0, 0, 0],
  bulanik: 0, cift: 0,                          // göz açılışı: bulanıklık / çift görme
  dalga: 0,                                     // su altı / baş dönmesi
  kapak: 0,                                     // göz kapağı (0 açık, 1 kapalı)
  isin: 0, isinMerkez: [.5, .5],                // ışık huzmesi
});

function tamMat(fs, uni, defs = {}) {
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: TAM_VS, fragmentShader: `precision highp float;in vec2 vUv;layout(location=0) out vec4 O;\n${fs}`, uniforms: uni, depthTest: false, depthWrite: false, defines: defs, blending: THREE.NoBlending });
}
const hdr = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false, ...o });

export class Post {
  constructor(renderer) {
    this.r = renderer;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
    this.q = new THREE.Mesh(g); this.q.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.q);
    const u = v => ({ value: v });

    this.mCoc = tamMat(/* glsl */`uniform sampler2D tC,tD;uniform float uN,uF,uOdak,uDiy,uMax;uniform vec2 uPx;
      float lin(float d){return uN*uF/(uF-d*(uF-uN));}
      float coc(vec2 uv){float z=lin(texture(tD,uv).r);return clamp(uDiy*(z-uOdak)/z,-uMax,uMax);}
      void main(){vec2 o=uPx*.5;vec4 s=vec4(0);float w=0.;float m=0.;
        for(int i=0;i<4;i++){vec2 uv=vUv+vec2(i%2==0?-o.x:o.x,i<2?-o.y:o.y);vec3 c=texture(tC,uv).rgb;float k=coc(uv);float lw=1./(1.+max(c.r,max(c.g,c.b)));s.rgb+=c*lw;w+=lw;if(abs(k)>abs(m))m=k;}
        O=vec4(s.rgb/w,m);}`, { tC: u(null), tD: u(null), uN: u(.1), uF: u(100), uOdak: u(1), uDiy: u(0), uMax: u(10), uPx: u(new V2()) });

    this.mDof = tamMat(/* glsl */`uniform sampler2D tC;uniform vec2 uPx;uniform float uMax;
      void main(){vec4 c0=texture(tC,vUv);float k0=abs(c0.a);vec3 col=c0.rgb;float tot=1.;float rad=.75;
        for(float a=0.;rad<uMax;a+=2.39996323){vec2 uv=vUv+vec2(cos(a),sin(a))*uPx*rad;vec4 s=texture(tC,uv);float sk=abs(s.a);
          if(s.a>c0.a)sk=clamp(sk,0.,k0*2.);
          float m=smoothstep(rad-.75,rad+.75,sk);col+=mix(col/tot,s.rgb,m);tot+=1.;rad+=.82/rad;}
        O=vec4(col/tot,k0);}`, { tC: u(null), uPx: u(new V2()), uMax: u(10) });

    this.mSon = tamMat(/* glsl */`uniform sampler2D tC,tD,tB;uniform mat4 uTers,uOnce;uniform float uHar,uDof;uniform vec2 uPx;
      vec3 al(vec2 uv){vec3 c=texture(tC,uv).rgb;if(uDof>.5){vec4 b=texture(tB,uv);c=mix(c,b.rgb,smoothstep(.35,1.3,abs(b.a)));}return min(c,vec3(60.));}
      void main(){if(uHar<=0.){O=vec4(al(vUv),1.);return;}
        float d=texture(tD,vUv).r;vec4 n=vec4(vUv*2.-1.,d*2.-1.,1.);vec4 w=uTers*n;w/=w.w;vec4 p=uOnce*w;vec2 v=(n.xy-p.xy/p.w)*.5*uHar;
        float L=length(v/uPx);if(L<.8||p.w<=0.){O=vec4(al(vUv),1.);return;} v*=min(1.,42./L);
        float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 s=vec3(0);
        for(int i=0;i<10;i++){s+=al(vUv+v*((float(i)+j)/10.-.5));}O=vec4(s/10.,1.);}`,
      { tC: u(null), tD: u(null), tB: u(null), uTers: u(new M4()), uOnce: u(new M4()), uHar: u(0), uDof: u(0), uPx: u(new V2()) });

    this.mGecis = tamMat(GURULTU + /* glsl */`uniform sampler2D tA,tB;uniform float uK;uniform int uTur;uniform vec2 uM,uM2;uniform float uEn;uniform vec3 uRenk;
      vec3 zum(sampler2D t,vec2 uv,vec2 m,float s,float b){vec3 c=vec3(0);float j=h21(gl_FragCoord.xy);for(int i=0;i<10;i++){float f=s*(1.+b*((float(i)+j)/10.-.5));c+=texture(t,clamp((uv-m)/f+m,.001,.999)).rgb;}return c/10.;}
      void main(){vec2 uv=vUv;float k=uK;vec3 a,b;float m;
        if(uTur==1){ // içinden geç (ileri)
          float e=k*k*(3.-2.*k);a=zum(tA,uv,uM,1.+e*e*5.,.5*e);b=zum(tB,uv,uM2,mix(.62,1.,1.-pow(1.-k,2.5)),.35*(1.-e));
          vec2 q=(uv-uM)*vec2(uEn,1.);float r=length(q);float n=fbm(vec3(q*5.,k*2.))*.3;m=1.-smoothstep(-.28,.0,r+n-.15-e*1.75+.1);m=mix(m,1.,smoothstep(.75,1.,k))*smoothstep(0.,.12,k);
          O=vec4(mix(a,b,m),1.);}
        else if(uTur==2){ // parlaklıkla eri
          a=zum(tA,uv,uM,1.+k*.6,.2*k);b=zum(tB,uv,uM2,mix(.9,1.,k),.15*(1.-k));float l=dot(a,vec3(.3,.5,.2));float n=fbm(vec3(uv*6.,3.));
          m=smoothstep(0.,.45,k*1.6-.45*(1.-sat(l/(1.+l)*1.4))-n*.25);O=vec4(mix(a,b,m)+(a*.5)*m*(1.-m)*2.,1.);}
        else if(uTur==3){ // rengin içinden (karanlık ya da ışık)
          a=zum(tA,uv,uM,1.+k*1.2,.3*k);b=zum(tB,uv,uM2,mix(.85,1.,k),.2*(1.-k));float ka=smoothstep(.0,.5,k),kb=smoothstep(.5,1.,k);
          O=vec4(k<.5?mix(a,uRenk,ka):mix(uRenk,b,kb),1.);}
        else if(uTur==4){ // geri çekil: A merkeze küçülür
          float e=k*k*(3.-2.*k);float s=mix(1.,.04,pow(e,.7));a=zum(tA,uv,uM,s,.25*e);b=zum(tB,uv,uM2,mix(2.6,1.,1.-pow(1.-k,2.)),.4*(1.-e));
          vec2 q=(uv-uM)*vec2(uEn,1.)/s;float r=length(q);m=smoothstep(.25,.62,r+fbm(vec3(q*3.,1.))*.2);m=max(m*smoothstep(0.,.35,k),smoothstep(.6,1.,k));O=vec4(mix(a,b,m),1.);}
        else{a=texture(tA,uv).rgb;b=texture(tB,uv).rgb;O=vec4(mix(a,b,smoothstep(0.,1.,k)),1.);}
      }`, { tA: u(null), tB: u(null), uK: u(0), uTur: u(0), uM: u(new V2(.5, .5)), uM2: u(new V2(.5, .5)), uEn: u(1), uRenk: u(new V3()) });

    this.mAlt = tamMat(/* glsl */`uniform sampler2D tC;uniform vec2 uPx;uniform float uEsik;uniform int uIlk;
      vec3 g(float x,float y){vec3 c=min(texture(tC,vUv+vec2(x,y)*uPx).rgb,vec3(40.));return c;}
      vec3 kw(vec3 a,vec3 b,vec3 c,vec3 d){if(uIlk==0)return (a+b+c+d)*.25;float wa=1./(1.+max(a.r,max(a.g,a.b))),wb=1./(1.+max(b.r,max(b.g,b.b))),wc=1./(1.+max(c.r,max(c.g,c.b))),wd=1./(1.+max(d.r,max(d.g,d.b)));return (a*wa+b*wb+c*wc+d*wd)/(wa+wb+wc+wd);}
      void main(){vec3 a=g(-2.,2.),b=g(0.,2.),c=g(2.,2.),d=g(-2.,0.),e=g(0.,0.),f=g(2.,0.),gg=g(-2.,-2.),h=g(0.,-2.),i=g(2.,-2.),j=g(-1.,1.),k=g(1.,1.),l=g(-1.,-1.),m=g(1.,-1.);
        vec3 s=kw(j,k,l,m)*.5+kw(a,b,d,e)*.125+kw(b,c,e,f)*.125+kw(d,e,gg,h)*.125+kw(e,f,h,i)*.125;
        if(uIlk==1){float L=max(s.r,max(s.g,s.b));float y=clamp(L-uEsik+.5,0.,1.);y=y*y*.5;s*=max(y,L-uEsik)/max(L,1e-4);}
        O=vec4(s,1.);}`, { tC: u(null), uPx: u(new V2()), uEsik: u(1), uIlk: u(0) });
    this.mUst = tamMat(/* glsl */`uniform sampler2D tC,tT;uniform vec2 uPx;uniform float uYay;
      void main(){vec3 s=vec3(0);s+=texture(tC,vUv+vec2(-1,1)*uPx).rgb+texture(tC,vUv+vec2(1,1)*uPx).rgb+texture(tC,vUv+vec2(-1,-1)*uPx).rgb+texture(tC,vUv+vec2(1,-1)*uPx).rgb;
        s+=2.*(texture(tC,vUv+vec2(0,1)*uPx).rgb+texture(tC,vUv+vec2(0,-1)*uPx).rgb+texture(tC,vUv+vec2(1,0)*uPx).rgb+texture(tC,vUv+vec2(-1,0)*uPx).rgb)+4.*texture(tC,vUv).rgb;
        O=vec4(texture(tT,vUv).rgb+s/16.*uYay,1.);}`, { tC: u(null), tT: u(null), uPx: u(new V2()), uYay: u(.7) });

    this.mBit = tamMat(GURULTU + /* glsl */`uniform sampler2D tC,tB,tK;uniform float uPoz,uPar,uDoy,uKon,uVin,uGren,uSap,uKar,uZ,uBul,uCift,uDal,uIsin,uKes,uKap;uniform vec3 uAlt,uUst,uKRenk;uniform vec2 uPx,uIM;uniform float uEn;
      const mat3 I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
      const mat3 D=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
      vec3 kont(vec3 x){vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
      vec3 agx(vec3 c){c=I*max(c,0.);c=clamp(log2(max(c,1e-10)),-12.47393,4.026069);c=(c+12.47393)/(4.026069+12.47393);c=kont(c);
        float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.22));c=l+(c-l)*1.28;c=D*c;return pow(max(c,0.),vec3(2.2));}
      vec3 oku(vec2 uv){vec2 d=(uv-.5);float s=uSap*dot(d,d)*4.;vec3 c;c.r=texture(tC,uv+d*s).r;c.g=texture(tC,uv).g;c.b=texture(tC,uv-d*s).b;
        if(uKes>0.){vec3 a=texture(tC,uv+vec2(uPx.x,0)).rgb,b=texture(tC,uv-vec2(uPx.x,0)).rgb,d1=texture(tC,uv+vec2(0,uPx.y)).rgb,e=texture(tC,uv-vec2(0,uPx.y)).rgb;vec3 mn=min(c,min(min(a,b),min(d1,e))),mx=max(c,max(max(a,b),max(d1,e)));c=clamp(c+(c-(a+b+d1+e)*.25)*uKes*1.6,mn,mx);}
        return c;}
      void main(){vec2 uv=vUv;if(uDal>0.){uv+=uDal*vec2(sn(vec3(uv*3.,uZ*.6)),sn(vec3(uv*3.+9.,uZ*.5)))*.02;}
        vec3 c=oku(uv);
        if(uBul>0.||uCift>0.){vec3 s=vec3(0);float n=0.;float a0=h21(gl_FragCoord.xy)*6.28;for(int i=0;i<28;i++){float f=float(i);float r=sqrt((f+.5)/28.)*uBul*.05;float a=f*2.39996+a0*.15;vec2 o=vec2(cos(a),sin(a)*uEn)*r;vec2 k=vec2(uCift*.035,uCift*.006);s+=texture(tC,uv+o+k).rgb*.5+texture(tC,uv+o-k).rgb*.5;n+=1.;}c=s/n;}
        vec3 b=texture(tB,uv).rgb;c+=b*uPar;
        if(uIsin>0.){vec3 s=vec3(0);vec2 d=(uIM-uv)/24.;vec2 q=uv+d*h21(gl_FragCoord.xy+uZ);float w=1.;for(int i=0;i<24;i++){s+=texture(tK,q).rgb*w;w*=.95;q+=d;}c+=s*uIsin/24.;}
        if(uKap>0.){float x=(vUv.x-.5)*2.;float ac=(1.-uKap)*1.35;float ust=.5+.62*ac*(1.-.42*x*x),altt=.5-.50*ac*(1.-.35*x*x);float m=min(smoothstep(ust+.012,ust-.10,vUv.y),smoothstep(altt-.012,altt+.09,vUv.y));vec3 ten=vec3(.030,.0045,.002)*(1.+2.*exp(-abs(vUv.y-.5)*5.));c=mix(ten*(1.-uKap*uKap*.75),c,m);}c*=uPoz;vec2 v=(vUv-.5)*vec2(min(uEn,2.)*.62,1.);float vv=1.-uVin*smoothstep(.12,.95,dot(v,v)*2.2);c*=vv;
        c=agx(c);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,uDoy),0.);c=pow(c,vec3(1./2.2));c=(c-.42)*uKon+.42;c=c*uUst+uAlt*(1.-c);
        c=mix(c,uKRenk,uKar);
        float g=h21(gl_FragCoord.xy+fract(uZ*7.13)*vec2(311.,173.))+h21(gl_FragCoord.yx+fract(uZ*3.71)*vec2(97.,411.))-1.;float lum=dot(c,vec3(.333));c+=g*uGren*(1.-uKar)*(.35+.65*smoothstep(0.,.25,lum))*(1.-.5*lum);
        O=vec4(sat(c),1.);}`,
      { tC: u(null), tB: u(null), tK: u(null), uPoz: u(1), uPar: u(.5), uDoy: u(1), uKon: u(1), uVin: u(.3), uGren: u(.03), uSap: u(0), uKar: u(0), uZ: u(0), uBul: u(0), uCift: u(0), uDal: u(0), uIsin: u(0), uKes: u(0), uKap: u(0), uAlt: u(new V3()), uUst: u(new V3(1, 1, 1)), uKRenk: u(new V3()), uPx: u(new V2()), uIM: u(new V2()), uEn: u(1) });
    this.vp = new M4();
  }
  boyut(w, h, ornek = 4) {
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h));
    if (w === this.w && h === this.h && ornek === this.ornek) return; this.w = w; this.h = h; this.ornek = ornek;
    this.sahneRT?.depthTexture?.dispose(); for (const r of [this.sahneRT, this.yarim, this.yarim2, this.A, this.B, this.G, ...(this.mip || [])]) r?.dispose();
    const d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.sahneRT = hdr(w, h, { samples: ornek, depthBuffer: true, depthTexture: d });
    const hw = w >> 1, hh = h >> 1; this.yarim = hdr(hw, hh); this.yarim2 = hdr(hw, hh);
    this.A = hdr(w, h); this.B = hdr(w, h); this.G = hdr(w, h);
    this.mip = []; this.mipU = []; let mw = w >> 1, mh = h >> 1; for (let i = 0; i < 7 && mh > 4; i++) { this.mip.push(hdr(mw, mh)); mw >>= 1; mh >>= 1; }
  }
  _ciz(m, hedef) { this.q.material = m; this.r.setRenderTarget(hedef); this.r.render(this.sc, this.cam); }
  // Sahneyi HDR hedefe çizer (DoF + hareket bulanıklığı dahil)
  sahne(scene, camera, b, hedef, oncekiVP, dtOran) {
    const r = this.r, w = this.w, h = this.h;
    r.setRenderTarget(this.sahneRT); r.setClearColor(scene.userData.zemin ?? 0x000000, 1); r.clear(); camera.layers.set(0); r.render(scene, camera);
    const dof = b.diyafram > 0;
    if (dof) {
      const u = this.mCoc.uniforms, mx = b.odakEnB * h / 816 * .5; u.tC.value = this.sahneRT.texture; u.tD.value = this.sahneRT.depthTexture; u.uN.value = camera.near; u.uF.value = camera.far; u.uOdak.value = b.odak; u.uDiy.value = b.diyafram * h / 816 * .5; u.uMax.value = mx; u.uPx.value.set(1 / w, 1 / h);
      this._ciz(this.mCoc, this.yarim);
      const v = this.mDof.uniforms; v.tC.value = this.yarim.texture; v.uPx.value.set(1 / this.yarim.width, 1 / this.yarim.height); v.uMax.value = Math.min(mx, 16); this._ciz(this.mDof, this.yarim2);
    }
    const s = this.mSon.uniforms; s.tC.value = this.sahneRT.texture; s.tD.value = this.sahneRT.depthTexture; s.tB.value = this.yarim2.texture; s.uDof.value = dof ? 1 : 0; s.uPx.value.set(1 / w, 1 / h);
    this.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    s.uTers.value.copy(this.vp).invert(); if (oncekiVP) s.uOnce.value.copy(oncekiVP); s.uHar.value = oncekiVP ? b.harBulanik * Math.min(dtOran, 4) : 0;
    this._ciz(this.mSon, hedef);
    // katman 1: ışıklı tanecikler, derinlik dokusuna göre
    ORTAK.tDer.value = this.sahneRT.depthTexture; ORTAK.uEkran.value.set(w, h); ORTAK.uYU.value.set(camera.near, camera.far); ORTAK.uPx.value = h; camera.layers.set(1); const sg = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(hedef); r.render(scene, camera); r.shadowMap.autoUpdate = sg; camera.layers.set(0);
    return this.vp.clone();
  }
  gecis(tA, tB, k, g) {
    const u = this.mGecis.uniforms; u.tA.value = tA; u.tB.value = tB; u.uK.value = k; u.uTur.value = { eri: 0, gir: 1, parlak: 2, renk: 3, geri: 4 }[g.tur] ?? 0; u.uM.value.fromArray(g.m || [.5, .5]); u.uM2.value.fromArray(g.m2 || [.5, .5]); u.uEn.value = this.w / this.h; u.uRenk.value.fromArray(g.renk || [0, 0, 0]);
    this._ciz(this.mGecis, this.G); return this.G.texture;
  }
  bitir(tex, b, saat, cikis = null, kes = 0) {
    const a = this.mAlt.uniforms; let src = tex, sw = this.w, sh = this.h;
    this.mip.forEach((m, i) => { a.tC.value = src; a.uPx.value.set(1 / sw, 1 / sh); a.uEsik.value = b.parlaEsik; a.uIlk.value = i === 0 ? 1 : 0; this._ciz(this.mAlt, m); src = m.texture; sw = m.width; sh = m.height; });
    if (!this.up || this.up.length !== this.mip.length || this.up[0].width !== this.mip[0].width) { this.up?.forEach(x => x.dispose()); this.up = this.mip.map(m => hdr(m.width, m.height)); }
    const n = this.mip.length, t = this.mUst.uniforms; let alt = this.mip[n - 1];
    for (let i = n - 2; i >= 0; i--) { t.tC.value = alt.texture; t.tT.value = this.mip[i].texture; t.uPx.value.set(1 / alt.width, 1 / alt.height); t.uYay.value = b.parlaYay; this._ciz(this.mUst, this.up[i]); alt = this.up[i]; }
    const u = this.mBit.uniforms; u.tC.value = tex; u.tB.value = alt.texture; u.tK.value = this.mip[1].texture;
    u.uPoz.value = b.poz; u.uPar.value = b.parla * .35; u.uDoy.value = b.doy; u.uKon.value = b.kontrast; u.uVin.value = b.vinyet; u.uGren.value = b.gren; u.uSap.value = b.sapma * 4; u.uKar.value = b.karart; u.uZ.value = saat; u.uBul.value = b.bulanik; u.uCift.value = b.cift; u.uDal.value = b.dalga; u.uIsin.value = b.isin; u.uKes.value = kes; u.uKap.value = b.kapak; u.uAlt.value.fromArray(b.tonAlt); u.uUst.value.fromArray(b.tonUst); u.uKRenk.value.fromArray(b.kararRenk); u.uPx.value.set(1 / this.w, 1 / this.h); u.uIM.value.fromArray(b.isinMerkez); u.uEn.value = this.w / this.h;
    this._ciz(this.mBit, cikis);
  }
}
export function bakisKar(a, b, k) { const r = {}; for (const i in a) { const x = a[i], y = b[i]; r[i] = Array.isArray(x) ? x.map((v, j) => v + (y[j] - v) * k) : x + (y - x) * k; } return r; }
