import {cleanExplore} from './explore.js';
/* Winston City 資料和存檔：地圖格子（土地編號）、建築種類、費用、存在這台裝置瀏覽器裡的進度。
   土地系統（《建築與開發階段總表》第五節）：Tile（地圖上的六角格，HEX-001～HEX-050）→ Plot（可蓋建築的土地：整格 HEX-012，或半格 HEX-012-A／-B）→ Building（建築）。
   存檔記「哪一塊地蓋了什麼、幾級」：S.b={ 'HEX-026':{t:'hall',lv:3,name:'可以自己改名'} }。 */
export const STAGES=['','啟航灣','微風港','珊瑚島','星潮城','木星都'];
/* 第一階段 7 棟的價格還沒定：先只在測試模式蓋得到。價格定好後改成 true，孩子就能點空地蓋 */
export const OPEN_S1=true;

/* ---------- 地圖：橫向 10 欄 × 5 排＝50 格 ---------- */
export const ZONES={
  water:{name:'自來水廠',color:'#b9e0e6'}, farm:{name:'農業畜牧區',color:'#c4e39a'}, nature:{name:'自然科學',color:'#a9dcb0'}, culture:{name:'文化區',color:'#d9c9f0'},
  astro:{name:'天文台',color:'#c9d4ee'}, other:{name:'其他區',color:'#e9e4d6'}, edu:{name:'教育區',color:'#f6dea6'}, biz:{name:'商業與生活區',color:'#f3d3c4'},
  res:{name:'住宅區',color:'#f7c9b6'}, civic:{name:'市政中心',color:'#efe8da'}, mayor:{name:'市長的家',color:'#f7c9b6'}, med:{name:'醫療與安全區',color:'#f6c8c8'},
  sport:{name:'運動區',color:'#8fd0a0'}, food:{name:'美食區',color:'#ffd88f'}, power:{name:'發電廠',color:'#ecdf9c'}, sewage:{name:'污水處理廠',color:'#bcd6b4'},
  trash:{name:'垃圾處理中心',color:'#a9dcba'}, trans:{name:'交通區',color:'#c5d9e8'},
  info:{name:'資訊園區',color:'#b8e6e0'},   // 家長 11-20 23:34：HEX-021、031（還沒有建築）
  none:{name:'待定',color:'#e4e1d8'},       // 家長 11-20 23:37、11-21 07:09：還沒決定要做什麼的地（不能蓋）
};
/* 家長 11-20 23:33～11-21 07:09 重新分區（第三階段）：
   002～006 農業；011～015 自然科學；007、008、022 待定；021、031 資訊園區；029、030、040 文化（運動區併進文化）；
   044 美食；042 改成其他區，只能蓋消防站和派出所；污水、垃圾搬到南邊的新格子 052、053，043 留空。
   家長 11-25 17:14：發電廠那一格的鐵路地下化會卡到河，所以發電廠移回原位 041。 */
export const GRID=[ // 北（後山）→南（前海），10 欄；單數欄（第 1、3、5、7、9 欄）往南錯開半格
  ['water','farm','farm','farm','farm','farm','none','none','astro','astro'],
  ['nature','nature','nature','nature','nature','other','edu','edu','culture','culture'],
  ['info','biz','biz','res','res','civic','mayor','med','culture','culture'],   // 12-03 家長：022 由待定改成商業
  ['info','biz','biz','biz','food','food','other','med','med','culture'],
  ['power','other','none','food','biz','food','trans','other','trans','trans'],   // 12-03 家長：048 由交通改成其他區（交通剩 047 火車站、049＋050 機場、051 碼頭）
];
export const SPLIT=new Set(['other','food']);
export const SPLIT_TILES=new Set(['HEX-045']); // 12-28 家長：045 商業區專用兩半格，其他商業區不切開          // 這兩區每格切成上下兩個半格（A 上、B 下，固定不變）
const p3=n=>String(n).padStart(3,'0');
export const tileId=(r,c)=>'HEX-'+p3(r*10+c+1);
export const TILES=[]; export const PLOTS={};
GRID.forEach((row,r)=>row.forEach((zone,c)=>{ const id=tileId(r,c), t={id,r,c,zone,plots:[]}; TILES.push(t);
  if(SPLIT.has(zone)||SPLIT_TILES.has(id)) for(const [k,side] of [['A',-1],['B',1]]){ const pid=id+'-'+k; PLOTS[pid]={id:pid,tile:id,r,c,zone,half:true,side}; t.plots.push(pid); }
  else { PLOTS[id]={id,tile:id,r,c,zone,half:false,side:0}; t.plots.push(id); } }));
/* 額外的格子：
   - 碼頭專用（家長 11-19 23:44 畫的位置）：火車站旁邊、鐵軌外面靠海。位置由 index.html 算（要在鐵軌外面）。
   - 污水、垃圾往南移一格（家長 11-20 22:56、23:01；11-25 17:14 發電廠移回 041）：HEX-052、053，就在 042、043 的正南邊（south:1，照一般格子排）。 */
export const EXTRA_TILES=[{id:'HEX-051',r:5,c:7,zone:'trans',only:'pier',under:'HEX-049'},
  {id:'HEX-052',r:5,c:1,zone:'sewage',under:'HEX-042',south:1},{id:'HEX-053',r:5,c:2,zone:'trash',under:'HEX-043',south:1}];
EXTRA_TILES.forEach(e=>{ const t={id:e.id,r:e.r,c:e.c,zone:e.zone,plots:[e.id],only:e.only,extra:!e.south,south:!!e.south}; TILES.push(t);
  PLOTS[e.id]={id:e.id,tile:e.id,r:e.r,c:e.c,zone:e.zone,half:false,side:0,only:e.only,extra:!e.south}; });
