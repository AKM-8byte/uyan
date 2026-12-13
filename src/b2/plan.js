import { e, bed } from '../core/olay.js';
export const no = 2;
export const sahneler = [
  { id: 'uyandi', sure: 24.6, gecis: { tur: 'renk', sure: 1.4, renk: [6, 5, 3.8] }, modul: () => import('./uyandi.js'), soz: [[5.4, 'b1_12', 'Günaydın.']] },
  { id: 'kas', sure: 24, gecis: { tur: 'gir', sure: 1.6 }, modul: () => import('./kas.js'), soz: [[12, 'b2_01', 'Kasın bildiği tek iş çekmek. İtmeyi bile çekerek yapar.']] },
  { id: 'kalkis', sure: 25.2, gecis: { tur: 'gir', sure: 1.6 }, modul: () => import('./kalkis.js'), soz: [[2, 'b2_02', 'Dünya beni aşağı çekiyor. Yer de beni yukarı itiyor. Dururken ikisi eşit.'], [10, 'b2_03', 'Kalkmak için yeri ağırlığımdan fazla itmem lazım. Ne kadar itersem, o da beni o kadar itiyor.'], [20.4, 'b2_04', 'Hızlı kalktım. Kan aşağıda kaldı.']] },
  { id: 'damar', sure: 9, gecis: { tur: 'renk', sure: 1.6, renk: [.02, .002, .003] }, modul: () => import('./damar.js'), soz: [] },
  { id: 'kalp', sure: 32, gecis: { tur: 'gir', sure: 1.6 }, modul: () => import('./kalp.js'), soz: [[5.4, 'b2_05', 'Duyduğun ses kalbin vuruşu değil. Kapanan kapılar.'], [18, 'b2_06', 'Emri beyinden almıyor. Beyin yalnızca hızlan der, yavaşla der. Atmak onun kendi fikri.']] },
  { id: 'ayakta', sure: 7.6, gecis: { tur: 'renk', sure: 1.6, renk: [1.6, .9, .7] }, modul: () => import('./ayakta.js'), soz: [[1.5, 'b2_07', 'Tamam. Geldim.']] },
  { id: 'kulak', sure: 11, gecis: { tur: 'gir', sure: 1.4 }, modul: () => import('./kulak.js'), soz: [[3.6, 'b2_08', 'Ayakta durmak, sürekli düşüp vazgeçmek gibi bir şey.']] },
  { id: 'adim', sure: 10.4, gecis: { tur: 'geri', sure: 1.8 }, modul: () => import('./adim.js'), soz: [] },
  { id: 'surtunme', sure: 12.5, gecis: { tur: 'gir', sure: 1.6 }, modul: () => import('./surtunme.js'), soz: [[5.8, 'b2_09', 'Beni ileri götüren ayağım değil. Yerin bırakmaması.']] },
];
export const nabiz = z => [[z('uyandi'), 64], [z('kas'), 64], [z('damar'), 50], [z('kalp', 24), 50], [z('kalp', 31), 84], [z('surtunme', 10), 72]]; export const kalpSes = z => [[z('uyandi'), .12], [z('kas'), .2], [z('damar'), .5], [z('kalp', 4), .95], [z('kalp', 30), .8], [z('surtunme'), .25]];
export const genelSes = (z, Iz) => [
  bed('oda', z('uyandi', -1), 26, .9), ...Array.from({ length: 8 }, (_, i) => e('alarm', z('uyandi', -1.0 + i * 2.42), [.14, .26, .30, .20, .14, .14, .20, .30][i], { sure: i === 7 ? 2.4 : 2.42, yol: 'efekt', lp: [9000, 9000, 6000, 2200, 1500, 1500, 2600, 6000][i] })), e('yorgan', z('uyandi', 6.3), .5), e('yorgan', z('uyandi', 15.6), .7), e('dokun', z('uyandi', 18.4), 1), e('tik', z('uyandi', 18.45), .7), bed('kuslar', z('uyandi', 4), 22, .10),
  bed('akinti', z('kas', -1), 12, .3), bed('lif', z('kas', 8), 17, new Iz([[z('kas', 8), .05], [z('kas', 12), .55], [z('kas', 18), .85], [z('kas', 24), .2]])), e('gecis2', z('kas', -.6), .5), ...Array.from({ length: 26 }, (_, i) => e('tik', z('kas', 10.6 + i * .34), .13 + .12 * (i % 3), { hz: .5 + .06 * (i % 5), pan: (i * 7 % 10 - 5) / 7 })), e('gecis1', z('kas', 20.4), .4),
  bed('oda', z('kalkis', -1), 27, .9), bed('kuslar', z('kalkis', 0), 22, .12), e('yorgan', z('kalkis', 1.2), .45), e('gicir', z('kalkis', 10.6), .22), e('yorgan', z('kalkis', 12.4), .7), e('gicir', z('kalkis', 14.6), .16, { hz: 1.2 }), e('adim_ev', z('kalkis', 13.6), .5), e('adim_ev', z('kalkis', 16.8), .35), e('gecis3', z('kalkis', 18), .7, { hz: .8 }),
  bed('akinti', z('damar', -1), 11, .75), bed('akinti', z('kalp', -1), 34, .5), bed('derin', z('kalp', -1), 34, .4), e('gecis1', z('kalp', 15), .5, { hz: .7 }),
  bed('oda', z('ayakta', -1), 10, .9), e('cinla', z('ayakta', -.5), .25, { sure: 5, cik: 3 }), e('gicir', z('ayakta', 2.2), .18, { hz: .9 }), e('yorgan', z('ayakta', 3), .25),
  bed('cinla', z('kulak', -.8), 13, .6), bed('akinti', z('kulak', -.8), 12.5, .28), e('gecis2', z('kulak', -.6), .5),
  bed('oda', z('adim', -1), 12, .9), e('yorgan', z('adim', .6), .3), e('adim_ev', z('adim', 3.35), 1), e('gicir', z('adim', 4.4), .2), e('adim_ev', z('adim', 8.3), .6),
  bed('surt', z('surtunme', -.6), 14, new Iz([[z('surtunme', -.6), .1], [z('surtunme', 2.6), .7], [z('surtunme', 6), .9], [z('surtunme', 13), .3]])), e('carpma', z('surtunme', 2.6), .7, { hz: .5 }),
];
