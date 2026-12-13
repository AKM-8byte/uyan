import * as THREE from 'three';
import { Formuller } from './formuller.js';
import { Post, BAKIS, bakisKar } from './post.js';
import { Ses, Kalp } from './ses.js';
import { sik, adim, kar } from './mat.js';

export const EN = 2.35;
const P = new URLSearchParams(location.search);

export class Film {
  constructor(tuval, plan) {
    this.tuval = tuval; this.plan = plan; this.kayit = P.has('kayit');
    const r = this.r = new THREE.WebGLRenderer({ canvas: tuval, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: this.kayit, stencil: false, depth: false });
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.autoClear = false; r.info.autoReset = false;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = true;
    r.debug.checkShaderErrors = P.has('hata') || this.kayit;
    this.post = new Post(r);
    this.formuller = new Formuller();
    this.formuller.acik = P.get('formul') !== '0';
    // zaman
    let t = 0; this.sah = plan.sahneler.map((s, i) => { const o = { ...s, i, bas: t, son: t + s.sure, durum: 0 }; t += s.sure; return o; }); this.sure = t;
    this.kalp = new Kalp(plan.nabiz(this), plan.kalpSes(this), t + 5);
    const ol = []; for (const s of this.sah) for (const e of s.ses || []) ol.push({ ...e, t: s.bas + e.t }); for (const e of plan.genelSes?.(this) || []) ol.push(e);
    this.ses = new Ses(ol, this.kalp);
    this.t = 0; this.saat = 0; this.hiz = 0; this.hizH = 0; this.olcek = +(P.get('olcek') || 1); this.kareT = []; this.vp = new Map();
    this.bak = { y: 0, p: 0, vy: 0, vp: 0, z: 0, tut: false, son: -9 }; this.kilit = false; this.dal = null; this.fare = new THREE.Vector2(9, 9); this.fareSon = -99;
    this.ctx = { r, film: this, nefes: () => this.kayit ? null : new Promise(q => setTimeout(q, 0)), yukleyici: null };
    this.boyut(); addEventListener('resize', () => this.boyut()); if (!this.kayit) this._girdi();
  }
  boyut() {
    let w = innerWidth, h = Math.round(w / EN); if (h > innerHeight) { h = innerHeight; w = Math.round(h * EN); }
    const d = this.kayit ? 1 : Math.min(devicePixelRatio, 1.5); this.tuval.style.width = w + 'px'; this.tuval.style.height = h + 'px';
    const W = Math.round(w * d / 2) * 2, H = Math.round(h * d / 2) * 2; this.r.setSize(W, H, false); this.W = W; this.H = H; this.vp.clear();
  }
  bul(t) { const s = this.sah; let i = s.findIndex(x => t < x.son); return i < 0 ? s.length - 1 : i; }
  baslangic(id) { return this.sah.find(s => s.id === id)?.bas ?? 0; }
  async yukle(s) {
    if (s.durum) return s.soz; s.durum = 1;
    s.soz = (async () => {
      const z = performance.now(); const m = await s.modul(); const o = await m.kur(this.ctx, s); o.bakis ||= {}; for (const [k, v] of Object.entries(BAKIS())) if (!(k in o.bakis)) o.bakis[k] = v; /* aynı nesne kalsın: sahneler kare kare değiştirir */ o.noktalar ||= []; s.o = o;
      o.camera.aspect = EN; o.camera.updateProjectionMatrix();
      const isin = { lt: .01, t: s.bas, dt: 0, saat: s.bas, kalp: 0, film: this }; o.guncelle(isin.lt, isin);
      this.post.boyut(this.W * this.olcek, this.H * this.olcek, this.ornek ?? 4);
      this.r.setRenderTarget(this.post.sahneRT); o.camera.layers.enableAll(); const giz = []; o.scene.traverse(x => { if (!x.visible && !x.isLight) { x.visible = true; giz.push(x); } }); /* sonradan görünecekler de derlensin */ if (!this.kayit) await this.r.compileAsync(o.scene, o.camera);
      const gor = []; o.scene.traverse(x => { if (x.frustumCulled) { x.frustumCulled = false; gor.push(x); } });
      const rt = this.isRT ||= new THREE.WebGLRenderTarget(32, 16, { type: THREE.HalfFloatType, samples: 4 }); this.r.setRenderTarget(rt); o.camera.layers.enableAll(); this.r.render(o.scene, o.camera); gor.forEach(x => x.frustumCulled = true); giz.forEach(x => x.visible = false);
      s.durum = 2; s.sureYuk = performance.now() - z; if (P.has('hata')) console.log('yüklendi', s.id, Math.round(s.sureYuk) + 'ms');
    })().catch(e => { console.error('SAHNE HATASI', s.id, e); s.durum = 3; throw e; });
    return s.soz;
  }
  birak(s) {
    if (s.durum !== 2) return; const o = s.o; o.sil?.(); const gor = new Set(); const gez = (x, f) => { if (x.userData.kalici) return; f(x); for (const c of x.children) gez(c, f); };
    gez(o.scene, x => { if (x.geometry && !gor.has(x.geometry)) { gor.add(x.geometry); x.geometry.dispose(); } for (const m of [].concat(x.material || [])) if (!gor.has(m)) { gor.add(m); for (const k in m) m[k]?.isTexture && !m[k].userData?.kalici && m[k].dispose(); if (m.uniforms) for (const k in m.uniforms) { const v = m.uniforms[k]?.value; v?.isTexture && !v.userData?.kalici && v.dispose(); } m.dispose(); } if (x.isInstancedMesh) x.dispose(); });
    s.o = null; s.durum = 0; s.soz = null;
  }
  async hazirla(t) { const i = this.bul(t); const g = this.gecisBul(t); await this.yukle(this.sah[i]); if (g) { await this.yukle(this.sah[g.a]); await this.yukle(this.sah[g.b]); } }
  _bakim() { // ileridekini hazırla, geridekini bırak
    const i = this.bul(this.t); if (this.yukleniyor || this.hepsi) return;
    for (let j = i; j <= Math.min(i + 2, this.sah.length - 1); j++) if (this.sah[j].durum === 0) { this.yukleniyor = true; this.yukle(this.sah[j]).finally(() => this.yukleniyor = false).catch(() => { }); break; }
    this.sah.forEach((s, j) => { if ((j < i - 1 || j > i + 3) && s.durum === 2) this.birak(s); });
  }
  gecisBul(t) { // t geçiş aralığında mı: {a,b,k,g}
    for (let i = 1; i < this.sah.length; i++) { const g = this.sah[i].gecis; if (!g) continue; const b = this.sah[i].bas, y = g.sure / 2; if (t > b - y && t < b + y) return { a: i - 1, b: i, k: (t - b + y) / g.sure, g }; } return null;
  }
  _sahneCiz(s, hedef, dt) {
    const o = s.o, lt = this.t - s.bas; const dal = this.dal && this.dal.s === s ? this.dal : null;
    const b = { lt, t: this.t, dt, saat: this.saat, kalp: this.kalp.al(this.kalpT), kalpFaz: this.kalp.faz(this.kalpT), film: this, dal: dal?.n.id ?? null, u: dal ? dal.u : 0, dalK: dal ? dal.k : 0 };
    o.guncelle(lt, b);
    const cam = o.camera; cam.updateMatrixWorld();
    if (dal && dal.n.kamera) { // yan dal kamerası ile harmanla
      const q = dal.n.kamera(dal.u, b); const c2 = this._k2 ||= new THREE.PerspectiveCamera(); c2.position.copy(q.p); c2.up.set(0, 1, 0); if (q.up) c2.up.copy(q.up); c2.lookAt(q.h); const k = dal.k; cam.position.lerp(c2.position, k); cam.quaternion.slerp(c2.quaternion, k); cam.fov = kar(cam.fov, q.fov ?? cam.fov, k); if (q.odak) o.bakis.odak = kar(o.bakis.odak, q.odak, k);
    }
    const bk = this.bak; if (Math.abs(bk.y) + Math.abs(bk.p) + Math.abs(bk.z) > 1e-5) { const e = this._e ||= new THREE.Euler(0, 0, 0, 'YXZ'); const q = this._q ||= new THREE.Quaternion(); e.set(bk.p, bk.y, 0); q.setFromEuler(e); cam.quaternion.multiply(q); cam.fov = sik(cam.fov * Math.pow(.5, bk.z), 6, 110); }
    cam.aspect = EN; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const onceki = this.vp.get(s.id); const nv = this.post.sahne(o.scene, cam, o.bakis, hedef, dt > 0 ? onceki : null, dt > 0 ? (1 / 48) / dt : 0); this.vp.set(s.id, nv);
    return o.bakis;
  }
  ciz(dt) {
    const p = this.post; p.boyut(this.W * this.olcek, this.H * this.olcek, this.ornek ?? 4); this.r.info.reset();
    const g = this.gecisBul(this.t); let tex, b;
    if (g && this.sah[g.a].durum === 2 && this.sah[g.b].durum === 2) { const ba = this._sahneCiz(this.sah[g.a], p.A, dt), bb = this._sahneCiz(this.sah[g.b], p.B, dt); const e = g.g; tex = p.gecis(p.A.texture, p.B.texture, g.k, e); b = bakisKar(ba, bb, e.tur === 'renk' ? (g.k < .5 ? 0 : 1) : adim(0.2, .8, g.k)); this.aktifS = this.sah[g.k < .5 ? g.a : g.b]; }
    else { const s = this.sah[this.bul(this.t)]; if (s.durum !== 2) return false; b = this._sahneCiz(s, p.A, dt); tex = p.A.texture; this.aktifS = s; }
    p.bitir(tex, b, this.saat, null, this.olcek < .97 ? .9 : .35); this.formuller.ciz(this,this.aktifS); this._noktaCiz?.(); return true;
  }
  // --- canlı oynatma ---
  oynat() { this.kilit = false; this.hizH = 1; }
  async dongu() {
    let on = performance.now(); const f = async (n) => {
      requestAnimationFrame(f); let dt = Math.min((n - on) / 1000, .1); on = n; if (dt <= 0) return; this._olc(dt); this.saat += dt;
      const bk = this.bak, bosta = !bk.tut && (n / 1000 - bk.son) > .5; // bırakınca film sürer
      const dalVar = !!this.dal; const akis = this.hizH && !this.kilit && bosta && !dalVar && this.sah[Math.min(this.bul(this.t + .3), this.sah.length - 1)].durum === 2 ? 1 : 0;
      this.hiz += (akis - this.hiz) * (1 - Math.exp(-dt * (akis ? 5 : 9))); if (akis && this.hiz > .97) this.hiz = 1; if (!akis && this.hiz < .02) this.hiz = 0;
      const once = this.t; this.t += dt * this.hiz; if (this.t >= this.sure - .02) this.bitti?.();
      this.kalpT = this.hiz > .5 ? this.t : (this.kalpT ?? 0) + dt; if (this.hiz > .5) this._kt = null;
      if (bk.tut) { } else if (bosta || dalVar) { const a = Math.exp(-dt * 2.6); if (!this.kilit) { bk.y *= a; bk.p *= a; bk.z *= a; } } else { bk.y += bk.vy * dt; bk.p += bk.vp * dt; const a = Math.exp(-dt * 5); bk.vy *= a; bk.vp *= a; }
      if (this.dal) { const d = this.dal; d.u += dt; const kal = d.n.sure - d.u; d.k = d.cik ? Math.max(0, d.k - dt / 1.3) : adim(0, 1.6, d.u) * adim(0, 1.4, kal); d.ham = d.k; if (kal <= 0 || (d.cik && d.k <= 0)) { d.n.bitince?.(); this.dal = null; const c = this.ses.ctx?.currentTime; for (const x of this.dalSes || []) { x.g.gain.setTargetAtTime(0, c, .25); try { x.s.stop(c + 1.2); } catch { } } this.dalSes = []; } }
      this._bakim(); const ay = this.hiz > .9 && this.hizH; this.ses.guncelle(this.t, ay, dt); this.ses.bogukluk(ay || this.dal ? 0 : this.hizH ? .62 : 0); this._kalpCal(once);
      this.ciz(dt * Math.max(this.hiz, .0)); this._uzerinde(); this.kareSonu?.(dt);
    }; requestAnimationFrame(f);
  }
  _kalpCal() { // sıradaki vuruşu çal
    const t = this.kalpT, o = this._ks ?? t; this._ks = t; if (t < o || t - o > .3) return; for (const k of this.kalp.vuruslar) { if (k.t > t) break; if (k.t > o) { const v = this.kalp.ses.al(Math.min(this.t, this.sure)) * (this.hiz < .5 ? 1.5 : 1) + (this.hiz < .5 && this.hizH ? .05 : 0); if (v > .002) this.ses.vur('sfx/kalp.mp3', v); } }
  }
  _olc(dt) { // kare hızına göre çözünürlük
    if (P.has('olcek') || this.hazirlik) return; const k = this.kareT; k.push(dt); if (k.length < 45) return; const s = [...k].sort((a, b) => a - b), m = s[Math.floor(s.length * .6)]; this.fps = 1 / m; k.length = 0;
    if (document.hidden) return; if (m > 1 / 50) this.olcek = Math.max(.5, this.olcek - (m > 1 / 35 ? .12 : .06)); else if (m < 1 / 57 && this.olcek < 1) { if ((this._iyi = (this._iyi || 0) + 1) > 5) { this.olcek = Math.min(1, this.olcek + .05); this._iyi = 0; } }
    if (m > 1 / 50) { this._iyi = -8; if (this.olcek <= .62 && (this.ornek ?? 4) > 2) this.ornek = 2; }
  }
  git(t) { this.t = sik(t, 0, this.sure - .1); this.kalpT = this.t; this._ks = this.t; this.vp.clear(); this.dal = null; }
  // --- girdi ---
  _girdi() {
    const c = this.tuval, bk = this.bak; let x0, y0, top = 0, z0;
    c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); x0 = e.clientX; y0 = e.clientY; top = 0; bk.tut = true; bk.vy = bk.vp = 0; z0 = performance.now(); });
    addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); this.fare.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1)); this.fareSon = performance.now() / 1000; if (!bk.tut || x0 === undefined) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = e.clientX; y0 = e.clientY; top += Math.abs(dx) + Math.abs(dy); if (top < 5) return; const k = .0019; bk.y = sik(bk.y + dx * k, -2.6, 2.6); bk.p = sik(bk.p + dy * k, -1.2, 1.2); bk.vy = dx * k * 40; bk.vp = dy * k * 40; bk.son = performance.now() / 1000; });
    addEventListener('pointerup', e => { if (!bk.tut) return; bk.tut = false; const kisa = top < 6 && performance.now() - z0 < 600; if (kisa) { bk.son = -9; this._tik(e); } else bk.son = performance.now() / 1000; });
    c.addEventListener('wheel', e => { e.preventDefault(); bk.z = sik(bk.z - Math.sign(e.deltaY) * .16, -.6, 2.2); bk.son = performance.now() / 1000 + .6; }, { passive: false });
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey) return; const k = e.key;
      if (e.code === 'KeyM' || k === 'm' || k === 'M') {
        if (!e.repeat) this.formuller.acik = !this.formuller.acik;
        return;
      }
      if (k === ' ') { e.preventDefault(); if (!this.hizH) return this._tik(e); this.kilit = !this.kilit; } else if (k === 'ArrowRight') this.git(this.t + 10); else if (k === 'ArrowLeft') this.git(this.t - 10);
      else if (k >= '1' && k <= '7') { const s = this.sah.find(s => s.bolum === +k); if (s) this.git(s.bas + .01); if (!this.hizH) this.basla?.(); } else if (k === 'f' || k === 'F') this.tam(); else if (k === 'Escape' && this.dal) this.dal.cik = true; else if (k === 'a' || k === 'A') this.altyazi?.();
    });
  }
  tam() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => { }); }
  _tik() { if (!this.hizH) return this.basla?.(); if (this.dal) { this.dal.cik = true; return; } const n = this.ust; if (n) { if (n.tik) { n.tik(this); return; } this.dal = { n, s: this.aktifS, u: 0, k: 0 }; n.baslayinca?.(this); if (n.ses) for (const e of n.ses) setTimeout(() => this.dal?.n === n && this.ses.vur(e.d, e.v ?? 1, e.yol || 'ses').then(x => x && (this.dalSes ||= []).push(x)), e.t * 1000); } }
  _uzerinde() { // fare bir bakılacak noktada mı
    this.ust = null; const s = this.aktifS; if (!s?.o || !this.hizH || this.dal) { this.tuval.style.cursor = this.hizH ? (performance.now() / 1000 - this.fareSon < 2 ? 'default' : 'none') : 'default'; return; }
    const lt = this.t - s.bas, v = this._v ||= new THREE.Vector3(); let en = 1;
    for (const n of s.o.noktalar) { if (lt < n.ara[0] || lt > n.ara[1]) continue; const k = n.konum(); v.copy(k).project(s.o.camera); if (v.z > 1) continue; const R = n.yaricap ?? .12; const d = Math.hypot((v.x - this.fare.x) * EN, v.y - this.fare.y) / (R * 2); n._e = [v.x, v.y]; if (d < en) { en = d; this.ust = n; } }
    this.tuval.style.cursor = this.ust ? 'pointer' : performance.now() / 1000 - this.fareSon < 2 ? 'default' : 'none';
  }
  // --- kare alma (kayıt / denetim) ---
  async kare(t, dt = 0) { this.t = t; this.kalpT = t; this.saat = t; await this.hazirla(t); if (dt === 0) this.vp.clear(); this.ciz(dt); }
}
