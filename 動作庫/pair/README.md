# 花園小劇場
以儲存庫根目錄為靜態網站根目錄，開啟 vip-actions/pair/index.html。保留相鄰的 garden 目錄。動作原始碼在 actions.js 的 frame，時間以秒計，角色和 IK 來自午後花園 V6，並未改寫遊戲排程。預覽結束停在最後一幀，按重播重新看。
一般動作 bubbles 14 秒（12-19 改成 Avery 單人，拿掉市長伸手碰泡泡）、bench 16 秒、wish 10.4 秒、flower 9.3 秒、hop 8 秒（12-19 起動作就是加速後的速度，不留原版；程式時間點乘 `RATE` 播）。餵鳥沿用 garden，不重做。
接續動作 smileEach 3 秒、nodEach 3 秒、swayEach 3.6 秒、clapShort 3 秒、takeHand 4 秒。牽手結束維持牽手姿勢，方便正式版接 handWalk。
用網址片段選取，例如 index.html#flower 。預覽用的長椅、噴泉和地面座標需在正式版改用各建築定位點。整合時讀 docs 的市長與 Avery 新增動作規則，保留現有機率設定，不直接合併預覽頁到遊戲。
在 vip-actions 目錄依上一層 README 安裝套件並執行 npx esbuild pair/actions.js --bundle --format=esm --minify --outfile=pair/pair.js
