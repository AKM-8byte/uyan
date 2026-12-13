import { e, bed } from '../core/olay.js';
export const no = 6;
export const sahneler = [
  { id: 'bulut', sure: 15.6, gecis: { tur: 'renk', sure: 2, renk: [1, 1, 1.05] }, modul: () => import('./bulut.js'), soz: [[5.4, 'b6_01', 'Tek başına toplanamıyor. Ortada bir toz yoksa bulut da yok.']] },
  { id: 'yagmur', sure: 10.2, gecis: { tur: 'eri', sure: 1.8 }, modul: () => import('./yagmur.js'), soz: [] },
  { id: 'borular', sure: 6.6, gecis: { tur: 'renk', sure: 1.2, renk: [.005, .01, .015] }, modul: () => import('./borular.js'), soz: [] },
  { id: 'aksam', sure: 9.6, gecis: { tur: 'parlak', sure: 1.6 }, modul: () => import('./aksam.js'), soz: [] },
  { id: 'makine', sure: 10, gecis: { tur: 'renk', sure: 1.2, renk: [.01, .015, .02] }, modul: () => import('./makine.js'), soz: [] },
  { id: 'leke', sure: 18.6, gecis: { tur: 'gir', sure: 1.6 }, modul: () => import('./leke.js'), soz: [[1.8, 'b6_02', 'Su tek başına beceremiyor. Yağ onu içeri almıyor.'], [9, 'b6_03', 'Bir ucu suya tutunuyor, öbürü yağa. Arada kalan işi çözüyor.']] },
  { id: 'enzim', sure: 10.8, gecis: { tur: 'eri', sure: 1.8 }, modul: () => import('./enzim.js'), soz: [] },
  { id: 'temiz', sure: 9.2, gecis: { tur: 'geri', sure: 1.8 }, modul: () => import('./makine.js'), soz: [] },
  { id: 'gider', sure: 35, gecis: { tur: 'renk', sure: 1.4, renk: [.005, .01, .015] }, modul: () => import('./gider.js'), soz: [[7.6, 'b6_04', 'Yol daralınca su hızlanır. Aynı su, aynı sürede geçmek zorunda.'], [16.2, 'b6_05', 'Buraya kadar formülü var. Bundan sonrasının tam çözümünü kimse bulamadı.'], [25.2, 'b6_06', 'İyi bari. Bir tek benim kafam değilmiş.']] },
];
export const nabiz = z => [[z('bulut'), 68]]; export const kalpSes = z => [[z('bulut'), .05]];
export const genelSes = (z, Iz) => [
  bed('ruzgar', z('bulut', -1), 18, .55), e('gecis2', z('bulut', .5), .4), ...[4.2, 7, 9.4, 11.2, 12.4, 13.4].map((t, i) => e('damla', z('bulut', t), .25 + .05 * i, { hz: 1.4 - i * .1 })), e('gokgur', z('bulut', 12.4), .7),
  bed('yagmur', z('yagmur', -1.4), 12.4, new Iz([[z('yagmur', -1.4), .1], [z('yagmur', 2.5), .6], [z('yagmur', 5), .95], [z('yagmur', 10), .8]])), bed('sokak_o', z('yagmur', 1), 10, .3), bed('ruzgar', z('yagmur', -1), 5, .6), ...[3, 3.6, 4.2].map((t, i) => e('adim_dis' + (i + 1), z('yagmur', t), .4)), e('yorgan', z('yagmur', 5.2), .55), e('gokgur', z('yagmur', 5.6), .35, { hz: .8 }),
  bed('gurul', z('borular', -.6), 8, 1), e('gecis1', z('borular', -.2), .6),
  bed('oda', z('aksam', -.6), 11, 1), bed('yagmur', z('aksam', -.6), 10.4, .12, { lp: 900 }), e('dokun', z('aksam', 5.9), 1.1), e('role', z('aksam', 5.98), .5), bed('yikama', z('aksam', 6.4), 5, .28, { lp: 700 }), e('adim_ev', z('aksam', 7.2), .4), e('adim_ev', z('aksam', 7.9), .3),
  bed('yikama', z('makine', -.6), 12, .9), bed('akinti', z('leke', -1), 31, .42), bed('derin', z('leke', -1), 31, .35), e('gecis2', z('leke', -.6), .5), ...[6.8, 7.6, 8.2, 8.9, 9.6, 10.2, 10.9].map((t, i) => e('kop', z('leke', t), .22, { hz: 1.5 + .1 * i, pan: (i * 7 % 10 - 5) / 6 })), ...[[11.8, 1], [12.5, .6], [13.2, .7], [13.9, .5], [14.6, .6], [15.4, .5]].map(([t, v], i) => e('kop', z('leke', t), v, { hz: .75 + .08 * (i % 3), pan: (i * 3 % 5 - 2) / 4 })),
  ...[[4.6, 1], [6.6, .7], [7.2, .7], [5.5, .3], [8.1, .35]].map(([t, v]) => e('kes', z('enzim', t), v)), bed('peti', z('enzim', 1), 10, .22),
  bed('yikama', z('temiz', -1), 11, new Iz([[z('temiz', -1), .5], [z('temiz', 2), .3], [z('temiz', 5), .1], [z('temiz', 9), .05]])), ...[1.4, 2.6, 3.3, 4.6].map(t => e('damla', z('temiz', t), .5)), e('kapi', z('temiz', 2.2), .30), bed('gurul', z('temiz', 5), 6, new Iz([[z('temiz', 5), .05], [z('temiz', 9), .9], [z('temiz', 11), .7]])),
  bed('akinti', z('gider', -.6), 19, .7), bed('gurul', z('gider', .5), 9, .35), bed('girdap', z('gider', 7), 28, new Iz([[z('gider', 7), .05], [z('gider', 12), .3], [z('gider', 18), .85], [z('gider', 22.4), .9], [z('gider', 23.4), .12], [z('gider', 27.8), .12], [z('gider', 29), .7], [z('gider', 32.4), .45], [z('gider', 35), .05]]), { gir: .5 }),
];
