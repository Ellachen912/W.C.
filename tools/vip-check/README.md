# 動作自檢工具（12-23）
**驗收頁 `review.html` 還沒放進 `main`：要在有這一頁的分支跑（現在是 `avery-blocks-1222`，或從它開的分支），也可以用 `R=那個分支的資料夾` 指定。**

開真的遊戲頁來檢查，放哪裡都能跑。第一次先在這個資料夾 `npm i`（裝 three）；要有 playwright、python3 的 opencv。
結果放在 `/tmp/v`（用 `OUT=` 改）。專案放別的地方用 `R=` 指定。

| 指令 | 做什麼 |
|---|---|
| `python3 std.py deer/5/xmas swing/4/none …` | **先跑這個**：照《動作自檢標準》判斷過不過（❌ 要修、👀 看照片）。`ALL=1` 連通過的也列出來；`NM=` 指定 three 的資料夾 |
| `printf 'deer 5 xmas\nbat 1 none\n' \| bash chk.sh` | 從頭到尾每 1/30 秒量一次：身體／頭／手有沒有一格跳太遠、走太快、低頭太多、兩人頭的距離、符號時間 |
| `bash shot.sh 動作 等級 節慶 左右轉 高度角 距離 秒,秒` | 聖誕動作的實景照片（拼成 `sheet.jpg`） |
| `bash shotn.sh 動作 等級 節慶 左右轉 高度角 距離 秒,秒 [m或a]` | 其他動作的實景照片；最後寫 m 只看市長、a 只看 Avery |
| `bash act.sh 動作 左右轉 高度角 距離 both 秒,秒` | 測試頁照片；符號寫 `sym-代號` |
| `bash rr.sh 名字 節慶 "'組名'" 等級` | 正式遊戲：從走過去、做完到離開跑一遍，看瞬移 |
| `node c90.mjs 動作 等級 節慶 float.js` | 量腳、屁股離地面或椅面多高（懸空、陷進去） |
| `node c90.mjs 動作 等級 節慶 map.js` | 聖誕動作：站位附近的地面高度圖（`.`＝空地），範圍改檔案裡的數字 |
| `node c90.mjs 動作 等級 節慶 use.js` | 每種符號在第幾秒出現 |
| `node page.mjs` | 開 `links.html`、`symbols.html` 看有沒有錯誤 |

動作代號、等級、節慶看 `city-v1.3/review-list.js`。照片只給自己檢查，不要放進對話給家長。


換底模、改共用程式以後：
- `OLD=舊版資料夾/ python3 cmpall.py`：全部動作新舊比對，只列有問題的（結果存 `/tmp/cmp`，重跑要先刪 `*_new.*`）。
- `node c90.mjs 動作 等級 節慶 share.js`：頭和身體自動分配後，手、腳有沒有跑掉。
- `PRE='globalThis.JT=[開始,結束];' node c90.mjs … turn.js`（頭轉多少）、`touch.js`（兩人手掌多近）、`jump.js`（手一格跳多遠）。
- `PRE='globalThis.__noShare=1;'`：關掉自動分配來比較。
