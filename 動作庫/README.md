# Winston City 市長與 Avery 動作庫

**所有做好的市長、Avery 動作都放在這裡（家長 12-18 定）。** 要決定某個地方放哪些動作時，從這裡挑；挑好後再接到遊戲裡那個地方的站點。
規則：`市長與Avery新增動作規則（必讀）.md`（分類、排程、接續動作、新增流程，做之前先讀）。
目錄頁：`index.html`（每個動作一張卡片，點「播放」打開測試頁）。新增動作時：測試頁和原始碼放進這個資料夾，並在 `index.html` 和下表各加一行。**不寫狀態**（做到哪一步不記在這裡）。

| 資料夾 | 內容 | 來源 |
|---|---|---|
| `garden/` | 午後花園 V6：Avery 餵鳥、草裙舞（市長、Avery）、市長揮棒。測試頁 `garden/dist/index.html`，原始碼 `garden/src/garden.js` | 原 `vip-actions` 分支，原版 415086e |
| `pair/` | 花園小劇場：吹泡泡、撿花送市長、噴泉許願、跳格子，五個接續動作。測試頁 `pair/index.html#動作名`，原始碼 `pair/actions.js`（用 `garden/dist` 的貼圖）。裡面的「長椅點心」是舊版，不用 | 原 `vip-actions` 分支 67ecc52 |
| `plaza-paint/` | 畫市民廣場（從畫八大行星新增，家長 12-18）：直的畫架，彩色鉛筆畫廣場尖塔。測試頁 `plaza-paint/index.html`，原始碼 `plaza-paint/actions.js`（用 `meadow/runtime.js`） | Claude 12-18 |
| `bench-sit/` | 長椅坐法（長椅組共用坐法，家長 12-18 17:44 接受）：以後所有長椅都用這個坐法。測試頁 `bench-sit/index.html`（坐長椅、長凳點心），做法和數字 `bench-sit/README.md`。 |
| `meadow/` | 草地音樂會：市長唱歌、Avery 唱歌、畫八大行星、一起看書、長凳點心、草地野餐、木星旅行。測試頁 `meadow/index.html#動作名`，原始碼 `meadow/actions.js`、`meadow/runtime.js` | 原 `vip-meadow-six` 分支 8503b06 |

| 動作 | 秒 | 分類 | 需要場景的東西 | 測試頁 |
|---|---:|---|---|---|
| Avery 餵鳥（Avery 單人） | 12 | 一般 | | garden |
| 草裙舞（市長、Avery） | 12 | 特殊 | | garden |
| 市長揮棒（市長單人，揮兩次再收棒） | 18.4 | 一般 | | garden |
| 吹泡泡（Avery 單人） | 14 | 一般 | | pair#bubbles |
| 撿花送市長 | 9.3（1.5 倍，原版 14） | 一般 | | pair#flower |
| 噴泉許願 | 10.4（1.25 倍，原版 13） | 特殊 | 噴泉 | pair#wish |
| 跳格子 | 8（1.5 倍，原版 12） | 特殊 | | pair#hop |
| 互看笑一下 | 3 | 接續 | | pair#smileEach |
| 微笑點頭 | 3 | 接續 | | pair#nodEach |
| 左右晃一下 | 3.6 | 接續 | | pair#swayEach |
| 拍手一下 | 3 | 接續 | | pair#clapShort |
| 牽起手 | 4 | 接續 | | pair#takeHand |
| 長椅坐法 | 上椅子 1.8 | 長椅組共用坐法 | 長椅 | bench-sit |
| 長凳點心 | 16（1.25 倍，原版 20） | 特殊（長椅組） | 長椅 | meadow#drink（坐法以 bench-sit 為準） |
| 一起看書 | 16 | 特殊 | 長椅 | meadow#read |
| 市長唱歌 | 14 | 特殊（只放音樂廳前） | | meadow#mayor |
| Avery 唱歌 | 14 | 特殊（只放音樂廳前） | | meadow#avery |
| 畫八大行星 | 20.8（1.25 倍，原版 26） | 特殊（只放美術館前） | | meadow#paint |
| 草地野餐 | 46.5 | 待定 | | meadow#picnic |
| 畫市民廣場 | 20.8（1.25 倍，原版 26） | 特殊（只放市民廣場） | | plaza-paint |
| 木星旅行 | 14（1.5 倍，原版 21） | 一般 | | meadow#jupiter |

**速度（家長 12-18）**：另一個 AI 的動作比照遊戲其他動作加快，整段照比例、姿勢和時間點都是原版；遊戲裡在 `city-v1.3/vip_pair.js` 的 `PAIR_SPEED`，這裡的測試頁也照同樣倍數播（`pair/actions.js` 的 `RATE`、`meadow`、`plaza-paint` 的播放倍數）。畫畫家長要稍微慢一點，用 1.25 倍。還沒放進遊戲的（唱歌、一起看書、草地野餐）先照原版速度，放進遊戲時再定。

上表的分類照抄遊戲裡的分類表 `city-v1.3/vip_plan.js` 的 `ACT_POOL`（分類只在那裡改，改了再回來改這張表）。
分類原則見 `docs/市長與Avery新增動作規則（必讀）.md`：特殊＝限制在特殊區塊或需要場景的特殊物件；動作自己帶的道具不算；不適合每個地方都做的（草裙舞、揮棒）算特殊。
測試頁的角色、場景是測試專用，不要直接覆蓋遊戲的共用檔；接進遊戲時照規則文件做。
