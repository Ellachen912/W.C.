/* Winston City 市長與 Avery：午後花園 V6 四個動作的路線（家長 12-17 定案：一般動作，每個地方都可以有）。
   動作本身在 vip_v6.js（餵鳥 feedBird、草裙舞 hula、揮棒 batSwing）；另一個人站著拍手、看向做動作的那個人（clapWatch，vip_common.js）。
   不用每棟手寫：這裡替每棟「有戶外站位的建築」自動加三組，站位直接借用那棟裡居民（和市長、Avery）本來就會站著做動作的位置
   （act 是 stand、look 的站位；不借用坐、蹲、拿東西、節慶專屬、特殊物件的站位），進出路線也照那一組的。
   組名：vipFeed、vipHula、vipBat。第 0 個位置市長、第 1 個 Avery（byRole）；兩人到齊才一起開始（sync），固定 12 秒（fixed）。
   機率不在這裡調：pool:'general' 共用 vip_plan.js 的 POOL_P。 */
const OK_WHO=w=>w==='*'||(Array.isArray(w)&&w.some(x=>['*','市長','Avery','大人','小孩','小女孩'].includes(x)));
const BAD=['gardenAction','script','actionOnly','childPickup','kidGift','mail','nyBow','inside','stairs','family','sync'];
const usable=s=>s&&s.at&&(s.act==='stand'||s.act==='look')&&s.seat==null&&!s.pair&&!s.treat&&!s.stand&&!s.deer;
const SEC=[12,12];

function source(groups){
  let best=null;
  for(const [gn,G] of Object.entries(groups)){
    if(!G||!Array.isArray(G.stay)||G.pool==='festival'||G.pool==='special'||!OK_WHO(G.who)||BAD.some(k=>G[k])||!G.door) continue;
    const stays=G.stay.filter(usable);
    if(stays.length&&(!best||stays.length>best.stays.length)) best={gn,G,stays};
  }
  return best;
}
/* 兩個站位：同一組有兩個以上就用前兩個；只有一個就在旁邊（垂直面向的方向）錯開 .3 */
function pair(stays){
  const a=stays[0];
  if(stays[1]) return [a,stays[1]];
  const f=a.face||[a.at[0],a.at[1]+1], dx=f[0]-a.at[0], dz=f[1]-a.at[1], d=Math.hypot(dx,dz)||1;
  return [a,{...a,at:[+(a.at[0]-dz/d*.3).toFixed(2),+(a.at[1]+dx/d*.3).toFixed(2)]}];
}
const stay=(s,act,face)=>({at:s.at,act,face:face||s.face||[s.at[0],s.at[1]+1],...(s.go?{go:s.go}:{}),sec:SEC});

export function v6Groups(groups){
  const src=source(groups); if(!src) return {};
  const {G}=src, [m,a]=pair(src.stays);
  const base={pool:'general',who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,door:G.door,in:G.in||[],out:G.out||[]};
  return {
    vipFeed:{...base,stay:[stay(m,'clapWatch',a.at),stay(a,'feedBird')]},      // Avery 餵鳥，市長站著拍手看 Avery
    vipHula:{...base,stay:[stay(m,'hula'),stay(a,'hula')]},                    // 兩人各自跳草裙舞
    vipBat:{...base,stay:[stay(m,'batSwing'),stay(a,'clapWatch',m.at)]},       // 市長揮棒，Avery 站著拍手看市長
  };
}

/* 規則文件「暫停中」的地點（美食區各店、寺廟、恐龍館、海生館、動物園、購物中心）：要以區域補齊配合動作才恢復，所以這裡也不加（家長沒說恢復前不動） */
const PAUSED=new Set(['temple','dino','zoo','aquarium','mall','boba','bakery','breakfast','icecream','hotpot','donut','burger','japanese']);

/* 包一層：每一級的 groups 多出上面三組，其餘（含原本的 getter）都不動 */
export function withV6(file,type){
  if(PAUSED.has(type)) return file;
  const lv={};
  for(const k of Object.keys(file.lv)){
    const L=file.lv[k], W=Object.create(L);
    Object.defineProperty(W,'groups',{get(){ const g=L.groups; return {...g,...v6Groups(g)}; },enumerable:true,configurable:true});
    lv[k]=W;
  }
  return {...file,lv};
}
