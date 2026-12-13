// Ses olayları için kısayollar (t: film zamanı). OLC: tiz ya da yapay duran seslerin genel kısması
const OLC = { gecis1: .55, gecis2: .42, gecis3: .65, yorgan: .42, marti: .22, kabarcik: .45, peti: .4, iyonlar: .6, mekanik: .45, kivilcim: .55, dalga: .6, siren: .5, patlama: .75, sikisma: .7, emme: .8, yagmur: .75, gurul: .7, musluk: .75, carpma: .6, foton: .42, tabak: .7, cay: .7, araba: .7, kapi: .7, cinla: .55 };
const b = (d, t, v, o) => { const k = OLC[d] ?? 1; return v?.k ? Object.assign(v, { k: v.k.map(x => ({ t: x.t, v: x.v.map(y => y * k) })), m: v.m.map(x => x.map(y => y * k)) }) : v * k; };
export const e = (d, t, v = 1, o = {}) => ({ d: `sfx/${d}.mp3`, t, v: b(d, t, v, o), yol: 'efekt', ...o });
export const bed = (d, t, sure, v, o = {}) => ({ d: `sfx/${d}.mp3`, t, sure, v: b(d, t, v, o), yol: 'ortam', dongu: true, gir: 2, cik: 2, ...o });
