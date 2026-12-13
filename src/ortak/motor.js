// Dört silindirli motor: krank açısından tüm hareket
import * as THREE from 'three';
import { glb, V } from '../core/arac.js';
import { GURULTU } from '../core/glsl.js';
export const R = .04, L = .135; const X = [-.138, -.046, .046, .138], OF = [0, 540, 180, 360]; const RAD = Math.PI / 180;
export const yerel = (th, i) => ((th - OF[i]) % 720 + 720) % 720; // 0-180 güç, 180-360 egzoz, 360-540 emme, 540-720 sıkıştırma
const kalk = (a, m, g) => { const d = (a - m) / g; return Math.abs(d) < 1 ? Math.pow(Math.cos(d * Math.PI / 2), 1.6) : 0; };
export const pistonY = a => R * Math.cos(a * RAD) + Math.sqrt(L * L - Math.pow(R * Math.sin(a * RAD), 2));
export async function motorKur({ kesit = true } = {}) {
  const g = await glb('motor.glb'); const s = g.scenes[kesit ? 1 : 0]; const p = {}; s.traverse(x => { const a = x.userData.part; if (a && !p[a]) p[a] = x; if (x.isMesh) { x.castShadow = x.receiveShadow = true; } }); const b = {}; for (const k in p) b[k] = p[k].position.clone();
  const kur = th => { const t = th * RAD; p.crank && (p.crank.rotation.x = t); if (p.flywheel) p.flywheel.rotation.x = t; if (p.pulley_crank) p.pulley_crank.rotation.x = t; for (const k of ['cam_in', 'cam_ex', 'cam_gear_in', 'cam_gear_ex']) if (p[k]) p[k].rotation.x = t / 2; if (p.fan) p.fan.rotation.x = t * .8;
    for (let i = 0; i < 4; i++) { const c = i + 1, f = th + (i === 1 || i === 2 ? 180 : 0), y = pistonY(f), al = -Math.asin(R * Math.sin(f * RAD) / L); if (p['piston_' + c]) p['piston_' + c].position.y = y; if (p['rod_' + c]) { p['rod_' + c].position.y = y; p['rod_' + c].rotation.x = al; } const a = yerel(th, i); for (const [k, m, z] of [['in', 472, -1], ['ex', 248, 1]]) { const v = p[`valve_${k}_${c}`], l = kalk(a, m, 122) * .0085; if (v) { const q = b[`valve_${k}_${c}`]; v.position.set(q.x, q.y - .9534 * l, q.z - z * .3016 * l); } const y2 = p[`spring_${k}_${c}`]; if (y2) y2.scale.y = 1 - l / .034; } } };
  return { g: s, p, b, kur };
}
// Yanma odası hacmi
export function gazHacmi(i) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, side: THREE.BackSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uT: { value: 0 }, uY: { value: .13 }, uSis: { value: 0 }, uIsi: { value: 0 }, uAlev: { value: 0 }, uAG: { value: 0 }, uDum: { value: 0 }, uKes: { value: 1 }, uX: { value: X[i] }, tDer: { value: null }, uM: { value: new THREE.Matrix4() } }, vertexShader: 'varying vec3 w,l;uniform mat4 uM;void main(){l=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader: GURULTU + `uniform float uT,uY,uSis,uIsi,uAlev,uAG,uDum,uX;varying vec3 w,l;uniform mat4 uM;void main(){vec3 o=(uM*vec4(cameraPosition,1.)).xyz,d=normalize(l-o);float Lr=.0392,yu=.2235;float a=d.x*d.x+d.z*d.z,b=o.x*d.x+o.z*d.z,c=o.x*o.x+o.z*o.z-Lr*Lr,h=b*b-a*c;if(h<0.)discard;h=sqrt(h);float t0=(-b-h)/a,t1=(-b+h)/a;float y0=(uY-o.y)/d.y,y1=(yu-o.y)/d.y;t0=max(max(t0,min(y0,y1)),0.);t1=min(t1,max(y0,y1));if(t1<=t0)discard;float n=26.,s=(t1-t0)/n;float j=h21(gl_FragCoord.xy);vec3 C=vec3(0.);float T=1.;for(int i=0;i<26;i++){vec3 p=o+d*(t0+s*(float(i)+j));vec3 q=p*62.;float e=0.,e2=0.;vec3 em=vec3(0.),al=vec3(.8);float gr=max(yu-uY,.004);
      if(uSis>0.){float v=fbm3(q*vec3(1.,.8,1.)+vec3(0.,uT*1.5,uT*.4));float gi=exp(-length(p-vec3(0.,.212,-.019))*26.);float k=smoothstep(.40,.75,v+gi*.4)*uSis*(.5+gi*2.);e+=k*15.;al=mix(vec3(.55,.72,.85),vec3(1.,.5,.2),uIsi*.75);em+=vec3(1.,.30,.07)*uIsi*k*16.;}
      if(uDum>0.){float v=fbm3(q*1.1+vec3(uT*.3,-uT*2.6,uT));float k=smoothstep(.35,.75,v)*uDum;e+=k*16.;al=mix(al,vec3(.40,.34,.32),.8);em+=vec3(1.,.32,.08)*k*9.*uDum;}
      if(uAG>0.){float r=length((p-vec3(0.,.219,0.))*vec3(1.,1.15,1.));float v=fbm3(q*1.25+vec3(0.,uT*3.,uT*2.));float kn=uAlev*(1.+.35*(v-.5));float ic=smoothstep(kn,kn-.010,r);float ce=exp(-pow((r-kn)*230.,2.));float si=smoothstep(.30,.70,v);vec3 k1=mix(vec3(1.,.13,.012),vec3(1.,.55,.13),si);em+=(k1*ic*(36.+330.*si*si*si)+vec3(1.,.36,.07)*ce*190.+vec3(.2,.4,1.)*ce*10.)*uAG;e2+=ic*(18.+46.*(1.-si))*uAG;}
      vec3 is=vec3(.55,.62,.75)*.6;float A=1.-exp(-e*s);C+=T*(al*is*A+em*s);T*=(1.-A)*exp(-e2*s);}gl_FragColor=vec4(C,1.-T);}` });
  const me = new THREE.Mesh(new THREE.CylinderGeometry(.0393, .0393, .15, 40, 1), m); me.geometry.translate(0, .16, 0); me.position.x = X[i]; me.layers.set(1); me.frustumCulled = false; me.onBeforeRender = () => { m.uniforms.uM.value.copy(me.matrixWorld).invert(); }; return me;
}
