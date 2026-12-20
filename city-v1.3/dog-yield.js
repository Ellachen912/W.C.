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
  // Use a conservative shared footprint for the two entrance planters, all seasons.
  O.push([-.62,.31,.14],[.62,.31,.14]);
  // Tea set and house frontage; no new weather/festival dependency.
  if(lv>=4)O.push([-1.76,1.585,.70]);
  return O;
}
export function createDogYield(st,obstacles){
  let anchor=null,target=null,clear=0,rise=0,forced=false;
  const projected=a=>[a.x+a.vx*PREDICT,a.z+a.vz*PREDICT];
  const clearance=(p,actors)=>actors.reduce((m,a)=>Math.min(m,segment(p,[a.x,a.z],projected(a))),Infinity);
  const within=p=>p[1]>.38&&p[1]<3.45-BODY&&Math.abs(p[0])+Math.abs(p[1])/Math.sqrt(3)<3.78-BODY;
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

// Static, small courtyard navigation mesh for casual walking only. No weather,
// festival, resident route or scripted play-position dependency.
export function createDogWalk(st,obstacles){
  const nodes=[], links=[], spacing=.18;
  const inside=p=>p[0]>=-.75&&p[1]>=.48&&p[1]<=3.27&&
    (p[1]>=2.1||p[0]>=1.25&&p[1]>=1.18||p[0]>=-.65&&p[0]<=1.55&&p[1]<=1.45)&&
    Math.abs(p[0])+p[1]/Math.sqrt(3)<=3.60;
  // Three free-walking destinations: door forecourt, front path, right yard.
  // Left-side seasonal display remains outside the new destination areas.
  const region=p=>Math.abs(p[0])<=.65&&p[1]<=1.05?0:Math.abs(p[0])<=.65&&p[1]>=2.66?1:2;
  const safe=p=>inside(p)&&obstacles.every(([x,z,r])=>dist(p,[x,z])>=r+BODY+.018);
  const edge=(a,b)=>{
    if(!safe(b))return false;
    for(const [x,z,r] of obstacles){
      const o=[x,z],old=dist(a,o),limit=r+BODY+.018;
      if(segment(o,a,b)<Math.min(old,limit)-1e-6 || (old<limit&&dist(b,o)<=old))return false;
    }
    for(let i=1;i<5;i++){
      const p=[a[0]+(b[0]-a[0])*i/5,a[1]+(b[1]-a[1])*i/5];
      if(inside(a)&&!inside(p))return false;
    }
    return true;
  };
  for(let i=0;i<=20;i++)for(let j=0;j<=15;j++){
    const p=[-.72+i*spacing,.50+j*spacing];if(safe(p))nodes.push(p);
  }
  for(let i=0;i<nodes.length;i++)links[i]=nodes.flatMap((p,j)=>i!==j&&dist(nodes[i],p)<spacing*1.43&&edge(nodes[i],p)?[j]:[]);
  let route=[],goal=null;
  const here=()=>[st.x,st.z];
  function reachable(p){
    const prev=new Int16Array(nodes.length).fill(-2),q=[];
    for(let i=0;i<nodes.length;i++)if(edge(p,nodes[i])){prev[i]=-1;q.push(i);}
    for(let k=0;k<q.length;k++)for(const j of links[q[k]])if(prev[j]===-2){prev[j]=q[k];q.push(j);}
    return {prev,q};
  }
  function plan(kind,actor){
    const p=here(),{prev,q}=reachable(p);
    let pool=q.filter(i=>dist(p,nodes[i])>.27);
    if(kind==='watch'&&actor){
      pool=q.filter(i=>dist(nodes[i],actor)>.64&&dist(p,nodes[i])>.12);
      pool.sort((i,j)=>(dist(nodes[i],actor)+.25*dist(p,nodes[i]))-(dist(nodes[j],actor)+.25*dist(p,nodes[j])));
      if(!pool.length)return false;
    }
    if(!pool.length)return false;
    if(kind!=='watch'){
      const areas=[0,1,2].map(n=>pool.filter(i=>region(nodes[i])===n)).filter(a=>a.length);
      pool=areas[Math.floor(Math.random()*areas.length)];
    }
    const i=kind==='watch'?pool[0]:pool[Math.floor(Math.random()*pool.length)];
    goal=nodes[i];route=[];
    for(let k=i;k>=0;k=prev[k])route.unshift(nodes[k]);
    return true;
  }
  function reset(){route=[];goal=null;}
  function step(speed,dt){
    if(!goal)return {done:true,moved:false};
    const p=here();
    while(route.length&&dist(p,route[0])<.028)route.shift();
    if(!route.length){reset();return {done:true,moved:false};}
    // Shorten grid turns when the next segment has become directly reachable.
    for(let i=route.length-1;i>0;i--)if(edge(p,route[i])){route.splice(0,i);break;}
    const dest=route[0],d=dist(p,dest);
    if(!edge(p,dest)){reset();return {done:false,moved:false,blocked:true};}
    const k=Math.min(1,speed*dt/d),q=[p[0]+(dest[0]-p[0])*k,p[1]+(dest[1]-p[1])*k];
    st.yaw+=angle(Math.atan2(q[0]-p[0],q[1]-p[1])-st.yaw)*Math.min(1,dt*8);
    st.x=q[0];st.z=q[1];return {done:false,moved:dist(p,q)>.0001};
  }
  return {plan,step,reset,hasGoal:()=>!!goal};
}
