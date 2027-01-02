# Winston City 開發紀錄
## 2026-12-05 畫面閃爍與招牌追修（本地分支，尚未發布）
- `city-v1.3/s2_other.js`：兩側廂房保留原始龍柱模型，關閉會在中央通道生成錯位白色複製段的 `dragonFill()`；正殿原有雕龍柱補段保留。
- `city-v1.3/s2_music.js`：加大「音樂廳」字樣，讓牌面微向上傾並外移，另加 polygon offset，避免貼面重疊和遠近視角下文字被壓扁／閃爍。只改視覺段落，音樂播放與音效程式未改。
- `city-v1.3/s2_icecream.js`、`s2_other.js`：針對冰淇淋店與文具店的招牌面板前移並加 polygon offset，降低招牌面與背板爭深度。
- `city-v1.3/mayor.js`、`s2_bakery.js`：市長家窗戶的玻璃／窗框前移分層；麵包店拱窗玻璃、窗框與百葉層拉開深度，減少近共面閃爍。
- `city-v1.3/s2_pier.js`：渡輪出港與回港的路線端點改成與船頭方向一致，轉向以角度平滑過渡；汽笛與其他音效程式未修改。
- `city-v1.3/dino-attractions.js`：小火車車廂角度用連續角度插值跟隨軌道，降低車頭在彎道甩動感。
- `city-v1.3/index.html`、`buildings.js`、`dinosaur-park.js`：更新受影響模組快取版號。
- 目前尚未完成瀏覽器與 iPad 實機驗收；此分支未推送、未切換正式入口。

## 2026-11-26
- Phase 5 Touch：建築知識、探索紀錄、右前方跟隨鏡頭、縮放、單指旋轉及長按平移。整合狀態待原始碼核對。
- Phase 6 Walkfix：兩位主角平滑跟隨修正，手機實測待確認。
- 獨立頁 mayor-motion-v4.html、Avery-motion-v1.html：站立、走路、揮手、原地慶祝；原版、微笑、大笑。
- courtyard-preview-v1.html：戶外座椅與散步；使用者截圖確認可渲染。
- courtyard-preview-v2.html：花瓣、涼亭白色雙人椅、10 秒休息及水池環行；已提交 GitHub（98914430e015dcf542e6273c536527a20c5ddc8b），待實測。
- 不將獨立測試或 ZIP 誤記為正式發布。
## 2026-11-27（V1.3 整合候選版，資料夾 city-v1.3/）
以 WinstonCity_phase6_walkfix.zip 為底，整合以下項目（程式修改）：
- mayor.js：九重葛與噴水旁花圃改成五瓣花＋花心（取自 courtyard-preview-v2）；Lv5 左側涼亭內加白色羅馬風雙人石椅（座面頂 0.315）。Phase 6 門前原本沒有椅子，不需移除（兩張木椅只存在於 courtyard V1 測試頁）。Lv5 狗的繞圈半徑 1.12→1.0，讓出步道；有人靠近 0.42 以內時狗停下讓路。
- vip_mayor.js、vip_avery.js：坐下／平滑起身（0.9 秒 smoothstep，完全站起才移動）；原地開心慶祝（取自 mayor-motion-v4、Avery-motion-v1，腳不離地）。未加入跑、跳、驚訝。
- life.js：戶外休息流程。市長家 Lv5：沿真實人行道（最短路）走到門口 → 並排進涼亭坐石椅 → 兩人坐定後 10 秒 → 起身 → 繞噴水池約一圈（Avery 平滑跟隨）→ 從右前方路口接回城市道路。市政廳 Lv2／3／5：坐廣場長椅 10 秒 → 廣場走一段（Lv5 走噴水池前弧，後方離柱廊台階太近不走）→ 接回道路。不進室內。約每 100～160 秒一次。蓋好／升級時兩人原地慶祝（ui.js 送出 wc-cheer 事件）。
- people.js：換成 GitHub residents-professions-v7（69b6a8f）的服裝，新增太空人、船長、列車長、畫家、農夫、牧場主人、老師；依家長 11-27 指示，斗笠不再是一般居民配件（只有農夫工作服戴）。對應：天文台太空人、碼頭船長、火車站列車長、美術館畫家、菜園／果園／茶園農夫、牧場牧場主人、學校 Lv2 起多一位老師。texts.js、zy.js 加入新職業的話與注音。
- index.html：life 取得建築群組（lotGroup）；測試用 window.__T、__game.scene 等除錯掛勾。

