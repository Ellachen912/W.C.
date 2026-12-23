#!/bin/bash
# 測試頁：bash act.sh 動作 左右轉 高度角 距離 m|a|both 秒,秒…（符號寫 sym-代號）
cd "$(dirname "$0")"; export OUT="${OUT:-/tmp/v}"; mkdir -p "$OUT"; rm -f "$OUT"/s_*; node act.mjs "$@"; python3 -I sheet.py
