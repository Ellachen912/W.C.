/* 12-24 21:16 家長：只有陪看不夠，兩個人一定要有互動。這裡是每個動作「兩人同時看著對方」的時刻（家長 21:25 同意的分鏡）。
   at：主角分鏡的第幾秒（和表情表、符號表同一把尺）。hold：主角停下來幾秒（總長跟著變長）；沒有 hold 的用 dur，主角邊做邊看。
   turn：主角腳踏步轉過去（1＝要轉）。main／mate：主角、輔助做什麼：wave 揮手、cheer 舉雙手、fist 握拳加油、nod 點頭、look 只看；h：用哪隻手（0 左 1 右，不寫＝靠近對方的那隻）；hop：跳一下。face：兩人的表情。 */
/* 撥水（21:24 家長：潑水要多一點、要對著市長潑）：第 19 秒插進 9 秒「對市長潑三次」（s＝這一段的第幾秒），取代原本往上潑的 3.9 秒 */
export const SPL={at:19,len:9,back:22.9,hit:[1.45,3.75,6.15],big:[1,1.35,1.75]}, SPL_ADD=SPL.len-(SPL.back-SPL.at);
export const splWarp=el=>el<SPL.at?{el,s:-1}:el<SPL.at+SPL.len?{el:SPL.at,s:el-SPL.at}:{el:el-SPL_ADD,s:99};
export const IX={
  splash:[
    {at:5.0,hold:1.5,main:{k:'look'},mate:{k:'look'},face:'smile'},
    {at:16.2,dur:1.4,main:{k:'look'},mate:{k:'look'},face:'laugh'},
    {at:26.62,hold:1.5,main:{k:'nod'},mate:{k:'nod'},face:'smile'},                 // 接過紙船：點頭道謝
    {at:28.35,hold:1.2,main:{k:'nod'},mate:{k:'nod'},face:'smile'},                 // 對看、點頭，再一起推
    {at:31.50,hold:1.5,main:{k:'nod'},mate:{k:'nod'},face:'smile'},
    {at:33.20,hold:1.2,main:{k:'nod'},mate:{k:'nod'},face:'smile'},
    {at:37.2,dur:2.3,main:{k:'look'},mate:{k:'look'},face:'laugh'}],
  batSwing:[
    {at:1.55,hold:1.9,turn:1,main:{k:'nod'},mate:{k:'fist'},face:'smile'},
    {at:15.95,hold:1.6,turn:1,main:{k:'look'},mate:{k:'look'},face:'laugh'},
    {at:20.05,dur:2.0,main:{k:'wave',h:1},mate:{k:'wave'},face:'laugh'},            // 一壘：離 Avery 最近（.55）
    {at:29.95,hold:2.2,turn:1,main:{k:'cheer'},mate:{k:'cheer',hop:1},face:'laugh'}],
  pretendPitch:[
    {at:.75,hold:2.0,turn:1,main:{k:'nod'},mate:{k:'fist'},face:'smile'},
    {at:14.75,hold:1.8,turn:1,main:{k:'look'},mate:{k:'nod'},face:'smile'},
    {at:24.75,hold:1.8,turn:1,main:{k:'look'},mate:{k:'look'},face:'laugh'},
    {at:44.02,hold:2.4,turn:1,main:{k:'wave',h:0},mate:{k:'wave',hop:1},face:'laugh'}],
  dribble:[
    {at:4.15,hold:2.0,turn:1,main:{k:'wave'},mate:{k:'wave'},face:'smile'},
    {at:12.9,dur:1.9,main:{k:'wave',h:0},mate:{k:'wave'},face:'laugh'},             // 經過她面前
    {at:32.45,hold:1.6,turn:1,main:{k:'look'},mate:{k:'look'},face:'laugh'},
    {at:36.55,hold:2.1,turn:1,main:{k:'cheer'},mate:{k:'cheer',hop:1},face:'laugh'}],
  feedBird:[
    {at:.80,hold:1.6,main:{k:'nod'},mate:{k:'show'},face:'smile'},
    {at:1.99,hold:2.0,main:{k:'look'},mate:{k:'nod'},face:'smile'},                 // 倒完飼料：先看市長，小鳥才飛來
    {at:6.75,dur:1.6,main:{k:'look'},mate:{k:'look'},face:'smile'},
    {at:19.9,dur:1.9,main:{k:'look'},mate:{k:'look'},face:'laugh'},
    {at:39.55,hold:2.0,turn:1,main:{k:'nod'},mate:{k:'nod'},face:'smile'}],
  trike:[
    {at:3.3,dur:2.0,main:{k:'look'},mate:{k:'look'},face:'smile'},                  // 輪流按鈴
    {at:11.7,dur:1.7,main:{k:'wave',h:1},mate:{k:'wave',h:0},face:'laugh'},
    {at:25.6,dur:1.9,main:{k:'look'},mate:{k:'nod'},face:'smile'},
    {at:36.5,dur:2.5,main:{k:'look'},mate:{k:'look'},face:'laugh'}],
  blocks:[
    {at:4.55,hold:1.6,main:{k:'look'},mate:{k:'nod'},face:'smile'},
    {at:13.0,dur:2.3,main:{k:'look'},mate:{k:'look'},face:'laugh'},
    {at:22.8,dur:1.9,main:{k:'nod'},mate:{k:'fist'},face:'smile'},
    {at:36.35,hold:2.1,turn:1,main:{k:'cheer'},mate:{k:'cheer',hop:1},face:'laugh'}],
  bunny:[
    {at:3.6,hold:2.0,main:{k:'look',bunny:1},mate:{k:'wave'},face:'smile'},
    {at:8.6,dur:2.2,main:{k:'look'},mate:{k:'look'},face:'laugh'},
    {at:30.2,dur:1.7,main:{k:'look'},mate:{k:'look'},face:'smile'},
    {at:35.5,dur:2.4,main:{k:'look',bunny:1},mate:{k:'wave'},face:'laugh'}],
};
/* 停下來的時間加起來幾秒（路線檔算總長用） */
export const ixHold=act=>(IX[act]||[]).reduce((n,x)=>n+(x.hold||0),act==='splash'?SPL_ADD:0);