測試（Chrome 無頭瀏覽器＋SwiftShader，非實機）：
- 城市載入無 JS 錯誤；新職業居民有出現。
- 以射線障礙圖檢查所有路線（市長家 Lv5、市政廳 Lv2／5）：無柱子、花圃、水池、樹、台階碰撞（僅涼亭地板 0.11 的上台階）。
- 加速模擬完整流程（市長家、市政廳 Lv2、Lv5）：走到門口 → 坐下 → 10 秒 → 起身 → 散步 → 接回道路全部完成；兩人最近距離 ≥ 0.24（碰撞約 0.15）。截圖確認坐姿高度正確。
未測：iPhone／iPad 實機觸控與效能、舊存檔與備份匯入、鏡頭跟隨細節、Lv3 市政廳路線模擬。

## 2026-11-27 12:30（運動中心接進 city-v1.3/、跟隨鏡頭）
- 新增 s3_gym.js（運動中心，2 格，GYM_LV／GYM_TOP，座標同天文台：兩格中間為原點、x 沿兩格、正門朝 +z）。
  - Lv1：左格運動公園（架高 0.3 的石材基座＋階梯、8 水道泳池、獨立跳水池、三層跳水塔、1 米／3 米彈跳板、玻璃欄杆；兩面網球場、擋風布、裁判椅、LED 燈桿；可愛的圓樹）；右格草地。
  - Lv2：右格木星棒球場，用家長給的 Winston_City_Park_Civic_Edition_26.blend（01～06、08、09 圖層）匯出 models/ballpark.glb（約 2.5 萬面、1.7MB，蓋了才載入）。英文字物件拿掉，中文貼回原位置。正門朝前、縮 0.9 倍放進格子。
  - 和 winston-city-park／winston-island-park（另一條線的展示頁）分開，那兩個沒有動。
- data.js：gym 改 size:2、maxLv:2、cost C(5,2)、stage:2（拿掉 soon）。佔 2 格找鄰格時，先找左右相鄰（不同欄）的格子，正面才會朝前。
- index.html：S1B／S1TOP 加 gym；FOLLOW_ELEVATION 25 度 → 8 度（家長 11-27 12:23：小人物鏡頭接近平視）。
- life.js 市長介紹、explore.js 探索（教練：運動前要暖身）加運動中心；zy.js 用 addzy 只新增注音。
- thumbs/gym.png。
- 測試（無頭瀏覽器＋SwiftShader，非實機）：遊戲載入無錯誤；測試模式在 HEX-029＋030 蓋 Lv1、Lv2 截圖正常、在六角格內。未測：iPad 實機、跟隨鏡頭實際手感。

## 2026-11-27 13:00（運動中心修改、對話框、膚色；家長 12:29～12:59）
- 棒球場正門改朝運動公園那一格（BP.face='side'，原尺寸），步道穿過兩格中間的路接到正門；跳水池前面加矮的救生員椅；gym 升 Lv2 改 4 顆（cost [0,5,4]）。
- 新增 trees.js（共用的樹）：社區公園 low_poly_tree_set 四種（p04、p06、p12、p13）＋Blender 檔的城市樹（city），可改顏色（pink、lime、deep）。家長 12:39：以後種樹從這幾種挑、不要整排同一種（規則記在專案《樹木規則（設定）》）。
- 優化（家長 12:42）：s3_gym.js 自己的 rbox／sphere 改省面版；棒球場 LED 小燈改四邊形。Lv1 約 13.4 萬 → 1.4 萬個三角形，Lv2 約 14.4 萬 → 3.5 萬；ballpark.glb 1.7MB → 1.4MB。
- 閃圖（家長 12:48 錄影）：球場地面幾層原本只差 0.5～1 毫米 → 匯出時離地高度放大 8 倍（順序不變）；屋頂接縫、白線等用 polygonOffset（userData.keep，不被合併）；泳池水面、網球場、草地墊高。
- 對話框（家長 12:48）：.talk 加 width:max-content（跟隨時不再擠成一直條）；life.js 把對話框夾在畫面內、不蓋到左上城市名牌，位置平滑跟隨、取整數像素（不晃）。
- 膚色（家長 12:52、12:54）：people.js 膚色清單拿掉 #ffd9c0（太白），改成 #f2c4a2、#e8b48e（新）、#d9a27c；固定用 #ffd9c0 的阿姨、小孩、小女孩、奶奶改 #f2c4a2；vip_avery.js Avery 膚色 #ffdcc6 → #f2c4a2。
- 測試：無頭瀏覽器（非實機）。遊戲載入無錯誤、運動中心 Lv1／Lv2、手機大小畫面點小人物對話框正常。
- 11-27 15:30 海生館整合（家長在 Artifact 確認後上傳）：新增 aq_fix.js（stripAquariumGround 移除 City soil/sidewalk/sports zone、aquariumPad 石板地、aquariumLift 墊高、中文招牌、whaleSpout 鯨魚噴水：每 7 秒噴 1.8 秒、高約 0.3）；s2_aquarium.js 接上；models/aquarium-animated.glb 換成瘦身版（工具 aq_slim.py：拿掉地台與英文字、正面材質頂點沿法線外推 1.5mm 修 z-fighting、珊瑚減面、頂點色合併材質，約 34 個 draw call、3.65 萬三角形）。data.js：aquarium cost [0,7]、stage 2；reqList 支援 hallLv，海生館與運動中心 hallLv:4。

