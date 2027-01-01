/* 出去玩：兩人站在建築物的平台上，等小朋友點發光的底座（家長 01-01）。框哪裡、做什麼在 go_places.js */
import * as THREE from 'three';
import { makeHint, hintAt } from './vip_cart.js?v=mart0101g';
import { placeOf } from './go_places.js?v=mart0101i';
const flat=y=>(x,z)=>[x,y,z];
let cur=null; const turn=new Map();
/* 01-01 家長：小卡片先說接下來要做什麼（示範版：只有吃喝的店）。鍵＝店的類型:動作組 */
const SAY={'breakfast:vipBreakfast':'大家一起來吃湯包！',
  'icecream:vipFood':'大家一起來吃冰甜筒！','icecream:vipFoodSit':'坐下來吃聖代囉！',
  'donut:vipFood':'大家一起來吃甜甜圈！','donut:vipFoodSit':'一起坐下吃甜甜圈！',
  'japanese:vipJapanese':'大家一起來吃鯛魚燒！','japanese:vipJapaneseSit':'大家一起來吃三色糰子！',
  'burger:vipBurger':'大家一起來吃漢堡！','burger:vipPizza':'大家一起來吃披薩！',
  'boba:vipFood':'大家一起來喝珍奶！','hotpot:vipFood':'大家一起來吃火鍋！'};
let tipBox=null, sayT=0, say=t=>t;
/* 家長 01-01：先點 → 跳出那一個點的小卡片 → 過一下卡片收掉、動作才開始 */
export function cancelSay(){ clearTimeout(sayT); tipHide(); }
export function sayThen(hit,run){ cancelSay(); if(!hit.say) return run(); tipShow([hit.say],say); sayT=setTimeout(()=>{ tipHide(); run(); },2500); }
function tipShow(lines,zt){ tipHide(); if(!lines.length) return; const b=document.createElement('div'); b.id='goNext';
  b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 76px);z-index:7;background:#fff;color:var(--ink);border:3px solid var(--accent);border-radius:20px;padding:8px 16px;font-family:var(--font);font-size:min(20px,5vw);font-weight:700;line-height:2;text-align:center;white-space:nowrap;box-shadow:0 6px 18px rgba(59,53,80,.18);pointer-events:none';
  b.innerHTML=lines.map(t=>`<div>${zt(t)}</div>`).join(''); document.body.append(b); tipBox=b; }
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
  return {pid:cur.pid,say:SAY[cur.type+':'+hit.gns[k]],gns:[...hit.gns.slice(k),...hit.gns.slice(0,k)],via:cur.PL.via,spot:!!cur.PL.spot}; }