export const TILE=Object.fromEntries(TILES.map(t=>[t.id,t]));
/* 專用的格子（家長 11-20 23:01、11-21 07:09）：這一格只能蓋這幾種；這幾種也只能蓋在這一格 */
export const TILE_ONLY={'HEX-049':['airport'],'HEX-050':['airport'],'HEX-051':['pier'],'HEX-047':['train'],'HEX-042':['firestation','policebox'],'HEX-045':['shoe','clothing']};
/* 佔 2 格的建築固定配對（家長 11-20 23:02：天文台就是 009＋010，升級時第二格不會亂跑） */
export const PAIR={'HEX-009':'HEX-010','HEX-010':'HEX-009','HEX-011':'HEX-012','HEX-012':'HEX-011','HEX-013':'HEX-014','HEX-014':'HEX-013','HEX-049':'HEX-050','HEX-050':'HEX-049'};   /* 11-28：自然科學區固定 011＋012、013＋014 兩對（恐龍博物館、動物園各用一對），015 多出來 */
/* 相鄰的六角格（給佔 2 格的大建築用）：單數欄往南錯開半格 */
export function neighbors(tid){ const t=TILE[tid], odd=t.c%2===0, /* 0 起算的雙數欄（第 1、3、5… 欄）往南錯開 */ d=[[-1,0],[1,0],[odd?0:-1,-1],[odd?1:0,-1],[odd?0:-1,1],[odd?1:0,1]];
  return d.map(([dr,dc])=>TILES.find(x=>x.r===t.r+dr&&x.c===t.c+dc)).filter(Boolean).map(x=>x.id); }

/* ---------- 建築種類 ----------
   zone 蓋在哪一區；size 'full' 整格、'half' 半格、2 佔兩格；max 最多蓋幾間；maxLv 最高等級；cost[lv] 蓋／升到該級要幾顆木星；
   req 要先蓋好的 [[種類,等級]]；cap 等級不能超過哪一棟；fixed 一開始就有、不能另外蓋；s1 第一階段；soon 還沒畫好（選單灰掉）；
   only 只能蓋在哪一格（家長 11-20 23:01、11-21 07:09）
   家長 11-20 23:33：除了住宅，每一種建築都只能蓋一間（max 預設 1）。 */
const T=(name,zone,o={})=>({name,zone,size:'full',max:1,maxLv:3,cost:[0,0,0,0,0,0],req:[],...o});
/* 11-19 15:19 家長：照《建築總表》改成「每一級各自的條件」；第二階段已經畫好的都開放（要市政廳 Lv3）。
   req 可以是陣列（只有 Lv1 的條件）或 {1:[...],2:[...]}（每一級各自的條件）；一個條件可以是 ['種類',等級]、['any',['pier','train']]（其中一個）、['food',2]（任意 2 家美食店）、['some',['garden','ranch','orchard','tea'],2,2]（這幾種裡任意 2 個都到 Lv2）。
   stage:2＝第二階段，要市政廳 Lv3 才能蓋；grow＝廟：Lv2 要同一格另一半空著，升級後佔滿整格 */
