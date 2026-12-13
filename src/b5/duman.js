// Borunun ucu: soğuk sabah, beyaz buhar. İner, buharın içinden geçip uzaklaşır. Su yükselir.
import * as THREE from 'three';
import { kam, nefes, tanecik, V, ORTAK } from '../core/arac.js';
import { GURULTU } from '../core/glsl.js';
import { Iz, adim, adim5, kar, sik } from '../core/mat.js';
import { sokakKur, arac } from '../ortak/sokak.js';
import { yolcu } from '../ortak/taksi.js';
import { sofor } from '../ortak/sofor.js';
import { kahraman } from '../ortak/kahraman.js';
export async function kur(ctx) {
  const scene = new THREE.Scene(), camera = kam(44, .01, 400); const O = await sokakKur(ctx, scene), T = await arac('taksi'), S = await sofor(), K = await kahraman('disari', scene); T.kok.add(S.kok); scene.add(T.kok); const TZ = 22.5, TX = -1.8; const bx = new THREE.Box3(); const U = V(TX - .43, .24, TZ - 2.22);
  // buhar: görünmez gaz önce, soğuyunca beyaz
  const NB = 150, bg = new THREE.InstancedBufferGeometry(); { const q = new THREE.PlaneGeometry(1, 1); bg.index = q.index; bg.setAttribute('position', q.attributes.position); bg.setAttribute('uv', q.attributes.uv); const a = new Float32Array(NB * 4); for (let i = 0; i < NB; i++) a.set([(i + .5 * Math.random()) / NB, Math.random(), Math.random(), Math.random()], i * 4); bg.setAttribute('aR', new THREE.InstancedBufferAttribute(a, 4)); bg.instanceCount = NB; }
  const bu = new THREE.Mesh(bg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { ...ORTAK, uT: { value: 0 }, uU: { value: U } }, vertexShader: GURULTU + `attribute vec4 aR;uniform float uT;uniform vec3 uU;varying vec2 q;varying float vA,vZ,vF,vB;varying vec3 vC,vR;void main(){float f=fract(uT*.105+aR.x);float t=f*9.;vec3 n=vec3(vn(vec3(aR.y*40.,t*.35+uT*.02,1.)),vn(vec3(aR.z*40.,t*.3,5.)),vn(vec3(aR.w*40.,t*.35,9.)))-.5;vec3 p=uU+vec3(-.10*t,0.,-.95*(1.-exp(-t*.75)))+vec3(0.,.10*t+.052*t*t,0.)+n*vec3(1.2,.6,1.4)*smoothstep(0.,5.,t)*1.3;float b=mix(.07,1.9,smoothstep(0.,7.5,t))*(.8+.5*aR.w);float ro=aR.y*6.28+t*(aR.z-.5)*.5;q=uv*2.-1.;vec2 c=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*q;vec4 m=viewMatrix*vec4(p,1.);m.xy+=c*b*.5;vZ=-m.z;vB=b;vF=t;vR=aR.yzw;vA=smoothstep(.15,1.1,t)*smoothstep(1.,.35,f)*mix(.20,.085,smoothstep(0.,5.,t))*smoothstep(.15,.9,vZ);float ar=smoothstep(.3,2.4,p.y);vC=mix(vec3(.46,.46,.52),vec3(1.30,.95,.68),.30+.70*ar);gl_Position=projectionMatrix*m;}`,
    fragmentShader: GURULTU + `uniform sampler2D tDer;uniform vec2 uEkran,uYU;uniform float uT;varying vec2 q;varying float vA,vZ,vF,vB;varying vec3 vC,vR;void main(){float r=length(q);if(r>1.)discard;vec3 k=vec3(q*1.15+vR.xy*20.,vF*.22+vR.z*9.);float n=fbm(k+.8*fbm3(k*1.1+4.));float n2=fbm3(vec3(q*1.15+vR.xy*20.+vec2(.10,.22),vF*.22+vR.z*9.));float a=smoothstep(.34,.82,n+.30*(1.-r*1.25))*smoothstep(1.,.30,r);float d=texture2D(tDer,gl_FragCoord.xy/uEkran).r;float l=uYU.x*uYU.y/(uYU.y-d*(uYU.y-uYU.x));a*=clamp((l-vZ)/(.25*vB+.05),0.,1.)*vA;gl_FragColor=vec4(vC*(.72+.55*clamp((n-n2)*2.2+.5,0.,1.)),a);}` })); bu.layers.set(1); bu.frustumCulled = false; bu.renderOrder = 9; scene.add(bu);
  const mol = tanecik({ sayi: 320, yer: () => U.toArray(), boy: .009, renk: [.60, .85, 1], bas: GURULTU, vs: `float f=fract(uT*.09+aR.x);float t=f*9.;vec3 n=vec3(vn(vec3(aR.x*40.,t*.6,1.)),vn(vec3(aR.y*40.,t*.5,5.)),vn(vec3(aR.z*40.,t*.6,9.)))-.5;p+=vec3(-.10*t,.12*t+.060*t*t,-.95*(1.-exp(-t*.75)))+n*vec3(2.,1.2,2.)*smoothstep(0.,4.,t)*1.5;a=smoothstep(.02,.2,f)*smoothstep(1.,.6,f)*1.2;c=mix(c,vec3(1.,.55,.30),step(.72,aR.w));` }); scene.add(mol);
  const inis=new Iz([[0,16.1],[2.55,15.67],[3.55,14.68],[5.45,12.69],[6.05,11.75],[7,10.1]],{mono:true});
  const yol = new Iz([[0, [-2.95, TZ - 1.23]], [7.0, [-2.95, TZ - 1.23]], [7.65, [-3.30, TZ - 1.56]], [8.6, [-3.45, TZ - 2.6]], [10.4, [-3.75, TZ - 4.6]], [22, [-4.7, TZ - 18.5]]], { mono: true });
  const kP = new Iz([[-1.4, [U.x, .245, U.z + .25]], [.6, [U.x - .02, .25, U.z - .22]], [3, [U.x - .35, .40, U.z - 1.6]], [6, [U.x - .75, .95, U.z - 2.9]], [8.5, [U.x + 1.4, 1.35, U.z - 1.7]], [11, [U.x + 1.1, 1.65, U.z + .3]], [14.5, [U.x + .6, 2.6, U.z + .1]], [17.5, [U.x + .2, 6.2, U.z - .4]], [20.5, [U.x, 19, U.z - 1.5]]]), kB = new Iz([[-1.4, [U.x, .245, U.z - 1]], [.6, [U.x - .05, .28, U.z - 2]], [1.8, [U.x + .6, .40, U.z - 1.2]], [3, [U.x + .25, .52, U.z + .2]], [6, [U.x + .05, .75, U.z + .5]], [8.5, [U.x - .7, 1.0, U.z - 1.4]], [11, [U.x - 1.1, 1.2, U.z - 4]], [14.5, [U.x - 1.2, 2.0, U.z - 8]], [17.5, [U.x - .6, 5.2, U.z - 6]], [20.5, [U.x - .2, 15, U.z - 5]]]);
  const bk = { poz: 2.6, parla: .7, parlaEsik: 1.1, vinyet: .42, gren: .035, kontrast: 1.06, doy: 1.02, diyafram: 5, odakEnB: 13, tonAlt: [.010, .010, .016] };
  return { scene, camera, formulNoktasi(t) { return U; }, bakis: bk, noktalar: [], guncelle(t, s) { const z = s.saat; O.guncelle(z, V(-3, 0, TZ - 3), 7); O.uni.uIsikG.value = 1.15; bu.material.uniforms.uT.value = mol.material.uniforms.uT.value = z; T.git(TX, TZ, 0, TZ); T.kok.position.y = Math.sin(z * 63) * .0011; S.guncelle(z); if (t <= 7) {
        yolcu(K,T,inis.al(t),z);
      } else {
        T.o.door_RR.rotation.y=0;
        const [x,hz]=yol.al(t), [x2,z2]=yol.al(t+.08);
        const yr=adim(7,7.65,t);
        K.karistir([['yuru',((t-7)*.96)%1.17,yr],['dur',((z%6)+6)%6,1-yr]]);
        K.guncelle(x,hz,kar(.01,Math.atan2(hz-z2,x2-x),yr),.14*adim(3.1,3.55,-x));
      }

      camera.position.set(...kP.al(t)); const h = kB.al(t); camera.up.set(0, 1, 0); camera.lookAt(...h); camera.fov = kar(58, 42, adim(0, 4, t)) + 14 * adim(15, 19, t); nefes(camera, z, 1.1); bk.odak = t < 6.5 ? Math.max(.4, camera.position.distanceTo(U)) : camera.position.distanceTo(K.kemik("spine_03").getWorldPosition(V())); bk.karart = 0; bk.poz = 2.6 + 2.2 * Math.pow(adim(17.6, 20, t), 2); } };
}

