// Ses: film zamanına bağlı olaylar. Aynı planla hem canlı hem (video kaydı için) çevrimdışı çalar.
import { Iz, sik } from './mat.js';
const KOK = 'assets/';
export class Ses {
  constructor(olaylar, kalp) { this.ol = olaylar; this.kalp = kalp; this.tampon = new Map(); this.aktif = new Map(); this.cal = false; this.ana = .95; }
  async ac() {
    if (this.ctx) { await this.ctx.resume(); return; }
    this.ctx = new AudioContext({ latencyHint: 'playback' }); this.yol = this._yollar(this.ctx);
    await this.ctx.resume();
  }
  _yollar(c) {
    const son = c.createGain(); son.gain.value = this.ana;
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -7; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = .003; lim.release.value = .2;
    const bog = c.createBiquadFilter(); bog.type = 'lowpass'; bog.frequency.value = 20000; bog.Q.value = .3;
    son.connect(lim); lim.connect(c.destination); bog.connect(son);
    const y = { son, bog }; for (const b of ['ses', 'muzik', 'ortam', 'efekt', 'kalp']) { y[b] = c.createGain(); y[b].gain.value = { ses: 1.28, muzik: .66, ortam: .50, efekt: .66, kalp: .85 }[b]; if (b === 'efekt' || b === 'ortam') { const t = c.createBiquadFilter(); t.type = 'highshelf'; t.frequency.value = 3600; t.gain.value = -7; y[b].connect(t); t.connect(bog); } else y[b].connect(b === 'kalp' ? son : bog); }
    return y;
  }
  async yukle(d, c = this.ctx) {
    if (!this.tampon.has(d)) this.tampon.set(d, fetch(KOK + d).then(r => { if (!r.ok) throw Error(d); return r.arrayBuffer(); }).then(b => c.decodeAudioData(b)).catch(e => { console.warn('ses yok', d, e.message); return null; }));
    return this.tampon.get(d);
  }
  _baslat(c, yol, o, buf, t, simdi) { // olay o'yu film zamanı t'den itibaren, bağlam zamanı simdi'de çal
    const s = c.createBufferSource(); s.buffer = buf; const hz = o.hz || 1; s.playbackRate.value = hz; const g = c.createGain();
    let uc = g; if (o.pan !== undefined) { const p = c.createStereoPanner(); const pi = o.pan instanceof Iz ? o.pan : null; p.pan.value = pi ? pi.al(t) : o.pan; if (pi) for (let x = t; x < o.t + o.sure; x += .1) p.pan.linearRampToValueAtTime(pi.al(x), simdi + x - t + .001); g.connect(p); uc = p; }
    if (o.hzIz) { s.playbackRate.setValueAtTime(o.hzIz.al(t), simdi); for (let x = t; x < o.t + o.sure; x += .05) s.playbackRate.linearRampToValueAtTime(o.hzIz.al(x), simdi + Math.max(0, x - t) + .001); }
    if (o.lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .5; const fi = o.lp instanceof Iz ? o.lp : null; f.frequency.value = fi ? fi.al(t) : o.lp; if (fi) for (let x = t; x < o.t + o.sure; x += .1) f.frequency.linearRampToValueAtTime(fi.al(x), simdi + x - t + .001); uc.connect(f); uc = f; }
    uc.connect(yol[o.yol || 'efekt']);
    const son = o.t + o.sure, v = x => { let a = o.v instanceof Iz ? o.v.al(x) : (o.v ?? 1); const gi = o.gir || .005, ci = o.cik || .02; a *= sik((x - o.t) / gi) * sik((son - x) / ci); return Math.max(0, a) * (o.yol === 'muzik' || o.yol === 'ortam' || o.yol === 'efekt' && o.sure > 1.1 ? this.kis(x) : 1); };
    const bas = Math.max(t, o.t), gec = simdi + (bas - t);
    g.gain.setValueAtTime(0, simdi); g.gain.setValueAtTime(t > o.t ? 0 : v(bas), gec);
    const adimlar = []; const sabit = !(o.v instanceof Iz) && o.yol !== 'muzik' && o.yol !== 'ortam' && !(o.yol === 'efekt' && o.sure > 1.1) && !o.dongu;
    if (sabit) { for (const x of [bas + .03, o.t + (o.gir || .005), son - (o.cik || .02), son]) if (x > bas) adimlar.push(x); adimlar.sort((a, b) => a - b); } else for (let x = bas + .1; x <= son; x += .1) adimlar.push(x);
    for (const x of adimlar) g.gain.linearRampToValueAtTime(v(x), simdi + x - t);
    let of = (bas - o.t) * hz + (o.bas || 0); if (o.dongu) { s.loop = true; of %= buf.duration; if (o.dBas !== undefined) { s.loopStart = o.dBas; s.loopEnd = o.dSon || buf.duration; } }
    s.connect(g); if (of < buf.duration || o.dongu) { s.start(gec, of); s.stop(simdi + son - t + .05); }
    return { s, g };
  }
  kis(t) { // anlatım konuşurken müzik biraz çekilir
    let k = 0; for (const o of this.sesOl ||= this.ol.filter(o => o.yol === 'ses')) { if (t > o.t - .5 && t < o.t + o.sure + .9) { const a = sik((t - o.t + .5) / .5), b = sik((o.t + o.sure + .9 - t) / .9); k = Math.max(k, Math.min(a, b)); } } return 1 - .60 * k;
  }
  guncelle(t, oynuyor, dt) {
    if (!this.ctx) return;
    for (const o of this.ol) { if (t > o.t - 25 && t < o.t + o.sure && !this.tampon.has(o.d)) this.yukle(o.d); }
    if (oynuyor !== this.cal || Math.abs(t - (this.son ?? t)) > .6) { this.durdur(oynuyor ? .04 : .3); this.cal = oynuyor; this.zT = t; this.zC = this.ctx.currentTime + .05; }
    this.son = t;
    const c = this.ctx.currentTime;
    if (oynuyor) {
      const f = this.zT + (c - this.zC); // sesin bulunduğu film anı
      this.kayma = f - t; if (Math.abs(this.kayma) > .12) { this.durdur(.05); this.zT = t; this.zC = c; this.aktif.clear(); }
      for (const o of this.ol) if (!this.aktif.has(o) && o.t < t + .6 && o.t + o.sure > t + .05) {
        const p = this.yukle(o.d); this.aktif.set(o, null); const nesil = this.nesil || 0;
        p.then(buf => { if (!buf || !this.cal || (this.nesil || 0) !== nesil) { if ((this.nesil || 0) === nesil) this.aktif.delete(o); return; } const n = this.ctx.currentTime, ft = this.zT + (n - this.zC); if (ft > o.t + o.sure) return; this.aktif.set(o, this._baslat(this.ctx, this.yol, o, buf, ft, n)); });
      }
    }
    // kalp: film dursa da atar
    if (this.kalpSon === undefined) this.kalpSon = 0;
  }
  durdur(s = .1) {
    this.nesil = (this.nesil || 0) + 1; const n = this.ctx.currentTime;
    for (const x of this.aktif.values()) if (x) { x.g.gain.cancelScheduledValues(n); x.g.gain.setTargetAtTime(0, n, s / 3); try { x.s.stop(n + s + .1); } catch { } }
    this.aktif.clear();
  }
  bogukluk(k) { if (this.ctx) this.yol.bog.frequency.setTargetAtTime(20000 * Math.pow(.02, k), this.ctx.currentTime, .12); }
  async vur(d, v = 1, yol = 'kalp', hz = 1) { if (!this.ctx) return; const b = await this.yukle(d); if (!b) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.playbackRate.value = hz; g.gain.value = v; s.connect(g); g.connect(this.yol[yol]); s.start(); return { s, g }; }
  // Çevrimdışı karışım (video için)
  async karistir(t0, t1, hiz = 48000) {
    const c = new OfflineAudioContext(2, Math.ceil((t1 - t0) * hiz), hiz), y = this._yollar(c);
    for (const o of this.ol) { if (o.t + o.sure <= t0 || o.t >= t1) continue; const b = await this.yukle(o.d, c); if (b) this._baslat(c, y, o, b, t0, 0); }
    for (const k of this.kalp.vuruslar) if (k.t >= t0 && k.t < t1) { const v = this.kalp.ses.al(k.t); if (v > .002) { const b = await this.yukle('sfx/kalp.mp3', c); if (!b) break; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); g.connect(y.kalp); s.start(k.t - t0); } }
    return c.startRendering();
  }
}
// Kalp: nabız eğrisinden vuruş tablosu. al(t) -> 0..1 vuruş zarfı
export class Kalp {
  constructor(nabiz, ses, son) {
    this.nabiz = new Iz(nabiz, { mono: true }); this.ses = new Iz(ses, { mono: true }); this.vuruslar = []; let f = 0, t = 0; const d = 1 / 200;
    while (t < son) { f += this.nabiz.al(t) / 60 * d; t += d; if (f >= 1) { f -= 1; this.vuruslar.push({ t, p: 60 / this.nabiz.al(t) }); } }
  }
  al(t) { const v = this.vuruslar; let a = 0, b = v.length - 1; if (!v.length || t < v[0].t) return 0; while (a < b) { const m = (a + b + 1) >> 1; if (v[m].t <= t) a = m; else b = m - 1; } const x = t - v[a].t; const z = (u, s) => u < 0 ? 0 : (u / s) * Math.exp(1 - u / s); return sik(z(x, .055) + .6 * z(x - v[a].p * .34, .05)); }
  bul(t) { const v = this.vuruslar; let a = 0, b = v.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (v[m].t <= t) a = m; else b = m - 1; } return { n: a, tau: t - v[a].t, p: (v[a + 1]?.t ?? v[a].t + v[a].p) - v[a].t }; }
  faz(t) { const v = this.vuruslar; let a = 0, b = v.length - 1; if (!v.length || t < v[0].t) return 0; while (a < b) { const m = (a + b + 1) >> 1; if (v[m].t <= t) a = m; else b = m - 1; } return sik((t - v[a].t) / v[a].p); }
}
