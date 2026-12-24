#!/bin/bash
# 在真的模型上直接擺姿勢拍照（乾淨背景）：bash stage.sh 姿勢.json 前綴   照片在 ${OUT:-/tmp/sh}/前綴_名稱.jpg
# 姿勢：[{"k":"m 或 a","n":"名稱","head":[低頭,左右,歪],"body":[前傾,左右,歪],"hands":[左,右],"pole":[..],"az":鏡頭角度,"z":2.2,"dy":0.52}]，角度用弧度；手寫 [左右,高,前] 或 "mouth"
# 別的衣服：ACT="snowball 1 xmas" TT=4（平常是 paint 1 none）；比舊版：R=舊版資料夾/
cd "$(dirname "$0")"; export OUT="${OUT:-/tmp/sh}"; mkdir -p "$OUT"
python3 - "$1" "${TT:-48.6}" <<'P'
import sys
open('/tmp/stage_run.js','w').write(open('stage.js').read().replace('__CFG',open(sys.argv[1]).read(),1))
s=open('c90.mjs').read(); s=s.replace("const t0=","await p.addInitScript(()=>{globalThis.__TT=%s;let q=7;Math.random=()=>(q=(q*16807)%%2147483647)/2147483647});const t0="%sys.argv[2],1); open('c90_.mjs','w').write(s)
P
node c90_.mjs ${ACT:-paint 1 none} /tmp/stage_run.js > /tmp/stage.out 2>&1; rm -f c90_.mjs
python3 - "$2" <<'P'
import json,base64,sys,os
t=open('/tmp/stage.out').read(); i=t.find('JSON{')
if i<0: print(t[-1200:]); raise SystemExit(1)
d=json.loads(t[i+4:].splitlines()[0]); print('\n'.join(d['info']))
for k,v in d['img'].items(): open(f"{os.environ['OUT']}/{sys.argv[1]}_{k}.jpg",'wb').write(base64.b64decode(v.split(',')[1]))
P
