/* 市長與 Avery 的「下一個要做什麼」（家長 12-16）。
   目標：小朋友一天只玩十分鐘左右，要讓他在最短的時間看到最特殊的東西。
   三種分區：
     'general'  一般動作（站著看、坐長椅、進建築裡面…）
     'special'  特殊動作（吃冰淇淋、拜拜、拿紀念氣球、盪鞦韆、茶桌、摸小狗、握手、叉腰…）
     'festival' 節慶動作（節慶時間：聖誕、農曆新年、元宵都算；廣場、市政廳的活動，以及市長家院子的互動）
   以後新增動作：在路線檔的組（group）加 pool:'special' 或 pool:'festival'，就共用下面這組機率；沒標就看 SPECIAL_ACTS。
   規劃文件：專案《Winston City 市長與 Avery 動作系統規劃（12-16）》。 */

/* 挑分區的機率（共用）；數字是起始值，用遊戲內統計（?dev=1）看真實比例再調 */
/* 12-17 23:00 家長：不再用機率選動作（照優先順序，見 chooseOrder）；下面數字只留給 ?dev=1 統計對照，選動作不用 */
export const POOL_P={ normal:{special:.75,general:.25,festival:0}, festival:{festival:.80,special:0,general:.20} }   // 節慶時間：節慶專屬 80%，其餘（平常的特殊＋一般）都算「節慶時間的一般」20%（家長 12-17）;
/* 出門範圍（格）：一般動作近一點，特殊、節慶可以走遠一點（市長走路加快了） */
export const RANGE={ general:{normal:8,festival:10}, special:{normal:14,festival:14}, festival:{normal:14,festival:20} };
/* 特殊動作停留變長（原本 8～16 秒太短，剛看到就走了） */
export const STAY_SCALE={ general:1, special:1.6, festival:1.6 };

/* 這些動作算特殊（路線檔 stay 裡的 act） */
export const SPECIAL_ACTS=new Set(['icecream','pray','pat','gingerbread']);   // 12-17 家長：特殊＝要搭配場地特有物件；餵鳥（crouch）改一般，叉腰（proud）、握手取消
/* 節慶時間，這些建築裡的活動都算節慶動作（廣場、市政廳有節慶布置） */
export const FEST_TYPES=new Set(['plaza','hall','mayor','fashion']);

/* 家族（family）：路線檔的組寫 family:'dog'，同一建築裡同家族的組整組算一個選項（visit.js 的 groupFamilies）。小狗互動以後不管加幾種，都只佔一個選項（12-23：撿球、點心、拔河、洗澡、挖寶、躲貓貓；平常算特殊、節慶期間算節慶，寫在 visits/mayor.js 的 pool，不列在下面的分類表）。 */
export const FAMILIES=['dog'];

/* ★ 動作分類表（家長 12-18 07:03）：每個動作是一般、特殊還是接續，只寫在這裡一次。
   動作放到哪裡（visits/stations.js 等路線檔）都不用再寫分類，排程自動查這張表；要改分類就改這裡，規則文件 docs/市長與Avery新增動作規則（必讀）.md「十、動作總表」照抄這張表。
   新動作進遊戲時在這裡加一行。clapWatch（站著拍手看對方）是配合別人的，不列。 */
