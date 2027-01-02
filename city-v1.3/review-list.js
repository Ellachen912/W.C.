/* 驗收清單（review.js、vip-live-test.js 共用）：真的城市裡的動作。新動作接進遊戲後，在這裡加一行就能驗收。
   go＝visits/*.js 的組名；t＝哪一棟；lv＝哪幾級有；fest＝哪些節慶；view＝一開始的鏡頭 [離多遠, 左右轉幾度, 高度角] */
export const FEST={none:'平常',xmas:'聖誕',cny:'春節',lantern:'元宵'};
export const LIVE=[
  {k:'parkSlide',label:'公園・溜滑梯',go:'parkSlide',t:'park',lv:[2],fest:['none'],cine:true},
  {k:'parkRide',label:'公園・搖搖鴨和搖搖馬',go:'parkRide',t:'park',lv:[1],fest:['none'],cine:true},
  {k:'parkSand',label:'公園・堆沙堡',go:'parkSand',t:'park',lv:[1,2],fest:['none'],cine:true},
  {k:'shoe',label:'鞋店・購物戰利品',go:'vipShop',t:'shoe',lv:[1],fest:['none']},
  {k:'clothing',label:'服飾店・購物戰利品',go:'vipShop',t:'clothing',lv:[1],fest:['none']},
  {k:'conv',label:'便利商店・挑選商品',go:'vipConv',t:'conv',lv:[1],fest:['none'],view:[2.9,0,17]},
  {k:'boba',label:'珍珠奶茶店・一次喝完再跳舞',go:'vipFood',t:'boba',lv:[1],fest:['none'],view:[2.65,0,23]},
  {k:'hotpot',label:'火鍋店・二樓用餐與兔子丸子',go:'vipFood',t:'hotpot',lv:[1],fest:['none'],view:[3.75,0,33]},
  {k:'ice',label:'冰淇淋店・站著吃',go:'vipFood',t:'icecream',lv:[1],fest:['none']},
  {k:'donut',label:'甜甜圈店・站著吃',go:'vipFood',t:'donut',lv:[1],fest:['none']},
  {k:'iceSit',label:'冰淇淋店・坐著吃',go:'vipFoodSit',t:'icecream',lv:[1],fest:['none']},
  {k:'donutSit',label:'甜甜圈店・坐著吃',go:'vipFoodSit',t:'donut',lv:[1],fest:['none']},
  {k:'xmasSwing',label:'盪鞦韆接雪花',go:'yardSwing',t:'mayor',lv:[3,4,5],fest:['xmas'],tag:'聖誕'},
  {k:'xmasTea',label:'薑餅人下午茶',go:'yardTea',t:'mayor',lv:[4,5],fest:['xmas'],tag:'聖誕'},
  {k:'deer',label:'摸麋鹿',go:'yardDeer',t:'mayor',lv:[1,2,3,4,5],fest:['xmas'],tag:'聖誕'},
  {k:'snowman',label:'堆小雪人',go:'xmasSnowman',t:'plaza',lv:[1],fest:['xmas'],tag:'聖誕'},
  {k:'snowball',label:'丟雪球',go:'xmasSnowball',t:'plaza',lv:[1],fest:['xmas'],tag:'聖誕'},
  {k:'santa',label:'市長扮聖誕老公公',go:'xmasSanta',t:'plaza',lv:[1],fest:['xmas'],tag:'聖誕'},
  {k:'tree',label:'裝飾聖誕樹',go:'xmasTree',t:'hall',lv:[1,2,3,4,5],fest:['xmas'],tag:'聖誕'},
  {k:'carol',label:'報佳音',go:'xmasCarol',t:'hall',lv:[1,2,3,4,5],fest:['xmas'],tag:'聖誕'},
  {k:'swing',label:'盪鞦韆',go:'yardSwing',t:'mayor',lv:[3,4,5],fest:['none','cny','lantern']},
  {k:'tea',label:'下午茶',go:'yardTea',t:'mayor',lv:[4,5],fest:['none','cny','lantern']},
  {k:'scope',label:'望遠鏡',go:'yardScope',t:'mayor',lv:[5],f:'m',fest:['none','cny','lantern']},
  {k:'dogFetch',label:'小狗・撿球',go:'dogFetch',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogSnack',label:'小狗・點心時間',go:'dogSnack',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogTug',label:'小狗・拔河',go:'dogTug',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogBath',label:'小狗・洗澡',go:'dogBath',t:'mayor',lv:[3,4,5],fest:['none','cny','lantern']},
  {k:'dogDig',label:'小狗・挖寶',go:'dogDig',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'dogHide',label:'小狗・躲貓貓',go:'dogHide',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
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
  {k:'planets',label:'畫八大行星',go:'v_paintPlanets',t:'art',lv:[1],fest:['none']},
  {k:'wish',label:'噴泉許願',go:'v_wish',t:'hall',lv:[4,5],fest:['none']},
  {k:'splash',label:'撥水池的水',go:'t_splash',t:'hall',lv:[4],view:[1.75,30,26],fest:['none']},
  {k:'dribble',label:'足球運球',go:'t_dribble',t:'plaza',lv:[1],view:[2.3,-6,28],fest:['none']},
  {k:'feedBird',label:'餵鳥',go:'t_feedBird',t:'plaza',lv:[1],view:[1.4,-6,22],fest:['none']},
  // 12-24 單人吹泡泡取消
  // {k:'bubbles',label:'吹泡泡',go:'t_bubbles1',t:'plaza',lv:[1],f:'a',view:[1.3,-10,24],fest:['none']},
  {k:'blocks',label:'堆木星積木',go:'t_blocks',t:'plaza',lv:[1],view:[1.9,-8,24],fest:['none']},
  {k:'bunny',label:'玩兔子布偶',go:'t_bunny',t:'plaza',lv:[1],view:[1.9,-8,24],fest:['none']},
  {k:'trike',label:'騎三輪車',go:'t_trike',t:'plaza',lv:[1],view:[2.6,0,30],fest:['none']},
  {k:'lion',label:'看舞獅',go:'yardLion',t:'mayor',lv:[3,4,5],fest:['cny'],tag:'春節'},
  {k:'env',label:'發紅包',go:'vipRedEnvelope',t:'hall',lv:[1,2,3,4,5],fest:['cny'],tag:'春節'},
  {k:'mail',label:'收賀卡',go:'vipMail',t:'hall',lv:[1,2,3,4,5],fest:['cny'],tag:'春節'},
  {k:'lantern',label:'放天燈',go:'festivalLantern',t:'plaza',lv:[1],fest:['lantern'],tag:'元宵'},
];
export function reviewUrl(a,fest,lv){ return './review-index.html?'+new URLSearchParams({dev:'1',review:a.k,nl:'all',types:a.t,nllv:lv,festival:fest,dog:a.k==='conv'?'0':'1',...(a.k==='conv'?{pick:'1'}:{}),_:Date.now()}); }

/* 每個動作是哪一類（表情符號推薦用：vip_symbols_new.js 的 tags 對得上，就會自動列在 symbols.html）。新動作在這裡加一行 */
export const TAGS={
  planet:['木星','許願','休息'],
  shoe:['購物','完成','慶祝'],clothing:['購物','完成','慶祝'],
  boba:['吃東西','跳舞','親近'],hotpot:['吃東西','親近','休息'],
  burger:['吃東西','親近'],pizza:['吃東西','親近'],
  breakfast:['吃東西','親近','休息'],
  snowman:['完成','慶祝','用力'],snowball:['運動','慶祝'],santa:['送禮','木星','慶祝'],tree:['牽手','完成','慶祝'],carol:['唱歌','表演'],deer:['動物','親近'],xmasSwing:['休息','親近'],xmasTea:['吃東西','休息'],
  swing:['休息','親近','動物'],tea:['吃東西','休息'],scope:['想一想'],dog:['動物','親近'],picnic:['吃東西','戶外','動物'],jupiter:['木星','親近'],bat:['運動','完成','慶祝'],pitch:['運動','想一想','完成'],duo:['泡泡','親近'],sing:['唱歌','表演'],hop:['運動','完成'],hula:['跳舞','表演'],paint:['想一想','完成'],bench:['吃東西','休息'],wish:['許願','水'],splash:['水','想一想'],
  lion:['表演','動物'],env:['送禮','親近'],mail:['送禮'],lantern:['許願','親近'],
  feedBird:['動物','親近'],bubbles:['泡泡'],blocks:['想一想','完成'],bunny:['動物','親近'],trike:['運動','動物'],dribble:['運動','完成'],paintPlanets:['木星','完成'],sharedLaugh:['親近'],takeHand:['牽手','親近'],
};
/* 等家長確認的動作（links.html 標「要看的」；t_ 開頭是測試頁）。家長確認或上傳後，就把那一個刪掉 */
export const NOTE={
  shoe:'沿用既有購物模組，展示市長與 Avery 各自三款鞋子',clothing:'沿用既有購物模組，展示市長與 Avery 各自三款服飾',
  boba:'站著一次喝完，立刻跳珍珠奶茶舞，再收杯',hotpot:'二樓主桌與梅花燈籠佈置、走樓梯、用餐鏡頭放大、肉片與兔子丸子、出店後超開心',
  burger:'大口漢堡、互相模仿',pizza:'起司牽絲、一起吃披薩',
  breakfast:'12-27 每人一杯豆漿、兩顆湯包，自然用餐，不展示',
  paint:'畫的速度放慢、身體面向畫、不碰拳、只亮行星；市長叉腰看畫；新身材',planets:'行星改在兩人中間、眼睛高度；兩手舉著搖；行星回去時看畫布',wish:'新故事：一起晃三下再丟、水海豚、撞在一起變大木星',
  jupiter:'拿掉繞圈，約 35 秒',hop:'跳到底改成跳起來轉半圈；轉向對方走兩步',bench:'市長坐左、Avery 坐右，看得到對方；用撐的坐上去',picnic:'小鳥先停在旁邊，再跳過去啄草莓；結尾不再跳一格',
  scope:'第二版：跳著上下屋頂、星星繞一圈停在市長手心、變大散成金色煙火',bat:'重做後半：指著球看、甩棒轉兩圈、真的壘包跑一圈、兩腳跳回本壘',pitch:'手不再閃；結尾表情不再跳來跳去',
  feedBird:'沒有問號，15 秒不閃',bubbles:'沒有彩虹；小泡泡揮三排；大笑和笑臉同時',splash:'潑水時彩虹、第二艘船星光；最後跳一下',blocks:'6、20 秒不閃；手放在腿上，不穿進裙子',trike:'兩隻蝴蝶（藍、粉紅）；桿子不穿裙子；頭不會忽然甩',
};



