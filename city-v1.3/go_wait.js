/* 出去玩：到店門口等小朋友點（家長 01-01）。站著吃的點店面、坐著吃的點桌子，點之前發光提示。
   一間店可以兩種都有，點哪個框就做哪個動作。座標＝建築圖紙 x、z（跟 visits/*.js 一樣），y＝高度。 */
import * as THREE from 'three';
import { makeHint, hintAt } from './vip_cart.js?v=go0101h';
const flat=y=>(x,z)=>[x,y,z];
/* 01-01 家長：框「底座」，貼著地面，照底座真正的形狀（圓凳框圓、方椅框方、有台階的店框凸字形），數量不限制。
   坐下來吃→框椅子（一張椅子一圈）；進店裡→框建築物底座；特殊道具→框道具底座；市民廣場→全部框雕像底座（三角形）。
   gn＝動作組、area＝可以點的範圍 [左,右,後,前]、h＝高度（點到店面、桌椅本身都算）、fr＝一個或多個框。店家地磚 .11、珍奶 .10；尺寸都是實量 */
const RECT=(a,b,c,d)=>[[b,d],[a,d],[a,c],[b,c]], frame=(poly,gap,wide,y)=>({rect:[0,0,0,0],poly,rad:gap,wide,map:flat(y)});
const round=(x,z,r,y=.13)=>({rect:[x-r,x+r,z-r,z+r],rad:r,wide:.07,map:flat(y)});
const square=(a,b,c,d,y=.13)=>frame(RECT(a,b,c,d),.05,.07,y);
const shop=(gn,poly,y=.13)=>({gn,h:2.4,area:[Math.min(...poly.map(p=>p[0])),Math.max(...poly.map(p=>p[0])),Math.min(...poly.map(p=>p[1])),Math.max(...poly.map(p=>p[1]))],fr:[frame(poly,.10,.12,y)]});
const seat=(gn,area,h,...fr)=>({gn,h,area,fr});
export const SHOPS={
  breakfast:[seat('vipBreakfast',[-1.95,-.68,.95,1.42],.7,square(-1.89,-1.59,1.06,1.32),square(-1.04,-.74,1.06,1.32))],
  icecream:[shop('vipFood',RECT(-1.73,1.43,-1.59,-.10)),seat('vipFoodSit',[-.36,.66,.86,1.34],.7,round(-.14,1.10,.18),round(.44,1.10,.18))],
  donut:[shop('vipFood',RECT(-1.51,1.31,-1.56,-.10)),seat('vipFoodSit',[-.05,.95,.82,1.28],.7,round(.15,1.05,.19),round(.75,1.05,.19))],
  japanese:[shop('vipJapanese',[[1.52,.24],[.46,.24],[.46,.44],[-.36,.44],[-.36,.24],[-1.82,.24],[-1.82,-1.18],[1.52,-1.18]]),seat('vipJapaneseSit',[.50,1.44,.95,1.35],1.1,square(.57,1.37,1.00,1.30))],
  burger:[seat('vipBurger',[.40,1.47,.85,1.39],1.2,round(.634,1.12,.15),round(1.234,1.12,.15)),seat('vipPizza',[-1.47,-.40,.85,1.39],1.2,round(-.634,1.12,.15),round(-1.234,1.12,.15))],
  boba:[shop('vipFood',RECT(-1.85,1.85,-1.45,.29),.12)],
};
/* 兩人一出現站在哪裡：平常就是動作開始的位置。漢堡和披薩在左右兩邊，所以站中間；VIA＝點了以後從桌子前面繞過去 */
export const SPOT={burger:[[-.2,1.52],[.2,1.52]]};
export const VIA={vipBurger:[[1.6,1.55]],vipPizza:[[-1.6,1.55]]};
let cur=null;
function clear(){ if(!cur) return; for(const F of cur.L){ F.g.removeFromParent(); F.f.g.dispose(); F.glow.dispose(); F.line.dispose(); } cur=null; }
/* lot＝這間店的 3D 群組；waiting()＝兩個人還在門口等嗎（中途做了別的事就收掉提示） */
export function startWait(pid,type,lot,waiting){ clear(); if(!lot||!SHOPS[type]) return false;
  const W=new THREE.Group(), f=lot.userData.fit; W.position.z=f?f[0]:0; W.scale.set(f?.[2]??1,1,f?f[1]:1); lot.add(W);
  const L=SHOPS[type].flatMap(S=>S.fr.map(o=>{ const F=makeHint(o); F.S=S; W.add(F.g); return F; })), t0=performance.now(), me=cur={pid,L,W,type,s:0,hit:null,hitT:0};
  const tick=now=>{ if(cur!==me) return;
    if(me.hit){ const u=(now-me.hitT)/1000; if(u>.55){ clear(); return; } for(const F of L) hintAt(F,Math.max(0,1-u/.3),me.s,F.S===me.hit?u/.55+.01:0); }   // 點到的亮一下再收，其他的淡掉
    else { if(!waiting()){ clear(); return; } const s=me.s=(now-t0)/1000; for(const F of L) hintAt(F,Math.min(1,s/1.2),s,0); }
    requestAnimationFrame(tick); }; requestAnimationFrame(tick); return true; }
/* 點一下畫面：點到店或桌椅（底座往上 h 高）就回傳 {pid,gn}；兩個重疊時拿離鏡頭近的 */
export function waitTap(ray){ if(!cur||cur.hit) return null; cur.W.updateWorldMatrix(true,false); const inv=cur.W.matrixWorld.clone().invert(), r=ray.clone().applyMatrix4(inv); let hit=null, best=1e9;
  for(const F of SHOPS[cur.type]){ const [a,b,c,d]=F.area, box=new THREE.Box3(new THREE.Vector3(a-.08,0,c-.08),new THREE.Vector3(b+.08,F.h,d+.08)), p=r.intersectBox(box,new THREE.Vector3()); if(!p) continue;
    const D=p.applyMatrix4(cur.W.matrixWorld).distanceTo(ray.origin); if(D<best){ best=D; hit=F; } }
  if(!hit) return null; cur.hit=hit; cur.hitT=performance.now(); return {pid:cur.pid,gn:hit.gn}; }
