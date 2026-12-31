/* 出去玩：到店門口等小朋友點（家長 01-01）。站著吃的點店面、坐著吃的點桌子，點之前發光提示。
   一間店可以兩種都有，點哪個框就做哪個動作。座標＝建築圖紙 x、z（跟 visits/*.js 一樣），y＝高度。 */
import * as THREE from 'three';
import { makeHint, hintAt } from './vip_cart.js?v=go0101d';
const flat=y=>(x,z)=>[x,y,z], up=z=>(x,y)=>[x,y,z];
const table=(gn,x,z,y,hw=.55,hd=.30)=>({gn,o:{rect:[x-hw,x+hw,z-hd,z+hd],rad:.10,wide:.09,map:flat(y+.02)}});
const front=(gn,x,z,hw=.42)=>({gn,o:{rect:[x-hw,x+hw,.06,1.02],rad:.14,wide:.11,map:up(z)}});
export const SHOPS={
  breakfast:[table('vipBreakfast',-1.3125,1.1875,.33)],
  icecream:[front('vipFood',.70,.08),table('vipFoodSit',.15,1.10,.52,.45)],
  donut:[front('vipFood',.75,.08),table('vipFoodSit',.45,1.05,.525,.45)],
  japanese:[front('vipJapanese',.06,.10),table('vipJapaneseSit',.99,1.15,.38,.46,.18)],
  burger:[table('vipBurger',.934,1.12,.328),table('vipPizza',-.934,1.12,.328)],
  boba:[front('vipFood',0,.10,.55)],
};
let cur=null;
function clear(){ if(!cur) return; for(const F of cur.L){ F.g.removeFromParent(); F.f.g.dispose(); F.glow.dispose(); F.line.dispose(); } cur=null; }
/* lot＝這間店的 3D 群組；waiting()＝兩個人還在門口等嗎（中途做了別的事就收掉提示） */
export function startWait(pid,type,lot,waiting){ clear(); if(!lot||!SHOPS[type]) return false;
  const W=new THREE.Group(), f=lot.userData.fit; W.position.z=f?f[0]:0; W.scale.set(f?.[2]??1,1,f?f[1]:1); lot.add(W);
  const L=SHOPS[type].map(S=>{ const F=makeHint(S.o); F.gn=S.gn; W.add(F.g); return F; }), t0=performance.now(), me=cur={pid,L,W,type};
  const tick=now=>{ if(cur!==me) return; if(!waiting()){ clear(); return; } const s=(now-t0)/1000; for(const F of L) hintAt(F,Math.min(1,s/1.2),s,0); requestAnimationFrame(tick); }; requestAnimationFrame(tick); return true; }
/* 點一下畫面：點到發光框回傳 {pid,gn}，提示收掉 */
export function waitTap(ray){ if(!cur) return null; cur.W.updateWorldMatrix(true,true); let hit=null, best=1e9;
  for(const F of cur.L){ const b=new THREE.Box3().setFromObject(F.f?F.g.children[0]:F.g).expandByScalar(.10), p=ray.intersectBox(b,new THREE.Vector3()); if(p){ const d=p.distanceTo(ray.origin); if(d<best){ best=d; hit=F; } } }
  if(!hit) return null; const r={pid:cur.pid,gn:hit.gn}; clear(); return r; }
