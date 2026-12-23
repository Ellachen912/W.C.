# 小狗一組的檢查工具（12-24 從原本的對話存出來）

**先改路徑**：程式裡寫死了 `/home/claude/ellachen912/w.c._/`（這個 repo）和 `/home/claude/t/`（這個資料夾）。
請把這個資料夾複製到 `/home/claude/t/`，或把路徑換成自己的。
還要：Python 的 `playwright`、`/usr/bin/google-chrome`、three 0.160.0（`npm pack three@0.160.0` 解開成 `/home/claude/t/package/`）。

| 工具 | 做什麼 | 用法 |
|---|---|---|
| `play.py` | 只演一組，把指定秒數排成一張圖 | `python3 play.py dogSnack day 4 f "[8.2,9.7]" 2 700 480 dog 輸出.jpg 13` |
| `au.sh` | 整組檢查碰撞、手有沒有碰到 | `bash au.sh dogSnack day 4` |
| `sp.py` | 走路速度，`!!`＝太快 | `python3 sp.py dogSnack day 4 v.js` |
| `game.py` | 真的遊戲裡演（驗收看這個） | `CL=1 U='&clean=1' W=390 HH=330 NW=1 ST=100 python3 game.py dogSnack none 4 "[8.2,9.7]" g 3` |

- `play.py`、`au.sh`、`sp.py` 的節慶寫 `day`、`xmas`、`cny`、`yuan`；`game.py` 寫 `none`、`xmas`、`cny`、`lantern`。
- `play.html` 裡的 `importmap` 要和 `index.html` 的版本號一樣。
- `game.py` 不是小狗的動作加 `NOSHOW=1`，會照時間拍照，不等小狗。
