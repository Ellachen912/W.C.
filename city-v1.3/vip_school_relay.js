import {takePhoto,showPhoto} from './memories.js?v=mem4';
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
const teams=[gold,red,blue],G=gold.pass,F=gold.finish,first=F,last=blue.finish,party=last+.6,end=party+54.2;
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
 return {awards:awardSet(S,K,doll),runners,crowd,rods,tape,drops,marks,fx:streamers(S,2,1),prev:0};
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
 if(t>=award){for(const o of [...P.rods,...P.drops,...P.tape])o.visible=false;ceremony(t-award,H,P,dt);return}
 else {
 P.runners.forEach((p,i)=>raceKid(p,i,t,dt));
 P.crowd.forEach((p,i)=>{
  
  p.obj.position.set(-.74+i*.66,.10-H.S.position.y+H.lot.position.y,-.66);p.obj.rotation.y=PI;
  p.anim(dt,{walk:false,face:'smile'});entrance(p,t,2.42+.12*i);
  if(t>first-.8&&t<party+5)clap(p,t+i*.13)
 });
 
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
 events.push([award+10.8,award+11.25,awardArm(k,i)],[award+45.75,award+46,null]);return events;
}
const wait=(k,t,H)=>swayOf(t,party+1.6,award);
function restore(A){A.restoreRelay?.();A.restoreRelay=null}