const U3=n=>[0,...Array(n).fill(0)].map((_,i)=>i===0?0:3);   // 升級一律 3 顆
const C=(lv1,maxLv)=>{ const c=U3(maxLv); c[1]=lv1; return c; };
/* 12-04 家長：幾棟建築改成兩級，沿用原本其中兩級的外觀：新等級 → 原本畫的等級 */
export const ART_LV={school:[1,3],library:[1,3],observatory:[1,3],pier:[2,3],train:[2,3],home:[1,2]};
export const artLv=(t,lv)=>ART_LV[t]?ART_LV[t][Math.min(lv,2)-1]:lv;
export const TYPES={
  /* 家長 12-22：市政廳每一級要先解決市民的一個需要，不能存夠木星就一路衝到 Lv5。
     Lv2 有電有水；Lv3 有人住、能上學、買得到菜；Lv4 安全、買賣熱鬧；Lv5 金融商業、對外連通（不卡消防總局、警察總部、好玩的地方）。
     注意：hallLv:4 的建築不能放進 Lv4 以前的條件、hallLv:5 的（百貨飯店、機場、音樂廳、恐龍博物館、動物園）不能當任何一級的條件，會互相卡死 */
  hall:  T('市政廳','civic',{maxLv:5,cost:[0,0,5,5,5,5],fixed:1,req:{
    2:[['power',1],['water',1]],
    3:[['home',1],['sewage',1],['school',1],['market',1]],
    4:[['home',2],['market',2],['hospital',1],['firestation',1],['policebox',1]],
    5:[['bank',2],['market',3],['pier',2],['train',2]]}}),
  mayor: T('市長的家','mayor',{maxLv:5,cost:[0,0,3,3,3,3],cap:'hall',fixed:1}),
  school:T('學校','edu',{maxLv:2,cost:[0,5,4],req:{1:[['hall',2]],2:[['hall',3]]}}),   /* 12-04 家長：改兩級，用原 Lv1、Lv3 外觀 */
  library:T('圖書館','edu',{maxLv:2,cost:[0,5,4],req:{1:[['school',1]],2:[['hall',3]]}}),   /* 12-04：兩級（原 Lv1、Lv3 外觀） */
  // 第一階段
  power: T('發電廠','power',{cost:C(5,3),s1:1}),
  water: T('自來水廠','water',{cost:C(5,3),s1:1}),
  home:  T('住宅區','res',{max:99,maxLv:2,cost:[0,5,4],req:{1:[['power',1],['water',1]],2:[['power',2],['water',2],['sewage',1],['hall',3]]},s1:1}),   /* 12-06 家長：兩級改用原本 Lv1、Lv2 外觀 */   // 住宅不限間數（家長 11-20 23:33）
  plaza: T('市民廣場','res',{maxLv:1,cost:[0,7],req:[['home',1],['park',1],['sewage',1],['water',1],['power',1]]}),   /* 市民廣場：1 級、7 顆木星。12-10 家長：小朋友說太難 → 改成住宅區、社區公園、污水處理廠、自來水廠、發電廠都蓋好就可以 */
  sewage:T('污水處理廠','sewage',{cost:C(5,3),req:[['home',1]],s1:1}),
  trash: T('垃圾處理中心','trash',{maxLv:2,cost:C(5,2),req:{2:[['home',2]]},s1:1}),
  garden:T('菜園','farm',{maxLv:2,cost:C(4,2),req:[['water',1]],s1:1}),
  ranch: T('牧場','farm',{maxLv:2,cost:C(4,2),req:[['water',1]],s1:1}),
  // 農業（第二階段）
  orchard:T('果園','farm',{maxLv:2,cost:C(4,2),req:[['garden',1]],stage:2}), tea:T('茶園','farm',{maxLv:2,cost:C(4,2),req:[['garden',1]],stage:2}), agri:T('農產加工廠','farm',{maxLv:1,cost:[0,7],req:[['garden',1],['ranch',1],['orchard',1],['tea',1]],stage:2})   /* 12-02 17:46 家長：農產加工廠只有 1 級（用原本第二級外觀）、7 顆木星；先蓋菜園、牧場、果園、茶園。 */,
  // 美食區：全部只有一級、6 顆（家長 11-19 11:16）
  breakfast:T('早餐店','food',{size:'half',maxLv:1,cost:[0,6],req:[['garden',1],['ranch',1]]}),
  bakery:T('麵包店','food',{size:'half',maxLv:1,cost:[0,6],req:[['garden',2],['ranch',1]],stage:2}),
  icecream:T('冰淇淋店','food',{size:'half',maxLv:1,cost:[0,6],req:[['ranch',2],['orchard',1]],stage:2}),
  burger:T('漢堡披薩店','food',{size:'half',maxLv:1,cost:[0,6],req:[['garden',2],['ranch',2]],stage:2}),
  japanese:T('日式料理店','food',{size:'half',maxLv:1,cost:[0,6],req:[['garden',2],['pier',1]],stage:2}),
  // 12-28 家長：取消夜市，舊存檔退還原建造費；保留八家半格美食店。
  donut:T('甜甜圈店','food',{size:'half',maxLv:1,cost:[0,6],req:[['orchard',1],['bakery',1]],stage:2}), boba:T('珍珠奶茶店','food',{size:'half',maxLv:1,cost:[0,6],req:[['tea',1]],stage:2}), hotpot:T('火鍋店','food',{size:'half',maxLv:1,cost:[0,6],req:[['garden',1],['ranch',1]],stage:2}),
  // 商業與生活（家長 11-20 23:33、11-25 16:36：百貨公司、觀光飯店直接移除；12-03 家長改變主意：老街換成百貨公司＋飯店（一棟，id mall）；書店搬到其他區、改半格）
  shoe:T('鞋店','biz',{size:'half',maxLv:1,cost:[0,6],stage:2,only:'HEX-045'}),
  clothing:T('服飾店','biz',{size:'half',maxLv:1,cost:[0,6],stage:2,only:'HEX-045'}),
  market:T('市場','biz',{cost:C(5,3),req:{1:[['garden',1]],2:[['garden',1],['orchard',1]]}}),
  bank:T('銀行','biz',{maxLv:2,cost:C(5,2),req:{1:[['market',1]],2:[['any',['pier','train']]]},stage:2}),
  mall:T('百貨飯店','biz',{maxLv:1,cost:[0,7],req:[['home',1],['conv',1]],hallLv:5}),
  // 文化（家長 11-20 23:36：運動區併進文化區）
  art:T('美術館','culture',{maxLv:1,cost:[0,7],req:[['library',1]],stage:2}),
  music:T('音樂廳','culture',{maxLv:1,cost:[0,7],req:[['art',1]],hallLv:5}), aquarium:T('海生館','culture',{maxLv:1,cost:[0,7],req:[['pier',1],['market',1]],stage:2,hallLv:4}),
  gym:T('運動中心','culture',{size:2,maxLv:2,cost:[0,5,4],req:[['school',1]],cap:'hall',stage:2,hallLv:4}),   /* 家長 11-27 12:17：改成 2 格（Lv1 運動公園：專業跳水游泳池＋網球場；Lv2 加木星棒球場） */
  /* 自然科學（家長 11-28 01:20：只放恐龍博物館、動物園，各佔 2 格；植物園、兒童遊戲公園拿掉。08:16：恐龍博物館要市政廳 Lv4） */
  dino:T('恐龍博物館','nature',{size:2,maxLv:1,cost:[0,7],req:[['art',1]],hallLv:5}), zoo:T('動物園','nature',{size:2,maxLv:1,cost:[0,7],req:[['ranch',2]],hallLv:5})   /* 01-02 家長：恐龍博物館、動物園改成市政廳 Lv5 才開放 */,
  observatory:T('天文台','astro',{size:2,maxLv:2,cost:[0,5,4],req:{1:[['library',1]],2:[['hall',4]]},stage:2,hallLv:4}),   /* 家長 11-28 08:16：市政廳 Lv4 才開放 */
  // 醫療與安全（家長 11-20 23:16：醫院改成市政廳 Lv3 就開放）
  hospital:T('醫院','med',{cost:C(5,3),req:[['hall',3]],cap:'hall'}), firedept:T('消防總局','med',{req:[['water',1],['firestation',1]],maxLv:1,cost:[0,7],stage:2,hallLv:4}), police:T('警察總部','med',{req:[['home',1],['policebox',1]],maxLv:1,cost:[0,7],stage:2,hallLv:4}),   /* 家長 11-28 08:20：改名消防總局、警察總部，市政廳 Lv4 才開放 */
  // 其他區（半格）
  clinic:T('診所','other',{size:'half',maxLv:1,cost:[0,4],req:[['home',1]]}), conv:T('便利商店','other',{size:'half',maxLv:1,cost:[0,4],req:[['home',1]]}),
  park:T('社區公園','other',{maxLv:2,cost:C(4,2),req:{1:[['home',1]],2:[['home',2]]}})   /* 家長 11-13：公園改一整格（蓋在其他區會佔上下兩個半格） */,
  /* 家長 11-20 23:16：消防站、派出所改成市政廳 Lv2 就開放；11-21 07:09：只能蓋在 HEX-042（上下哪一半自己選） */
  firestation:T('消防站','other',{size:'half',maxLv:1,cost:[0,4],req:[['hall',2]],only:'HEX-042'}),
  policebox:T('派出所','other',{size:'half',maxLv:1,cost:[0,4],req:[['hall',2]],only:'HEX-042'}),
  temple:T('台灣傳統廟','biz',{maxLv:2,cost:C(4,2),req:[['home',1]],grow:1,stage:2}),
  stationery:T('文具店','other',{size:'half',maxLv:1,cost:[0,4],req:[['school',1]],stage:2}),
  bookstore:T('書店','biz',{maxLv:1,cost:[0,5],req:[['library',1]]}),
  // 交通（家長 11-19：碼頭只能蓋在 HEX-051；11-20 23:01：火車站只能蓋在 HEX-047）
  pier:T('碼頭','trans',{maxLv:2,cost:[0,5,4],req:{1:[['market',2]],2:[['hall',3]]},stage:2,only:'HEX-051'}),   /* 12-04：兩級（原 Lv2、Lv3 外觀） */
  train:T('火車站','trans',{maxLv:2,cost:[0,5,4],req:{1:[['pier',1],['market',2]],2:[['hall',3]]},stage:2,only:'HEX-047'}),   /* 12-04：兩級（原 Lv2、Lv3 外觀） */
  airport:T('機場','trans',{size:2,maxLv:1,cost:[0,7],req:[['train',2],['pier',2]],hallLv:5}),   /* 12-03：機場 2 格（049＋050）、1 級、7 顆（價格先照其他大建築，之後再排）；火車站 Lv2、碼頭 Lv2、市政廳 Lv5 */
};
export const MAXLV=Object.fromEntries(Object.entries(TYPES).map(([k,v])=>[k,v.maxLv]));
/* 一開始的位置：市政廳、市長的家；測試模式另外把 7 棟第一階段擺在預設位置（11-25：發電、污水、垃圾搬到新格子） */
export const HOME_PLOT={hall:'HEX-026',mayor:'HEX-027',school:'HEX-017'};
export const TEST_LAYOUT={aquarium:'HEX-040',hall:'HEX-026',school:'HEX-017',mayor:'HEX-027',power:'HEX-041',water:'HEX-001',sewage:'HEX-052',trash:'HEX-053',home:'HEX-024',garden:'HEX-002',ranch:'HEX-003',library:'HEX-018',hospital:'HEX-028',market:'HEX-023',clinic:'HEX-016-A',conv:'HEX-016-B',park:'HEX-037-A',breakfast:'HEX-035-A',bakery:'HEX-035-B'};