## 2026-12-01（建造小圖、建造樹第四階段）
- 用正式城市的 lotIcon（跟 11-30 同一套：只拍那一塊地、裁到內容、400×400 透明底）重拍所有建築，和 thumbs/ 比對。舊圖還沒換的：派出所、消防站（11-28 換新模型）、菜園（11-28 加木柵）、便利商店（11-29 木星超商招牌），四張已換。警察總部、消防總局、海生館、動物園、恐龍博物館、珍珠奶茶店、書店與現在的模型一致。
- ui.js：小圖網址加 ?v=THUMB_V（1201），iPad 才會重新下載；index.html 引用 ui.js?v=lv4gate1。
- ui.js 建造樹：hallLv:4（海生館、運動中心、恐龍博物館、天文台、消防總局、警察總部）分成第三組，放最右邊，前面隔「市政廳 Lv4 開放」（比照 Lv3）。原本恐龍博物館沒有 stage:2，被排在第一階段。
- 12-01 家長：動物園也要市政廳 Lv4（data.js zoo 加 hallLv:4），移到第三組。
- 測試：無頭瀏覽器 1180×820（非實機）。

## 2026-12-03（百貨飯店）
- 家長給 Jupiter-Osaka.zip，說「商業的老街改成百貨公司和飯店，模型用這個」。解讀：一棟、整格（模型是一整個六角底、一座樓，兩塊招牌 JUPITER / JUPITER HOTEL），不是兩棟。
- data.js：street（老街、soon）→ mall（百貨飯店，biz，maxLv 1，cost [0,7]，req 住宅＋便利商店，沿用老街的條件）；ui.js MENU 商業與生活改 mall。
- s2_mall.js：用 kit() 載入 models/mall/jupiter-mall.glb（17.7k 面、31 種材質、無貼圖），模型本來就是城市尺寸（六角底 R=4.2、高約 5.8），不縮放、保留匯出原點；MALL_TOP=[0,6.0]。index.html：S1B/S1TOP 加 mall、flyTo 看樓時目標高度 2.4、dev 測試掛鉤加 lotIcon/readyLotIcon（拍小圖用）。
- thumbs/mall.png：用正式城市 lotIcon(1000) 拍，裁到內容、最長邊 344、放進 400×400 透明底；THUMB_V 1215、ui.js?v=mall1。
- texts.js 加 mall 三句、zy.js 新增 10 筆（舊的 1120 筆沒變）。
- 商業區只有 4 格（HEX-023、032、033、034），要蓋市場、銀行、廟、書店、百貨飯店共 5 棟，一定有一棟蓋不下（老街時期也是這樣）。
- 還沒做：居民進出百貨飯店的路線（人物進建築 B 包）、探索（職業）內容、visit.js 的拜訪清單。
- 測試：無頭瀏覽器 1300×975（建築截圖）、1180×820（建造樹），非實機。
- 12-03 家長：048 改其他區（data.js GRID 第 5 列第 8 欄 trans→other）。其他區診所、便利商店、文具店、公園（2 個半格）共 5 個半格，現在有 6 個可用（不含 042）；交通區 049＋050 剛好給機場。無頭瀏覽器看過 048 上下兩半可蓋診所、便利商店。
- 12-03 家長：022 改商業區（data.js GRID 第 3 列第 2 欄 none→biz）。商業區 5 格＝023、022、032、033、034；無頭瀏覽器看過百貨飯店蓋在 022 正常。
- 12-03 家長：建造小圖不要用商標（12-02 shop-logos 把十張店家小圖換成圓形商標）。十張都用正式城市 lotIcon(1000) 重拍成建築，最長邊 344、400×400 透明底，和其他建築一致；THUMB_V 1216。