// Award sequence, in school stage coordinates. Camera looks toward +Z.
const award=party+2.2, podiumZ=-1.88, podiumH=[.17,.114,.062], center=[0,.78,-.78];
const hopTimes=[4.45,9.55,46,47.55];
const air=(t,s)=>{const u=E(s+.32,s+.99,t);return 4*u*(1-u)};
const level=(id,t)=>t>=10.205&&t<46.655?podiumH[id]:0;
const home=(id,j)=>center[id]+(j?.18:-.18);
function parade(team,j,t){
 const id=team.id,x=home(id,j),[a,b,r]=path(team,j,award);
 // Red passes behind the other runners; blue clears the red lane first.
 const via=id===1?[x,-1.20]:id===2?[x,-1.25]:[x,-1.25];
 const points=id===1
   ? [[0,a,b],[1.6,a,-.88-j*.32],[5.6,x,-.88-j*.32],[9.3,x,podiumZ+.32]]
   : [[0,a,b],[3.85,...via],[5.6,...via],[9.3,x,podiumZ+.32]];
 let len=0;
 for(let i=1;i<points.length;i++){
  const [s,u,v]=points[i-1],[e,c,d]=points[i],dx=c-u,dz=d-v,l=hypot(dx,dz);
  if(t<e){
   const f=E(s,e,t),speed=6*fraction(t,s,e)*(1-fraction(t,s,e))/(e-s);
   let target=l?Math.atan2(dx,dz):PI;
   const start=i===1?r:PI;
   const turn=start+Math.atan2(sin(target-start),cos(target-start))*E(s,s+.46,t);
   const yaw=turn+Math.atan2(sin(PI-turn),cos(PI-turn))*E(e-.52,e,t);
   return {x:u+dx*f,z:v+dz*f,yaw,vx:dx*speed,vz:dz*speed,v:l*speed,len:len+l*f};
  }
  len+=l;
 }
 const up=t>=10.205&&t<46.655;
 const eye=id?0:pulse(t,.1,1.9,.65)+pulse(t,25.9,28,.78)+pulse(t,36,40,1);
 const exit=E(48.8,52,t),dir=id===2?-1:1;
 return {x:x+dir*exit*(id?.46:.21),z:podiumZ+(up?0:.32)+exit*.22,
 yaw:PI+(j?1:-1)*eye*1.05-dir*2.08*E(48.55,49.55,t),v:pulse(t,48.8,52,.7)*.19,vx:dir*.15,vz:.08,len:len+exit*(id?.51:.30)};
}
function fraction(t,a,b){return clamp((t-a)/(b-a),0,1)}
function awardSet(S,K,doll){
 const stage=K.group(S);stage.visible=false;
 const cups=[],colors=[0xffcc47,0xc2d7ec,0xe79a64],owned=[];
 const teacher=doll('阿姨');teacher.obj.visible=false;
 for(let i=0;i<3;i++){
  const x=center[i],h=podiumH[i],color=colors[i];
  K.box(stage,0xfff5db,x,h/2,podiumZ,.766,h,.46);
  K.box(stage,color,x,h-.012,podiumZ,.769,.024,.465);
  const sign=document.createElement('canvas');sign.width=sign.height=128;
  const g=sign.getContext('2d');g.fillStyle='#594535';g.font='bold 119px sans-serif';g.textAlign='center';g.fillText(i+1,64,109);
  const map=new THREE.CanvasTexture(sign),mat=new THREE.MeshBasicMaterial({map,transparent:true});
  const num=new THREE.Mesh(new THREE.PlaneGeometry(.095,.095),mat);owned.push(map,mat,num.geometry);
  num.rotation.x=-PI/2;num.rotation.z=PI;num.position.set(x,h+.001,podiumZ-.15);stage.add(num);
  const cup=K.group(stage);
  K.cyl(cup,0x754831,0,-.045,0,.038,.022);
  K.cyl(cup,color,0,-.02,0,.012,.046);
  K.cyl(cup,color,0,.021,0,.049,.06,.019);
  K.cyl(cup,0xffecac,0,.051,0,.051,.006);
  for(const side of [-1,1]){
   const ring=new THREE.Mesh(new THREE.TorusGeometry(.023,.005,6,16),K.M(color));
   ring.position.set(side*.046,.023,0);cup.add(ring);owned.push(ring.geometry)
  }
  cups.push(cup)
 }
 const flowers=[],bits=[];
 const tile=document.createElement('canvas');tile.width=tile.height=64;
 const ctx=tile.getContext('2d');
 for(let j=0;j<6;j++){ctx.fillStyle='white';ctx.beginPath();ctx.arc(32+17*cos(j*PI/3),32+17*sin(j*PI/3),13,0,2*PI);ctx.fill()}
 ctx.fillStyle='#ffbb39';ctx.beginPath();ctx.arc(32,32,9,0,2*PI);ctx.fill();
 const tex=new THREE.CanvasTexture(tile);owned.push(tex);
 for(let i=0;i<40;i++){
  const m=new THREE.SpriteMaterial({map:tex,color:[0xffa6ce,0xffed96,0xdec0ff,0xffb79a,0xffffff][i%5],depthWrite:false});
  const o=new THREE.Sprite(m);stage.add(o);flowers.push(o);owned.push(m);
  bits.push(K.box(stage,i%2?0xffdb65:0xff93a5,0,0,0,.013,.058,.009))
 }
 return {stage,teacher,cups,flowers,bits,owned};
}
function celebrate(A,t){
 const phase=t<17?14:t<23?20:28;
 A.flowers.forEach((o,i)=>{
  const u=t-28-i*.036, f=(u/3.5+1)%1,side=i%2?1:-1;
  o.visible=u>=0&&t<44.9;
  if(o.visible){
   const z=podiumZ+.31+(i%4)*.053;
   const x=side*(1.23-(i*17%39)/31*f+.08*sin(6*f+i));
   o.position.set(x,.11+(1.08+.12*sin(i))*4*f*(1-f),z);
   o.scale.setScalar((.069+.024*sin(i))*pulse(f,0,1,.12)*(1-E(43.6,44.9,t)));
   o.material.rotation=i+u*1.7;
  }
  const b=A.bits[i],big=phase===28,v=(t-phase-i*.019)/(big?3.2:1.65);
  b.visible=v>0&&v<1&&(big||i<13);
  if(b.visible){
   b.position.set(big?side*(1.26-v*(i%12)*.1):center[phase===14?2:1]+.23*sin(i*3)*v,.22+(big?1.16:.58)*4*v*(1-v),podiumZ+.26);
   b.rotation.set(v*13,i+v*9,v*8);b.scale.set(1,big?1:.27,1)
  }
 })
}

