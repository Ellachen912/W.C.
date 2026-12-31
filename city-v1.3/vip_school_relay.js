/* School relay V2.3 — signed distances from the original S3 stripe. */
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
const gun=7,makeTeam=(radius,pace,anchor,color)=>{
 const lap=4*L+2*PI*radius,pass=gun+.4+(lap+.09)/pace,finish=pass+(lap-.302)/anchor;
 return {radius,lap,pace,anchor,color,pass,finish};
};
const gold=makeTeam(.866,.45,.50,0xffbf16),blue=makeTeam(1.073,.48,.48,0x1976ec);
const G=gold.pass,F=gold.finish,first=min(F,blue.finish),last=max(F,blue.finish),party=last+2,end=party+10;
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
 if(!n){
  if(t<gun)return lane(team,-.09-(vip?.48:.19)*(1-E(vip?0:1,2.5,t)));
  if(t<=pass)return lane(team,pace*ramp(t-gun,.8)-.09);
  const u=t-pass,f=E(.15,1.9,u);
  let x=X-pace*coast(u,1.65),z=Z+r-(vip?.57:.2)*f;
  if(!vip){x-=.64*E(1,3,u);z-=.49*E(1,3,u)}
  let yaw=-PI/2+PI*E(1,2.4,u);
  if(vip){
   const approach=E(F+.65,F+2.4,t);
   x=mix(x,-.15,approach);z=mix(z,-1.22,approach);
   yaw+=PI*pulse(t,F+.2,F+2.8,.8);
   x+=.88*E(party+7.6,end,t);
  }
  return [x,z,yaw]
 }
 if(t<pass){
  const f=vip?E(pass-1.45,pass-.15,t):E(pass-4.6,pass-3.1,t),s=E(0,2,t);
  const x=(vip?.67-.01*s:mix(-.32,.13,s)+.53*E(pass-3.1,pass-1.3,t))-anchor*ramp(t-pass+.604/anchor,.604/anchor);
  const z=mix(vip?-1.43:-1.46,Z+r,f);
  return [x,z,-PI/2+2.52*pulse(t,pass-3.5,pass-.2,1)];
 }
 if(t<=finish)return lane(team,.302+anchor*(t-pass));
 const u=t-finish;
 if(!vip)return [X-anchor*coast(u,3.7),Z+r,-PI/2];
 const x=X-anchor*coast(u,1.92)+.88*E(party+7.6,end,t);
 return [x,Z+r-.13*E(.4,2,u),-PI/2+PI*E(party+6.7,party+7.7,t)]
}
const who=k=>k==='m'?1:0;
function sample(team,n,t){
 const [x,z,yaw]=path(team,n,t),[a,b]=path(team,n,t-.005),[c,d]=path(team,n,t+.005),vx=(c-a)*100,vz=(d-b)*100;
 const time=n?team.finish:team.pass;
 const len=n?(t<team.pass?team.anchor*ramp(t-team.pass+.604/team.anchor,.604/team.anchor):.302+team.anchor*(min(t,time)-team.pass)):(t<gun?X+.09-x:team.pace*ramp(min(t,time)-gun,.8));
 const approach=n&&t<team.pass?(team===blue?.45*(E(0,2,t)-1)+.583*(E(team.pass-4.6,team.pass-3.1,t)-1)+.53*(E(team.pass-3.1,team.pass-1.3,t)-1):.346*(E(team.pass-1.45,team.pass-.15,t)-1)):0;
 const extra=t>time?(n?team.anchor*coast(t-time,team===gold?1.92:3.7):team.pace*coast(t-time,1.65)):0;
 return {x,z,yaw,vx,vz,v:hypot(vx,vz),len:len+approach+extra+.88*E(party+7.6,end,t)}
}
function build(S,H,K){
 const doll=kind=>{const p=spawnDoll({kind,acc:'無'});S.add(p.obj);return p};
 const runners=[doll('小女孩'),doll('小孩')],crowd=['叔叔','小女孩','阿姨'].map(doll);
 const rods=[gold,blue].map(a=>K.cyl(S,a.color,0,0,0,.014,.18));
 const tape=[-1,1].map(side=>{
  const pivot=K.group(S,X,0,Z+.975+side*.32);
  K.box(pivot,0xf03c46,0,0,-side*.16,.009,.048,.32);return pivot;
 });
 const drops=['a','m'].map(()=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:tugSweatMap(),transparent:true,depthWrite:false}));S.add(o);return o});
 return {runners,crowd,rods,tape,drops,prev:0};
}
function relayGrip(t,team,H,rod,get){
 const u=t-team.pass,p=get(u<0?0:1);rod.position.copy(p);rod.rotation.set(.12,0,.15);
 if(Math.abs(u)<.45){
  const a=get(0),b=get(1),axis=b.clone().sub(a),w=pulse(u,-.45,.45,.36);
  rod.position.lerp(a.clone().lerp(b,.5),w);
  if(axis.lengthSq()>1e-8)rod.quaternion.slerp(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),axis.normalize()),w);
 }
 const size=E(.28,.58,t)*(1-E(party+6.42,party+6.86,t));
 rod.visible=size>.001;rod.scale.setScalar(max(.001,size))
}
function raceKid(p,j,t,dt){
 const q=sample(blue,j,t),d=p.d,ph=q.len*2*PI/.225,w=E(.03,.32,q.v);
 p.obj.position.set(q.x,0,q.z);p.obj.rotation.y=q.yaw;
 p.anim(dt,{walk:false,face:'normal'});entrance(p,t,.1+j*.21);
 d.mouth.scale.y=.13;d.body.rotation.x=.19*w+.17*(1-j)*pulse(t,4,7.5);
 d.head.rotation.x=-d.body.rotation.x*.8;
 p.obj.position.y+=.024*w*max(0,-cos(2*ph));
 for(const [i,leg] of [d.legL,d.legR].entries()){
  const s=sin(ph+i*PI);
  leg.rotation.x=w*(-.55*s-.38);leg.userData.knee.rotation.x=w*(.38+.76*max(0,-cos(ph+i*PI)));
  const side=i?-1:1,arm=d.armRigs[i],reach=pulse(t,blue.pass-.86,blue.pass+.74,.55);
  const swing=(i?.044:.098)*s*w;
  const target=arm.shoulder.clone().add(V(side*.023,-.065,mix(.058-swing,j?-.14:.14,i?reach:0)));
  p.aimHand(i,target,i?1:w);
 }
 p.obj.updateMatrixWorld(true)
}
function props(t,H,K,P){
 const dt=clamp(t-P.prev,0,.07);if(t>=gun&&P.prev<gun)whistle();P.prev=t;
 P.runners.forEach((p,i)=>raceKid(p,i,t,dt));
 P.crowd.forEach((p,i)=>{
  const e=E(party+6,party+10,t);
  p.obj.position.set(-.74+i*.66+(i===0?-.23:.25)*e,.10-H.S.position.y+H.lot.position.y,-.66);p.obj.rotation.y=PI;
  p.anim(dt,{walk:e>0,ph:e*7,face:'smile'});entrance(p,t,.32+.12*i);
  if(t>first-.8&&t<party+5)clap(p,t+i*.13)
 });
 relayGrip(t,gold,H,P.rods[0],j=>H.palm(j?'m':'a',0));
 relayGrip(t,blue,H,P.rods[1],j=>residentHand(P.runners[j],H));
 const u=t-first;
 P.tape.forEach((o,i)=>{
  o.visible=t>first-5&&t<party+6.8;
  o.scale.z=max(.001,E(first-5,first-4,t)*(1-E(party+6.4,party+6.8,t)));
  o.position.y=.206*(1-E(.03,1.1,u))+.025;
  o.rotation.y=(i?1:-1)*1.42*E(0,.56,u);o.rotation.x=(i?1:-1)*.45*sin(PI*E(0,.85,u))
 });
 P.drops.forEach((o,i)=>{
  const k=i?'m':'a',a=i?F-3:G-6,v=(t-a)%1.6;
  o.visible=t>a&&t<a+2.8&&v<1.1;
  if(o.visible){o.position.copy(H.S.worldToLocal(globalThis.__xshow().PP[k].head.getWorldPosition(V()))).add(V(.14+.05*v,.12-.04*v,0));o.scale.setScalar(.085*pulse(v,0,1.1,.18))}
 });
 const middle=(team)=>{const a=path(team,0,t),b=path(team,1,t),f=E(team.pass-.65,team.pass+.65,t);return V(mix(a[0],b[0],f),.23,mix(a[1],b[1],f))};
 const a=middle(gold),b=middle(blue),wide=1-E(1.25,4,t),celebrate=E(last,last+1.75,t);
 const at=a.clone().lerp(b,.5).lerp(V(0,.25,-1.95),wide).lerp(V(.02+.88*E(party+7.6,end,t),.23,-1.2),celebrate);
 const high=E(.32,.85,Math.abs(at.x))*(1-E(1.55,2.15,Math.abs(at.x)));
 const yaw=PI+.72*Math.tanh(at.x*1.6)*E(-1.8,-1.15,at.z);
 globalThis.__actClose={cine:1,k:1-E(end-1,end,t),at:H.S.localToWorld(at),yaw:H.S.rotation.y+yaw,el:.55+.62*high+.35*wide,w:mix(mix(1.16+a.distanceTo(b),4.8,wide),1.26,celebrate),h:1.25};
}
function arms(k,i){
 const j=who(k),s=i?-1:1,events=[];
 const start=j?G-1.45:gun,stop=j?F+1.55:G+1.6;
 const pump=t=>{
  const q=sample(gold,j,t),phase=q.len*2*PI/(j?.2688:.23296);
  return globalThis.__xshow().show.front(k,s*.153,.325+.048*cos(phase+i*PI),.09-s*(i?.135:.057)*sin(phase),t)
 };
 events.push([start-.42,start,pump]);
 if(!i)events.push([G-.94,G-.26,[.13,.36,j?-.205:.205]],[G+.12,G+.7,pump]);
 events.push([stop-.45,stop,null]);
 if(!j)for(let c=G+2;c<F-1.5;c+=.84)events.push([c,c+.27,[s*.044,.408,.15]],[c+.39,c+.75,[s*.16,.39,.12]]);
 if(!i&&j)events.push([party,party+.72,[.225,.60,.11]],[party+2,party+2.7,[.16,.34,.092]],[party+5.3,party+5.85,null]);
 if(i)events.push([party+2.5,party+3.22,t=>V(.02,.254,-1.21)],[party+3.55,party+4.2,null]);
 return events;
}
const wait=t=>swayOf(t,.5,G-2.8);
const def={
 seconds:end,entryBlend:.8,soft:true,afterShare:true,hopEnd:party+6,absY:true,
 move:{m:[path(gold,1,0)],a:[path(gold,0,0)]},
 position:(k,t)=>sample(gold,who(k),t),
 run:(k,t,q)=>E(.012,.19,q.v),
 pose(k,t,A){if(k==='m')seatTilt(A,0,SWAY_BODY*wait(t))},
 actor(k,t,A){if(k==='m')swayHead(A,wait(t))},
 lean:{a:[[4,6,7.2,8,.14]]},
 face:{a:[[0,'focus'],[G-5.7,'squeeze'],[G-5.05,'focus'],[G+1.8,'smile'],[F+.2,'focus'],[F+2.5,'smile'],[party+2.9,'laugh'],[party+5,'smile']],
 m:[[0,'focus'],[G+1,'squeeze'],[G+1.6,'focus'],[F-2.4,'squeeze'],[F-1.7,'focus'],[F+1.95,'smile'],[party+.5,'laugh'],[party+5,'smile']]},
 look:{a:[[0,null],[G+2,'mate'],[F,null],[F+2.5,'mate'],[party+6,null]],m:[[0,null],[G-3.2,'mate'],[G-.85,null],[F+2,'mate'],[party+6,null]]},
 mateCam:3.14,cam:3.14,
 fx:{a:[[party+3,'laugh','only']],m:[[party+.52,'star','only'],[party+3,'laugh','only']]},
 hands:{a:[arms('a',0),arms('a',1)],m:[arms('m',0),arms('m',1)]},
 build,props,end(H){globalThis.__actClose=null;H.props.drops.forEach(o=>o.material.dispose())}
};
export const RELAYS={xSchoolRelay:def};
