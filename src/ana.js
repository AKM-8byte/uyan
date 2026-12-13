import { Film } from './core/film.js';
import { PLAN } from './plan.js';
const P = new URLSearchParams(location.search), kayit = P.has('kayit');
await document.fonts.load('40px VT323', 'Uyan, Neo').catch(() => { });
const plan = await PLAN(), film = new Film(document.getElementById('t'), plan);
window.UYAN = film; film.hazir = false;
let t0 = +(P.get('t') || 0); if (P.get('sahne')) t0 = film.baslangic(P.get('sahne')) + t0;
film.git(t0); await film.hazirla(t0); film.hazir = true;
if (!kayit) {
  const soz = document.getElementById('soz'); let alt = P.has('altyazi'); film.altyazi = () => { alt = !alt; if (!alt) soz.style.opacity = 0; };
  film.kareSonu = () => { if (!alt) return; const o = film.ses.ol.find(o => o.yazi && film.t >= o.t - .05 && film.t < o.t + o.sure + .35); if (o && soz.dataset.y !== o.yazi) { soz.textContent = o.yazi; soz.dataset.y = o.yazi; } soz.style.opacity = o && film.hizH ? 1 : 0; };
  film.basla = async () => { if (!P.has('t') && !P.has('sahne') && !P.has('pencere') && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => { }); await film.ses.ac(); film.oynat(); };
  film.bitti = () => { film.tur = (film.tur || 1) + 1; for (const o of film.ses.ol) if (o.iki) { Object.assign(o, o.iki); o.iki = null; } film.hizH = 0; film.ses.ctx && film.ses.durdur(1); film.hiz = 0; film.git(0); };
  film.dongu();
  if (!P.has('t') && !P.has('sahne') && !P.has('tembel')) { // bütün film belleğe alınır, oynarken hiç yükleme olmaz
    const ip = document.getElementById('ipucu'), bas = film.basla; film.hepsi = film.hazirlik = true; let ist = P.has('oyna'); film.basla = async () => { ist = true; ip.textContent = 'birazdan başlıyor'; ip.style.opacity = 1; if (!P.has('pencere') && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => { }); await film.ses.ac(); };
    setTimeout(() => { if (film.hazirlik && !ist) { ip.textContent = 'hazırlanıyor'; ip.style.opacity = 1; } }, 1500);
    for (const s of film.sah) { await film.yukle(s).catch(() => { }); await new Promise(q => setTimeout(q, 30)); }
    for (const s of film.sah.slice(1, 3)) { const t = film.t; film.t = s.bas; film.kalpT = film.t; film.ciz(0); film.t = t; } film.vp.clear(); // geçiş gölgelendiricisi de ısınsın
    film.hazirlik = false; film.kareT.length = 0; film.basla = async () => { ip.style.opacity = 0; await bas(); }; if (ist) film.basla(); else { ip.textContent = 'başlamak için tıkla   ·   M  formüller   ·   A  altyazı'; ip.style.opacity = 1; }
    const bit = film.bitti; film.bitti = () => { bit(); };
  } else if (P.has('oyna')) film.basla();
}
