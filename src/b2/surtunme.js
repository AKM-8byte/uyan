// Taban ile tahta arası: uç uca değen iki sıradağ
import * as THREE from 'three';
import { kam, nefes, tanecik, isilti, V } from '../core/arac.js';
import { GURULTU } from '../core/glsl.js';
import { Iz, adim, adim5, kar, rasgele, tepe } from '../core/mat.js';
const YUK = GURULTU + `uniform float uKay,uBas,uT;uniform vec2 uCam;
 float sirt(vec2 p){float a=.55,s=0.,w=1.;for(int i=0;i<6;i++){float n=1.-abs(vn(p)*2.-1.);n*=n;s+=a*n*w;w=clamp(n*1.6,0.,1.);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.48;}return s;}
 float alt(vec2 p){return sirt(p*.135+3.)*5.2-5.0+.5*sin(p.y*.55+sin(p.x*.1)*2.)+.12*vn(p*3.);}
 float ustHam(vec2 p){vec2 kc=p-uCam;float kal=2.5*exp(-dot(kc,kc)/40.);p.x-=uKay;vec2 q=p;float iz=sin(q.y*.42+sin(q.x*.09)*1.4);return 5.3-sirt(q*.12+41.)*5.0-.9*smoothstep(-.3,.9,iz)+.10*vn(q*2.6)-uBas+kal;}
 float ust(vec2 p,out float tem){float a=alt(p),u=ustHam(p);tem=smoothstep(.55,-.10,u-a);return max(u,a+.015);}`;