/* ---------- 規則：能不能蓋在這塊地、能不能升級 ---------- */
export const nameOfT=t=>TYPES[t]?TYPES[t].name:t;
export function occupied(B){ const o={}; for(const pid in B){ o[pid]=pid; for(const x of B[pid].occ||[]) o[x]=pid; } return o; }
export const instances=(B,t)=>Object.keys(B).filter(p=>B[p].t===t);
export const bestLv=(B,t)=>instances(B,t).reduce((a,p)=>Math.max(a,B[p].lv),0);
export const shownName=(B,pid)=>B[pid].name||nameOfT(B[pid].t);
/* 回傳 {why:'不能蓋的原因'} 或 {occ:[還要佔用的地]}；test＝測試模式（不管前置、上限、開放） */
/* ---------- 條件（每一級各自的條件；11-19 15:19） ---------- */
export const FOOD_SHOPS=Object.keys(TYPES).filter(t=>TYPES[t].zone==='food');
/* 這一級要先完成的條件清單：Lv1 加上「第二階段要市政廳 Lv3」；升級加上「不超過市政廳」 */
export function reqList(t,lv){ const ty=TYPES[t], r=ty.req, out=[];
  if(lv===1&&(ty.stage===2||ty.hallLv)) out.push(['hall',ty.hallLv||3]);   // 11-28：有 hallLv 的（恐龍博物館、天文台、運動中心、海生館）都要市政廳 Lv4   // hallLv：家長 11-27 15:27 海生館、運動中心要市政廳 Lv4
  const list=Array.isArray(r)?(lv===1?r:[]):(r[lv]||[]); out.push(...list);
  if(lv>=2&&ty.cap) out.push([ty.cap,lv]);
  const seen=new Set(); return out.filter(x=>{ const k=JSON.stringify(x); if(seen.has(k)) return false; seen.add(k); return true; }); }