/* 12-24 家長：平常動作全部改成特殊（下面各行舊備註裡的「一般」以這行為準） */
export const ACT_POOL={
  xSchoolAwards:'special', xPlanetNight:'special',
  xSchoolRelay:'special',
  xFoodBoba:'special', xFoodHotpot:'special',
  xShopShoe:'special', xShopClothing:'special', xLemon:'special', xPickTomato:'special', xPickEggplant:'special', xGarden:'special', xPickPumpkin2:'special', xPickCarrot:'special', xPickCarrot2:'special', xPickPumpkin:'special', xPickTea:'special',
  xFoodBreakfast:'special', xFoodBurger:'special', xFoodPizza:'special',
  xFoodJapanese:'special',xFoodJapaneseSit:'special',
  feedBird:'special', feedHelp:'special', bubbles:'special', stationChat:'special', bubbleDuo:'special',   // feedHelp：餵鳥時市長拿飼料袋（12-18）
  flower:'special', jupiter:'special',   // 12-19 修正：這兩個原本被寫進上一行的註解裡，沒有真的列進表（結果一樣是一般）
  hula:'special', batSwing:'special', pretendPitch:'special', benchSnack:'special', wish:'special', hop:'special', paintPlaza:'special',   // 12-19 01:02 家長：揮棒改一般；牽手繞廣場（plazaWalk）整個取消
  singMayor:'special', singAvery:'special', paintPlanets:'special', readBook:'special',   // 12-19 01:02 家長：唱歌一般、畫八大行星特殊；一起看書是長椅組（特殊）。12-19 15:28 動作已寫進 vip_pair.js，還沒放到任何地點
  picnic:'special',   // 12-19 19:16 家長：草地野餐算特殊（要很大的空地，放哪裡家長決定）
  smileEach:'bridge', nodEach:'bridge', swayEach:'bridge', clapShort:'bridge', takeHand:'bridge',
};
/* ★ 誰做（家長 12-19 00:42 同意、01:02 定）：pair＝雙人（兩人一起做）、mayor＝市長單人、avery＝Avery 單人、either＝兩人都可以單獨做。
   和上面的類別分開標。沒寫的都是雙人。12-19 18:48 起排程照這張表挑單人動作（soloActs，用在 visits/stations.js 的各自做事）。 */
export const ACT_WHO={
  xSchoolAwards:'pair', xPlanetNight:'pair',
  xSchoolRelay:'pair',
  xFoodBoba:'pair', xFoodHotpot:'pair',
  xShopShoe:'pair', xShopClothing:'pair', xLemon:'pair', xPickTomato:'pair', xPickEggplant:'pair', xGarden:'pair', xPickPumpkin2:'pair', xPickCarrot:'pair', xPickCarrot2:'pair', xPickPumpkin:'pair', xPickTea:'pair',
  xFoodBreakfast:'pair', xFoodBurger:'pair', xFoodPizza:'pair',
  xFoodJapanese:'pair',xFoodJapaneseSit:'pair',
  pretendPitch:'mayor',
  batSwing:'mayor',     // 揮棒：一般、市長單人（有「A 之一」的站點 Avery 同時餵鳥或吹泡泡，沒有的站點 Avery 在旁邊觀看）
  feedBird:'avery',     // 餵鳥：一般、Avery 單人
  stationChat:'pair', bubbleDuo:'pair', bubbles:'avery',      // 吹泡泡：一般、Avery 單人（12-19 09:08 拿掉市長那段）
  singMayor:'pair', singAvery:'pair',   // 唱歌：一般、雙人（一人唱、另一人轉頭看著打拍子）
  paintPlanets:'pair',  // 畫八大行星：特殊、雙人
  readBook:'pair',      // 一起看書：特殊（長椅組）、雙人
  picnic:'pair',        // 草地野餐：特殊、雙人
};
/* 一組裡有表上的動作：有特殊就是特殊，否則照表（接續動作的測試組當一般） */
/* ★ 12-19 18:48 家長：排程照上面兩張表自己挑單人動作（各自做事）。
   soloActs('mayor'|'avery', 這個區塊放了哪些特殊單人動作) → 這個人可以單獨做的動作：
     誰做是自己（或 either 兩人都可以），而且分類表上有；一般的每個有站點的區塊都可以做，特殊的只在 visits/stations.js 的 SOLO_PLACE 寫了的區塊做。
   新增單人動作：ACT_POOL、ACT_WHO 各加一行，動作本身要真的能讓那個人一個人做（either 要兩個人的版本都寫好），visit.js 的 VIP_ACTS 加代號。 */
