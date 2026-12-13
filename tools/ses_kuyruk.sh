#!/bin/bash
# pişirme bitince sesleri üret (GPU sırası)
cd "/d/Ahmet/AI Özgürlük Alanı/uyan"
while powershell.exe -NoProfile -Command "if(Get-CimInstance Win32_Process -Filter \"name='blender.exe'\" | ? { \$_.CommandLine -like '*pisir.py*' }){exit 1}"; [ $? -eq 1 ]; do sleep 8; done
for d in 1 2 3; do PYTHONUTF8=1 tools/venv-tts/Scripts/python -u tools/ses_uret.py > _is/ses/uret1.log 2>&1 && break; done
