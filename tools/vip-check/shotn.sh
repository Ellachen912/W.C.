#!/bin/bash
# 平常實景：bash shotn.sh 動作 等級 節慶 左右轉 高度角 距離 秒,秒… [m|a]
cd "$(dirname "$0")"; export OUT="${OUT:-/tmp/v}"; mkdir -p "$OUT"; rm -f "$OUT"/s_*; node shotn.mjs "$@" && node shotn_.mjs "$1" "$2" "$3" | grep -v 到動作; python3 -I sheet.py