/* 一個條件的狀態：ok 有沒有做到、have 現在幾級（或幾家）、need 要幾級（或幾家） */
export function reqState(B,it){
  if(it[0]==='any') return {kind:'any',ts:it[1],ok:it[1].some(x=>bestLv(B,x)>=1)};
  if(it[0]==='some'){ const have=it[1].filter(x=>bestLv(B,x)>=it[3]).length; return {kind:'some',ts:it[1],need:it[2],lv:it[3],have,ok:have>=it[2]}; }
  if(it[0]==='food'){ const have=FOOD_SHOPS.filter(x=>instances(B,x).length).length; return {kind:'food',need:it[1],have,ok:have>=it[1]}; }
  const have=bestLv(B,it[0]); return {kind:'one',t:it[0],need:it[1],have,ok:have>=it[1]}; }
export function reqText(st){
  if(st.kind==='any') return '要先蓋好'+st.ts.map(nameOfT).join('或');
  if(st.kind==='some') return '要有 '+st.need+' 個升到 Lv'+st.lv+'：'+st.ts.map(nameOfT).join('、');
  if(st.kind==='food') return '要先蓋好 '+st.need+' 家美食店';
  return st.need>1?`要先把${nameOfT(st.t)}升到 Lv${st.need}`:`要先蓋好${nameOfT(st.t)}`; }
export const unmet=(B,t,lv)=>SB.on?[]:reqList(t,lv).map(it=>reqState(B,it)).filter(s=>!s.ok);
/* 廟：同一格另一半 */
export const TEMPLE_OFFSET=-.66;
export const TEMPLE_FIT=[1,.94,.84];
export const legacyTempleHalf=(pid,rec)=>PLOTS[pid]?.half&&rec?.t==='temple'&&rec.lv===1&&!rec.occ?.length;
export const otherHalf=pid=>{ const p=PLOTS[pid]; return p&&p.half?p.tile+'-'+(p.side<0?'B':'A'):null; };
/* 這塊地是不是某種建築的專用地、這種建築有沒有指定的格子 */
function onlyWhy(t,p){ const ty=TYPES[t], ol=TILE_ONLY[p.tile];
  if(ol&&!ol.includes(t)) return '這一格只能蓋'+ol.map(nameOfT).join('和');
  if(ty.only&&p.tile!==ty.only) return ty.name+'要蓋在專用的那一格喔';
  return ''; }
/* 回傳 {why:'不能蓋的原因'} 或 {occ:[還要佔用的地]}；need:1＝是條件還沒做到（點了會跳提醒）；test＝測試模式（不管前置、上限、開放） */
export const SB={on:false};   /* 12-05 家長：測試模式改成直接用正式的建造清單（木星不限、不管前置條件、不存檔） */
export function canPlace(B,t,pid,test=false){
  const sb=SB.on&&!test;   // 12-05 家長：測試城市也要像正式版一樣只讓對的分區發亮、其他變暗；只放寬前置條件、上限、開放與否
  const ty=TYPES[t], p=PLOTS[pid], occ=occupied(B);
  if(!ty||!p) return {why:'這裡不能蓋'};
  // 新商業半格是專用地；即使試玩自動排版也不能塞入整格商業建築。
  if(p.tile==='HEX-045'||ty.only==='HEX-045'){const ow=onlyWhy(t,p); if(ow) return {why:ow};}
  if(ty.previewOnly) return {why:'目前只提供獨立測試'};
  if(occ[pid]) return {why:'這塊地已經有建築了'};
  if(!test){   /* 測試模式（家長 11-19 17:37）：不管分區、前置、上限、開放與否，全部可以自由蓋 */
    if(p.zone==='none') return {why:'這塊地還沒決定要蓋什麼喔'};
    if(ty.zone!==p.zone) return {why:'要蓋在'+ZONES[ty.zone].name};
    const ow=onlyWhy(t,p); if(ow) return {why:ow};
    if(ty.soon) return {why:'還在設計，之後開放'};   // 還沒畫好的建築，測試模式也不能蓋
    if(!sb){
    if(ty.soon||ty.draft) return {why:'還在設計，之後開放'};   // draft：已經畫好草稿、家長還沒確認，只有測試模式看得到
    if(ty.fixed) return {why:'一開始就蓋好了'};
    if(ty.s1&&!OPEN_S1) return {why:'快要開放了'};
    const n=instances(B,t).length; if(n>=ty.max) return {why:ty.max>1?`已經蓋了 ${n} 間，最多 ${ty.max} 間`:'已經蓋好了'};
    const u=unmet(B,t,1); if(u.length) return {why:reqText(u[0]),need:1};
    }
  }
  // 占地：半格直接蓋；整格蓋在被切開的格子要兩個半格都空；佔 2 格要旁邊同一區還有一格空地（有固定配對就只能用那一格）
  if(ty.size==='half'&&!p.half&&!test) return {why:'這種店要蓋在半格'};
  if(ty.size==='full'&&p.half){ const other=otherHalf(pid); if(occ[other]) return {why:'這一格的另一半已經有建築了'}; return {occ:[other]}; }
  if(ty.size===2){ if((t==='dino'||t==='zoo')&&p.half) return {why:'需要兩塊相鄰的完整土地'}; const pr=PAIR[p.tile];
    if(pr){ if(occ[pr]) return {why:'旁邊那一格已經有建築了'}; return {occ:[pr]}; }
    const nb=neighbors(p.tile).sort((m,n)=>(TILE[m].c===p.c)-(TILE[n].c===p.c)).find(n=>(test||TILE[n].zone===p.zone)&&!occ[n]&&((t!=='dino'&&t!=='zoo')||!onlyWhy(t,PLOTS[n]||{tile:n}))&&TILE[n].plots.length===1&&TILE[n].zone!=='none'&&!PAIR[n]); if(!nb) return {why:'旁邊要再有一塊同一區的空地'}; return {occ:[nb]}; }
  return {occ:[]};
}
/* 不能升級的原因（空字串＝可以升）；廟 Lv1→2 要同一格另一半空著 */
export function whyNoUp(B,pid){
  const r=B[pid], ty=TYPES[r.t];
  if(r.lv>=ty.maxLv) return '已經升到最高級了';
  if(ty.grow&&r.lv===1){ const o=otherHalf(pid), occ=occupied(B); if(o&&occ[o]&&occ[o]!==pid) return '旁邊的半格有建築了，廟沒辦法長大'; }
  if(SB.on) return '';
  const u=unmet(B,r.t,r.lv+1); if(u.length) return reqText(u[0]);
  return '';
}

