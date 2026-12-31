/* 出去玩：到店門口等小朋友點（家長 01-01）。站著吃的點店面、坐著吃的點桌子，點之前發光提示。
   一間店可以兩種都有，點哪個框就做哪個動作。座標＝建築圖紙 x、z（跟 visits/*.js 一樣），y＝高度。 */
import * as THREE from 'three';
import { makeHint, hintAt } from './vip_cart.js?v=go0101g';
const flat=y=>(x,z)=>[x,y,z];
/* 01-01 家長：一律框「底座」——貼著地面，圍住整棟店或整組桌椅；數量不限制。rect＝[左,右,後,前]（實量，在牆腳、椅腳外面），
   h＝可以點的高度：點到店面、桌椅本身都算，不用剛好點到光。店家地磚 .11、珍奶 .10 */
const base=(gn,rect,h,wide=.09,y=.13)=>({gn,h,o:{rect,rad:.14,wide,map:flat(y)}});
const shop=(gn,rect,y)=>base(gn,rect,2.4,.12,y), seat=(gn,rect,h=.7)=>base(gn,rect,h);
export const SHOPS={
  breakfast:[seat('vipBreakfast',[-1.95,-.68,.88,1.48])],
  icecream:[shop('vipFood',[-1.75,1.55,-1.72,.55]),seat('vipFoodSit',[-.42,.72,.80,1.42])],
  donut:[shop('vipFood',[-1.55,1.35,-1.72,.55]),seat('vipFoodSit',[.00,.90,.78,1.36])],
  japanese:[shop('vipJapanese',[-1.92,1.95,-1.32,.68]),seat('vipJapaneseSit',[.45,1.62,.90,1.44],1.1)],
  burger:[seat('vipBurger',[.36,1.51,.80,1.44],1.2),seat('vipPizza',[-1.51,-.36,.80,1.44],1.2)],
  boba:[shop('vipFood',[-1.98,1.98,-1.52,.84],.12)],
};
/* 兩人一出現站在哪裡：平常就是動作開始的位置。漢堡和披薩在左右兩邊，所以站中間；VIA＝點了以後從桌子前面繞過去 */
export const SPOT={burger:[[-.2,1.52],[.2,1.52]]};
export const VIA={vipBurger:[[1.6,1.55]],vipPizza:[[-1.6,1.55]]};
let cur=null;
function clear(){ if(!cur) return; for(const F of cur.L){ F.g.removeFromParent(); F.f.g.dispose(); F.glow.dispose(); F.line.dispose(); } cur=null; }
/* lot＝這間店的 3D 群組；waiting()＝兩個人還在門口等嗎（中途做了別的事就收掉提示） */
export function startWait(pid,type,lot,waiting){ clear(); if(!lot||!SHOPS[type]) return false;
  const W=new THREE.Group(), f=lot.userData.fit; W.position.z=f?f[0]:0; W.scale.set(f?.[2]??1,1,f?f[1]:1); lot.add(W);
  const L=SHOPS[type].map(S=>{ const F=makeHint(S.o); F.gn=S.gn; F.h=S.h; W.add(F.g); return F; }), t0=performance.now(), me=cur={pid,L,W,type,s:0,hit:null,hitT:0};
  const tick=now=>{ if(cur!==me) return;
    if(me.hit){ const u=(now-me.hitT)/1000; if(u>.55){ clear(); return; } for(const F of L) hintAt(F,Math.max(0,1-u/.3),me.s,F===me.hit?u/.55+.01:0); }   // 點到的亮一下再收，其他的淡掉
    else { if(!waiting()){ clear(); return; } const s=me.s=(now-t0)/1000; for(const F of L) hintAt(F,Math.min(1,s/1.2),s,0); }
    requestAnimationFrame(tick); }; requestAnimationFrame(tick); return true; }
/* 點一下畫面：點到店或桌椅（底座往上 h 高）就回傳 {pid,gn}；兩個重疊時拿離鏡頭近的 */
export function waitTap(ray){ if(!cur||cur.hit) return null; cur.W.updateWorldMatrix(true,false); const inv=cur.W.matrixWorld.clone().invert(), r=ray.clone().applyMatrix4(inv); let hit=null, best=1e9;
  for(const F of cur.L){ const [a,b,c,d]=F.rect, box=new THREE.Box3(new THREE.Vector3(a-.08,0,c-.08),new THREE.Vector3(b+.08,F.h,d+.08)), p=r.intersectBox(box,new THREE.Vector3()); if(!p) continue;
    const D=p.applyMatrix4(cur.W.matrixWorld).distanceTo(ray.origin); if(D<best){ best=D; hit=F; } }
  if(!hit) return null; cur.hit=hit; cur.hitT=performance.now(); return {pid:cur.pid,gn:hit.gn}; }
