# UYAN: çalışma notu
Açma: `UYAN.bat` (uyan.py yerel sunucu + ayrı Chrome penceresi; pencere kapanınca sunucu kapanır).
Tuşlar: tıkla = başla / bakılacak noktaya dal, sürükle = etrafa bak, tekerlek = yaklaş, boşluk = dur, oklar = 10 sn, 1-7 = bölüm, F = tam ekran, A = altyazı.
Adres ekleri: `?sahne=kalp&t=5`, `?t=42`, `&hata`, `&oyna`, `?tembel` (önyüklemesiz).
## Yapı
src/plan.js sahne listesi ve ikinci tur replikleri; src/bN/plan.js süre, replik, ses olayları; src/core motor; src/ortak paylaşılan mekân ve modeller.
Sahne: `kur(ctx, s)` -> {scene,camera,bakis,noktalar,guncelle(t,s)}. Aynı modül iki sahnede kullanılabilir (makine/temiz, damar/kan).
Bütün film oynatmadan önce belleğe alınır (yaklaşık 40 sn, 2,4 GB ekran belleği).
## Araçlar
Kare: `node tools/kare.mjs cikti.jpg sahne t1,t2 sutun genislik`. Canlı kare hızı: `node tools/canli.mjs 1920 1080 [sahne]`. Yükleme/bellek: `node tools/yukle.mjs`. Video: `node tools/video.mjs cikti.mp4 0 son 30 1920 1 18`.
Ses sırası: `ses_uret.py` (venv-tts, TEK BAŞINA çalıştır: 16 GB RAM, 4 GB GPU) -> `ses_isle.py` -> `sureler.py` -> `node tools/plan.mjs` -> `muzik_b1.py`, `muzik_film.py` -> `sureler.py`. Efektler: `sesler.py`, `sesler2.py`.
Işık pişirme: `bash tools/pisir.sh ad`. Astra: `bash tools/codex.sh klasor gpt-6.3-astra medium`.
## Kaynaklar
Çalgılar VSCO2 CE (CC0). Beyin yüzeyi fsaverage6. Dünya dokuları three.js deposundan (Solar System Scope, CC BY 4.0). Anlatıcı sesi VoxCPM2 ile üretildi. Bilim kontrolü: notlar/bilim-kontrol.md.