/* ---------- 搬家／互換（家長 12-03）：免費，等級、名字都不變 ----------
   規則：只在同一區；空地→直接搬；同一區的其他建築→互換位置。
   大小：半格↔半格（只換這兩個半格）；整格↔半格＝整格的過去、那一格上的半格店（一家或兩家）過來（整塊格子對調，A 還是 A、B 還是 B）；整格↔整格；兩格↔兩格。
   市政廳、市長的家、有專用格的（發電廠…碼頭、消防站、派出所）不能搬。 */
const sizeOf=t=>TYPES[t].size;
const zoneOfPid=pid=>PLOTS[pid]?.zone;
export function movable(B,pid){ const r=B[pid]; if(!r) return false; const ty=TYPES[r.t]; if(!ty||ty.fixed||ty.previewOnly) return false;
  if(ty.only==='HEX-045') return true; // 可在同一格 A/B 對調，專用地規則仍由 onlyWhy 驗證
  if(ty.only) return false; if(Object.values(TILE_ONLY).some(l=>l.includes(r.t))) return false; return true; }
const retile=(pid,from,to)=>pid.replace(from,to);
/* 這一塊格子上有哪些建築（回傳它們的記錄地 pid）；佔 2 格的建築算在兩格上 */
function tileContents(B,tile){ const occ=occupied(B), out=new Set();
  for(const pid of TILE[tile].plots){ if(occ[pid]) out.add(occ[pid]); }
  for(const pid in B) for(const x of B[pid].occ||[]) if(x===tile) out.add(pid);
  return [...out]; }
/* 搬到空地：回傳 [{pid:要點的地, occ:[...]}] */
export function emptyTargets(B,pid){
  const r=B[pid], t=r.t, B2={...B}; delete B2[pid];
  const own=new Set([pid,...(r.occ||[])].map(x=>PLOTS[x]?.tile||x)), out=[], seenTile=new Set();
  const full=sizeOf(t)!=='half';
  for(const cand in PLOTS){ if(cand===pid) continue;
    if(full&&own.has(PLOTS[cand].tile)) continue;                 // 整格／兩格：自己現在這一格不算
    if(full&&seenTile.has(PLOTS[cand].tile)) continue;
    const P=PLOTS[cand]; if(P.zone!==TYPES[t].zone||onlyWhy(t,P)) continue;      // 搬家不管前置條件、上限（已經蓋好了），只看分區和有沒有空位
    if(sizeOf(t)==='half'&&!P.half) continue;
    const ok=canPlace(B2,t,cand,true); if(ok.why) continue;
    if((ok.occ||[]).some(x=>(PLOTS[x]||TILE[x]||{}).zone!==TYPES[t].zone)) continue;
    out.push({pid:cand,occ:ok.occ||[]}); if(full){ seenTile.add(PLOTS[cand].tile); for(const x of ok.occ||[]) seenTile.add(PLOTS[x]?.tile||x); } }
  return out; }
/* 互換：回傳 null（不行）或 {with:對方記錄地, from:[我這邊的建築 pid], to:[對方那邊的建築 pid], next:新的 B} */
export function swapPlan(B,a,b){
  if(a===b||!B[a]||!B[b]||!movable(B,a)||!movable(B,b)) return null;
  const ra=B[a], rb=B[b], sa=sizeOf(ra.t), sb=sizeOf(rb.t);
  if(zoneOfPid(a)!==zoneOfPid(b)) return null;
  const N={}; for(const k in B) N[k]=B[k];
  const put=(pid,rec,newPid,newOcc)=>{ const n={...rec}; if(newOcc&&newOcc.length) n.occ=newOcc; else delete n.occ; N[newPid]=n; };
  const okAt=(t,pid)=>!!PLOTS[pid]&&!onlyWhy(t,PLOTS[pid])&&(TYPES[t].size!=='half'||PLOTS[pid].half);
  if(sa===2||sb===2){
    if(!(sa===2&&sb===2)) return null;
    delete N[a]; delete N[b];
    put(a,ra,b,rb.occ); put(b,rb,a,ra.occ);
    return {with:b,from:[a],to:[b],next:N};
  }
  if(sa==='half'&&sb==='half'){
    delete N[a]; delete N[b]; if(!okAt(ra.t,b)||!okAt(rb.t,a)) return null;
    put(a,ra,b,null); put(b,rb,a,null);
    return {with:b,from:[a],to:[b],next:N};
  }
  const ta=PLOTS[a].tile, tb=PLOTS[b].tile; if(ta===tb) return null;
  const ca=tileContents(B,ta), cb=tileContents(B,tb);
  for(const c of [...ca,...cb]){ if(!movable(B,c)||sizeOf(B[c].t)===2) return null; }
  for(const c of ca) delete N[c]; for(const c of cb) delete N[c];
  for(const c of ca){ const np=retile(c,ta,tb); if(!okAt(B[c].t,np)) return null; put(c,B[c],np,(B[c].occ||[]).map(x=>retile(x,ta,tb))); }
  for(const c of cb){ const np=retile(c,tb,ta); if(!okAt(B[c].t,np)) return null; put(c,B[c],np,(B[c].occ||[]).map(x=>retile(x,tb,ta))); }
  return {with:b,from:ca,to:cb,next:N};
}
/* 這棟建築可以跟誰互換：回傳 {對方記錄地: plan}（半格店對換整格時，那一格上的每一家都算） */
export function swapTargets(B,a){
  const out={}; if(!movable(B,a)) return out;
  for(const b in B){ const plan=swapPlan(B,a,b); if(!plan) continue;
    out[b]=plan; for(const c of plan.to) if(!out[c]) out[c]=plan; }
  return out; }
