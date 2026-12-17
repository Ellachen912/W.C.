# Winston City 人物動作庫
後續項目均推 GitHub。這個分支只供測試和交接，正式遊戲另行整合。
## 午後花園 V6
原版 415086e2ee9a2c608eb4ebb52ef645f5db1cf0ba。餵鳥、兩人各自草裙舞、市長揮棒在 garden/src/garden.js。以靜態網站開啟 garden/dist/index.html。
在 vip-actions 內使用 npm install --no-save three@0.160.0 esbuild@0.28.2 後執行
```sh
npx esbuild garden/src/garden.js --bundle --format=esm --minify --outfile=garden/dist/play.js
```
角色模組為測試專用，請勿直接覆蓋正式遊戲的共用檔。