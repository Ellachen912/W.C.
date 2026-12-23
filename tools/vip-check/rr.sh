#!/bin/bash
# 正式遊戲從走過去、做完到離開：bash rr.sh 名字 節慶 "'組名'" 等級   例：bash rr.sh deer xmas "'yardDeer'" 5
cd "$(dirname "$0")"; export OUT="${OUT:-/tmp/v}"; mkdir -p "$OUT"; (echo "globalThis.GN=[$3];"; cat real.js) > "$OUT/r_$1.js"; timeout 590 node noreview_.mjs x "&nl=all&nllv=$4&dev=1" $2 "$OUT/r_$1.js" 2>&1 | tail -14 | cut -c1-400
