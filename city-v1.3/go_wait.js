/* 出去玩：兩人站在建築物的平台上，等小朋友點發光的底座（家長 01-01）。框哪裡、做什麼在 go_places.js */
import * as THREE from 'three';
import { makeHint, hintAt } from './vip_cart.js?v=bakery0102c';
import { wrapClauses } from './clause.js?v=hint0102e';
import { placeOf } from './go_places.js?v=bakery0102c';
const flat=y=>(x,z)=>[x,y,z];
let cur=null; const turn=new Map();
/* 01-01 家長：小卡片先說接下來要做什麼。鍵＝店的類型:動作組，或只有動作組 */
const SAY={
  'breakfast:vipBreakfast':'一起來吃熱騰騰的湯包！',
  'bakery:vipBakery':'不知道今天出爐什麼麵包？',
  'icecream:vipFood':'一起來吃冰淇淋！',
  'icecream:vipFoodSit':'一起來吃聖代！',
  'donut:vipFood':'甜甜圈好多種類，好難選！',
  'donut:vipFoodSit':'甜甜圈好多種類，好難選！',
  'japanese:vipJapanese':'一起來吃熱呼呼的鯛魚燒！',
  'japanese:vipJapaneseSit':'一起來吃熱呼呼的三色糰子！',
  'burger:vipBurger':'最喜歡吃漢堡了！',
  'burger:vipPizza':'最喜歡吃披薩了！',
  'boba:vipFood':'最喜歡喝珍珠奶茶了！',
  'hotpot:vipFood':'最喜歡吃火鍋了！',
  'conv:vipConv':'不知道有沒有推出新的產品？',
  'stationery:vipShop':'不知道有沒有推出新的文具？',
  'mall:vipShop':'來看看有什麼新的東西！',
  'clothing:vipShop':'好期待買新的衣服！',
  'shoe:vipShop':'好期待買新的鞋子！',
  'market:vipShop':'好期待買新鮮的水果！',
  'bookstore:vipShop':'進書店找書去囉！',
  'library:vipShop':'挑一本書，準備看故事囉！',
  'vipDoor':'挑一本書，準備看故事囉！',
  'vipShelf':'到書架前，抽一本來看吧！',
  'go_bubbleDuo':'大家來吹泡泡！',
  'go_bubbles':'大家來吹泡泡！',
  'go_feedBird':'大家來餵小鳥！',
  'go_paintPlaza':'大家來畫廣場！',
  'go_trike':'大家來騎腳踏車！',
  'go_picnic':'大家來野餐！',
  'go_stationChat':'大家來聊聊天！',
  'vipOffice':'大家來看市長辦公！',
  'vipBenchSnack':'大家來坐著看書、吃點心！',
  'go_bench':'大家來坐著看書、吃點心！',
  'v_wish':'大家來許願！',
  't_splash':'大家來放紙船！',
  'go_home':'要開門回家囉！',
  'go_blocks':'現在是 Avery 的遊戲時間！',
  'go_bunny':'現在是 Avery 的遊戲時間！',
  'yardSwing':'坐好抓緊，要盪起來囉！',
  'yardLemon':'檸檬成熟了！',
  'yardScope':'爬上屋頂，要找星星囉！',
  'yardTea':'下午茶時間，休息一下！',
  'go_paintPlanets':'來畫太陽系的八大行星囉！',
  'go_singAvery':'噓，音樂會開始了！',
  'go_jupiter':'快來找最大的行星，木星！',
  'go_hula':'穿上草裙，準備扭一扭！',
  'go_hop':'格子畫好了，準備跳囉！',
  'schoolRelay':'接力賽快開始了！',
  'go_dribble':'現在是市長的運動時間！',
  'go_batSwing':'現在是市長的運動時間！',
  'go_pretendPitch':'現在是市長的運動時間！'};
const GARDEN={
  'tomato':'準備採收番茄囉！',
  'eggplant':'準備採收茄子囉！',
  'pumpkin':'準備採收南瓜囉！',
  'carrot':'準備採收紅蘿蔔囉！',
  'wheat':'準備採收麥子囉！',
  'water':'拿起水壺，幫植物喝水！',
  'mill':'來磨麥子，變成麵粉！',
  'cart':'把菜放上車，準備出發！',
  'barn':'要把菜收進倉庫囉！'};
export const gardenSay=k=>GARDEN[k];
/* 01-02 果園：照菜園的句型 */
const ORCHARD={
  'orange':'準備採收橘子囉！',
  'apple':'準備採收蘋果囉！',
  'pear':'準備採收梨子囉！',
  'barn':'要把水果收進農舍囉！',
  'juice':'來榨新鮮的果汁囉！'};
