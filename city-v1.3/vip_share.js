/* 12-24 家長定案：歪頭、低頭由頭和身體一起分（頭約七成、身體約三成，方向一樣、同時開始同時收）。必讀「六之一 4」。
   所有動作共用這一份，不用一個一個改：
   ・life.js 每一格先 unshareVips()（還原），兩人的動作、道具全部擺好以後再 shareVips()。動作的程式永遠看到自己原本擺的姿勢，不會累加。
   ・頭看起來的方向不變，只是有三成改由腰出力；腳留在原地；手掌留在原本的位置和方向（手臂重新彎一次），東西不會離手。
   ・身體自己已經往那邊彎了（鞠躬、蹲下、坐著拿東西）就只補不夠的，夠了就不加。走路時不加。 */
import * as THREE from 'three';
const PART=.30, HIP=.26, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), Q=()=>new THREE.Quaternion(), UP=V(0,1,0), DOWN=V(0,-1,0), all=new Set();
const sm=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
/* 直接寫數字：不經過 three 的角度換算，還原後和原本一模一樣 */
const save=o=>[o,o.position.x,o.position.y,o.position.z,o.quaternion._x,o.quaternion._y,o.quaternion._z,o.quaternion._w,o.rotation._x,o.rotation._y,o.rotation._z,o.rotation._order,o.scale.x,o.scale.y,o.scale.z];
const load=([o,x,y,z,a,b,c,d,e,f,g,r,i,j,k])=>{ o.position.set(x,y,z); Object.assign(o.quaternion,{_x:a,_y:b,_z:c,_w:d}); Object.assign(o.rotation,{_x:e,_y:f,_z:g,_order:r}); o.scale.set(i,j,k); };

export function installShare(out,{avery,body,head,legs,rigs,dress,poseHand,bendArm}){
  let was=null, cloth=null, walk=true, w=0, gap=0;
  const last=out.anim; out.anim=(dt,st)=>{ undo(); last(dt,st); walk=!!st.walk; gap+=dt; };
  function undo(){ if(!was) return; was.forEach(load); rigs.forEach((r,i)=>{ r.forearm.visible=was.vis[i]; }); if(cloth){ cloth.P.set(cloth.old); cloth.geo.attributes.position.needsUpdate=true; cloth=null; } rigs.forEach(bendArm); was=null; }
  function apply(){
    undo(); w=THREE.MathUtils.clamp(w+(walk?-gap:gap)/.35,0,1); gap=0; const k=sm(0,1,w); out.shareDeg=0; if(k<=0||!out.obj.visible) return;
    const B0=body.quaternion.clone(), P0=body.position.clone(), H0=B0.clone().multiply(head.quaternion), hu=UP.clone().applyQuaternion(H0), bu=UP.clone().applyQuaternion(B0);
    /* 頭頂往哪邊倒、倒多少（站直是 0） */
    const tilt=Math.acos(THREE.MathUtils.clamp(hu.y,-1,1)); if(tilt<.012) return; const dir=V(hu.x,0,hu.z).normalize(), lean=Math.atan2(bu.dot(dir),bu.y);
    /* 手拿東西靠近嘴巴（吃、喝、吹泡泡）：身體少分七成，臉才不會往前壓到東西 */
    const mouth=V(0,avery?-.067:-.094,.228).applyQuaternion(head.quaternion).add(head.position).add(V(0,.20,0).applyQuaternion(head.quaternion)).add(V(0,-.20,0));   // 頭從脖子轉（vip_common.js 的 NECK）
    const near=Math.max(0,...rigs.map(r=>r.forearm.visible?1-sm(.09,.20,r.palm.position.clone().applyQuaternion(r.arm.quaternion).add(r.arm.position).distanceTo(mouth)):0));
    const full=PART*(1-.7*near)*Math.min(tilt,.55), add=THREE.MathUtils.clamp(full-lean,0,full)*k*sm(.012,.06,tilt); if(add<.002) return; out.shareDeg=add*57.3;
    was=[body,head,...legs,...rigs.flatMap(r=>[r.arm,r.palm,r.forearm,...(r.upper?[r.upper]:[])])].map(save); was.vis=rigs.map(r=>r.forearm.visible);
    /* 手、手肘、腳原本在哪裡（人的座標） */
    const toP=v=>v.applyQuaternion(B0).add(P0);
    const hands=rigs.map(r=>{ if(!r.forearm.visible) return null; const inArm=v=>toP(v.applyQuaternion(r.arm.quaternion).add(r.arm.position)), len=r.palm.position.length(), rest=V(0,r.handY,0).add(r.arm.position), now=r.palm.position.clone().applyQuaternion(r.arm.quaternion).add(r.arm.position);
      const el=r.forearm.position.clone().addScaledVector(DOWN.clone().applyQuaternion(r.forearm.quaternion),-.06*r.forearm.scale.y);
      return {hold:sm(.015,.07,now.distanceTo(rest)), local:now, palm:inArm(r.palm.position.clone()), elbow:inArm(el), q:B0.clone().multiply(r.arm.quaternion).multiply(r.palm.quaternion), len}; });
    const feet=legs.map(l=>({p:toP(l.position.clone()),q:B0.clone().multiply(l.quaternion)}));
    /* 身體以腰為中心倒過去，頭在世界裡的方向不變 */
    const R=Q().setFromAxisAngle(V(0,1,0).cross(dir).normalize(),add), hip=toP(V(0,HIP,0)); body.quaternion.copy(R).multiply(B0); body.position.copy(hip).sub(V(0,HIP,0).applyQuaternion(body.quaternion));
    const inv=body.quaternion.clone().invert(), toB=v=>v.sub(body.position).applyQuaternion(inv);
    head.quaternion.copy(inv).multiply(H0);
    legs.forEach((l,i)=>{ l.position.copy(toB(feet[i].p.clone())); l.quaternion.copy(inv).multiply(feet[i].q); });
    rigs.forEach((r,i)=>{ const h=hands[i]; if(!h) return; const pole=toB(h.elbow.clone()).sub(r.arm.position), goal=h.local.clone().lerp(toB(h.palm.clone()),h.hold), scale=r.palm.scale.clone();
      poseHand(r,goal,1,true,pole); r.palm.scale.copy(scale); const q=Q().copy(r.arm.quaternion).invert(), a=q.clone().multiply(B0.clone().invert()).multiply(h.q), b=q.multiply(inv).multiply(h.q); r.palm.quaternion.copy(a).slerp(b,h.hold); bendArm(r); });
    /* 搭在腿上的裙子跟著腿留在原地 */
    const s=dress?.userData.skirtNow; if(s&&dress.geometry===s.geo){ cloth={P:s.P,geo:s.geo,old:s.P.slice()}; const v=V(), u=V(); for(let r=s.top+1,n=s.P.length/3/s.nc;r<n;r++){ const f=sm(0,8,r-s.top); for(let c=0;c<s.nc;c++){ const j=(r*s.nc+c)*3; v.fromArray(s.P,j); u.copy(v); toB(toP(u)); v.lerp(u,f).toArray(s.P,j); } } s.geo.attributes.position.needsUpdate=true; }
  }
  const me={undo,apply}; out.share=me; for(const o of all) if(o.avery===avery) all.delete(o); me.avery=avery; all.add(me);
}
export const unshareVips=()=>all.forEach(s=>s.undo());
export const shareVips=()=>{ if(!globalThis.__noShare) all.forEach(s=>s.apply()); };
