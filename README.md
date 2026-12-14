# UYAN

**Türkçe** | [English](README.en.md)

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

## Lisans

Kod (`src/`, `tools/`, `index.html`, `uyan.py`, `UYAN.bat`) [MIT lisansı](LICENSE) ile paylaşılır. `assets/` içindeki modeller, müzik, ses efektleri ve anlatım bu lisansa dahil değildir; izin almadan kullanılamaz. Üçüncü taraf içerikler aşağıdaki kendi lisanslarına tabidir.

## Kaynaklar

- [three.js](https://threejs.org), MIT (`lib/three/LICENSE`)
- Dünya dokuları: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0; three.js örneklerindeki küçültülmüş ve birleştirilmiş sürüm
- Çalgı örnekleri: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), CC0
- Beyin yüzeyi: FreeSurfer fsaverage6
- Yazı tipi: VT323, SIL Open Font License
- Anlatıcı sesi: VoxCPM2 ile üretildi (yapay zekâ sesi)
- Yapımda Claude ve diğer yapay zekâ araçları kullanıldı