export const orchardSay=k=>ORCHARD[k];
/* 01-01 家長：早餐店、日料、麵包店的品項之後會換 → 句子固定、品項名另外放。換品項只改 ITEM（新名字要在 zy.js 加注音） */
export const ITEM={'breakfast:vipBreakfast':'湯包','japanese:vipJapanese':'鯛魚燒','japanese:vipJapaneseSit':'三色糰子'};
const LINE={'breakfast:vipBreakfast':n=>`一起來吃熱騰騰的${n}！`,'japanese:vipJapanese':n=>`一起來吃熱呼呼的${n}！`,'japanese:vipJapaneseSit':n=>`一起來吃熱呼呼的${n}！`};
/* 01-01 家長：有購買介面的店，挑完再跳一張「選之後」的卡片（兩樣用「和」接起來） */
const PICKED={conv:n=>`買到${n}了，好開心！`,stationery:n=>`新的${n}，好喜歡！`,mall:n=>`拿到新的${n}囉！`,bakery:n=>`今天吃剛出爐的${n}！`};
export const pickedSay=(type,list)=>PICKED[type]?.(list.join('和'));
const sayOf=k=>LINE[k]?LINE[k](ITEM[k]??''):SAY[k];
let tipBox=null, sayT=0, say=t=>t;
/* 家長 01-01：先點 → 跳出那一個點的小卡片 → 過一下卡片收掉、動作才開始 */
export function cancelSay(){ clearTimeout(sayT); tipHide(); }
export function sayThen(hit,run,zt,ms=5000){ if(zt) say=zt; cancelSay(); if(!hit.say) return run(); tipShow([hit.say],say); const go=()=>{ cancelSay(); run(); }; tipBox.onclick=go; sayT=setTimeout(go,ms); }
/* 01-02 挑選介面和「選之前」的卡片同時出現，留到選完（麵包店先用） */
export function sayHold(text,zt){ if(zt) say=zt; cancelSay(); tipShow([text],say); Object.assign(tipBox.style,{zIndex:61,bottom:'max(10px,env(safe-area-inset-bottom))',pointerEvents:'none'}); return tipBox.offsetHeight; }
function tipShow(lines,zt){ tipHide(); if(!lines.length) return; const b=document.createElement('div'); b.id='goNext';
  b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 76px);z-index:7;background:#fff;color:var(--ink);border:3px solid var(--accent);border-radius:20px;padding:8px 16px;font-family:var(--font);font-size:min(20px,5vw);font-weight:700;line-height:2;text-align:center;width:min(92vw,620px);box-sizing:border-box;box-shadow:0 6px 18px rgba(59,53,80,.18);cursor:pointer';
  /* 家長 01-02：框跟著句子長短；只在逗號後面換行，太長先縮字（最小 16px），再不行才平均分行，不留單獨一個字或標點 */
  b.innerHTML=lines.map(t=>`<div>${zt(t)}</div>`).join(''); for(const d of b.children) wrapClauses(d); document.body.append(b); tipBox=b; fit(b); }
function fit(b){ const C=[...b.querySelectorAll('.cl')], over=()=>C.some(c=>{ c.style.whiteSpace='nowrap'; const o=c.scrollWidth>b.clientWidth-32+1; c.style.whiteSpace=''; return o; }); let f=parseFloat(getComputedStyle(b).fontSize);
  while(f>16&&over()) b.style.fontSize=(f-=1)+'px'; }   /* 小螢幕：先縮一點字（最小 16px） */
function tipHide(){ tipBox?.remove(); tipBox=null; }
function clear(){ if(!cur) return; for(const F of cur.L){ F.g.removeFromParent(); F.f.g.dispose(); F.glow.dispose(); F.line.dispose(); } cur=null; }
/* lot＝這間店的 3D 群組；has(gn)＝這個動作現在能不能做；waiting()＝兩個人還在等嗎（中途做了別的事就收掉提示） */
export function startWait(pid,type,lv,lot,waiting,has=()=>true,zt=t=>t){ cancelSay(); say=zt; clear(); const PL=placeOf(type,lv); if(!lot||!PL) return false;
  const list=PL.list.map(S=>({...S,gns:S.gns.filter(has)})).filter(S=>S.gns.length||S.always); if(!list.some(S=>S.gns.length)) return false;
  const W=new THREE.Group(), f=lot.userData.fit; W.position.z=f?f[0]:0; W.scale.set(f?.[2]??1,1,f?f[1]:1); lot.add(W);
  const L=list.flatMap(S=>S.fr.map(o=>{ const F=makeHint({rect:[0,0,0,0],...o,map:flat(S.y)}); F.S=S; W.add(F.g); return F; })), t0=performance.now(), me=cur={pid,type,PL,list,L,W,s:0,hit:null,hitT:0};
  const tick=now=>{ if(cur!==me) return;
    if(me.hit){ const u=(now-me.hitT)/1000; if(u>.55){ clear(); return; } for(const F of L) hintAt(F,Math.max(0,1-u/.3),me.s,F.S===me.hit?u/.55+.01:0); }   // 點到的亮一下再收，其他的淡掉
    else { if(!waiting()){ clear(); return; } const s=me.s=(now-t0)/1000; for(const F of L) hintAt(F,Math.min(1,s/1.2),s,0); }
    requestAnimationFrame(tick); }; requestAnimationFrame(tick); return true; }
/* 點一下畫面：點到底座或上面的東西（h 高）就回傳 {pid,gns,via}；重疊時拿離鏡頭近的。gns 已經排好順序：同一個底座有好幾個動作就輪流 */
export function waitTap(ray){ if(!cur||cur.hit) return null; cur.W.updateWorldMatrix(true,false); const inv=cur.W.matrixWorld.clone().invert(), r=ray.clone().applyMatrix4(inv); let hit=null, best=1e9;
  for(const S of cur.list){ const [a,b,c,d]=S.area, box=new THREE.Box3(new THREE.Vector3(a-.08,0,c-.08),new THREE.Vector3(b+.08,S.h,d+.08)), p=r.intersectBox(box,new THREE.Vector3()); if(!p) continue;
    const D=p.applyMatrix4(cur.W.matrixWorld).distanceTo(ray.origin); if(D<best){ best=D; hit=S; } }
  if(!hit||!hit.gns.length) return null; cur.hit=hit; cur.hitT=performance.now();
  const key=cur.type+':'+hit.gns.join(), n=turn.get(key)||0; turn.set(key,n+1); const k=n%hit.gns.length;
  return {pid:cur.pid,say:sayOf(cur.type+':'+hit.gns[k])||SAY[hit.gns[k]],gns:[...hit.gns.slice(k),...hit.gns.slice(0,k)],via:cur.PL.via,spot:!!cur.PL.spot}; }
