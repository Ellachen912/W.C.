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
  {k:'swing',label:'盪鞦韆',go:'yardSwing',t:'mayor',lv:[3,4,5],fest:['none','cny','lantern']},
  {k:'tea',label:'下午茶',go:'yardTea',t:'mayor',lv:[4,5],fest:['none','cny','lantern']},
  {k:'scope',label:'望遠鏡',go:'yardScope',t:'mayor',lv:[5],f:'m',fest:['none','cny','lantern']},
  {k:'dog',label:'跟小狗玩',go:'dogPlay',t:'mayor',lv:[3,4,5],fest:['none','xmas','cny','lantern']},
  {k:'picnic',label:'草地野餐',go:'v_picnic',t:'mayor',lv:[1,2,3,4,5],fest:['none']},
  {k:'jupiter',label:'木星旅行',go:'v_jupiter',t:'plaza',lv:[1],fest:['none']},
  {k:'bat',label:'揮棒',go:'vipSplit',t:'plaza',lv:[1],fest:['none']},
  {k:'pitch',label:'練習投球',go:'vipSplit_pretendPitch',t:'plaza',lv:[1],fest:['none']},
  {k:'duo',label:'一起玩泡泡',go:'v_bubbleDuo',t:'plaza',lv:[1],fest:['none']},
  {k:'sing',label:'領唱合唱',go:'v_singAvery',t:'plaza',lv:[1],fest:['none']},
  {k:'hop',label:'跳格子',go:'v_hop',t:'plaza',lv:[1],fest:['none']},
  {k:'splash',label:'撥水池的水',go:'t_splash',t:'hall',lv:[4],f:'a',view:[1.35,24,26],fest:['none']},
  {k:'lion',label:'看舞獅',go:'yardLion',t:'mayor',lv:[3,4,5],fest:['cny'],tag:'春節'},
  {k:'env',label:'發紅包',go:'vipRedEnvelope',t:'hall',lv:[1,2,3,4,5],fest:['cny'],tag:'春節'},
  {k:'mail',label:'收賀卡',go:'vipMail',t:'hall',lv:[1,2,3,4,5],fest:['cny'],tag:'春節'},
  {k:'lantern',label:'放天燈',go:'festivalLantern',t:'plaza',lv:[1],fest:['lantern'],tag:'元宵'},
];
export function reviewUrl(a,fest,lv){ return './index.html?'+new URLSearchParams({dev:'1',review:a.k,nl:'all',types:a.t,nllv:lv,festival:fest,dog:'1',_:Date.now()}); }
