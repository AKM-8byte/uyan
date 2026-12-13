// Zaman ve eğri yardımcıları
export const sik = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const kar = (a, b, k) => a + (b - a) * k;
export const adim = (a, b, x) => { const k = sik((x - a) / (b - a)); return k * k * (3 - 2 * k); };       // smoothstep
export const adim5 = (a, b, x) => { const k = sik((x - a) / (b - a)); return k * k * k * (k * (k * 6 - 15) + 10); };
export const dogru = (a, b, x) => sik((x - a) / (b - a));
export const tepe = (a, b, c, d, x) => adim(a, b, x) * (1 - adim(c, d, x));
export const giris = (a, b, x) => { const k = sik((x - a) / (b - a)); return k * k * k; };
export const cikis = (a, b, x) => { const k = 1 - sik((x - a) / (b - a)); return 1 - k * k * k; };
export function rasgele(tohum = 1) { // mulberry32
  let a = tohum >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
// Anahtar kareli eğri: [[t, deger|dizi], ...]. Catmull-Rom (zamana göre düzgün olmayan), taşma sınırlı.
export class Iz {
  constructor(kareler, { mono = false } = {}) {
    this.k = kareler.map(([t, v]) => ({ t, v: Array.isArray(v) ? v : [v] }));
    this.n = this.k[0].v.length; this.tek = !Array.isArray(kareler[0][1]);
    const k = this.k, m = this.m = k.map(() => new Array(this.n).fill(0));
    for (let i = 0; i < k.length; i++) for (let c = 0; c < this.n; c++) {
      if (i === 0 || i === k.length - 1) { m[i][c] = 0; continue; }
      const d0 = (k[i].v[c] - k[i - 1].v[c]) / (k[i].t - k[i - 1].t), d1 = (k[i + 1].v[c] - k[i].v[c]) / (k[i + 1].t - k[i].t);
      const h0 = k[i].t - k[i - 1].t, h1 = k[i + 1].t - k[i].t;
      let s = (d0 * h1 + d1 * h0) / (h0 + h1);
      if (mono) { if (d0 * d1 <= 0) s = 0; else s = Math.sign(s) * Math.min(Math.abs(s), 3 * Math.min(Math.abs(d0), Math.abs(d1))); }
      m[i][c] = s;
    }
  }
  al(t) {
    const k = this.k; let i = 0;
    if (t <= k[0].t) return this._c(k[0].v); if (t >= k[k.length - 1].t) return this._c(k[k.length - 1].v);
    while (i < k.length - 2 && t >= k[i + 1].t) i++;
    const a = k[i], b = k[i + 1], h = b.t - a.t, u = (t - a.t) / h, u2 = u * u, u3 = u2 * u, r = [];
    for (let c = 0; c < this.n; c++) r.push((2 * u3 - 3 * u2 + 1) * a.v[c] + (u3 - 2 * u2 + u) * h * this.m[i][c] + (-2 * u3 + 3 * u2) * b.v[c] + (u3 - u2) * h * this.m[i + 1][c]);
    return this._c(r);
  }
  _c(v) { return this.tek ? v[0] : v; }
}
// yumuşak 1B gürültü (kamera nefesi)
const pr = x => { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); };
export const gur1 = x => { const i = Math.floor(x), f = x - i, u = f * f * f * (f * (f * 6 - 15) + 10); return (pr(i) * (1 - u) + pr(i + 1) * u) * 2 - 1; };
