// Işığı Blender'da pişirilmiş mekân yükleyici
import * as THREE from 'three';
import { glb } from '../core/arac.js';
const TL = new THREE.TextureLoader();
// ayar: {ad, guc, speK: yansıma kısma eşiği, malzeme(m, ad)}
export async function pismis(ad, { guc = 1, speEsik = .25, malzeme, gece } = {}) {
  const [g, b] = await Promise.all([glb(`${ad}.glb`), fetch(`assets/models/${ad}.json`).then(r => r.json())]); const t = {};
  await Promise.all(Object.keys(b.ust).map(async k => { const x = await TL.loadAsync(`assets/models/${ad}_${k}.webp`); x.flipY = false; x.channel = 1; x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 4; t[k] = x; }));
  const uni = { uGolgeK: { value: .75 }, uDurum: { value: 0 }, uAO: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, -9, 0, .1)) }, uIsikG: { value: 1 }, uTon: { value: new THREE.Color(1, 1, 1) }, uEkG: { value: new THREE.Color(0, 0, 0) }, uEkP: { value: new THREE.Vector4(0, 0, 0, 1) }, uEk2: { value: new THREE.Color(0, 0, 0) }, uEkP2: { value: new THREE.Vector4(0, 0, 0, 1) } };
  const o = {}; const mk = new Map(); g.scene.traverse(x => { if (x.name) o[x.name] = x; if (!x.isMesh) return; let p = x, k; while (p && !k) { k = p.userData.isik; p = p.parent; } x.material.envMapIntensity = 1; if (!k) return; x.userData.sabit = true; const a = x.material.uuid + k; if (!mk.has(a)) { const m = x.material.clone(); const kose = k === 'kose'; const iki = t[k + '-2'] || (kose && Object.keys(t).some(q => q.endsWith('-2'))); if (iki) m.userData.iki = kose ? 1 : { t: t[k + '-2'], k: Math.PI * b.ust[k + '-2'] * guc }; if (kose) m.userData.kose = Math.PI * guc; else { m.lightMap = t[k]; m.lightMapIntensity = Math.PI * b.ust[k] * guc; } yama(m, uni, speEsik); malzeme?.(m, x.name); mk.set(a, m); } x.material = mk.get(a); x.receiveShadow = true; x.castShadow = false; });
  return { g: g.scene, o, uni, t, anim: g.animations, mats: [...mk.values()] };
}
export function yama(m, uni, speEsik) {
  const ko = m.userData.kose; // ışık köşelerde mi
  const iki = m.userData.iki;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, uni); if (iki && !ko) { s.uniforms.tIkinci = { value: iki.t }; s.uniforms.uIkinci = { value: iki.k }; } s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDunya;' + (ko ? 'attribute vec3 _isik;varying vec3 vIsik;' + (iki ? 'attribute vec3 _isikb;uniform float uDurum;' : '') : '')).replace('#include <project_vertex>', '#include <project_vertex>\n' + (ko ? (iki ? 'vIsik=mix(_isik,_isikb,uDurum);' : 'vIsik=_isik;') : '') + 'vDunya=(modelMatrix*vec4(transformed,1.)).xyz;');
    let lb = THREE.ShaderChunk.lights_fragment_begin; let lm = THREE.ShaderChunk.lights_fragment_maps;
    lb = lb.replace(/RE_Direct\(\s*directLight[^;]*;/g, ''); // doğrudan ışık zaten pişmiş
    lm = lm.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/g, '').replace('irradiance += lightMapIrradiance;', 'irradiance += lightMapIrradiance*uTon*uIsikG;'); if (iki && !ko) lm = lm.replace('vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;', 'vec3 lightMapIrradiance = mix(lightMapTexel.rgb * lightMapIntensity, texture2D(tIkinci, vLightMapUv).rgb * uIkinci, uDurum);');
    if (ko) lm = `irradiance += max(vIsik,0.)*${ko.toFixed(4)}*uTon*uIsikG;\n` + lm;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vDunya;' + (ko ? 'varying vec3 vIsik;' : '') + (iki && !ko ? 'uniform sampler2D tIkinci;uniform float uIkinci;' : '') + 'uniform float uDurum,uGolgeK,uIsikG;uniform vec3 uTon,uEkG,uEk2;uniform vec4 uAO[4],uEkP,uEkP2;').replace('#include <lights_fragment_begin>', lb).replace('#include <lights_fragment_maps>', lm + `
      { float gs=1.;
      #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
        gs=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowIntensity,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
      #endif
      float lum=dot(irradiance,vec3(.3,.5,.2));float ao=1.;for(int i=0;i<4;i++){vec3 d=vDunya-uAO[i].xyz;ao*=1.-.72*exp(-dot(d,d)/(uAO[i].w*uAO[i].w));}
      irradiance*=ao*mix(1.,gs,uGolgeK*smoothstep(.6,2.6,lum));
      #if defined(RE_IndirectSpecular)
      radiance*=mix(.12,1.,smoothstep(0.,${(speEsik * Math.PI).toFixed(3)},lum))*ao;
      #endif
      vec3 q1=uEkP.xyz-vDunya;irradiance+=uEkG*(.25+.75*max(dot(geometryNormal,normalize((viewMatrix*vec4(q1,0.)).xyz)),0.))/(1.+dot(q1,q1)/(uEkP.w*uEkP.w));vec3 q2=uEkP2.xyz-vDunya;irradiance+=uEk2*(.25+.75*max(dot(geometryNormal,normalize((viewMatrix*vec4(q2,0.)).xyz)),0.))/(1.+dot(q2,q2)/(uEkP2.w*uEkP2.w)); }`); };
  m.customProgramCacheKey = () => 'pismis' + speEsik + (ko || '') + (iki ? 'iki' : '');
}
// Odanın içinden yansıma küresi
export function sonda(r, scene, yer, { boy = 128, yakin = .05, uzak = 60, gizle = [] } = {}) { const rt = new THREE.WebGLCubeRenderTarget(boy, { type: THREE.HalfFloatType }); const c = new THREE.CubeCamera(yakin, uzak, rt); c.position.copy(yer); gizle.forEach(x => x.visible = false); const e = scene.environment; scene.environment = null; c.update(r, scene); gizle.forEach(x => x.visible = true); const p = new THREE.PMREMGenerator(r), t = p.fromCubemap(rt.texture); p.dispose(); rt.dispose(); scene.environment = t.texture ?? e; return t.texture; }
