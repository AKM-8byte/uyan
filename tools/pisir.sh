#!/bin/bash
# pisir.sh ad : _is/pisir/ad.json -> assets/models/ad.glb + ışık haritaları
cd "$(dirname "$0")/.."; B="/d/SteamLibrary/steamapps/common/Blender/blender.exe"; K="$(pwd -W 2>/dev/null || pwd)"
"$B" -b --factory-startup -P tools/blender/pisir.py -- "$K/_is/pisir/$1.json" 2>&1 | grep -E "FOTO|piş|bitti|köşe|YAZILDI|Error|error|line "
"$B" -b --factory-startup -P tools/blender/temizle.py -- $(for f in assets/models/$1_*.npy; do echo "$f"; done) 2>&1 | grep -E "temiz|oran|Error|line "
tools/venv/Scripts/python tools/isik_isle.py assets/models/$1.glb; ls -la assets/models | grep " $1"