const handover=[25.6,20,14];
function awardArm(k,i){
 const s=i?-1:1;
 const f=T=>{
  const t=T-award;
  const clap=pulse(t,11,23,.5)+(k==='a'?pulse(t,23,28,.45):0);
  const lift=pulse(t,27.8,36.5,1.1);
  const pose=V(s*.15,.27,.045).lerp(V(s*(.038+.05*(1+cos(t*PI*5))),.41,.163),clap);
  if(k==='m'){
   const reach=pulse(t,24.35,26.52,.65);
   pose.lerp(V(s*.075,.405+.19*lift,.17+.026*reach),pulse(t,24,45.7,.8));
  }else{
   pose.lerp(V(s*(.246+.038*sin(t*6)),.64+.03*cos(t*6),.083),lift);
   if(!i)pose.lerp(V(.242+.045*sin(t*6),.606,.077),pulse(t,39,45.5,.6))
  }
  return pose
 };
 f.local=true;return f
}
function ceremony(t,H,P,dt){
 const A=P.awards;
 A.stage.visible=t>=5.105&&t<48.205;
 const prev=A.time??-1;A.time=t;
 if(prev<28&&t>=28)pop();
 celebrate(A,t);
 const jump=hopTimes.reduce((a,s)=>a+.103*air(t,s),0);
 P.runners.forEach((p,i)=>{
  const team=i<2?red:blue,j=i%2,id=team.id,q=parade(team,j,t);
  const u=t-handover[id];
  p.obj.visible=true;p.obj.scale.setScalar(1-E(51.4,52,t));
  p.obj.position.set(q.x,level(id,t)+jump,q.z);
  p.obj.rotation.y=q.yaw+(j?1:-1)*.83*pulse(u,.25,2.6,.68);
  p.anim(dt,{walk:q.v>.02,face:u>0&&u<3?'laugh':'smile'});
  if(t>11&&t<45.6){
   if(j&&u>-.7){
    for(let a=0;a<2;a++)p.aimHand(a,V((a?-1:1)*.062,.29+.10*pulse(u,1,4,.6),.132),E(-.7,0,u));
   }else if(!j&&id===1&&u>0&&u<2.8){
    for(let a=0;a<2;a++)p.aimHand(a,V((a?-1:1)*.15,.41,.055),pulse(u,0,2.8,.4))
   }else clap(p,t+i*.14)
  }
  p.obj.updateMatrixWorld(true)
 });
 P.crowd.forEach((p,i)=>{
  p.obj.visible=t<52;p.obj.scale.setScalar(1-E(51.4,52,t));
  p.obj.position.x=-.74+i*.66+(i-1)*E(48,52,t)*.55;
  p.anim(dt,{walk:t>48,face:'smile'});if(t<48)clap(p,t+i*.19)
 });
 const teacher=A.teacher,o=teacher.obj;
 o.visible=t>=5.105&&t<36;o.scale.setScalar(1-E(35.6,36,t));
 const x0=home(2,1),x1=home(1,1),x2=home(0,1);
 const tx=x0+(x1-x0)*E(14.75,19.36,t)+(x2-x1)*E(20.75,24.67,t)-1.94*E(31.8,36,t);
 o.position.set(tx,0,podiumZ-.33-.16*E(31.75,33,t));
 o.rotation.y=PI/2*pulse(t,14.5,19.64,.55)-PI/2*(pulse(t,20.5,25,.55)+E(31.45,32.3,t));
 teacher.anim(dt,{walk:t>14.75&&t<19.36||t>20.75&&t<24.67||t>31.8,face:'smile'});
 const hand=(p,i)=>H.S.worldToLocal(p.d.armRigs[i].hand.getWorldPosition(V()));
 for(const id of [2,1,0]){
  const c=A.cups[id],u=t-handover[id],take=E(-.24,.1,u);
  const p=P.runners[id*2-1];
  const target=id?hand(p,0).lerp(hand(p,1),.5):H.palms('m');
  const presenting=pulse(u,-1.22,.53,.48);
  if(presenting){
   for(let a=0;a<2;a++)teacher.aimHand(a,V((a?-1:1)*.065,.31+podiumH[id],.17),presenting);
   o.updateMatrixWorld(true)
  }
  const rest=V(center[id],podiumH[id]+.056,podiumZ-.147);
  const grip=hand(teacher,0).lerp(hand(teacher,1),.5);
  c.position.copy(rest).lerp(grip,E(-1.16,-.62,u)).lerp(target,take).lerp(rest,E(45,45.65,t));
 }
 const zoom=pulse(t,23.3,35,2.1);
 const at=V(.43*(1-E(0,3,t)),.32+.07*zoom,mix(-1.29,podiumZ,E(0,5,t)));
 globalThis.__actClose={cine:1,k:1,at:H.S.localToWorld(at),yaw:H.S.rotation.y+PI,el:.255+.27*pulse(t,0,11,2),w:mix(1.4,3.04,E(0,2,t))+.55*pulse(t,1,11,1.6)-1.28*zoom,h:1.35};
 if(t>=41&&t<42&&!A.shot){
  A.shot=true;
  const key='wc-school-relay-champion-v1'+(window.__review?'-review':'');
  try{if(localStorage.getItem(key))return}catch{}
  takePhoto({pos:H.S.localToWorld(V(0,.97,podiumZ-2.66)),look:H.S.localToWorld(V(0,.37,podiumZ)),fov:42,
   done(canvas){
    if(A.closed)return;
    const image=canvas.toDataURL('image/jpeg',.84);
    try{localStorage.setItem(key,image)}catch(e){console.warn('無法保存接力合照',e)}
    window.dispatchEvent(new CustomEvent('wc-relay-photo',{detail:{image,key}}));
    const flash=document.createElement('div');flash.id='relayFlash';flash.style.cssText='position:fixed;inset:0;pointer-events:none;background:white;z-index:99999';
    document.body.append(flash);flash.animate([{opacity:.94},{opacity:0}],{duration:420,fill:"forwards"});setTimeout(()=>flash.remove(),420);
    showPhoto(canvas,{text:'大隊接力冠軍'})
   }})
 }
}

