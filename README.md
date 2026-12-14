# UYAN

[English](#english)

[![UYAN filmini YouTube'da izle](https://i.ytimg.com/vi/uGYzxH494DY/hqdefault.jpg)](https://www.youtube.com/watch?v=uGYzxH494DY)

Sıradan bir günün içinde görünmeyen dünyayı anlatan, three.js ile yapılmış 17 dakikalık etkileşimli bir 3B film. Uyanma anındaki sinir hücresinden başlar; kalpten, ışıktan, sokaktan, motordan ve sudan geçip yeniden uykuda biter. Film gibi kendi akar, istersen durup etrafına bakabilirsin.

- **Filmi izle:** https://www.youtube.com/watch?v=uGYzxH494DY
- **Tarayıcıda aç:** https://akm-8byte.github.io/uyan/

Tarayıcı sürümü yaklaşık 200 MB veri indirir ve 2,4 GB civarı ekran belleği kullanır. Ekran kartı olan bir bilgisayar gerekir; telefonda YouTube sürümünü izle.

## Tuşlar

| Tuş | İşlev |
|---|---|
| Tıkla | Başlat, bakılabilecek bir noktaya dal |
| Sürükle / tekerlek | Etrafa bak / yaklaş |
| Boşluk | Durdur, sürdür |
| Sol, sağ ok | 10 saniye geri, ileri |
| 1-7 | Bölüme git |
| M | Formüller |
| A | Altyazı |
| F | Tam ekran |

## Bilgisayarda çalıştırma

Windows'ta Python 3 kuruluysa `UYAN.bat` dosyasını aç. Başka sistemlerde bu klasörde `python3 -m http.server` çalıştırıp verilen adresi tarayıcıda aç.

Kodun yapısı ve üretim araçları [DEVAM.md](DEVAM.md) dosyasında. `tools/` içindeki üretim betikleri Windows, Blender ve depoya dahil olmayan `_is/` çalışma klasörünü bekler.

## Kaynaklar

- [three.js](https://threejs.org), MIT (`lib/three/LICENSE`)
- Dünya dokuları: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0; three.js örneklerindeki küçültülmüş ve birleştirilmiş sürüm
- Çalgı örnekleri: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), CC0
- Beyin yüzeyi: FreeSurfer fsaverage6
- Yazı tipi: VT323, SIL Open Font License
- Anlatıcı sesi: VoxCPM2 ile üretildi (yapay zekâ sesi)
- Yapımda Claude ve diğer yapay zekâ araçları kullanıldı

---

## English

UYAN ("Wake up") is a 17-minute interactive 3D film made with three.js about the hidden world inside an ordinary day. It begins with a nerve cell at the moment of waking, passes through the heart, light, the street, an engine and water, and ends in sleep again. It plays on its own like a film, but you can stop and look around whenever you like. Narration is in Turkish.

- **Watch the film:** https://www.youtube.com/watch?v=uGYzxH494DY
- **Open in a browser:** https://akm-8byte.github.io/uyan/

The browser version downloads about 200 MB of data and uses around 2.4 GB of video memory. It needs a computer with a graphics card; on a phone, watch the YouTube version.

### Controls

| Key | Action |
|---|---|
| Click | Start, dive into a point you can look at |
| Drag / wheel | Look around / zoom |
| Space | Pause, resume |
| Left, right arrow | 10 seconds back, forward |
| 1-7 | Go to chapter |
| M | Formulas |
| A | Subtitles |
| F | Full screen |

### Running locally

On Windows with Python 3 installed, open `UYAN.bat`. On other systems, run `python3 -m http.server` in this folder and open the address it prints in a browser.

The code structure and production tools are described in [DEVAM.md](DEVAM.md) (Turkish). The production scripts in `tools/` expect Windows, Blender and an `_is/` working folder that is not included in the repository.

### Credits

- [three.js](https://threejs.org), MIT (`lib/three/LICENSE`)
- Earth textures: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0; the downscaled and merged version from the three.js examples
- Instrument samples: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), CC0
- Brain surface: FreeSurfer fsaverage6
- Font: VT323, SIL Open Font License
- Narrator voice: generated with VoxCPM2 (AI voice)
- Claude and other AI tools were used in production
