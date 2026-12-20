// Courtyard-only clearance. Coordinates are local to the mayor's lot (front = +z).
export const DOG_BOWL=[1.62,2.79], DOG_DRINK=[1.70,2.53];
const BODY=.15, GAP=.37, WARN=.58, PREDICT=1.25;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
const segment=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz;
  const t=l?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l)):0;
  return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dz)};
export function yardDogObstacles(lv){
  const r=[0,0,0,.62,.7,.8][lv]*.81+.25;
  const O=[[0,1.68,r],[2.23,2.27,.35],[...DOG_BOWL,.098],[lv===5?3.08:2.74,lv===5?.36:-.25,lv===5?.11:.33]];
  const x=lv===5?1.91:2.12,z=lv===5?.44:.58,a=lv===5?-.08:-.50;
  const put=(u,v,r)=>O.push([x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a),r]);
  for(const u of [-.606,.606])for(const v of [-.32,.32])put(u,v,.07);
  for(const u of [-.35,0,.35])put(u,0,.18);
  // Tea set and house frontage; no new weather/festival dependency.
  if(lv>=4)O.push([-1.76,1.585,.70]);
  return O;
}
export function createDogYield(st,obstacles){
  let anchor=null,target=null,clear=0,rise=0,forced=false;
  const projected=a=>[a.x+a.vx*PREDICT,a.z+a.vz*PREDICT];
  const clearance=(p,actors)=>actors.reduce((m,a)=>Math.min(m,segment(p,[a.x,a.z],projected(a))),Infinity);
  const within=p=>p[1]>.25&&p[1]<3.45-BODY&&Math.abs(p[0])+Math.abs(p[1])/Math.sqrt(3)<3.78-BODY;
  const solid=p=>obstacles.every(([x,z,r])=>dist(p,[x,z])>=r+BODY);
  const staticStep=(a,b)=>within(b)&&obstacles.every(([x,z,r])=>{
    const old=dist(a,[x,z]),next=dist(b,[x,z]),limit=r+BODY;
    return next>=limit || (old<limit&&next>old);
  });
  const clearPath=(a,b)=>obstacles.every(([x,z,r])=>{
    const old=dist(a,[x,z]),next=dist(b,[x,z]);
    return segment([x,z],a,b)>=r+BODY-1e-5 || (old<r+BODY&&next>old&&segment([x,z],a,b)>=old-1e-5);
  });
  function pick(p,actors){
    let best=null,score=-Infinity;
    for(const r of [.35,.55,.75])for(let i=0;i<16;i++){
      const t=i*Math.PI/8,q=[p[0]+r*Math.cos(t),p[1]+r*Math.sin(t)];
      if(!within(q)||!solid(q)||!clearPath(p,q))continue;
      const c=clearance(q,actors);
      if(c<GAP+.09||c<clearance(p,actors)+.06)continue;
      // Don't cross another person's predicted corridor to reach the refuge.
      if(actors.some(a=>segment([a.x,a.z],p,q)<Math.min(GAP,dist(p,[a.x,a.z]))-.005))continue;
      const v=Math.min(c,.9)-r*.36;
      if(v>score){score=v;best=q;}
    }
    return best;
  }
  function reset(){anchor=target=null;clear=rise=0;forced=false;st.yielding=false;}
  function tick(dt,actors,disabled,pose){
    if(disabled){reset();return null;}
    const p=[st.x,st.z], threat=actors.some(a=>{
      const d=dist(p,[a.x,a.z]),moving=Math.hypot(a.vx,a.vz)>.06;
      return d<GAP+.04||(moving&&d<.9&&segment(p,[a.x,a.z],projected(a))<WARN&&dist(p,projected(a))<d);
    });
    if(!anchor&&(threat||forced)){anchor=p;target=null;clear=0;rise=(pose.sit>.12||pose.lie>.12||pose.bow>.15)?.18:0;forced=false;}
    if(!anchor)return null;
    st.yielding=true;
    if(!actors.length||clearance(anchor,actors)>.66)clear+=dt;else clear=0;
    if(clear>=.45&&!threat){reset();return null;}
    if(rise>0){rise-=dt;return 0;}
    if(!target||!solid(target)||clearance(target,actors)<GAP+.04)target=pick(p,actors);
    if(!target)return 0;
    const d=dist(p,target);if(d<.025)return 0;
    const dx=target[0]-p[0],dz=target[1]-p[1],turn=angle(Math.atan2(dx,dz)-st.yaw);
    st.yaw+=turn*Math.min(1,dt*12);
    const k=Math.min(1,.64*dt*Math.max(.3,Math.cos(turn))/d),q=[p[0]+dx*k,p[1]+dz*k];
    if(!staticStep(p,q)){target=null;return 0;}
    // Never accelerate through a person when there is already contact.
    if(actors.some(a=>dist(q,[a.x,a.z])<Math.min(GAP,dist(p,[a.x,a.z]))-.002)){target=null;return 0;}
    st.x=q[0];st.z=q[1];return 1;
  }
  function guard(from,to,actors,disabled){
    if(disabled)return true;
    if(actors.some(a=>segment(to,[a.x,a.z],projected(a))<GAP&&segment(to,[a.x,a.z],projected(a))<segment(from,[a.x,a.z],projected(a))-.001)){forced=true;return false;}
    return true;
  }
  return {tick,guard,reset};
}
