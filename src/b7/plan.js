import { e, bed } from '../core/olay.js';
export const no = 7;
export const sahneler = [
  { id: 'deniz', sure: 52, gecis: { tur: 'parlak', sure: 2 }, modul: () => import('./deniz.js'), soz: [] },
  { id: 'bardak', sure: 13, gecis: { tur: 'parlak', sure: 1.8 }, modul: () => import('./bardak.js'), soz: [[6.6, 'b7_01', 'Uzun gündü. Dışarıdan bakan, işe gidip geldi der.']] },
  { id: 'telefon', sure: 23.5, gecis: { tur: 'eri', sure: 2 }, modul: () => import('./telefon.js'), soz: [] },
  { id: 'su', sure: 8.4, gecis: { tur: 'gir', sure: 1.8 }, modul: () => import('./su.js'), soz: [] },
  { id: 'kan', sure: 6, gecis: { tur: 'eri', sure: 1.4 }, modul: () => import('../b2/damar.js'), soz: [] },
  { id: 'uyku', sure: 61.5, gecis: { tur: 'parlak', sure: 2 }, modul: () => import('./uyku.js'), soz: [[4.4, 'b7_02', 'Kimse zorla uyutmuyor. Gün içinde yavaş yavaş birikiyor.'], [50.6, 'b7_03', 'Sen de yat artık.']] },
  { id: 'son', sure: 28.5, gecis: { tur: 'renk', sure: 1, renk: [0, 0, 0] }, modul: () => import('./son.js'), soz: [[5.6, 'b7_04', 'Biri nöbette kalıyor.']] },
];
export const nabiz = z => [[z('deniz'), 64], [z('telefon'), 66], [z('telefon', 8), 70], [z('telefon', 12.4), 88], [z('telefon', 17), 72], [z('su'), 64], [z('uyku'), 62], [z('uyku', 30), 56], [z('uyku', 55), 50], [z('son'), 46]];
export const kalpSes = z => [[z('deniz'), .10], [z('deniz', 12), .14], [z('deniz', 40), .10], [z('bardak'), .04], [z('telefon', 6), .10], [z('telefon', 12), .42], [z('telefon', 16), .12], [z('kan'), .5], [z('uyku'), .12], [z('uyku', 40), .25], [z('uyku', 56), .6], [z('son'), .85], [z('son', 30), .75]];
export const genelSes = (z, Iz) => [
  bed('derin', z('deniz', -1), 9, .5), e('yuzeye', z('deniz', 6.35), .9), bed('deniz', z('deniz', 5.8), 45, new Iz([[z('deniz', 5.8), .05], [z('deniz', 6.6), .55], [z('deniz', 10), .42], [z('deniz', 32), .46], [z('deniz', 44), .6], [z('deniz', 48), .35], [z('deniz', 51), .08]]), { gir: .4 }), bed('ruzgar', z('deniz', 6.4), 44, .16), e('marti', z('deniz', 12), .30), e('marti', z('deniz', 25.5), .18, { hz: .82 }), e('marti', z('deniz', 41), .22, { hz: 1.08 }),
  bed('oda', z('bardak', -1), 15, 1), e('musluk', z('bardak', -.2), .6), e('damla', z('bardak', 8), .25), e('damla', z('bardak', 10.2), .2, { hz: 1.15 }),
  bed('gece', z('telefon', -1), 25, .6), e('yorgan', z('telefon', .3), .13, { lp: 1800 }), e('tel_koy', z('telefon', 2.75), .45, { hz: 1.3 }), e('yorgan', z('telefon', 4), .13, { lp: 1800 }), e('dokun', z('telefon', 12.4), .35), e('tik', z('telefon', 12.42), .3), e('role', z('telefon', 15.05), .35, { hz: 1.6 }), e('yorgan', z('telefon', 16.4), .13, { lp: 1800 }), e('tel_koy', z('telefon', 18.9), .9), e('bardak_koy', z('telefon', 22.5), .25),
  e('yutkun', z('su', -.5), 1), bed('akinti', z('su', -.8), 16, .55), bed('peti', z('su', 2), 6, .20), e('gecis2', z('su', 6.9), .5), bed('derin', z('su', -.8), 16, .35), e('gecis3', z('kan', 4), .7),
  bed('kar', z('uyku', -.8), 40, new Iz([[z('uyku', -.8), .3], [z('uyku', 6), .75], [z('uyku', 30), .55], [z('uyku', 39), .15]])), bed('sehir_beyin', z('uyku', -.8), 40, new Iz([[z('uyku', -.8), .5], [z('uyku', 16), .5], [z('uyku', 28), .25], [z('uyku', 38), .02]])), ...[[17.2, 1], [21.9, .9], [27.4, .8], [31, .5], [33.8, .7], [37.4, .5]].map(([t, v]) => e('sonus', z('uyku', t), v * .55)), e('siren', z('uyku', 20.4), .06, { sure: 3, gir: .8, cik: 1.4 }), e('foton', z('uyku', 26.2), .2, { bas: 2.9, sure: 2 }), e('cay', z('uyku', 15.9), .3), bed('gece', z('uyku', 38), 22, new Iz([[z('uyku', 38), 0], [z('uyku', 44), .22], [z('uyku', 60), .05]])), e('gozkapak', z('uyku', 54.2), .3), e('gozkapak', z('uyku', 57.4), .5, { hz: .7 }),
  ...[0, .18, .4, .56, .82, 1.4, 1.52, 1.74, 1.92, 2.4, 2.65, 2.9].map(t => e('tik', z('son', 17.5 + t), .22)),
];
