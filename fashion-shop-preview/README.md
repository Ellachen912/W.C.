# Winston City：服飾店法式細修／鞋店重新設計（確認版）

兩棟各佔半格、兩層樓。原生 Three.js r160，沿用正式城市 setRoot 及 bakeLot。
模型來源 city-v1.3/s2_fashion.js；預覽 fashion-shop-preview/index.html。

## 服飾店 3D 細修
- 保留鵝黃色鄉村磚牆、鼠尾草綠陶瓦、米白石材及原有帽子、洋裝、櫥窗，無雨棚。
- 二樓所有拱窗有真實牆洞、細緻多層石材線腳、窄木窗框、透明玻璃、內側布簾及窗台。窗箱加低彩度粉、象牙白、淡紫花。
- 壁燈改為四面玻璃、古銅支架、細框、頂蓋、燈芯及尖飾；細小燈芯與玻璃材質保留 night 標記，不額外設真光源。
- 一樓門外 A 字立牌正面朝街道，前後腿同頂、向兩側落地；加大「新款」文字，不擋店門中線。
- 2026-12-28 本機 Chromium/Three.js r160 WebGL：服飾店 29,546 三角形，烘焙後 18 個 mesh；舊鞋店 26,918 三角形、13 個 mesh。均低於 30,000 目標。390px 手機尺寸預覽切換建築與近看測試正常；未實測 iPad。

## 鞋店新設計：僅立面概念圖，等家長確認才建模
- concepts/shoe-modern-smoky-grey.jpg：煙燻紫灰單色系、霧面金屬、淡銀色近無框大玻璃、連續流線及新潮鞋型；取消藍橘撞色。
- 預覽頁的鞋店仍為舊版 3D，尚未替換，避免提前實作未確認的造型與材料。
- 參考設計原則：HOFF Flagship Store / Ciszak Dalmas + Matteo Ferrari（ArchDaily）；New Balance Stores / Speirs Major Light Architecture。立面圖為原創概念，不仿製品牌店或商標。

## 交付狀態
- 服飾店仍待外觀確認才加入正式遊戲入口、價格/前置/路線、縮圖、夜光登記、CHANGELOG 等。
- 此版尚未合入 main。WebGL 無法啟動時顯示實際模型渲染圖，可切換建築與視角。服飾店截圖已更新，包括兩棟並看；鞋店舊版截圖保留。
