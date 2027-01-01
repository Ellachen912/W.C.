/* 出去玩：兩人站在建築物的平台上，等小朋友點發光的底座（家長 01-01）。框哪裡、做什麼在 go_places.js */
import * as THREE from 'three';
import { makeHint, hintAt } from './vip_cart.js?v=mart0101e';
import { placeOf } from './go_places.js?v=mart0101e';
const flat=y=>(x,z)=>[x,y,z];
let cur=null; const turn=new Map();
function clear(){ if(!cur) return; for(const F of cur.L){ F.g.removeFromParent(); F.f.g.dispose(); F.glow.dispose(); F.line.dispose(); } cur=null; }
/* lot＝這間店的 3D 群組；has(gn)＝這個動作現在能不能做；waiting()＝兩個人還在等嗎（中途做了別的事就收掉提示） */
export function startWait(pid,type,lv,lot,waiting,has=()=>true){ clear(); const PL=placeOf(type,lv); if(!lot||!PL) return false;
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
  return {pid:cur.pid,gns:[...hit.gns.slice(k),...hit.gns.slice(0,k)],via:cur.PL.via,spot:!!cur.PL.spot}; }
