// Molekül dünyası: küre impostorlar (zar), yumuşak protein malzemesi
import * as THREE from 'three';
import { GURULTU } from './glsl.js';
import { ORTAK } from './arac.js';
export const SISG = `uniform vec3 uSis;uniform float uSisK;vec3 sisle(vec3 c,float z){return mix(c,uSis,1.-exp(-pow(z*uSisK,1.3)));}`;
export const ISIK3 = `uniform vec3 uL1,uC1,uL2,uC2,uOrt,uNokP,uNokC;vec3 isikla(vec3 N,vec3 V,vec3 W,vec3 alb,float par,float kenar){
  float a=max(dot(N,uL1)*.6+.4,0.);float b=max(dot(N,uL2)*.6+.4,0.);vec3 c=alb*(uOrt+uC1*a*a+uC2*b*b);vec3 H=normalize(uL1+V);c+=uC1*pow(max(dot(N,H),0.),40.)*par;
  float f=pow(1.-max(dot(N,V),0.),3.);c+=(uC1*a+uC2*b*.7)*f*kenar;vec3 d=uNokP-W;float r2=dot(d,d);c+=uNokC*(alb+.08)*max(dot(N,d/sqrt(r2))*.7+.3,0.)/(1.+r2*.06);return c;}`;
export function molUni({ sis = [.004, .014, .024], sisK = .02, l1 = [-.3, .8, .5], c1 = [.9, 1.2, 1.4], l2 = [.6, -.6, .4], c2 = [.9, .45, .7], ort = [.05, .08, .11] } = {}) {
  const v = a => ({ value: new THREE.Vector3(...a) }); const u = { uT: { value: 0 }, uSis: v(sis), uSisK: { value: sisK }, uL1: v(l1), uC1: v(c1), uL2: v(l2), uC2: v(c2), uOrt: v(ort), uNokP: v([0, 0, 0]), uNokC: v([0, 0, 0]) }; u.uL1.value.normalize(); u.uL2.value.normalize(); return u;
}
// Küre impostor noktalar. vs: p (yerel konum), r (yarıçap), c (renk), is (ışıma) değiştirilebilir
export function kureler({ geo, uni, bas = '', vs = '', ek = {}, par = .25, kenar = .5 }) {
  const m = new THREE.ShaderMaterial({ uniforms: { ...uni, ...ek, uPx: ORTAK.uPx }, vertexShader: GURULTU + `uniform float uT,uPx;varying vec3 vC,vW,vM;varying float vR,vIs,vZ;${bas}
    void main(){vec3 p=position;float r=.3;vec3 c=vec3(.5);float is=0.;${vs} vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;vec4 mv=viewMatrix*w;gl_Position=projectionMatrix*mv;vR=r;vC=c;vIs=is;vZ=-mv.z;gl_PointSize=r<=0.?0.:min(r*projectionMatrix[1][1]*uPx/max(-mv.z,.01),260.);if(r<=0.)gl_Position=vec4(2.,2.,2.,1.);}`,
    fragmentShader: GURULTU + SISG + ISIK3 + `varying vec3 vC,vW;varying float vR,vIs,vZ;void main(){vec2 q=gl_PointCoord*2.-1.;q.y=-q.y;float r=dot(q,q);if(r>1.)discard;vec3 nv=vec3(q,sqrt(1.-r));vec3 N=normalize((vec4(nv,0.)*viewMatrix).xyz);vec3 V=normalize(cameraPosition-vW);vec3 c=isikla(N,V,vW+N*vR,vC,${par.toFixed(2)},${kenar.toFixed(2)});c*=.45+.55*nv.z;c+=vC*vIs;gl_FragColor=vec4(sisle(c,vZ),1.);}` });
  const o = new THREE.Points(geo, m); o.frustumCulled = false; return o;
}
export function protMat(uni, { renk = [.35, .2, .5], bas = '', vs = '', fs = '', ek = {}, par = .35, kenar = .8, ornekli = true, saydam = false, puruz = 1 } = {}) {
  return new THREE.ShaderMaterial({ transparent: saydam, depthWrite: !saydam, uniforms: { ...uni, ...ek, uRenk: { value: new THREE.Color(...renk) } }, vertexShader: GURULTU + `uniform float uT;varying vec3 vW,vN,vP,vC;varying float vIs;uniform vec3 uRenk;${bas}
    void main(){vec3 p=position,n=normal;vec3 c=uRenk;float is=0.;${ornekli ? 'mat4 M=modelMatrix*instanceMatrix;' : 'mat4 M=modelMatrix;'}${vs} vec4 w=M*vec4(p,1.);vW=w.xyz;vP=position;vN=normalize(mat3(M)*n);vC=c;vIs=is;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: GURULTU + SISG + ISIK3 + `uniform float uT;varying vec3 vW,vN,vP,vC;varying float vIs;void main(){vec3 V=cameraPosition-vW;float z=length(V);V/=z;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
      ${puruz ? `{vec3 q=vW*${(2.6 * puruz).toFixed(2)};float e=.08;float b=vn(q)+.5*vn(q*2.1);vec3 g=vec3(vn(q+vec3(e,0,0))+.5*vn((q+vec3(e,0,0))*2.1),vn(q+vec3(0,e,0))+.5*vn((q+vec3(0,e,0))*2.1),vn(q+vec3(0,0,e))+.5*vn((q+vec3(0,0,e))*2.1))-b;N=normalize(N-g/e*.35*smoothstep(60.,8.,z));}` : ''}
      float a=1.;vec3 c=isikla(N,V,vW,vC,${par.toFixed(2)},${kenar.toFixed(2)});c+=vC*vIs;${fs} gl_FragColor=vec4(sisle(c,z),a);}` });
}
