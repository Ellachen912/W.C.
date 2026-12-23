/* 驗收清單（review.js、vip-live-test.js 共用）：真的城市裡的動作。新動作接進遊戲後，在這裡加一行就能驗收。
   go＝visits/*.js 的組名；t＝哪一棟；lv＝哪幾級有；fest＝哪些節慶；view＝一開始的鏡頭 [離多遠, 左右轉幾度, 高度角] */
export const FEST={none:'平常',xmas:'聖誕',cny:'春節',lantern:'元宵'};
export const LIVE=[
  {k:'xmasSwing',label:'盪鞦韆接雪花',go:'yardSwing',t:'mayor',lv:[3,4,5],fest:['xmas'],tag:'聖誕'},
  {k:'xmasTea',label:'薑餅人下午茶',go:'yardTea',t:'mayor',lv:[4,5],fest:['xmas'],tag:'聖誕'},
  {k:'deer',label:'摸麋鹿',go:'yardDeer',t:'mayor',lv:[1,2,3,4,5],fest:['xmas'],tag:'聖誕'},
  {k:'snowman',label:'堆小雪人',go:'xmasSnowman',t:'plaza',lv:[1],fest:['xmas'],tag:'聖誕'},
  {k:'snowball',label:'丟雪球',go:'xmasSnowball',t:'plaza',lv:[1],fest:['xmas'],tag:'聖誕'},
  {k:'santa',label:'市長扮聖誕老公公',go:'xmasSanta',t:'plaza',lv:[1],fest:['xmas'],tag:'聖誕'},
  {k:'tree',label:'裝飾聖誕樹',go:'xmasTree',t:'hall',lv:[1,2,3,4,5],fest:['xmas'],tag:'聖誕'},
  {k:'carol',label:'報佳音',go:'xmasCarol',t:'hall',lv:[1,2,3,4,5],fest:['xmas'],tag:'聖誕'},
  {k:'count',label:'倒數放煙火',go:'newYearCount',t:'plaza',lv:[1],fest:['xmas'],tag:'元旦',q:{countdown:'2027'},view:[4.9,0,12]},
  {k:'flag',label:'升市旗',go:'newYearFlag',t:'hall',lv:[3,4],fest:['xmas'],tag:'元旦',q:{countdown:'2027'},view:[4.2,0,24]},
  {k:'photo',label:'新年大合照',go:'newYearPhoto',t:'hall',lv:[1,2,3,4,5],fest:['xmas'],tag:'元旦',q:{countdown:'2027'},view:[3.0,0,20]},
  {k:'swing',label:'盪鞦韆',go:'yardSwing',t:'mayor',lv:[3,4,5],fest:['none','cny','lantern']},
  {k:'tea',label:'下午茶',go:'yardTea',t:'mayor',lv:[4,5],fest:['none','xmas','cny','lantern']},
  {k:'scope',label:'望遠鏡',go:'yardScope',t:'mayor',lv:[5],f:'m',fest:['none','cny','lantern']},
  {k:'dog',label:'跟小狗玩',go:'dogPlay',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'picnic',label:'草地野餐',go:'v_picnic',t:'mayor',lv:[1,2,3,4,5],fest:['none']},
  {k:'jupiter',label:'木星旅行',go:'v_jupiter',t:'plaza',lv:[1],fest:['none']},
  {k:'bat',label:'揮棒',go:'vipSplit',t:'plaza',lv:[1],fest:['none']},
  {k:'pitch',label:'練習投球',go:'vipSplit_pretendPitch',t:'plaza',lv:[1],fest:['none']},
  {k:'duo',label:'一起玩泡泡',go:'v_bubbleDuo',t:'plaza',lv:[1],fest:['none']},
  {k:'sing',label:'領唱合唱',go:'v_singAvery',t:'plaza',lv:[1],fest:['none']},
  {k:'hop',label:'跳格子',go:'v_hop',t:'plaza',lv:[1],fest:['none']},
  {k:'hula',label:'草裙舞',go:'vipHula',t:'plaza',lv:[1],fest:['none']},
  {k:'paint',label:'畫市民廣場',go:'v_paintPlaza',t:'plaza',lv:[1],fest:['none']},
  {k:'bench',label:'長椅看書、吃點心',go:'vipBenchSnack',t:'hall',lv:[2,3,5],fest:['none']},
  {k:'wish',label:'噴泉許願',go:'v_wish',t:'hall',lv:[5],fest:['none']},
  {k:'splash',label:'撥水池的水',go:'t_splash',t:'hall',lv:[4],f:'a',view:[1.35,24,26],fest:['none']},
  {k:'lion',label:'看舞獅',go:'yardLion',t:'mayor',lv:[3,4,5],fest:['cny'],tag:'春節'},
  {k:'env',label:'發紅包',go:'vipRedEnvelope',t:'hall',lv:[1,2,3,4,5],fest:['cny'],tag:'春節'},
  {k:'mail',label:'收賀卡',go:'vipMail',t:'hall',lv:[1,2,3,4,5],fest:['cny'],tag:'春節'},
  {k:'lantern',label:'放天燈',go:'festivalLantern',t:'plaza',lv:[1],fest:['lantern'],tag:'元宵'},
];
export function reviewUrl(a,fest,lv){ return './index.html?'+new URLSearchParams({dev:'1',review:a.k,nl:'all',types:a.t,nllv:lv,festival:fest,dog:'1',...(a.q||{}),_:Date.now()}); }

