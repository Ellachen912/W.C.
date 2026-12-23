#!/bin/bash
# 自檢：printf 'deer 5 xmas\nbat 1 none\n' | bash chk.sh
cd "$(dirname "$0")"; export OUT="${OUT:-/tmp/v}"; mkdir -p "$OUT"; while read a l f; do [ -z "$a" ] && continue; echo "== $a Lv$l $f"; timeout 200 node c90.mjs $a $l $f chk.js 2>&1 | grep -v "^到動作開始" | cut -c1-420 | head -9; done
