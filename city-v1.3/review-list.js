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
  {k:'hula',label:'草裙舞',go:'vipHula',t:'plaza',lv:[1],fest:['none']},
  {k:'paint',label:'畫市民廣場',go:'v_paintPlaza',t:'plaza',lv:[1],fest:['none']},
  {k:'bench',label:'長椅看書、吃點心',go:'vipBenchSnack',t:'hall',lv:[2,3,5],fest:['none']},
  {k:'planets',label:'畫八大行星',go:'v_paintPlanets',t:'art',lv:[1],fest:['none']},
  {k:'wish',label:'噴泉許願',go:'v_wish',t:'hall',lv:[4,5],fest:['none']},
  {k:'splash',label:'撥水池的水',go:'t_splash',t:'hall',lv:[4],f:'a',view:[1.35,24,26],fest:['none']},
  {k:'dribble',label:'足球運球',go:'t_dribble',t:'plaza',lv:[1],f:'m',view:[1.5,-14,30],fest:['none']},
  {k:'feedBird',label:'餵鳥',go:'t_feedBird',t:'plaza',lv:[1],f:'a',view:[1.2,-10,24],fest:['none']},
  {k:'bubbles',label:'吹泡泡',go:'t_bubbles1',t:'plaza',lv:[1],f:'a',view:[1.3,-10,24],fest:['none']},
  {k:'blocks',label:'堆木星積木',go:'t_blocks',t:'plaza',lv:[1],f:'a',view:[1.2,-10,24],fest:['none']},
  {k:'bunny',label:'玩兔子布偶',go:'t_bunny',t:'plaza',lv:[1],f:'a',view:[1.1,-10,22],fest:['none']},
  {k:'trike',label:'騎三輪車',go:'t_trike',t:'plaza',lv:[1],f:'a',view:[1.6,-10,30],fest:['none']},
  {k:'lion',label:'看舞獅',go:'yardLion',t:'mayor',lv:[3,4,5],fest:['cny'],tag:'春節'},
  {k:'env',label:'發紅包',go:'vipRedEnvelope',t:'hall',lv:[1,2,3,4,5],fest:['cny'],tag:'春節'},
  {k:'mail',label:'收賀卡',go:'vipMail',t:'hall',lv:[1,2,3,4,5],fest:['cny'],tag:'春節'},
  {k:'lantern',label:'放天燈',go:'festivalLantern',t:'plaza',lv:[1],fest:['lantern'],tag:'元宵'},
];
export function reviewUrl(a,fest,lv){ return './index.html?'+new URLSearchParams({dev:'1',review:a.k,nl:'all',types:a.t,nllv:lv,festival:fest,dog:'1',_:Date.now()}); }

/* 每個動作是哪一類（表情符號推薦用：vip_symbols_new.js 的 tags 對得上，就會自動列在 symbols.html）。新動作在這裡加一行 */
export const TAGS={
  snowman:['完成','慶祝','用力'],snowball:['運動','慶祝'],santa:['送禮','木星','慶祝'],tree:['牽手','完成','慶祝'],carol:['唱歌','表演'],deer:['動物','親近'],xmasSwing:['休息','親近'],xmasTea:['吃東西','休息'],
  swing:['休息','親近','動物'],tea:['吃東西','休息'],scope:['想一想'],dog:['動物','親近'],picnic:['吃東西','戶外','動物'],jupiter:['木星','親近'],bat:['運動','完成','慶祝'],pitch:['運動','想一想','完成'],duo:['泡泡','親近'],sing:['唱歌','表演'],hop:['運動','完成'],hula:['跳舞','表演'],paint:['想一想','完成'],bench:['吃東西','休息'],wish:['許願','水'],splash:['水','想一想'],
  lion:['表演','動物'],env:['送禮','親近'],mail:['送禮'],lantern:['許願','親近'],
  feedBird:['動物','親近'],bubbles:['泡泡'],blocks:['想一想','完成'],bunny:['動物','親近'],trike:['運動','動物'],dribble:['運動','完成'],paintPlanets:['木星','完成'],sharedLaugh:['親近'],takeHand:['牽手','親近'],
};
/* 這次改了什麼（links.html 顯示；t_ 開頭是測試頁）。下次交件時整份換掉 */
export const NOTE={
  paint:'整段重做：改成油畫，兩個人都畫，Avery 鼻子沾到顏料',planets:'整段重做：水彩夜空，木星和另一顆行星從畫裡跳出來',wish:'整段重做：噴泉跑出水兔子和水木星，站左右兩邊面對面',
  jupiter:'交給市長那一刻換成超開心',duo:'最後換成彩虹',sing:'開始、結束跳一下；麥克風架；星光、拉炮',hula:'小太陽、星光',hop:'得意時兩人都是星光',bench:'Avery 把好笑的圖給市長看、一起大笑；第二輪也有美味',picnic:'小太陽、碰杯星光、喝完美味、小鳥偷吃「咦？」',swing:'市長的屁股坐進椅墊；小太陽、星光、超開心',
  scope:'整段重做：看不清楚、轉一轉、看到小星星，星星飛下來停在 Avery 手上',bat:'第一棒是練習；跑回本壘超開心',pitch:'開始、結束跳一下；想到最厲害的一球',dribble:'帶球跑兩圈時小太陽',
  feedBird:'咦？、小太陽、彩虹',bubbles:'開始、結束跳一下；大笑、彩虹',splash:'潑水時彩虹、第二艘船星光；最後跳一下',blocks:'拿掉「想到疊更高」；倒了大笑；開始、結束跳一下',bunny:'抱著兔子一起跳；美味、咦？、超開心星星',trike:'Avery 跳一下車子才出現；驚嘆、超開心',
  snowman:'一次一個人裝，低頭看著雪人；最後不再互相靠近，雪人自己笑起來',snowball:'新的雪花表情、走路變慢',santa:'換一隻新兔子，木星之後再跑出天王星或土星',tree:'枴杖糖拿低一點，不穿過臉',xmasSwing:'市長的屁股坐進椅墊，兩人都坐在椅墊上；雪花看得清楚了才驚嘆',xmasTea:'改成腿往前伸平的坐法，斜斜坐，腳不穿過椅子和桌子',deer:'恢復市長走過去遞紅蘿蔔；市長說話時真的轉向 Avery',carol:'歌本和鈴鐺收起來',tea:'腳往前伸直的野餐坐姿，不穿過椅子',
};
