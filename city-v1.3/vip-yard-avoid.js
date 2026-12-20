// Courtyard VIP movement only. Body circles represent the visible characters in world units.
// The existing visit route and action waypoints remain authoritative.
const D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const dot=(a,b)=>a.x*b.x+a.z*b.z;
const sub=(a,b)=>({x:a.x-b.x,z:a.z-b.z});
const add=(a,b,k=1)=>({x:a.x+b.x*k,z:a.z+b.z*k});
const unit=v=>{const d=Math.hypot(v.x,v.z);return d>1e-7?{x:v.x/d,z:v.z/d}:{x:0,z:0};};
const seg=(p,a,b)=>{const v=sub(b,a),t=clamp(dot(sub(p,a),v)/(dot(v,v)||1),0,1);return D(p,add(a,v,t));};
export const VIP_RADIUS={mayor:.145,avery:.12};
export function yardDecision({p,q,m,mq,avery,budget,dt,state,valid,final=false,paired=false}){
  const d=D(p,q),gap=D(p,m),u=unit(sub(q,p)),look=add(p,u,Math.min(d,.75));
  const mm=mq?unit(sub(mq,m)):null,same=mm&&dot(mm,u)>.45;
  const ahead=dot(sub(m,p),u),side=Math.abs(dot(sub(m,p),{x:-u.z,z:u.x}));
  const authored=final&&paired&&!mq&&D(q,m)>=.19&&D(q,m)<.29;
  const body=authored?Math.min(.265,D(q,m)-.008):VIP_RADIUS.mayor+VIP_RADIUS.avery;
  const clear=(a,b)=>seg(m,a,b)>=Math.min(body,D(a,m))-1e-6&&
    (D(a,m)>=body-.002||D(b,m)>=D(a,m)-1e-6);
  const direct=add(p,u,Math.min(budget,d));
  if(d<1e-6)return {point:q,reached:true};
  // Same-direction queue: rear actor adjusts speed; Avery may take a small diagonal
  // offset while there is open space, but exact action positions never move.
  if(same&&ahead>.03&&side<.29&&gap<.85){
    state.via=null;state.wait=0;
    let k=clamp((gap-.50)/.19,0,1),b=budget*k;
    if(avery&&gap>.53&&gap<.76&&d>.45&&side<.16){
      const n={x:-u.z,z:u.x};
      const s=dot(sub(p,m),n)<-.015?-1:1;
      const t=add(p,unit(add(u,n,s*.32)),Math.min(b,d));
      if(valid(p,t)&&clear(p,t))return {point:t,reached:false};
    }
    const t=add(p,u,Math.min(b,d));
    return {point:clear(p,t)?t:p,reached:b>=d&&clear(p,t)};
  }
  if(final&&!mq&&D(q,m)>=body&&clear(p,q)){state.via=null;state.wait=0;return {point:direct,reached:d<=budget};}
  const threat=gap<.91&&ahead>-.05&&seg(m,p,look)<body+.09&&
    (!mq||!same);
  if(state.via&&(!threat&&gap>.72||D(p,state.via)<.027))state.via=null;
  if(!state.via&&threat&&mq&&!avery&&gap>.20&&state.wait<1.35&&dot(mm,u)<.45){
    state.wait+=dt;return {point:p,reached:false};
  }
  if(!threat)state.wait=0;
  if(threat&&!state.via){
    const n={x:-u.z,z:u.x},s0=dot(sub(p,m),n)<-.025?-1:1;
    for(const s of [s0,-s0]){
      const via=add(add(m,n,s*(body+.20)),u,-.10);
      // Avoid turning into a fixed fixture or walking outside the lot.
      if(valid(p,via)&&clear(p,via)){state.via=via;break;}
    }
  }
  if(state.via){
    const t=add(p,unit(sub(state.via,p)),Math.min(budget,D(p,state.via)));
    if(valid(p,t)&&clear(p,t))return {point:t,reached:false};
    state.via=null;
  }
  if(!threat&&clear(p,direct))return {point:direct,reached:d<=budget};
  // Near contact or narrow corner: try a real local side step rather than
  // pushing through the other character or changing the saved route.
  const dirs=[50,-50,85,-85,115,-115,145,-145];
  if(state.side<0)dirs.reverse();
  let best=null,score=-Infinity,sideChoice=0;
  for(const deg of dirs){
    const a=deg*Math.PI/180,v={x:u.x*Math.cos(a)-u.z*Math.sin(a),z:u.x*Math.sin(a)+u.z*Math.cos(a)};
    const t=add(p,v,budget),test=add(p,v,Math.min(.20,Math.max(budget,.12)));
    if(!clear(p,t)||!valid(p,t)||!valid(p,test))continue;
    if(gap<body+.02&&D(t,m)<=gap+1e-6)continue;
    const s=(D(t,m)-gap)*2+(d-D(t,q))*.7+(Math.sign(deg)===state.side?.002:0);
    if(s>score){best=t;score=s;sideChoice=Math.sign(deg);}
  }
  if(best){state.side=sideChoice;return {point:best,reached:false};}
  if(clear(p,direct)&&(!threat||D(direct,m)>gap))return {point:direct,reached:d<=budget};
  return {point:p,reached:false};
}
