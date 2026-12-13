import { Iz } from './core/mat.js';
import * as b1 from './b1/plan.js';
import * as b2 from './b2/plan.js';
import * as b3 from './b3/plan.js';
import * as b4 from './b4/plan.js';
import * as b5 from './b5/plan.js';
import * as b6 from './b6/plan.js';
import * as b7 from './b7/plan.js';
const BOLUMLER = [b1, b2, b3, b4, b5, b6, b7];
// ikinci turda değişen replikler
const IKI = { b1_01: ['x1_01', 'Yine sabah. İçeridekiler yine benden önce kalkmış.'], b1_07: ['x1_07', 'Dün gece de buradaydı. Hiç gitmemiş.'], b2_08: ['x2_08', 'Dün de düşüyordum. Yine vazgeçtim.'], b4_02: ['x4_02', 'Umarım dünkü yetişmiştir.'], b6_06: ['x6_06', 'Hâlâ kimse çözememiş. Yalnız değilim.'], b7_04: ['x7_04', 'O hiç uyumadı zaten.'] };
export async function PLAN() {
  const S = await fetch('assets/sureler.json').then(r => r.json()).catch(() => ({}));
  const sahneler = []; for (const b of BOLUMLER) for (const s of b.sahneler) sahneler.push({ ...s, bolum: b.no, ses: [...(s.ses || []).map(e => ({ ...e, sure: e.sure ?? S[e.d] ?? 3 })), ...(s.soz || []).map(([t, id, yazi]) => ({ d: `voice/${id}.mp3`, t, sure: S[`voice/${id}.mp3`] || yazi.length * .098, yol: 'ses', v: 1, yazi, ...(IKI[id] ? { iki: { d: `voice/${IKI[id][0]}.mp3`, yazi: IKI[id][1], sure: S[`voice/${IKI[id][0]}.mp3`] || IKI[id][1].length * .098 } } : {}) }))] });
  let t = 0; const bas = {}; for (const s of sahneler) { bas[s.id] = t; t += s.sure; } const z = (id, x = 0) => bas[id] + x;
  const genel = BOLUMLER.flatMap(b => b.genelSes?.(z, Iz) || []).map(e => ({ ...e, sure: e.sure ?? S[e.d] ?? 3 })); for (const b of BOLUMLER) { const d = `music/b${b.no}.mp3`; if (S[d]) genel.push({ d, t: bas[b.sahneler[0].id], sure: S[d], yol: 'muzik', v: b.muzikV ?? .8, gir: .01, cik: .05 }); }
  return { sahneler, nabiz: () => BOLUMLER.flatMap(b => b.nabiz(z)), kalpSes: () => BOLUMLER.flatMap(b => b.kalpSes(z)), genelSes: () => genel };
}
