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

Kodun yapısı ve üretim araçları [DEVAM.md](DEVAM.md) dosyasında. `tools/` içindeki bazı betikler yapıldığı bilgisayarın klasör yollarını kullanır.

## English

UYAN ("Wake up") is a 17-minute interactive 3D film made with three.js about the hidden world inside an ordinary day. Narration is in Turkish. Watch it on [YouTube](https://www.youtube.com/watch?v=uGYzxH494DY) or [open it in a desktop browser](https://akm-8byte.github.io/uyan/) (about 200 MB download, dedicated GPU recommended).

## Kaynaklar

- [three.js](https://threejs.org), MIT (`lib/three/LICENSE`)
- Dünya dokuları: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0; three.js örneklerindeki küçültülmüş ve birleştirilmiş sürüm
- Çalgı örnekleri: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), CC0
- Beyin yüzeyi: FreeSurfer fsaverage6
- Yazı tipi: VT323, SIL Open Font License
- Anlatıcı sesi: VoxCPM2 ile üretildi (yapay zekâ sesi)
- Yapımda Claude ve diğer yapay zekâ araçları kullanıldı
