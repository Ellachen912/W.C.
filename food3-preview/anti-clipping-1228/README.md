# 2026-12-28 火鍋店防穿模開發紀錄（WIP／不得上線）
基底：`24547c1d91809f9851fab581bf76e253a0feffd1`。保留先前驗收分支、正式 main、角色比例、食物及鍋模型、分鏡、動作種類與原長度。珍奶仍站著一次喝完、跳珍奶舞、收杯；火鍋仍上樓、用餐放大、夾料、兔子丸子滑落、幫撈、吃、喝湯、下樓、出店超開心。走位距離改變，因此總長自然調整至約 136.8 秒；沒有刪減用餐段。
 
## 本次實際載入
- Ellachen912/my-3d main/SKILLS.md（blob 1a30d215234f9a403b1b84fd515dfaf9112cb9da）
- skills/winston-character-anti-clipping/SKILL.md（blob e7f830f4c44047d71d39769aedb1b1cafb008525）
- Three.js Animation、Three.js Debug/Profiler（含 playbook）、Three.js QA/Release（含 visual harness、release checks）、Character Rig 與 Motion and Contact。
- Winston City 必讀.md、docs/市長與Avery新增動作規則（必讀）.md、docs/動作自檢標準.md。根目錄 AGENTS.md 讀取回傳 404，遵守使用者提供的 AGENTS 指示。
 
## 實作
- 主餐桌原中心 x=-.93 移至 x=-.36；移除被叉掉 x=-.25 小桌，保留 x=.15 右桌。因原桌的桌面較大且右桌有椅子，新主桌中心刻意比被移除桌中心左 .11，以保留間距；仍需完整檢查椅子與鄰桌的通道。
- 共用正式野餐坐姿思路：既有固定長度關節、腿向前屈、腰為支點、上下椅分段解算，沒有改變角色骨架或縮短餐具。
- 調整餐具握點的固定長度可達域、餐具姿態、桌上碗／菜盤／兔子丸子盤位置、端碗路徑。餐具定位和食材接觸轉為在共用 pose 分享（shareVips）之後一次更新；其他既有動作仍走原本的更新路徑。
- 另試過椅子後移並縮近的配置，但其產生軀幹／食材與臉的新警示，故沒有保留該試驗。
 
## 驗證（未達四層全數通過）
正式遊戲路徑測試 `real-game.log`：vipFood go/stay/out/free 跑完，演到 136.8 秒，瞬移 0。
一般標準 `standard-hotpot.log`、`standard-boba.log`：各 0 不過、2 人工提示（原有小跑與面向），手長差 0。 
擴充三種取樣：30 Hz 4099 影格、60 Hz 8204 影格、15 Hz + 一次 5 倍長影格 2044 影格。每次含完成後約 3 秒恢復。腳本以實際渲染網格取樣及可見性檢查，使用桌面圓柱/椅墊 OBB/頭部球形/碗的開口內部代理，警示深度閾值 .004（遊戲世界單位）。這是逐格幾何風險指標，不是完整逐三角形碰撞或連續 swept collision 保證。
 
| 30 Hz 風險指標（人別-影格相加） | 舊版 | 本版 |
| --- | ---: | ---: |
| 軀幹與桌 | 3190 | 0 |
| 市長主要取物手臂與桌 | 1259 | 209 |
| Avery 主要取物手臂與桌 | 1516 | 129 |
| 碗與臉 | 918 | 37 |
| 筷子、湯匙握點偏離掌心 | 50 | 0 |
| 兔子丸子與臉 | 156 | 0 |
 
上述改善不是完整通過。尚餘：手掌進自己的碗 244 人別影格；撈鍋／傳送／吃入口的餐具尖端與計畫接觸點不符 482 人別影格（最大 .13768，約 71.817 秒），端碗雙手接觸與臉仍有誤差；入座一個影格的鞋／小腿與座面、離座 15 人別影格腿與桌有警示。三個取樣率均未全部通過。下一步：從實際肩關節可達域重新設計共用盤的有效交接位置，轉移時必須實際握住/支撐；重新量測臀部、大腿接觸與離席掃掠，不可用拉長或瞬移補償。
 
截圖 104 張（含被牆遮擋的背面及部分側面），截圖節錄 `qa-contact-sheet.jpg`，使用相同真實測試場景渲染。背面被室內實牆遮蔽，未完成有效背面全程確認；未完成逐幀裙子、鄰桌座椅與樓梯腳底/支撐、手握物完整接觸以及 swept collision 檢測。沒有實機 iPhone/iPad 或 Safari 的連續錄影驗證，不能宣稱閃圖已根治。
 
## 重跑
先按原 repo 流程執行 `node tools/review-build.mjs`。環境須有 Python playwright、Chromium 與 three@0.160.0。設定 `THREE_DIR` 為 Three.js 套件資料夾（含 build/three.module.js），可選 `CHROMIUM` 指定執行檔；`WC_ROOT` 可指定 repo 根目錄。執行 `FPS=30 QAOUT=out.json python tools/vip-check/hotpot_contact.py`；以 FPS=60 及 FPS=15 LONGFRAME=1 重跑。保留完整 JSON（含取樣支持資訊），勿把未檢項目視為通過。
