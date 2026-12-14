# UYAN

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

## Claude ile yapıldı

Bu film [Claude](https://claude.ai) ile birlikte yapıldı. Sahnelerin three.js kodu, Blender pişirme betikleri, ses ve müzik üretim araçları Claude ile yazıldı; anlatı metnindeki bilimsel iddialar Claude ile tek tek kaynağa karşı denetlendi ([notlar/bilim-kontrol.md](notlar/bilim-kontrol.md)). Fikir, hikâye ve son kararlar bana ait. Bazı 3B modellerde başka yapay zekâ araçları da kullanıldı.

## English

UYAN ("Wake up") is a 17-minute interactive 3D film made with three.js about the hidden world inside an ordinary day. It starts with a neuron at the moment of waking, passes through the heart, light, the street, an engine and water, and ends in sleep again. It plays like a film, but you can pause at any moment and look around. Narration is in Turkish, with subtitles.

- **Watch:** https://www.youtube.com/watch?v=uGYzxH494DY
- **Open in a browser:** https://akm-8byte.github.io/uyan/ (about 200 MB download, 2.4 GB of video memory; needs a computer with a dedicated GPU, use YouTube on phones)

**Controls:** click to start or dive into a point of interest, drag / wheel to look around / zoom, Space to pause, Left/Right arrows to skip 10 s, 1-7 to jump to a chapter, M for formulas, A for subtitles, F for full screen.

**Run locally:** on Windows with Python 3, open `UYAN.bat`. Elsewhere, run `python3 -m http.server` in this folder and open the printed address.

### Made with Claude

This film was made together with [Claude](https://claude.ai). The three.js code for the scenes, the Blender baking scripts and the sound and music tools were written with Claude, and the scientific claims in the narration were checked against sources with Claude ([notlar/bilim-kontrol.md](notlar/bilim-kontrol.md), in Turkish). The idea, story and final decisions are mine. Other AI tools were also used for some 3D models. Credits for third-party assets are listed below.

## Kaynaklar

- [three.js](https://threejs.org), MIT (`lib/three/LICENSE`)
- Dünya dokuları: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0; three.js örneklerindeki küçültülmüş ve birleştirilmiş sürüm
- Çalgı örnekleri: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), CC0
- Beyin yüzeyi: FreeSurfer fsaverage6
- Yazı tipi: VT323, SIL Open Font License
- Anlatıcı sesi: VoxCPM2 ile üretildi (yapay zekâ sesi)