## 2026-12-03（搬家／互換）
- 家長先要「拆除重蓋、返還木星」，後來改成「可以移動」；沒空地時改成跟別棟對調。免費、不用密碼。
- data.js 新增 movable／emptyTargets／swapPlan／swapTargets／applyBoard。搬到空地不看前置條件和數量上限（已經蓋好了），只看分區、專用格、空位；佔 2 格的建築用 canPlace 的配對／相鄰規則。互換：半格↔半格只換那兩個半格；整格↔半格或整格↔整格＝整塊格子的內容對調（A 還是 A、B 還是 B）；兩格↔兩格；有 2 格建築在場時不跟別的大小換。
- ui.js：卡片「搬家」按鈕（沒地方搬時灰掉並說原因）、搬家模式（空地和可換的建築亮起、可換的建築每 1.6 秒彈一下、下面「不搬了」）、互換確認視窗（把 ○○ 和 ×× 對調位置？，有注音）。index.html：tapBuilding／tapPlot 先問 UI.moveTap／moveTapPlot；加 .mvrow 等樣式；dev 掛鉤多給 UI、tapBuilding、tapPlot、flyTo。zy.js 新增 11 筆（舊的沒變）。
- 測試（無頭瀏覽器 1180×820，非實機）：夜市↔麵包店＋漢堡（整格換兩個半格）、半格店搬到空半格、恐龍博物館↔動物園、不要／取消不改存檔、市政廳沒有按鈕。
- 還沒做：實機（iPad）觸控；搬家時居民的路線有沒有立刻更新沒細看；測試模式（TM）不能搬家。

- 12-03 機場（分支 `airport`，尚未上傳）：`data.js` airport 改 `maxLv:1,cost:[0,7],hallLv:5`、拿掉 `soon`；`PAIR` 加 049↔050、`TILE_ONLY` 加 049、050 只能蓋機場（所以搬家不能搬）；`s2_airport.js` 新增（座標同天文台：兩格中間為原點，後面是航站樓、塔台、機庫，前面是跑道）；`index.html` 接 `AIRPORT_LV/TOP`、flyTo 鏡頭；`ui.js` 建造樹加第 4 組（`hallLv>=5`）、`THUMB_V` 1217；`texts.js`、`zy.js`（3 句＋「市政廳 Lv5 開放」）。限制：兩格中間的馬路穿過跑道，居民和車子會從跑道上走過去（同天文台中間的路）。

- 12-03 12:37 機場改版（分支 `airport`）：`s2_airport.js` 重寫成雙跑道＋入口朝後面；`life.js` 加 `syncAirportStreets`（蓋了機場就取消 049、050 的 0、3、4、5 邊的車道和人行道，含中間那條；測試：30 秒內沒有人走進機場）；飛機、車輛拿掉，交接清單在 `AIRPORT_SLOTS`。副作用：碼頭（051）的人行道原本接到 049 的南邊，現在 049 南邊沒有人行道了，碼頭那一圈的居民走不到城市。
- 12-03 百貨飯店路線 visits/mall.js（5 組：shoppers/uniforms/guests/mayorShop/windowLook）；百貨門 x≈-.75、飯店門 x≈1.75，路線繞過花圃與短柱；audit 無撞牆；visit.js 的 FREE/ADULT/KID/NIGHT_OK 加 mall；import 加 ?v=mall1。

- 12-03 碼頭人行道繞過機場：life.js buildWalks 多算 4 個備用點（city→W1→P34→N0→N1→碼頭），蓋機場時由 syncAirportStreets 接上並顯示淺色窄路；車子卡在被拿掉的路口時挪走。BFS 確認碼頭走得到城市。

