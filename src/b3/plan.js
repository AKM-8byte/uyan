import { e, bed } from '../core/olay.js';
export const no = 3;
export const sahneler = [
  { id: 'mutfak', sure: 18, gecis: { tur: 'eri', sure: 1.6 }, modul: () => import('./mutfak.js'), soz: [] },
  { id: 'cam', sure: 17.8, gecis: { tur: 'renk', sure: 1.6, renk: [4, 3, 2] }, modul: () => import('./cam.js'), soz: [[1.8, 'b3_01', 'Işık camda yavaşlar. Eğik girdiyse yolu da kırılır.'], [8, 'b3_02', 'Öbür tarafa aynı yönde çıkıyor. Ama tam aynı yerden değil.']] },
  { id: 'yukselis', sure: 23.5, gecis: { tur: 'renk', sure: 1.8, renk: [3, 2.2, 1.3] }, modul: () => import('./yukselis.js'), soz: [[14.2, 'b3_03', 'Sekiz dakika yirmi saniye. Gördüğüm güneş, sekiz dakika önceki güneş.']] },
  { id: 'gunes', sure: 12.6, gecis: { tur: 'parlak', sure: 2.4 }, modul: () => import('./gunes.js'), soz: [] },
  { id: 'cekirdek', sure: 24, gecis: { tur: 'parlak', sure: 1.6 }, modul: () => import('./cekirdek.js'), soz: [[5.2, 'b3_04', 'Dört hidrojen bir helyum ediyor. Arada biraz kütle eksiliyor. Sabah dediğin, o eksik.'], [15.2, 'b3_05', 'Buradan yüzeye çıkması yüz bin yılı bulabilir. Sonra bana sekiz dakikada geliyor.']] },
  { id: 'donus', sure: 7, gecis: { tur: 'renk', sure: 1.8, renk: [5, 3.8, 2.2] }, modul: () => import('./donus.js'), soz: [] },
  { id: 'sacilma', sure: 13, gecis: { tur: 'gir', sure: 2 }, modul: () => import('./sacilma.js'), soz: [[3.2, 'b3_06', 'Gök boyalı değil aslında. Mavi ışık yolunu kaybetmiş, her yerden geliyor.']] },
  { id: 'inis', sure: 8.5, gecis: { tur: 'renk', sure: 1.8, renk: [1.5, .95, .55] }, modul: () => import('./inis.js'), soz: [] },
];
export const nabiz = z => [[z('mutfak'), 74], [z('cam'), 70]]; export const kalpSes = z => [[z('mutfak'), .08], [z('cam'), .05]];
export const genelSes = (z, Iz) => [
  bed('oda', z('mutfak', -1), 19, 1), bed('kuslar', z('mutfak', 9.5), 10, new Iz([[z('mutfak', 9.5), .05], [z('mutfak', 12.5), .45], [z('mutfak', 18), .5]])), e('cay', z('mutfak', 1), .55), e('tabak', z('mutfak', 4.1), .5), e('tabak', z('mutfak', 5.0), .28, { hz: .9 }), e('kapak', z('mutfak', 6.3), .9), e('adim_ev', z('mutfak', 8.2), .5), e('adim_ev', z('mutfak', 8.85), .5), e('perde', z('mutfak', 10.9), .9),
  bed('isin', z('cam', -1), 20, new Iz([[z('cam', -1), .2], [z('cam', 2), .7], [z('cam', 14), .6], [z('cam', 18), .2]])), e('gecis2', z('cam', -.8), .5), e('kapi', z('cam', 2), .35), e('kapi', z('cam', 8), .30, { hz: 1.12 }),
  bed('sokak_o', z('yukselis', -1), 7, .4), bed('ruzgar', z('yukselis', 1), 10, new Iz([[z('yukselis', 1), .1], [z('yukselis', 5), .9], [z('yukselis', 10.5), 0]])), e('gecis1', z('yukselis', -.5), .6), bed('uzay', z('yukselis', 9), 16, .55, { gir: 4 }),
  bed('gunes', z('gunes', -1.5), 16, new Iz([[z('gunes', -1.5), .02], [z('gunes', 4), .4], [z('gunes', 9), .9], [z('gunes', 13), .6]])), bed('gunes', z('cekirdek', -1), 26, .42, { hz: .7 }), bed('uzay', z('cekirdek', -1), 26, .4), ...Array.from({ length: 16 }, (_, i) => e('carpma', z('cekirdek', .6 + i * .29 + .1 * (i * 7 % 3)), .25 + .1 * (i % 3), { hz: .8 + .12 * (i * 5 % 6), pan: (i * 13 % 10 - 5) / 6 })), e('fuzyon', z('cekirdek', 6.1), 1), ...Array.from({ length: 18 }, (_, i) => e('foton', z('cekirdek', 13 + i * .5), .12, { bas: 2.9, sure: 1, hz: 1 + .1 * (i * 3 % 5), pan: i % 2 ? .5 : -.5 })), e('yukselis', z('cekirdek', 20), .7),
  bed('uzay', z('donus', -1), 9, .5), e('gecis3', z('donus', 1.5), .6), bed('ruzgar', z('sacilma', -1), 15, .30), bed('isin', z('sacilma', -1), 15, .45), e('gecis2', z('sacilma', -.8), .5),
  bed('ruzgar', z('inis', -1), 9, new Iz([[z('inis', -1), .3], [z('inis', 3), .7], [z('inis', 8), .1]])), bed('sokak_o', z('inis', 2), 8, new Iz([[z('inis', 2), 0], [z('inis', 8), .5]])), bed('kuslar', z('inis', 2), 9, .25),
];
