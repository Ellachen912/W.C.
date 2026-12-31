import {streamers} from './vip_newyear_fx.js';
import {kit,resident} from './relay_uniform.js';
import {legTo,ANK} from './vip_pose.js?v=xm1223';
/* School relay V3 — signed distances from the original S3 stripe. */
import * as THREE from 'three';
import { spawnDoll } from './people.js?v=nykid1';
import { audioOut } from './ambient.js?v=sl1';
import { tugSweatMap } from './dog_acts_a.js?v=relay1230';
import {swayOf,seatTilt,swayHead,SWAY_BODY} from './vip_meal.js';
const {sin,cos,PI,min,max,hypot}=Math,L=1.1,Z=-1.95,X=.66;
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b),mix=THREE.MathUtils.lerp,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(x,a,b)=>max(a,min(b,x)),pulse=(t,a,b,r=.4)=>E(a,a+r,t)*(1-E(b-r,b,t));
function whistle(){
 const a=audioOut();if(!a||a.ctx.state!=='running'||globalThis.__wcMuted)return;
 const {ctx,master}=a, t=ctx.currentTime, o=ctx.createOscillator(),g=ctx.createGain();
 o.type='sine';o.frequency.setValueAtTime(2480,t);o.frequency.linearRampToValueAtTime(2730,t+.14);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.025);g.gain.setValueAtTime(.07,t+.20);g.gain.linearRampToValueAtTime(0,t+.29);o.connect(g);g.connect(master);o.start(t);o.stop(t+.31);
}
function residentHand(p,H){return H.S.worldToLocal(p.d.armRigs[1].hand.getWorldPosition(V()));}
function clap(p,t){
 const a=.028+.022*(1+Math.cos(t*PI*5));for(let i=0;i<2;i++){const r=p.d.armRigs[i];p.aimHand(i,V((i? -1:1)*a,.302,.12),1);}
}
function entrance(p,t,delay){
 const u=clamp((t-delay)/.68,0,1),air=4*u*(1-u);
 p.obj.visible=u>0;
 p.obj.scale.setScalar(Math.max(.001,E(0,.37,u)));
 p.obj.position.y+=.135*air;
 const bend=.31*(E(.81,1,u)-E(delay+.68,delay+.88,t));
 for(const leg of [p.d.legL,p.d.legR]){
  leg.rotation.x-=bend;
  leg.userData.knee.rotation.x=bend*1.8;
 }
}
function pop(){
 const a=audioOut();if(!a||a.ctx.state!=='running'||globalThis.__wcMuted)return;
 const {ctx,master}=a,n=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.25),ctx.sampleRate),data=n.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.22*Math.exp(-7*i/data.length);
 const src=ctx.createBufferSource();src.buffer=n;src.connect(master);src.start();
}
const gun=8,makeTeam=(id,radius,pace,anchor,color)=>{
 const lap=4*L+2*PI*radius,offset=id*.48,pass=gun+.4+(lap+.09+offset)/pace,finish=pass+(lap-.302)/anchor;
 return {id,radius,lap,offset,pace,anchor,color,pass,finish};
};
const gold=makeTeam(0,.89,.45,.50,0x62efbb),red=makeTeam(1,.975,.455,.48,0xe22f33),blue=makeTeam(2,1.052,.46,.48,0x1976ec);
const teams=[gold,red,blue],G=gold.pass,F=gold.finish,first=F,last=blue.finish,party=last+.6,end=party+4;
function lane(team,d){
 const {radius:r,lap}=team,u=((d+L-X)%lap+lap)%lap;
 if(u<2*L)return [L-u,Z+r,-PI/2];
 if(u<2*L+PI*r){const a=(u-2*L)/r;return [-L-r*sin(a),Z+r*cos(a),-PI/2-a]}
 if(u<4*L+PI*r)return [-L+u-2*L-PI*r,Z-r,PI/2];
 const a=(u-4*L-PI*r)/r;return [L+r*sin(a),Z-r*cos(a),PI/2-a];
}
const ramp=(u,h)=>u<0?0:u<h?u*u/(2*h):u-h/2;
const coast=(u,h)=>h/2-ramp(h-clamp(u,0,h),h);
function path(team,n,t){
 const {pace,anchor,pass,finish,lap}=team,vip=team===gold,r=team.radius;
 const {id,offset}=team;
 if(!n){
  if(t<gun)return vip?[X+.09+.39*(1-E(2.6,4.5,t)),Z+r-.30*(1-E(2.6,4.5,t)), -PI+.5*PI*E(2.6,4.6,t)]:lane(team,-offset-.09);
  if(t<=pass)return lane(team,pace*ramp(t-gun,.8)-.09-offset);
  const u=t-pass,f=E(.1,1.55,u);
  let x=X-pace*coast(u,1.65),z=Z+r-(vip?.48:.39)*f;
  let yaw=-PI/2+PI*E(.9,2.15,u);
  if(vip){
    x+=.66*E(4.3,6.4,u)-.29*E(F+.18,F+2.2,t);
    z+=.26*E(F+.18,F+2.2,t);
    yaw+=.5*PI*E(F-1.55,F-.15,t);
  }else{
    x-=(id===1?.93:.46)*E(.6,2.65,u);
    z-=.14*E(1,2,u);
  }
  return [x,z,yaw]
 }
 if(t<pass){
  const f=E(pass-1.6,pass-.22,t),s=E(pass-3.5,pass-1.65,t);
  const x=(vip?X:mix(id===1?-.08:-.56,X,s))-anchor*ramp(t-pass+.604/anchor,.604/anchor);
  const z=mix(vip?-1.46:id===1?-1.64:-1.89,Z+r,f);
  return [x,z,-PI+PI*.5*E(2.5,4,t)+2.52*pulse(t,pass-3.5,pass-.2,1)];
 }
 if(t<=finish)return lane(team,.302+anchor*(t-pass));
 const u=t-finish;
 if(!vip)return [X-anchor*coast(u,id===1?4.65:3.1),Z+r,-PI/2];
 return [X-anchor*coast(u,1.56),Z+r-.205*E(.4,2,u),-PI/2-PI*.5*E(.2,1.65,u)]
}
const who=k=>k==='m'?1:0;
function sample(team,n,t){
 const [x,z,yaw]=path(team,n,t),[a,b]=path(team,n,t-.005),[c,d]=path(team,n,t+.005),vx=(c-a)*100,vz=(d-b)*100;
 const time=n?team.finish:team.pass;
 const len=n?(t<team.pass?team.anchor*ramp(t-team.pass+.604/team.anchor,.604/team.anchor):.302+team.anchor*(min(t,time)-team.pass)):(t<gun?team===gold?.49*(E(2.6,4.5,t)-1):0:team.pace*ramp(min(t,time)-gun,.8));
 const approach=n&&t<team.pass?((Z+team.radius+(team===gold?1.46:team===red?1.64:1.89))*(E(team.pass-1.6,team.pass-.22,t)-1)+(team.id?team.id===1?.74:1.22:0)*(E(team.pass-3.5,team.pass-1.65,t)-1)):0;
 const extra=t>time?(n?team.anchor*coast(t-time,team===gold?1.56:team===red?4.65:3.1):team.pace*coast(t-time,1.65)):0;
 let facing=yaw;
 if(team===gold){
   const w=n?pulse(t,6,G-1.7,1.4):pulse(t,G+1.8,F-.36,1.35);
   if(w){
     const [tx,tz]=path(team,1-n,t);
     const delta=Math.atan2(tx-x,tz-z)-yaw;
     let turn=Math.atan2(sin(delta),cos(delta));
     if(w<1 && n && t<8 && turn<0)turn+=2*PI;
     facing+=turn*w;
   }
 }
 return {x,z,yaw:facing,vx,vz,v:hypot(vx,vz),len:len+approach+extra}
}
function build(S,H,K){
 const doll=kind=>{const p=spawnDoll({kind,acc:'無'});S.add(p.obj);return p};
 const runners=[1,2].flatMap(i=>[0,1].map(j=>{const p=spawnDoll({kind:j?'小女孩':'小孩',sportShorts:true,hair:j?'原本':'平頭',acc:'無'});S.add(p.obj);resident(p,i,j);return p})),crowd=['叔叔','小女孩','阿姨'].map(doll);
 const rods=teams.map(a=>K.cyl(S,a.color,0,0,0,.014,.18));
 const tape=[-1,1].map(side=>{
  const pivot=K.group(S,X,0,Z+.975+side*.32);
  K.box(pivot,0xf03c46,0,0,-side*.16,.009,.048,.32);return pivot;
 });
 const drops=['a','m'].map(()=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:tugSweatMap(),transparent:true,depthWrite:false}));S.add(o);return o});
 const marks=[red,blue].map(team=>{const [x,z,yaw]=lane(team,-team.offset);const g=K.group(S,x,.009,z);g.rotation.y=yaw;K.box(g,0xffffff,0,0,0,.078,.005,.024);return g});
 return {runners,crowd,rods,tape,drops,marks,fx:streamers(S,2,1),prev:0};
}
function relayGrip(t,team,H,rod,get){
 const u=t-team.pass,p=get(u<0?0:1);rod.position.copy(p);rod.rotation.set(.12,0,.15);
 if(Math.abs(u)<.45){
  const a=get(0),b=get(1),axis=b.clone().sub(a),w=pulse(u,-.45,.45,.36);
  rod.position.lerp(a.clone().lerp(b,.5),w);
  if(axis.lengthSq()>1e-8)rod.quaternion.slerp(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),axis.normalize()),w);
 }
 const size=E(2.05+team.id*.23,2.36+team.id*.23,t)*(1-E(party+1.74,party+2.12,t));
 rod.visible=size>.001;rod.scale.setScalar(max(.001,size))
}
function raceKid(p,index,t,dt){
 const j=index%2,team=index<2?red:blue;
 const q=sample(team,j,t),d=p.d,ph=q.len*2*PI/.225,w=E(.03,.32,q.v);
 p.obj.position.set(q.x,0,q.z);p.obj.rotation.y=q.yaw;
 p.anim(dt,{walk:false,face:'normal'});entrance(p,t,2.05+index*.12);
 d.mouth.scale.y=.13;d.body.rotation.x=.19*w+.17*(1-j)*pulse(t,4,7.5);
 d.head.rotation.x=-d.body.rotation.x*.8;
 p.obj.position.y+=.024*w*max(0,-cos(2*ph));
 for(const [i,leg] of [d.legL,d.legR].entries()){
  const s=sin(ph+i*PI);
  leg.rotation.x=w*(-.55*s-.38);leg.userData.knee.rotation.x=w*(.38+.76*max(0,-cos(ph+i*PI)));
  const side=i?-1:1,arm=d.armRigs[i],reach=pulse(t,team.pass-.86,team.pass+.74,.55);
  const swing=(i?.044:.098)*s*w;
  const target=arm.shoulder.clone().add(V(side*.023,-.065,mix(.058-swing,j?-.14:.14,i?reach:0)));
  p.aimHand(i,target,i?1:w);
 }
 p.obj.updateMatrixWorld(true)
}
function props(t,H,K,P){
 if(t>end&&P.idle)return;
 const dt=clamp(t-P.prev,0,.07);if(t>=gun&&P.prev<gun)whistle();if(P.prev<first&&t>=first){for(const d of [-1,1])P.fx.fire([V(X,.09,Z+.975+d*.35)],first);pop()}
 P.fx.tick(t);P.prev=t;
 P.marks.forEach(m=>m.visible=t<party+2);
 if(t>party+2.15){for(const o of [...P.runners,...P.crowd])o.obj.visible=false}
 else {
 P.runners.forEach((p,i)=>raceKid(p,i,t,dt));
 P.crowd.forEach((p,i)=>{
  
  p.obj.position.set(-.74+i*.66,.10-H.S.position.y+H.lot.position.y,-.66);p.obj.rotation.y=PI;
  p.anim(dt,{walk:false,face:'smile'});entrance(p,t,2.42+.12*i);
  if(t>first-.8&&t<party+5)clap(p,t+i*.13)
 });
 const exit=E(party+1.58,party+2.15,t);
 for(const p of [...P.runners,...P.crowd]){p.obj.scale.multiplyScalar(1-exit);p.obj.position.y+=.42*exit*(1-exit)}
 }
 relayGrip(t,gold,H,P.rods[0],j=>H.palm(j?'m':'a',0));
 for(const team of [red,blue])relayGrip(t,team,H,P.rods[team.id],j=>residentHand(P.runners[(team.id-1)*2+j],H));
 const u=t-first;
 P.tape.forEach((o,i)=>{
  o.visible=t>first-5&&t<party+2.1;
  o.scale.z=max(.001,E(first-5,first-4,t)*(1-E(party+1.6,party+2.1,t)));
  o.position.y=.206*(1-E(.03,1.1,u))+.025;
  o.rotation.y=(i?1:-1)*1.42*E(0,.56,u);o.rotation.x=(i?1:-1)*.45*sin(PI*E(0,.85,u))
 });
 P.drops.forEach((o,i)=>{
  const k=i?'m':'a',a=i?G:gun,b=i?F:G;
  const v=t-[a+3,a+8,b-5.2,b-2.45].filter(x=>t>=x).at(-1);
  o.visible=v>=0&&v<1.1;
  if(o.visible){o.position.copy(H.S.worldToLocal(globalThis.__xshow().PP[k].head.getWorldPosition(V()))).add(V(.145+.045*v,.115-.045*v,0));o.scale.setScalar(.087*pulse(v,0,1.1,.18))}
 });
 const pt=j=>{const [x,z]=path(gold,j,t);return V(x,.276,z)};
 const a=pt(0),m=pt(1),mid=a.clone().lerp(m,.5),at=a.clone().lerp(m,E(G-.65,G+.85,t));
 const duo=1-E(3.2,5.8,t)+E(F-.9,F+.24,t),overview=pulse(t,2.1,5.6,1.1);
 at.lerp(mid,max(duo,pulse(t,6,10.9,1.1),pulse(t,G+1,G+3.9,.85))).lerp(V(.32,.24,-1.16),overview);
 const high=pulse(t,gun+3,G-4,2.8)+pulse(t,G+3.6,F-4,2.7);
 at.lerp(V(0,.26,Z),high*.77);
 const launch=pulse(t,4.4,11.5,1.8),finish=pulse(t,F-2.8,F+1.1,1);
 const yaw=PI+(.39+.54*launch+.23*finish)*E(3.5,6,t)*(1-E(F+.3,F+1.95,t))*(1-high);
 const width=.26*(pulse(t,6,10.9,1.1)+pulse(t,G+1,G+3.9,.85))+1.13+.17*pulse(t,G-2,G+2,1)+.27*duo+2.4*overview+3.45*high;
 P.idle=t>=end;
 globalThis.__actClose={cine:1,k:1,at:H.S.localToWorld(at),yaw:H.S.rotation.y+yaw,el:.21+.05*launch+.6*high+.44*overview,w:width,h:1.14};
}
function arms(k,i){
 const j=who(k),s=i?-1:1,events=[];
 const start=j?G-1.6:gun;
 const pump=t=>{
  const q=sample(gold,j,t),phase=q.len*2*PI/(j?.2688:.23296)+i*PI;
  return V(s*.155,.346+.033*cos(phase),.064+(i?.071:.048)*sin(phase))
 };
 pump.local=true;
 const cheer=t=>{
   const u=(t-(j?7:G+2))%1.68;
   const lift=pulse(u,0,.72,.29)+pulse(u,.74,1.46,.29);
   return i?V(-.145,.493,.164):V(.226+.026*lift,.49+.125*lift,.132-.064*lift);
 };
 cheer.local=true;
 if(j)events.push([6.5,7,cheer]);
 events.push([start-.45,start,pump]);
 if(!i)events.push([G-.94,G-.26,[.135,.416,j?-.19:.19]],[G+.12,G+.7,pump]);
 if(!j){
  events.push([G+1.15,G+1.65,null]);
  events.push([G+1.7,G+2.1,cheer]);
 }
 events.push([F-.85,F,[s*.251,.666,.078]],[F+2.1,F+2.8,[s*.215,.465,.128]],[F+3.08,F+3.6,[s*.263,.61,.047]],[party+.15,party+.96,null]);
 return events;
}
const wait=(k,t,H)=>swayOf(t,end-.9,H.release??t+1);
function restore(A){A.restoreRelay?.();A.restoreRelay=null}
const def={
 seconds:end,hold:true,entryBlend:.48,soft:true,afterShare:true,hops:[.2],hopEnd:party+1.23,jupBack:party+1.9,absY:true,
 slow:[[gun-.5,gun+.75,.78],[G-.73,G+.73,.55],[F-.6,F+.65,.72]],
 move:{m:[path(gold,1,0)],a:[path(gold,0,0)]},
 position:(k,t)=>sample(gold,who(k),t),
 run:(k,t,q)=>E(.012,.19,q.v),
 pose(k,t,A){
  const H=globalThis.__xshow().show;
  const w=wait(k,t,H);
  const cheer=k==='m'?pulse(t,6.5,G-1.8,.48):pulse(t,G+1.7,F-.85,.48);
  if(cheer){
   A.body.rotation.x+=.075*cheer;
   for(let i=0;i<2;i++)A.legs[i].rotation.z+=(i?-.14:.14)*cheer;
  }
  if(w)seatTilt(A,0,SWAY_BODY*w);
  if(t>party+1.6){
   const b=E(party+1.6,party+2.2,t)*(H.release?1-E(H.release-.48,H.release,t):1);
   const rest=A.legs.map(l=>l.position.clone());
   A.body.position.y-=.022*b;
   for(let i=0;i<2;i++){const s=i?-1:1;legTo(A,i,V(s*(.045+.061*b),ANK,0),{rest,yaw:s*.12*b})}
  }
 },
 actor(k,t,A,H){
   if(t>=.85&&t<party+1.88){if(!A.restoreRelay)A.restoreRelay=kit(A,k==='a')}
   else restore(A);
   swayHead(A,wait(k,t,H))
 },
 actorEnd(k,A){restore(A)},
 lean:{a:[[5.4,7,8.2,9,.14]]},
 face:{a:[[0,'smile'],[4,'focus'],[G-5.7,'squeeze'],[G-5.05,'focus'],[G+1.8,'singOpen'],[F,'laugh'],[party+1,'smile']],
 m:[[0,'smile'],[4,'focus'],[6.7,'singOpen'],[G-2.2,'focus'],[G+1,'squeeze'],[G+1.6,'focus'],[F-2.4,'squeeze'],[F-1.7,'focus'],[F,'laugh'],[party+1,'smile']]},
 look:{a:[[0,null],[G+1.8,'mate'],[F-.55,null]],m:[[0,null],[6,'mate'],[G-.85,null]]},
 mateCam:3.14,cam:3.14,
 fx:{a:[[F,'joystar','only']],m:[[F,'joystar','only']]},
 hands:{a:[arms('a',0),arms('a',1)],m:[arms('m',0),arms('m',1)]},
 build,props,end(H){globalThis.__actClose=null;H.props.drops.forEach(o=>o.material.dispose());H.props.fx.o.dispose();H.props.fx.o.material.dispose()}
};
export const RELAYS={xSchoolRelay:def};
