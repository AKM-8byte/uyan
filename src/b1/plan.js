import { e, bed } from '../core/olay.js';
export const no = 1;
export const sahneler = [
  { id: 'orman', sure: 48, modul: () => import('./orman.js'), soz: [
    [13.2, 'b1_01', 'Daha uyanmadım. Ama içeride biri kalktı bile.'] ] },
  { id: 'sinaps', sure: 33.6, gecis: { tur: 'gir', sure: 2.4 }, modul: () => import('./sinaps.js'), soz: [
    [2.4, 'b1_02', 'Sinir hücrelerinin çoğu birbirine değmez. Arada bir boşluk kalır. Haber karşıya kimyayla geçer.'] ] },
  { id: 'ag', sure: 17, gecis: { tur: 'renk', sure: 2.2, renk: [1.5, .62, .16] }, modul: () => import('./ag.js'), soz: [
    [3.2, 'b1_03', 'Biri bana bir şey söylüyor, ben ona. Kafamın içi böyle, seksen altı milyar kişi.'] ] },
  { id: 'sehir', sure: 47.5, gecis: { tur: 'eri', sure: 3 }, modul: () => import('./sehir.js'), soz: [
    [2.2, 'b1_04', 'Önce dipten başlar. Noradrenalin: dikkat et.'], [8.2, 'b1_05', 'Biraz yukarıdan histamin: uyuma. Oreksin: geri de dönme.'],
    [23.5, 'b1_06', 'Kortizol. Adı kötüye çıkmış ama sabahı onunla çıkarıyorum.'], [35.2, 'b1_07', 'O mesele de uyanmış. O hep erkenci.'], [42.2, 'b1_08', 'Neyse. Gözler.'] ] },
  { id: 'goz', sure: 32.5, gecis: { tur: 'gir', sure: 2.2 }, modul: () => import('./goz.js'), soz: [
    [15.2, 'b1_09', 'Biraz fazla geldi.'], [24.2, 'b1_10', 'Göz dünyayı ters yazar. Beyin de bunu hiç dert etmez.'] ] },
  { id: 'retina', sure: 9, gecis: { tur: 'gir', sure: 1.8 }, modul: () => import('./retina.js'), soz: [] },
  { id: 'molekul', sure: 15.5, gecis: { tur: 'gir', sure: 1.8 }, modul: () => import('./molekul.js'), soz: [
    [2.8, 'b1_11', 'Görmek dediğin bu. Işık geliyor, küçücük bir şey doğruluyor.'] ] },
];
export const nabiz = z => [[0, 54], [z('sinaps'), 54], [z('sinaps', 12), 46], [z('ag'), 54], [z('sehir', 10), 58], [z('goz', 15), 66], [z('molekul'), 60]];
export const kalpSes = z => [[0, .5], [10, .4], [30, .22], [z('sinaps', -3), .25], [z('sinaps', 6), .55], [z('sinaps', 22), .4], [z('ag', 4), .22], [z('sehir', 30), .2], [z('sehir', 38), .45], [z('goz'), .35], [z('goz', 9), .5], [z('retina'), .2], [z('molekul', 6.9), .5], [z('molekul', 9), .1]];
export const genelSes = (z, Iz) => {
  const r = [];
  for (const [i, t] of [1.1, 1.28, 1.5, 1.66, 1.92, 2.5, 2.62, 2.84, 3.02, 3.5, 3.75, 4.0].entries()) r.push(e('tik', t, .16 + (i * 37 % 10) * .008, { hz: .92 + (i * 53 % 10) * .018 }));
  r.push(e('dagil', 5.6, .5), bed('derin', 8, z('sehir') - 6, .55), e('gecis1', 12.6, .5));
  // alarm: suyun altından, bölüm sonunda tam sesiyle
  const A0 = 13.2, A1 = z('molekul', 15.5); r.push({ d: 'sfx/alarm.mp3', t: A0, sure: A1 - A0, yol: 'ortam', dongu: true, gir: 2, cik: .05, v: new Iz([[A0, .0], [17.6, .30], [30, .12], [46, .06], [z('sehir'), .07], [z('sehir', 20), .05], [z('goz', 8), .10], [z('goz', 15), .16], [z('molekul'), .10], [z('molekul', 9), .16], [A1, .5]], { mono: true }), lp: new Iz([[A0, 300], [17.6, 520], [30, 320], [z('goz', 8), 420], [z('goz', 15), 1100], [z('molekul', 9), 900], [A1, 5000]], { mono: true }) });
  for (const k of [0, 1, 2, 3]) r.push(e('dalga', 17.6 + k * 2.2, .5 - k * .1)); r.push(e('kivilcim', 22.6, .9, { hz: .7 }));
  // sinyal boğumlara varınca
  const S = [[23.6, 0], [26, 9], [30, 33], [34, 58], [38, 80], [41.5, 92]], iz = new Iz(S, { mono: true }); let n = 1; for (let t = 23.6; t < 41.5; t += .02) if (iz.al(t) >= n * 5) { r.push(e('kivilcim', t, .34, { hz: .9 + (n % 4) * .06, pan: (n % 2 ? .25 : -.25) })); n++; }
  r.push(e('gecis3', 42.6, .55), e('gecis1', z('sinaps', -1.6), .45));
  for (const [i, t] of [13.2, 14.6, 15.6, 16.6, 17.4, 18.4].entries()) r.push(e('kabarcik', z('sinaps', t), i ? .22 : .7, { pan: [0, -.5, .5, -.7, .7, .2][i], hz: i ? 1.1 + i * .05 : .9 }));
  r.push(e('kapi', z('sinaps', 22.7), .6), { d: 'sfx/iyonlar.mp3', t: z('sinaps', 23), sure: 12, yol: 'ortam', dongu: true, gir: 1.5, cik: 2, v: .35 }, e('gecis2', z('ag', -1.4), .7), e('patlama', 0, 0));
  r.pop(); for (let i = 0; i < 12; i++) r.push(e('kivilcim', z('ag', .8 + i * .95 + (i * 7 % 3) * .2), .20, { hz: .7 + (i * 31 % 10) * .06, pan: ((i * 17) % 10 - 5) / 6 }));
  r.push(bed('sehir_beyin', z('sehir', 1), 46, new Iz([[z('sehir', 1), .1], [z('sehir', 14), .55], [z('sehir', 30), .5], [z('sehir', 38), .22], [z('sehir', 46), .1]])), ...[[1.6, 1], [8.2, 1.2], [11.2, 1.4]].map(([t, h]) => e('kivilcim', z('sehir', t), .5, { hz: h * .6 })), ...[12, 15, 18.5, 39.6].map(t => e('yanis', z('sehir', t), .5)), bed('akinti', z('sehir', 20.5), 10, .30), e('gecis2', z('sehir', 43), .6));
  r.push(bed('derin', z('goz'), 33, .6), ...[0, .7, 1.5, 2.1, 2.9, 3.6, 4.4].map((t, i) => e('kivilcim', z('goz', t), .22, { hz: 1.2 + i * .05, pan: i % 2 ? .6 : -.6 })), e('gozkapak', z('goz', 10.4), .7), e('gozkapak', z('goz', 12.6), .5, { hz: 1.5 }), e('gecis3', z('goz', 13), .35), e('dalga', z('goz', 18.2), .25, { hz: 1.3 }), e('gecis1', z('goz', 30.2), .5));
  r.push(bed('akinti', z('retina', -1), 11, .28), e('gecis2', z('retina', 7.6), .5), bed('derin', z('molekul', -1), 9, .45), e('foton', z('molekul', 7.1 - 2.95), .85), e('yukselis', z('molekul', 15.5 - 4.5), .7)); return r;
};