- 12-03 機場用零件包重做：18 件從 13.6MB 瘦成 models/airport/airport-kit.glb（2.3MB；z 軸朝上→y 軸朝上、底中心歸零、減面、材質不透明、座標量化）；s2_airport.js 的 K(name,x,z,f,rot) 取零件；飛機/地勤車座標寫在 placeFleet；flyer() 做降落→起飛循環。蓋機場時走在被拿掉人行道上的人會被挪走。授權：models/airport/授權.txt。

- 12-04 動物園定稿接進遊戲（分支 `zoo-final`）：家長給 `Winston-City-Zoo-Final.zip`（另一個 AI 做的）。`zoo-test/` 整包換成 zip 的 `source/zoo-test/`（site／motion／zoo 更新，新增 animal-care、animal-color、browsing-neck、giraffe-coat、habitat-layout、keeper*、ostrich-neck；動物 glb 和以前完全一樣，授權 `models/LICENSE.txt` 沒動）。`city-v1.3/people.js` 不能整個換（zip 是舊版，會弄丟 12-02 的 `st.up` 抬頭看恐龍）→ 只套用飼育員的差異（UNI、wear、衣服襯衫、`spawnDoll` 多 `skinColor/hairColor`、`pushCart`），並新增 `keeper-hat.js`。lib.js、perf.js 和 zip 一樣沒動。`index.html` 的 buildZoo 快取版本 `?v=2`。`texts.js` zoo 介紹＋城市小知識＋飼育員一句話，`zy.js` 3 筆注音，`thumbs/zoo.png` 重拍。飼育員是園區裡的固定角色（不是會跑出去的居民）。

- 12-04 飼育員當居民（分支 `keeper-resident`，從 main ff59c23 開）：`life.js` ROLES 加 `zoo:['飼育員']`、kind 清單加飼育員；`visit.js` WORK 飼育員→zoo、FREE 飼育員→market／park／icecream／aquarium／dino／mall；`visits/zoo.js` 新增 `work` 群組（inside:true，從大門 [0,3.4] 走進 [0,1.95] 淡出，50~90 秒）；`zoo-test/keeper.js` 加 `setDuty(on)`（下班時隱藏園區裡的飼育員、推車、水壺、水珠）；`index.html` 動物園動畫：城市裡有這位居民時，他在門內（phase 'inside'）才算上班，上班那一刻園區裡的飼育員從頭開始一輪（`update(time,duty.t)`）；城市裡沒有這位居民（人數上限 24 不夠）就一直在園區。audit 檢查大門路線沒穿牆。限制：模擬很慢的環境只驗到「走到門→inside→園區飼育員 duty=true、出來→duty=false」，沒看到園區內完整工作一輪。

## 2026-12-05 正式版移植：主角外觀與牽手同行
- 正式版 `main` 的市長與 Avery 頭部加入共用圓方下臉輪廓；市長棒球帽固定卡其色並調整帽簷角度；Avery 兔耳髮箍環帶調細。
- `life.js`、`vip_common.js`：加入 Avery 配合步速與市長牽手同行、轉彎重新靠攏及牽手姿勢控制；網址 `?handwalk=1` 可預覽。
- 保留 main 原有居民、造訪與雙人活動程式。尚未完成 iPhone／iPad 實機驗收。

- 後續修正：檢查移植差異時修正 `life.js` 牽手整合處兩個括號／宣告語法問題，並讓牽手時 Avery 的步伐相位跟隨實際同行距離。

