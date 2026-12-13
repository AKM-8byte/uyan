// Metal için yansıma ortamı: karanlıkta birkaç ışık paneli
import * as THREE from 'three';
export function studyo(r, paneller, zemin = 0x05060a) { const s = new THREE.Scene(); s.background = new THREE.Color(zemin); for (const [x, y, z, w, h, c, g] of paneller) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(g), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); } const p = new THREE.PMREMGenerator(r), t = p.fromScene(s, .03).texture; p.dispose(); return t; }
export const ISIKLIK = [[0, 9, 2, 9, 3, 0xfff0dc, 5], [-9, 3, 3, 2, 7, 0xff9a52, 5], [9, 2, 4, 1.6, 8, 0x7fb4ff, 4], [0, 1, 10, 6, 1, 0xffffff, 2], [4, -6, 5, 8, 2, 0xff6a30, 1.2], [-3, 4, -9, 7, 2, 0x88aaff, 3]];