export function soloActs(role,placedHere=[]){
  return Object.keys(ACT_WHO).filter(a=>(ACT_WHO[a]===role||ACT_WHO[a]==='either')&&(ACT_POOL[a]==='general'||(ACT_POOL[a]==='special'&&placedHere.includes(a))));
}
export function poolOfActs(stay){ let p=null; for(const s of stay||[]){ const q=ACT_POOL[s.treat]||ACT_POOL[s.act]; if(q==='special') return 'special'; if(q) p=p||q; } return p==='bridge'?'general':p; }
export function poolOf(type,gn,G,fest){
  if(G.bench) return 'special';                       // 12-18 09:58 家長：長椅組（坐長椅、之後的長凳點心等）都是特殊
  const t=poolOfActs(G.stay); if(t) return t;          // 分類表上有的動作，一律照表
  if(G.pool) return G.pool;                           // 路線檔明確標了就用標的（新動作一律這樣）
  if(G.childPickup) return 'special';                 // 動物園、恐龍館、水族館的紀念氣球：特殊（家長 12-17）
  if(G.inside) return 'general';                      // 進建築裡面：小朋友看不到
  const stay=G.stay||[];
  return (G.gardenAction||stay.some(s=>SPECIAL_ACTS.has(s.act)||s.treat))?'special':'general';
}

/* 看過的記錄：同一種動作剛看過就降低權重，十分鐘內盡量看到不一樣的 */
const seen=new Map();
const nowS=()=>performance.now()/1000;
export function noteSeen(key){ const e=seen.get(key); seen.set(key,{n:(e?e.n:0)+1,t:nowS()}); }
export function seenWeight(key){ const e=seen.get(key); if(!e) return 1; const age=nowS()-e.t; const n=e.n*(age<480?1:.4); return 1/(1+1.6*n); }

/* cands: [{p,gn,G,pool,key}]；回傳排好順序的陣列（第一個最想去，後面是備案） */
export function chooseOrder(cands,{fest,lastKey}={}){
  const P=fest?POOL_P.festival:POOL_P.normal, by={special:[],general:[],festival:[]};
  for(const c of cands) by[c.pool].push(c);   // 12-17 22:37 家長：節慶時間不再把平常的特殊併入一般
  /* 12-17 23:00 家長：不算機率，照優先順序：節慶 ＞ 特殊 ＞ 一般；同一類裡隨機（看過的降權重） */
  const out=[];
  for(const pool of ['festival','special','general']){ const arr=by[pool];
    while(arr.length){ const w=arr.map(c=>seenWeight(c.key)*(c.key===lastKey?.2:1)), sum=w.reduce((a,b)=>a+b,0);
      let q=Math.random()*sum, i=0; for(;i<arr.length-1;i++){ q-=w[i]; if(q<=0) break; } out.push(arr.splice(i,1)[0]); } }
  return benchTogether(out);
}
/* 12-18 09:58 家長：長椅組（G.bench）一旦開始，就把同一棟的長椅組全部做完再走 → 排好的順序裡，同一棟的長椅組動作接在第一個長椅組動作後面（長椅組裡的順序還沒定，先隨機） */
export function benchTogether(out){
  const res=[], used=new Set();
  for(const c of out){ if(used.has(c)) continue; res.push(c); used.add(c);
    if(c.G?.bench) for(const d of out) if(!used.has(d)&&d.G?.bench&&d.p===c.p){ res.push(d); used.add(d); } }
  return res;
}

/* 12-17 家長：動作連貫性。做完一個動作，先選附近（NEAR 以內，含同一棟）的動作，附近的以特殊優先（節慶時間以節慶・特殊優先）；
   附近只剩一般就做附近的一般；附近都沒有（或最近 3 次都做過）才去遠的地方（照 chooseOrder 的機率）。 */
