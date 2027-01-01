# 木星商店｜2027-01-01 家長確認版

- 十款已確認 GLB：牛奶、柳橙汁、飯糰、三明治、熱狗、爆米花、烤地瓜、烤玉米、布丁、莓果優格。
- 白色塑膠提袋共用店面 JUPITER MART 商標；果汁為比例基準，三明治最長邊為果汁的 72%，兩人使用相同商品世界尺寸。
- 選單保留遊戲原有注音排版、深綠圓角邊框、iPad 橫向五欄兩排大尺寸。選兩件，第一件市長、第二件 Avery。
- 原生驗收入口：`review.html#conv`。使用 `review-index.html?dev=1&review=conv&nl=all&types=conv&nllv=1&festival=none&dog=0&pick=0` 可隨機購物。
- 已確認測試站：https://winston-mart-play-7b63.litheflag32.chatgpt.site/review-index?dev=1&review=conv&nl=all&types=conv&nllv=1&festival=none&dog=0&pick=1
- `review-conv-app.js` 為家長已確認的測試站原始打包檔，其他驗收仍使用原 `review-app.js`。便利商店相關來源移植到本分支原有程式，保留其他建築和遊戲功能；選單來源在 picker.js，驗收控制來源在 review-conv.js，GLB 在 goods/。
- 這是開發分支，不合併 main。家長要求取消自檢及量測，未另外進行 iPad 實機驗證或正式遊戲流程驗收。