/* 每個動作是哪一類（表情符號推薦用：vip_symbols_new.js 的 tags 對得上，就會自動列在 symbols.html）。新動作在這裡加一行 */
export const TAGS={
  snowman:['完成','慶祝','用力'],snowball:['運動','慶祝'],santa:['送禮','木星','慶祝'],tree:['牽手','完成','慶祝'],carol:['唱歌','表演'],deer:['動物','親近'],xmasSwing:['休息','親近'],xmasTea:['吃東西','休息'],
  swing:['休息','親近','動物'],tea:['吃東西','休息'],scope:['想一想'],dog:['動物','親近'],picnic:['吃東西','戶外','動物'],jupiter:['木星','親近'],bat:['運動','完成','慶祝'],pitch:['運動','想一想','完成'],duo:['泡泡','親近'],sing:['唱歌','表演'],hop:['運動','完成'],hula:['跳舞','表演'],paint:['想一想','完成'],bench:['吃東西','休息'],wish:['許願','水'],splash:['水','想一想'],
  lion:['表演','動物'],env:['送禮','親近'],mail:['送禮'],lantern:['許願','親近'],
  feedBird:['動物','親近'],bubbles:['泡泡'],blocks:['想一想','完成'],bunny:['動物','親近'],trike:['運動','動物'],dribble:['運動','完成'],paintPlanets:['木星','完成'],sharedLaugh:['親近'],takeHand:['牽手','親近'],
};
/* 這次改了什麼（links.html 顯示；t_ 開頭是測試頁）。下次交件時整份換掉 */
export const NOTE={
  snowman:'超開心加拍拍手，留在雪人旁邊不轉到正面；籃子放近一點，拿東西少轉身',snowball:'新的雪花表情、走路變慢',santa:'換一隻新兔子，木星之後再跑出天王星或土星',tree:'枴杖糖拿低一點，不穿過臉',xmasSwing:'兩人都坐進椅墊；雪花到了主畫面再慢一點才驚嘆',xmasTea:'杯子、薑餅人都用桌上本來的，薑餅人各放一個盤子；拿東西時屁股先往前移',deer:'市長不再對旁邊笑，一直看著 Avery；演完慢慢轉身走開，不會突然跳一下',carol:'歌本和鈴鐺收起來',
  swing:'市長的屁股坐進椅墊',tea:'杯子用桌上本來的；拿東西時屁股先往前移，拿到再坐回去',jupiter:'22 秒以後重做：輪流碰木星、繞一圈、交給市長',bat:'整段重做：第一棒揮空、第二棒打中、丟棒、跑一圈',pitch:'整段重做：選球、連投兩球、再選球、最後一球',duo:'40 秒，後面很多泡泡',sing:'居民圍過來聽，唱完敬禮、花瓣',hop:'轉向改成小碎步、多了符號',picnic:'多了美味符號、嚼慢一點',bench:'跳上長椅、裙子順、嚼慢一點',splash:'真的市政廳水池、水花變多、兩艘小船',
  t_blocks:'積木不再瞬間移動',t_dribble:'球不再瞬間移動、蹲下放球',t_trike:'把手露出來、蝴蝶停在車上',t_bunny:'紅蘿蔔變明顯',t_feedBird:'頭不會歪太多、不低頭',t_hula:'小花變多',
};