export function applyBoard(next){ for(const k of Object.keys(S.b)) delete S.b[k]; Object.assign(S.b,next); save(); }

/* ---------- 存檔（版本 3：S.b 記每塊地的建築；版本 2 只記 lv，讀進來時自動搬到新地圖） ---------- */
const KEY='winston-city-v2';
const fresh=()=>({ver:4,explore:{},stars:0,slog:[],pass:'1234',city:'Winston City',zy:true,b:{'HEX-026':{t:'hall',lv:1},'HEX-027':{t:'mayor',lv:1}}});
export const S=fresh();
const int=(v,a,b)=>{ v=Math.floor(+v); return Number.isFinite(v)?Math.min(b,Math.max(a,v)):a; };
/* 階段15 出去玩（go_out.js）：今天日期、剩幾個 0.5 顆、帶不帶小狗、看過說明沒有 */
const cleanGo=g=>g&&typeof g==='object'?{d:/^\d{4}-\d\d-\d\d$/.test(g.d)?g.d:'',left:int(g.left,0,2),dog:g.dog===true,seen:g.seen?1:0,dogSeen:g.dogSeen?1:0,done:g.done?1:0}:undefined;
const cleanName=v=>{ v=String(v||'').trim().slice(0,8); return v||undefined; };
/* 地圖改分區後（11-25），舊存檔裡蓋在「已經不是這一區」的建築：幫它找一塊同一區的空地搬過去（不會不見） */
function findHome(b,t){ const ty=TYPES[t];
  const cand=Object.keys(PLOTS).filter(pid=>{ const p=PLOTS[pid]; return p.zone===ty.zone&&!onlyWhy(t,p); });
  if(ty.only) cand.sort((a,c)=>(PLOTS[c].tile===ty.only)-(PLOTS[a].tile===ty.only));
  for(const pid of cand){ if(ty.size==='half'&&!PLOTS[pid].half) continue; const r=canPlace(b,t,pid,true); if(!r.why) return {pid,occ:r.occ||[]}; }
  return null; }