const def={
 gazeMate:()=>1,
 seconds:end,hold:false,entryBlend:.48,soft:true,afterShare:true,hops:[.2,...hopTimes.map(s=>award+s)],hop:(k,t)=>level(0,t-award),hopEnd:party+1.23,jupBack:party+1.9,absY:true,
 slow:[[gun-.5,gun+.75,.78],[G-.73,G+.73,.55],[F-.6,F+.65,.72]],
 move:{m:[path(gold,1,0)],a:[path(gold,0,0)]},
 position:(k,t)=>t>=award?parade(gold,who(k),t-award):sample(gold,who(k),t),
 run:(k,t,q)=>t>=award?0:E(.012,.19,q.v),
 pose(k,t,A){
  const H=globalThis.__xshow().show;
  const w=t<award?wait(k,t,H):0;
  const cheer=k==='m'?pulse(t,6.5,G-1.8,.48):pulse(t,G+1.7,F-.85,.48);
  if(cheer){
   A.body.rotation.x+=.075*cheer;
   for(let i=0;i<2;i++)A.legs[i].rotation.z+=(i?-.14:.14)*cheer;
  }
  if(w)seatTilt(A,0,SWAY_BODY*w);
  if(t>party+1.6&&t<award){
   const b=E(party+1.6,party+2.2,t)*(H.release?1-E(H.release-.48,H.release,t):1);
   const rest=A.legs.map(l=>l.position.clone());
   A.body.position.y-=.022*b;
   for(let i=0;i<2;i++){const s=i?-1:1;legTo(A,i,V(s*(.045+.061*b),ANK,0),{rest,yaw:s*.12*b})}
  }
 },
 actor(k,t,A,H){
   if(t>=.85&&t<party+1.88){if(!A.restoreRelay)A.restoreRelay=kit(A,k==='a')}
   else restore(A);
   if(t<award)swayHead(A,wait(k,t,H))
 },
 actorEnd(k,A){restore(A)},
 lean:{a:[[5.4,7,8.2,9,.14]]},
 face:{a:[[0,'smile'],[4,'focus'],[G-5.7,'squeeze'],[G-5.05,'focus'],[G+1.8,'singOpen'],[F,'laugh'],[party+1,'smile'],[award+25.6,'laugh'],[award+33,'smile'],[award+36.6,'laugh'],[award+40,'smile']],
 m:[[0,'smile'],[4,'focus'],[6.7,'singOpen'],[G-2.2,'focus'],[G+1,'squeeze'],[G+1.6,'focus'],[F-2.4,'squeeze'],[F-1.7,'focus'],[F,'laugh'],[party+1,'smile'],[award+25.6,'laugh'],[award+33,'smile'],[award+36.6,'laugh'],[award+40,'smile']]},
 look:{a:[[0,null],[G+1.8,'mate'],[F-.55,null],[award,'mate'],[award+1.9,null],[award+26,'mate'],[award+28,null],[award+36,'mate'],[award+40,null]],m:[[0,null],[6,'mate'],[G-.85,null],[award,'mate'],[award+1.9,null],[award+26,'mate'],[award+28,null],[award+36,'mate'],[award+40,null]]},
 mateCam:3.14,cam:3.14,
 fx:{a:[[F,'joystar','only'],[award+.1,'star','only'],[award+25.7,'star','only'],[award+36.6,'laugh','only']],m:[[F,'joystar','only'],[award+.1,'star','only'],[award+25.7,'star','only'],[award+36.6,'laugh','only']]},
 hands:{a:[arms('a',0),arms('a',1)],m:[arms('m',0),arms('m',1)]},
 build,props,end(H){H.props.awards.closed=true;H.props.awards.owned.forEach(m=>m.dispose());globalThis.__actClose=null;H.props.drops.forEach(o=>o.material.dispose());H.props.fx.o.dispose();H.props.fx.o.material.dispose()}
};
export const RELAYS={xSchoolRelay:def};
