// Sinir hücresi yüzeyi: yarı saydam zar, ışıklı kenar, içinden geçen sinyal
import * as THREE from 'three';
import { GURULTU } from '../core/glsl.js';
export const SIS = [0.006, 0.020, 0.034];
export function hucreMat({ ornekli = false, miyelin = false, renk = [.055, .12, .16], kenar = [.20, .55, .75], sis = .03, detay = 1 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uRenk: { value: new THREE.Color(...renk) }, uKenar: { value: new THREE.Color(...kenar) }, uSis: { value: new THREE.Color(...SIS) }, uSisK: { value: sis }, uDalga: { value: -1 }, uDalgaM: { value: new THREE.Vector3() }, uSinyal: { value: -1 }, uSinG: { value: 0 }, uSom: { value: 0 }, uVez: { value: 0 }, uAydin: { value: 1 }, uIsikP: { value: new THREE.Vector3(0, 0, 0) }, uIsikG: { value: 0 }, uIsikR: { value: new THREE.Color(1., .62, .28) } },
    vertexShader: `${miyelin ? 'attribute float aS;' : 'attribute float _yol;'}${ornekli ? 'attribute vec4 aO;' : ''}
      varying vec3 vP,vN,vW;varying float vS;varying vec4 vO;void main(){vec3 p=position;vec3 n=normal;vS=${miyelin ? 'aS' : '_yol'};vP=p;
      ${ornekli ? 'vO=aO;mat4 M=modelMatrix*instanceMatrix;' : 'vO=vec4(0.);mat4 M=modelMatrix;'} vec4 w=M*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(M)*n);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: GURULTU + `uniform float uT,uSisK,uDalga,uSinyal,uSinG,uSom,uVez,uAydin,uIsikG;uniform vec3 uRenk,uKenar,uSis,uDalgaM,uIsikP,uIsikR;varying vec3 vP,vN,vW;varying float vS;varying vec4 vO;
      void main(){vec3 V=cameraPosition-vW;float z=length(V);V/=z;vec3 N=normalize(vN);
        #if ${detay}
        {float f=smoothstep(26.,3.,z);if(f>0.){vec3 q=vP*${miyelin ? 'vec3(7.)' : '5.'};float e=.04;float b0=fbm3(q),bx=fbm3(q+vec3(e,0,0)),by=fbm3(q+vec3(0,e,0)),bz=fbm3(q+vec3(0,0,e));vec3 g=(vec3(bx,by,bz)-b0)/e;N=normalize(N-g*.16*f);}
         float f2=smoothstep(4.5,1.2,z);if(f2>0.){vec3 q=vW*9.;float e=.05;float b0=fbm3(q),bx=fbm3(q+vec3(e,0,0)),by=fbm3(q+vec3(0,e,0)),bz=fbm3(q+vec3(0,0,e));N=normalize(N-(vec3(bx,by,bz)-b0)/e*.22*f2);}}
        #endif
        float nv=max(dot(N,V),0.);float fr=pow(1.-nv,2.6);float ic=fbm3(vP*1.7+vO.x*40.);
        vec3 L1=normalize(vec3(-.35,.75,-.55));float d1=max(dot(N,L1)*.5+.5,0.);d1*=d1;vec3 L2=normalize(vec3(.8,-.3,.35));float d2=max(dot(N,L2),0.);
        vec3 c=uRenk*(.35+1.1*ic)*(d1*1.5+.15)+uRenk*vec3(.9,.45,.8)*d2*.5;
        c+=uKenar*fr*(.28+.9*d1)*(.55+.9*ic);
        vec3 H=normalize(L1+V);c+=vec3(.35,.6,.75)*pow(max(dot(N,H),0.),48.)*.35;
        #if ${miyelin ? 1 : 0}
        float seg=mod(vS,5.);float nd=min(seg,5.-seg);float k=smoothstep(.12,.30,nd);float pr=smoothstep(.9,.25,nd)*k; // boğum yakını katmanlar
        vec3 my=vec3(.17,.205,.215);float lam=fbm3(vec3(vS*1.1,vP.xy*9.));c=mix(c*.9,my*(.08+.95*d1)*(.45+.95*lam)+vec3(.30,.50,.58)*fr*(.35+.9*d1)+vec3(.45,.55,.6)*pow(max(dot(N,H),0.),36.)*.30,k);
        c*=1.-.35*pr*(.5+.5*sin(nd*46.+lam*5.));
        #endif
        c*=uAydin*(1.-.35*vO.y);
        // yol boyunca ışık
        float s=vS-uSinyal;float g=exp(-s*s*(s>0.?2.6:.35))*uSinG;c+=vec3(1.,.66,.30)*g*(1.2+2.2*(1.-nv))+vec3(1.,.4,.1)*g*ic;
        c+=vec3(1.,.55,.22)*uSom*exp(-vS*.5)*(.5+1.6*ic*ic*2.+fr)*mix(1.,.0,uVez);
        if(uVez>0.){vec2 wo=worley(vP*9.+V*.8);vec2 w2=worley(vP*13.-V*1.5+4.);float ves=smoothstep(.42,.30,wo.x)*(.35+.65*smoothstep(.10,.34,wo.x));float ve2=smoothstep(.4,.3,w2.x)*.4;c+=uVez*(vec3(1.,.50,.18)*(.10+.30*nv)*(.4+ic)+vec3(1.,.72,.38)*(ves+ve2)*nv*.75);}
        // yakındaki ışığın vurması
        vec3 il=uIsikP-vW;float id=dot(il,il);c+=uIsikR*uIsikG*(max(dot(N,il/sqrt(id)),0.)+.25)/(1.+id*1.1)*(uRenk*5.+.12);
        // ses dalgası
        float r=length(vW-uDalgaM);float w=r-uDalga;float dl=exp(-w*w*.22)+.5*exp(-(w+5.)*(w+5.)*.22)+.25*exp(-(w+10.)*(w+10.)*.22);c+=step(0.,uDalga)*dl*vec3(.20,.62,.85)*(.30+2.2*fr+1.1*ic)*exp(-r*.014);
        float sf=1.-exp(-pow(z*uSisK,1.35));vec3 sc=uSis*(1.+1.6*smoothstep(-.35,.75,-V.y))*uAydin;c=mix(c,sc,sf);
        gl_FragColor=vec4(c,1.);}`,
  });
}
