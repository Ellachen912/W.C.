// Local sidewalk yielding; resident routes and visit destinations remain unchanged.
// No resident/resident collision test.
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const unit=(x,z)=>{const d=Math.hypot(x,z)||1;return {x:x/d,z:z/d};};
export function diagonalTarget(p,yaw,side=1){return {x:p.x+Math.cos(yaw)*side*.16-Math.sin(yaw)*.27,z:p.z-Math.sin(yaw)*side*.16-Math.cos(yaw)*.27};}
export function residentRadius(P){const acc=P.d?.cur;return acc==='嬰兒車'?.26:acc==='遛狗'?.22:P.kid?.11:P.old?.16:.145;}
export function yieldDecision(p,dir,inward,radius,vips,dt,state){
  const threat=vips.filter(v=>dist(p,v.p)<radius+v.r+.9).sort((a,b)=>dist(p,a.p)-dist(p,b.p))[0];
  const active=threat&&(dist(p,threat.p)<radius+threat.r+.25||((p.x-threat.p.x)*threat.dir.x+(p.z-threat.p.z)*threat.dir.z)>-.12);
  if(!state&&active){
    const forward=threat.dir, n={x:forward.z,z:-forward.x};
    // Prefer the inside of the plot, away from moving cars. Keep a fixed side until the pair passes.
    let sign=inward?Math.sign(n.x*inward.x+n.z*inward.z)||1:Math.sign((p.x-threat.p.x)*n.x+(p.z-threat.p.z)*n.z)||1;
    // Include Avery's lateral position, not just whichever VIP is currently nearest.
    const relevant=vips.filter(v=>dist(p,v.p)<1.65);
    const needed=k=>Math.max(.08,...relevant.map(v=>radius+v.r+.09-((p.x-v.p.x)*n.x+(p.z-v.p.z)*n.z)*k));
    let shift=needed(sign),opp=needed(-sign);
    if(shift>.6&&opp<.3){sign=-sign;shift=opp;}
    state={origin:{x:p.x,z:p.z},target:{x:p.x+n.x*sign*shift,z:p.z+n.z*sign*shift},returning:false};
  }
  if(!state)return null;
  // Don't return if the other VIP is about to pass the original walking position.
  const near=vips.some(v=>dist(state.origin,v.p)<radius+v.r+.55);
  state.returning=!near;
  const q=state.returning?state.origin:state.target, d=dist(p,q), step=Math.min(d,dt*.25), u=unit(q.x-p.x,q.z-p.z);
  const point={x:p.x+u.x*step,z:p.z+u.z*step};
  return {state,point,moved:step,done:state.returning&&d<=step+1e-5};
}