export const NEAR=12;   // 12-17：改成實際走路長（沿人行道）12 以內算附近，約走 50 秒；原本是直線 8   // 一格六角形半徑 4.2，相鄰兩棟中心約 7.3：同一棟＋隔壁一圈
export function chooseNear(cands,{fest,lastKey,recent=[],cur=null}={}){
  const rank=c=>c.pool==='festival'?0:c.pool==='special'?1:2;   // 12-17 23:00 家長：節慶 ＞ 特殊 ＞ 一般
  /* 12-17 家長 17:54：節慶時間，市長的家、市政廳、市民廣場的動作最優先（節慶動作先），其次才照附近優先 */
  const out=[];
  if(fest){ const top=cands.filter(c=>FEST_TYPES.has(c.type)&&!recent.includes(c.key));
    for(const r of [0,1,2]){ const arr=top.filter(c=>rank(c)===r); while(arr.length){ const w=arr.map(c=>seenWeight(c.key)*(c.key===lastKey?.2:1)*(c.p===cur?2:1)), sum=w.reduce((a,b)=>a+b,0);
      let q=Math.random()*sum, i=0; for(;i<arr.length-1;i++){ q-=w[i]; if(q<=0) break; } out.push(arr.splice(i,1)[0]); } }
    cands=cands.filter(c=>!out.includes(c)); }
  const near=cands.filter(c=>c.d<=NEAR&&!recent.includes(c.key)), far=cands.filter(c=>!near.includes(c));
  for(const r of [0,1,2]) for(const same of [true,false]){ const arr=near.filter(c=>rank(c)===r&&(c.p===cur)===same);   // 同一棟先（家長 12-17：同一棟優先接 2～3 個不同動作）
    while(arr.length){ const w=arr.map(c=>seenWeight(c.key)*(c.key===lastKey?.2:1)), sum=w.reduce((a,b)=>a+b,0);
      let q=Math.random()*sum, i=0; for(;i<arr.length-1;i++){ q-=w[i]; if(q<=0) break; } out.push(arr.splice(i,1)[0]); } }
  return out.concat(chooseOrder(far,{fest,lastKey}));
}

export const seenKeys=()=>[...seen.entries()].map(([k,e])=>k+'×'+e.n);   // 測試統計面板用

/* 12-17 22:37 家長：市長、Avery 會去的區塊（只有這些地方）。同一組的建築：這一棟做完才走去同一組的下一棟；整組做完就在附近牽手散步，散步完回到同一棟再做一輪。不同組之間不走路（只有剛開遊戲、或這一棟完全沒有動作可做時才換）。 */
export const BLOCKS={ plaza:['plaza'], hall:['hall'], mayor:['mayor'], culture:['music','art','aquarium'], animal:['zoo','dino'], park:['park'],
  food:['breakfast','bakery','icecream','burger','japanese','donut','boba','hotpot'], fashion:['shoe','clothing'], reading:['library'] };
/* 12-17 23:13 家長：音樂廳美術館海生館、動物園恐龍館、美食區還沒開放（動作太少），先不去；站點保留，開放時把區塊名稱加進 OPEN */
export const OPEN=new Set(['plaza','hall','mayor','fashion','reading']);   // 12-17 23:23 家長：公園也先不開放
export const BLOCK_OF=Object.fromEntries(Object.entries(BLOCKS).filter(([k])=>OPEN.has(k)).flatMap(([k,ts])=>ts.map(t=>[t,k])));
/* 12-17 23:00 家長接受：動作做完要不要接「接續動作」（接續動作的姿勢由另一個 AI 做，還沒進遊戲；進來後 visit.js 在動作結束時播）。
   原則：結束時換場景或換姿勢（進出建築、上下屋頂、從椅子／鞦韆起身、散步）＝不接；結束時兩人站在原地＝要接。 */
export function needsBridge(G,acts){
  if(acts.includes('xSchoolRelay')) return false;
  if(acts.includes('wish')) return false;   // 12-24 噴泉許願以鞠躬結束；接「牽起手」會把兩人拉到正中間＝噴泉裡面
  if(G.inside||G.script==='scope'||G.gardenAction==='swing'||G.gardenAction==='tea'||G.stairs) return false;
  if((acts||[]).some(a=>a==='sit'||a==='plazaWalk'||a==='picnic'||a==='xDeer'||/^x(Shop|Food|Lemon|Pick)/.test(a))) return false;   /* 12-25 購物組最後已經對看點頭、跳一下收尾 */    // 12-19 草地野餐是坐著做的（規則 2-3：坐著的不接）；12-23 17:31 摸麋鹿最後已經拍手收尾，直接走，不再接一個   // 繞廣場散步＝散步，不接
  return true;
}
/* 剛做完的動作裡已經在拍手的，接續動作不挑「拍手一下」 */
export const CLAPPED=new Set(['clapWatch','clap','xDeer','xSnowman']);   // 12-19：揮棒時 Avery 改成只觀看、不拍手，揮棒做完可以接「拍手一下」   // 12-18 餵鳥市長改拿飼料袋、不拍手了