/* 舊存檔的污水、垃圾：從 042、043 搬到南邊的新格子；11-25 16:46 那一版蓋在 052／053／054 的也搬到現在的位置（照建築種類找） */
const MOVED={'HEX-042':{sewage:'HEX-052'},'HEX-043':{trash:'HEX-053'},'HEX-052':{power:'HEX-041',sewage:'HEX-052'},'HEX-053':{sewage:'HEX-052',trash:'HEX-053'},'HEX-054':{trash:'HEX-053'}};
/* 把任何版本的存檔整理成合法的版本 3（舊存檔：市政廳、市長的家、學校搬到新地圖的位置） */
const OLD3=Object.fromEntries(Object.keys(ART_LV).map(t=>[t,[1,1,2]]));
function normalize(j){
  const out={ver:4,explore:cleanExplore(j.explore),go:cleanGo(j.go),stars:int(j.stars,0,99999),pass:/^\d{4}$/.test(j.pass)?j.pass:'1234',city:String(j.city||'Winston City').trim().slice(0,16)||'Winston City',zy:j.zy!==false,
    slog:(Array.isArray(j.slog)?j.slog:[]).slice(-500).map(e=>({d:String(e.d||'').slice(0,10),t:e.t?String(e.t).slice(0,10):undefined,why:String(e.why||'').slice(0,40),n:int(e.n,-99,99)})),b:{}};
  const homeless=[];
  if(j.b&&typeof j.b==='object'){
    for(let pid in j.b){ const r=j.b[pid];
      if(r?.t==='nightmarket'){ out.stars=Math.min(99999,out.stars+6); continue; } // 舊夜市撤除後只在此次讀取退還建造費，存檔不再包含夜市
      if(!r||!TYPES[r.t]||TYPES[r.t].soon) continue;
      if(MOVED[pid]&&MOVED[pid][r.t]) pid=MOVED[pid][r.t];
      const rec={t:r.t,lv:int(Array.isArray(OLD3[r.t])&&(+j.ver||3)<4?OLD3[r.t][Math.min(3,Math.max(1,int(r.lv,1,3)))-1]:r.lv,1,TYPES[r.t].maxLv)};   /* 12-04：存檔版本 3→4，三級建築改兩級：原 Lv1、2→1，原 Lv3→2 */ const nm=cleanName(r.name); if(nm) rec.name=nm;
      if(rec.t==="mayor" && typeof r.dog==="string" && r.dog.trim()) rec.dog=r.dog.trim().slice(0,6);
      const p=PLOTS[pid];
      if(!p||(p.zone!==TYPES[r.t].zone&&!(p.zone==='other'&&p.half&&r.t==='temple'))||onlyWhy(r.t,p)){ homeless.push(rec); continue; }
      if(Array.isArray(r.occ)) rec.occ=r.occ.filter(x=>PLOTS[x]||TILE[x]).slice(0,2);
      if(TYPES[r.t].size===2&&PAIR[p.tile]) rec.occ=[PAIR[p.tile]];
      out.b[pid]=rec; }
  } else if(j.lv&&typeof j.lv==='object'){                         // 版本 2 → 3
    const hl=int(j.lv.hall,1,5); out.b[HOME_PLOT.hall]={t:'hall',lv:hl}; out.b[HOME_PLOT.mayor]={t:'mayor',lv:Math.min(hl,int(j.lv.mayor,1,5))};
    const sl=hl<2?0:Math.min(hl,int(j.lv.school,0,3)); if(sl) out.b[HOME_PLOT.school]={t:'school',lv:sl};
  }
  for(const rec of homeless){ const h=findHome(out.b,rec.t); if(!h) continue; out.b[h.pid]=rec; if(h.occ.length) rec.occ=h.occ; }   // 碼頭、火車站、搬了分區的建築，自動搬到對的地
  if(!instances(out.b,'hall').length) out.b[HOME_PLOT.hall]={t:'hall',lv:1};
  if(!instances(out.b,'mayor').length) out.b[HOME_PLOT.mayor]={t:'mayor',lv:1};
  return out;
}
/* ?goout=1：給家長看「出去玩」介面的示範城市，不讀也不寫存檔（goout=nodog 沒養小狗、goout=lv3 市政廳還差一級） */
const DEMO=typeof location==='undefined'?null:new URLSearchParams(location.search).get('goout');
if(DEMO) Object.assign(S,{stars:30,b:{'HEX-026':{t:'hall',lv:DEMO==='lv3'?3:+DEMO===5?5:4},'HEX-027':{t:'mayor',lv:4,...(DEMO==='nodog'?{}:{dog:'小黃'})},'HEX-024':{t:'home',lv:2},'HEX-025':{t:'plaza',lv:1},'HEX-017':{t:'school',lv:2},'HEX-018':{t:'library',lv:2},'HEX-041':{t:'power',lv:1},'HEX-002':{t:'garden',lv:2},'HEX-037-A':{t:'park',lv:2,occ:['HEX-037-B']},'HEX-019':{t:'art',lv:1},'HEX-020':{t:'music',lv:1},'HEX-029':{t:'gym',lv:2,occ:['HEX-030']},'HEX-011':{t:'zoo',lv:1,occ:['HEX-012']},'HEX-009':{t:'observatory',lv:1,occ:['HEX-010']},'HEX-051':{t:'pier',lv:2},'HEX-022':{t:'bookstore',lv:1},'HEX-023':{t:'mall',lv:1},'HEX-032':{t:'market',lv:3},'HEX-045-A':{t:'clothing',lv:1},'HEX-045-B':{t:'shoe',lv:1},'HEX-016-A':{t:'stationery',lv:1},'HEX-016-B':{t:'conv',lv:1},'HEX-035-A':{t:'breakfast',lv:1},'HEX-035-B':{t:'bakery',lv:1},'HEX-036-B':{t:'icecream',lv:1},'HEX-036-A':{t:'donut',lv:1},'HEX-044-A':{t:'japanese',lv:1},'HEX-044-B':{t:'burger',lv:1},'HEX-046-A':{t:'boba',lv:1},'HEX-046-B':{t:'hotpot',lv:1}}});
else try{ const j=JSON.parse(localStorage.getItem(KEY)||'null'); if(j&&typeof j==='object') Object.assign(S,normalize(j)); }catch(e){}
export function save(){ if(SB.on||DEMO) return; try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} }
export function reset(){ for(const k of Object.keys(S)) delete S[k]; Object.assign(S,fresh()); save(); }
save();   // 舊存檔讀進來後馬上存成新版本

/* ---------- 家長功能用的資料和工具 ---------- */
export const DAILY_MAX=5;            // 每天最多發幾顆，超過會提醒家長
export const REASONS=[['好好吃飯',1],['好好睡覺',1],['照顧妹妹',1],['整理房間',1],['考試獎勵',0],['唸書獎勵',0]];   // [理由, 預設顆數；0＝每次自己選]
const pad=n=>String(n).padStart(2,'0');
export const todayKey=()=>{ const d=new Date(); return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); };
export function givenToday(){ const t=todayKey(), md=t.slice(5).replace('-','/'); return S.slog.filter(e=>e.t?e.t===t:e.d===md).reduce((a,e)=>a+e.n,0); }
/* 匯出／匯入存檔：一串文字，貼到 LINE Keep 記事本就能搬到另一台（舊的 WC1 文字也讀得懂） */
export function exportSave(){ return 'WC1:'+btoa(unescape(encodeURIComponent(JSON.stringify({ver:4,explore:S.explore,stars:S.stars,pass:S.pass,city:S.city,zy:S.zy,go:S.go,b:S.b,slog:S.slog})))); }
export function parseSave(text){
  try{
    text=String(text||'').trim();
    if(!text.startsWith('WC1:')) return {err:'這不是存檔文字，要以 WC1: 開頭'};
    const raw=JSON.parse(decodeURIComponent(escape(atob(text.slice(4).replace(/\s+/g,''))))); if(!raw||typeof raw!=='object'||Array.isArray(raw)||(!raw.b&&!raw.lv)||!Number.isFinite(raw.stars))return {err:'存檔格式不完整'}; return {data:normalize(raw)};
  }catch(e){ return {err:'讀不懂這串文字，請確認有完整複製'}; }
}
export function applySave(d){ for(const k of Object.keys(S)) delete S[k]; Object.assign(S,normalize(d)); save(); }
