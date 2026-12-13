cd "/d/Ahmet/AI Özgürlük Alanı/uyan"; K="D:/Ahmet/AI Özgürlük Alanı/uyan"
"/d/SteamLibrary/steamapps/common/Blender/blender.exe" -b --factory-startup -P tools/blender/sokak_hazirla.py -- "$K/modeller/sokak/sokak.glb" "$K/_is/pisir/sokak_h.glb" 2>&1 | grep -E "^[a-z_]+[0-9]* [0-9]+ |Error"
"/d/SteamLibrary/steamapps/common/Blender/blender.exe" -b --factory-startup -P tools/blender/pisir.py -- "$K/_is/pisir/sokak.json" 2>&1 | grep -E "köşe|bitti|YAZILDI|Error"
cd tools && mv ../assets/models/sokak.glb ../_is/pisir/sokak_ham.glb && node --max-old-space-size=6000 sikistir.mjs ../_is/pisir/sokak_ham.glb ../assets/models/sokak.glb | tail -1; echo '{"gruplar":{},"ust":{},"kose":[]}' > ../assets/models/sokak.json
