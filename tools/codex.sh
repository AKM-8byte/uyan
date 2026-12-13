#!/bin/bash
# kullanım: codex.sh <klasör> <model> <efor> [istem.md]
cd "/d/Ahmet/AI Özgürlük Alanı/uyan/modeller/$1" || exit 1
codex exec -m $2 -c model_reasoning_effort=$3 -c 'approval_policy="never"' -s workspace-write --skip-git-repo-check -C . -o sonuc.md - < ${4:-istem.md} > codex.log 2>&1
echo "exit $?"; cat sonuc.md; grep -m1 'session id' codex.log; grep -A1 'tokens used' codex.log | tail -2