## 2027-01-02（階段15-6 天文館夜宿，分支 planetarium-0102，還沒上傳）
- 新增 `vip_planetarium.js`；星象館正面換成會滑開的玻璃門（`shopEntrance`，kind `stars`）；右格一棵樹從 CB-.6,-2.75 移到 CB+2.2,-2.3（原本樹冠插進星象館）。
- 引擎 `vip_xmas_acts.js` 多一個 `late` 掛鉤（頭的方向，躺下用）。
- 只用電腦的無頭瀏覽器看過，iPad 實機沒測；節慶布置沒看。
- 01-02 下午（分支 planetarium-0102b，接在 main d889a7a 之後）：室內改霧面絨布牆、暖黑地毯、散布星星（拿掉星座）；八大行星換新貼圖（`tools/astro/make_textures.py` 產生到 `models/astro/`），加地球雲層與月亮、木星四顆衛星；睡袋改成摺好放木架。走路改自然速度 .25。夜宿結束會呼叫 `__wcAfterStayover`（行星換班在 planet-swap-0102）。木星「好大」與夜宿劇情等家長選提議。
- 01-02 下午：木星改成降下來抱不住；夜宿改成手影（兔子、大鳥）→ 流星許願 → 數行星睡著，拿掉木星掉下來。影子畫在 `shadows()` 的畫布上，行星亮暗是 `glowOf()`。
- 01-02 下午：天文館夜宿接進實景驗收系統（`review.html#planet`）。`review.js` 加時間軸：可拖的拉桿、±5 秒、段落按鈕、收起按鈕。只支援 `vip_xmas_acts.js` 那一套分鏡動作；段落名稱寫在動作檔 `def.sections:[[秒,名稱],…]`，沒寫就只有拉桿。停著等點的地方，驗收時 3 秒後自己繼續。`tools/review-build.mjs` 會把 review.js 接進打包版（開機畫面在 `tools/review-boot.html`），正式 `index.html` 不用改。`review*.{html,js}`、`astro-check.html` 只放驗收分支。
- 01-02 下午（家長驗收後）：行星的線改垂直（軌道伸小橫桿）；手影時市長改笑臉；驗收頁拿掉近／中／遠／看市長／看 Avery／兩人，停住時要真的點睡袋才繼續。
- 01-02 下午（第三版分鏡，家長 14:49 同意）：木星改成點了才一起推，盪出去又盪回來；點露營燈才玩手影（兔子、大鳥、兔子騎大鳥，24 秒＋收尾）；拿掉流星許願、揮手、蓋被子；新表情「哈欠小／哈欠大」（`vip_expressions.js`，閉眼類用 `CALM`）；躺下聊天（行星泡泡）、數八大行星（光圈＋大數字）、一起睡、鏡頭繞過八顆行星。三個停下來等點的地方：`holds:[HJ,H0,HL]`，`nightTap` 依 `goN` 判斷，小卡文字在 `go_wait.js` 的 jupiter／sleep／lamp（暫時的字，家長要再討論）。
- 01-02 17:02 家長：推木星不用點，自動接著演，也沒有小卡。要點的只剩睡袋、露營燈（`holds:[H0,HL]`）；小卡改成晚上安靜溫柔的語氣：「夜深了，我們來鋪睡袋吧。」「燈光暖暖的，來比手影吧。」（文字待家長確認）。
- 01-02 晚上（家長）：水星往上掛、線縮短，並讓線在畫面上保持垂直；木星的月亮拿掉，只有地球有月亮；水星改成微微彎腰看。驗收頁標題下面加版本時間。
- 01-02 晚上（家長 20:32～20:38，第四版）：①進館前外面先全暗、路燈亮，關圓頂後才天亮、再開門（`skyK`；夜色是一層深藍 `nightVeil`，用模板緩衝避開室內＝1、兩個人＝2，`index.html` 的 renderer 要 `stencil:true`）②門口看進去換成室內實景（`models/astro/door.jpg`，`visit-doors.js` 的 stars）③室內、地面調亮④推木星站遠一點⑤土星轉圈鏡頭跟著轉⑥睡袋用手從底下托⑦所有行星的線在畫面上都垂直⑧睡前順序：手影→躺下數行星→聊天→躺著打哈欠→一起睡→帶過行星⑨數行星改「星光連線」（`trail()`）⑩聊天用 12-23 家長選的「胖胖圓」對話框，新增 `say-saturn`、`say-uranus`、`say-earth`。圓頂星星改成光點 `DOME_STARS`。
- 01-02 22:53（家長：其他都很完美）：牆改成一整片，直條紋往上慢慢變淡接到圓頂、亮度回到舊版（地面維持新版）；數行星的線改成流星，劃到行星就消失。拉時間軸跳段時，躺著的姿勢偶爾會卡住，家長說正常播放沒問題就好，不用改。
- 01-02 23:04（家長：小朋友平常用 iPad 玩，鏡頭太近）：`act_view.js` 加 `WIDE_BACK=.18`／`roomy(cam)`，寬螢幕做動作時鏡頭一起退 18%，手機直拿不變；遊戲跟隨鏡頭、動作自帶鏡頭、驗收頁都讀同一個數字。23:05 牆改深，幾乎看不到條紋和分段。
