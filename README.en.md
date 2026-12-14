# UYAN

[Türkçe](README.md) | **English**

[![Watch UYAN on YouTube](https://i.ytimg.com/vi/uGYzxH494DY/hqdefault.jpg)](https://www.youtube.com/watch?v=uGYzxH494DY)

UYAN ("Wake up") is a 17-minute interactive 3D film made with three.js about the hidden world inside an ordinary day. It begins with a nerve cell at the moment of waking, passes through the heart, light, the street, an engine and water, and ends in sleep again. It plays on its own like a film, but you can stop and look around whenever you like. Narration is in Turkish.

- **Watch the film:** https://www.youtube.com/watch?v=uGYzxH494DY
- **Open in a browser:** https://akm-8byte.github.io/uyan/

The browser version downloads about 200 MB of data and uses around 2.4 GB of video memory. It needs a computer with a graphics card; on a phone, watch the YouTube version.

## Controls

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

## Running locally

On Windows with Python 3 installed, open `UYAN.bat`. On other systems, run `python3 -m http.server` in this folder and open the address it prints in a browser.

The code structure and production tools are described in [DEVAM.md](DEVAM.md) (Turkish). The production scripts in `tools/` expect Windows, Blender and an `_is/` working folder that is not included in the repository.

## License

The code (`src/`, `tools/`, `index.html`, `uyan.py`, `UYAN.bat`) is released under the [MIT License](LICENSE). The models, music, sound effects and narration in `assets/` are not covered by this license and may not be used without permission. Third-party material is under its own license, listed below.

## Credits

- [three.js](https://threejs.org), MIT (`lib/three/LICENSE`)
- Earth textures: [Solar System Scope](https://www.solarsystemscope.com/textures/), CC BY 4.0; the downscaled and merged version from the three.js examples
- Instrument samples: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), CC0
- Brain surface: FreeSurfer fsaverage6
- Font: VT323, SIL Open Font License
- Narrator voice: generated with VoxCPM2 (AI voice)
- Claude and other AI tools were used in production