export async function kur() {
  const scene = new THREE.Scene(), camera = kam(52, .05, 200), R = rasgele(8); scene.userData.zemin = new THREE.Color(.30, .17, .085);
  const U = { uKay: { value: 0 }, uCam: { value: new THREE.Vector2() }, uBas: { value: 0 }, uT: { value: 0 }, uYes: { value: 0 }, uAlt: { value: 0 }, uIs: { value: 1 } };
  const ORT = `vec3 sis(vec3 c,vec3 W){float z=distance(cameraPosition,W);float f=1.-exp(-pow(z*.026,1.7));vec3 s=mix(vec3(.16,.075,.040),vec3(1.05,.66,.34),smoothstep(-.2,.95,dot(normalize(W-cameraPosition),normalize(vec3(1.,.02,-.25)))));return mix(c,s*uIs,f);}`;
  const g = new THREE.PlaneGeometry(96, 64, 560, 372); g.rotateX(-Math.PI / 2);
  const yap = (ustMu) => { const m = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, vertexShader: YUK + `varying vec3 vW,vN;varying float vT;void main(){vec2 p=position.xz;float e=.14;float t,t2;${ustMu ? 'float h=ust(p,t);float hx=ust(p+vec2(e,0.),t2)-ust(p-vec2(e,0.),t2);float hz=ust(p+vec2(0.,e),t2)-ust(p-vec2(0.,e),t2);vN=normalize(vec3(hx,-2.*e,hz));' : 'float h=alt(p);t=smoothstep(.55,-.10,ustHam(p)-h);float hx=alt(p+vec2(e,0.))-alt(p-vec2(e,0.));float hz=alt(p+vec2(0.,e))-alt(p-vec2(0.,e));vN=normalize(vec3(-hx,2.*e,-hz));'}vT=t;vW=vec3(p.x,h,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: GURULTU + `uniform float uT,uYes,uAlt,uIs,uKay;varying vec3 vW,vN;varying float vT;${ORT}void main(){vec3 V=normalize(cameraPosition-vW);vec3 N=normalize(vN);vec3 q=vW;${ustMu ? 'q.x-=uKay;' : ''}float z=distance(cameraPosition,vW);float f=smoothstep(30.,4.,z);{vec3 k=q*${ustMu ? 'vec3(3.2)' : 'vec3(1.2,5.,7.)'};float e=.06;float b=fbm3(k);vec3 gr=(vec3(fbm3(k+vec3(e,0,0)),fbm3(k+vec3(0,e,0)),fbm3(k+vec3(0,0,e)))-b)/e;N=normalize(N-gr*.28*f);}
      vec3 L=normalize(vec3(1.,.10,-.25));float d=max(dot(N,L)*.75+.25,0.);float fr=pow(1.-max(dot(N,V),0.),3.);float n=fbm3(q*${ustMu ? '.8' : 'vec3(.25,1.2,1.6)'});
      vec3 a=${ustMu ? 'mix(vec3(.46,.20,.135),vec3(.66,.36,.25),n)' : 'mix(vec3(.20,.085,.030),vec3(.50,.25,.095),n)'};vec3 c=a*(vec3(.05,.055,.085)+vec3(1.5,.95,.52)*d*d*uIs)+vec3(1.,.62,.32)*fr*.35*uIs*(.3+d);${ustMu ? 'c+=vec3(.9,.16,.07)*pow(max(dot(-N,L)*.5+.5,0.),3.)*.10*uIs;' : 'vec3 H=normalize(L+V);c+=vec3(1.,.8,.55)*pow(max(dot(N,H),0.),40.)*.35*uIs;'}
      float t=vT;vec3 al=vec3(1.,.62,.18),ye=vec3(.30,1.,.42);vec3 tc=mix(al,ye,uYes);c+=tc*t*(uAlt*2.0+uYes*2.6)*(.6+.6*fbm3(q*3.+uT));gl_FragColor=vec4(sis(c,vW),1.);}` }); const o = new THREE.Mesh(g, m); o.frustumCulled = false; scene.add(o); return o; };
  yap(false); yap(true);
  const gok = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, vertexShader: `varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}`, fragmentShader: `uniform float uIs;varying vec3 v;${ORT}void main(){gl_FragColor=vec4(sis(vec3(0.),cameraPosition+normalize(v-cameraPosition)*200.),1.);}` })); scene.add(gok);
  const toz = tanecik({ sayi: 2600, yer: () => [(R() - .5) * 90, (R() - .5) * 9, (R() - .5) * 50], boy: .07, renk: [1, .72, .42], vs: 'p+=sin(uT*.5+aR.xyz*40.)*.5;a=.25+.8*aR.x;boy*=.4+aR.y*1.6;' }); scene.add(toz);
  // itişle ileri fışkıran yeşil ışık
  const kuv = tanecik({ sayi: 2400, yer: () => [(R() - .5) * 70, (R() - .5) * 3, (R() - .5) * 40], boy: .10, renk: [.32, 1, .45], bas: 'uniform float uG;', vs: 'float f=fract(aR.x+uT*(.35+aR.y*.5));p.x+=(f-.3)*16.;p.y*=.6;a=uG*smoothstep(0.,.15,f)*smoothstep(1.,.5,f)*1.3;boy*=.6+aR.z;', uni: { uG: { value: 0 } } }); scene.add(kuv);
  const kP = new Iz([[-1, [-27, 2.6, 5]], [3, [-17, .9, 2.4]], [7, [-8.5, .35, .6]], [12.5, [1.5, .5, -1.6]], [14, [4, .6, -2]]]); const kB = new Iz([[-1, [-8, 0, 0]], [3, [0, .1, -2]], [7, [6, .1, -3.4]], [12.5, [16, .2, -5]], [14, [19, .2, -5.5]]]);
  const bk = { poz: 1.05, parla: .7, parlaEsik: .95, vinyet: .5, gren: .045, kontrast: 1.1, doy: 1.05, diyafram: 6, odak: 8, isin: .25, isinMerkez: [.6, .5] };
  return { scene, camera, bakis: bk, guncelle(t, s) { const z = s.saat; U.uT.value = z; toz.material.uniforms.uT.value = z; kuv.material.uniforms.uT.value = z; const buz = s.dal === 'buz' ? s.dalK : 0;
      U.uBas.value = kar(-1.0, 2.15, adim5(-.5, 3.2, t)) - 3.4 * buz; const it = adim(5.2, 7.4, t) * (1 - adim(11.5, 13.5, t) * .4); const tk = Math.max(0, t - 5.6); U.uKay.value = -(tk * .10 + .10 * (tk * .9 % 1 > .86 ? 1 : 0) * .4) - 14 * buz * buz; U.uAlt.value = adim(1.8, 3.6, t) * (1 - it * .75) * (1 - buz); U.uYes.value = it * (1 - buz); kuv.material.uniforms.uG.value = it * (1 - buz);
      camera.position.set(...kP.al(t)); U.uCam.value.set(camera.position.x + 1.5, camera.position.z - .6); camera.up.set(0, 1, 0); const h = kB.al(t); camera.lookAt(h[0], h[1], h[2]); nefes(camera, z, 1); for (const q of [toz, kuv]) { q.material.uniforms.uOdak.value = 8; q.material.uniforms.uDiy.value = 6; } } };
}
