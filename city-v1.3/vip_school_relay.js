import {faceCam as followSweat} from './vip_face_cam.js?v=x1';
import {createCelebration} from './relay_award_effect.js?v=mart0101g';
import {residentHop} from './resident_hop.js?v=mart0101g';
import {icon} from './vip_emotion.js';
import {ribbonMap} from './relay_celebration.js?v=mart0101g';
import {kit,resident} from './relay_uniform.js';
import {legTo,ANK} from './vip_pose.js?v=xm1223';
/* School relay V5 — signed distances from the original S3 stripe. */
import * as THREE from 'three';
import { spawnDoll } from './people.js?v=nykid1';
import { audioOut } from './ambient.js?v=sl1';
import { tugSweatMap } from './dog_acts_a.js?v=mart0101g';
import {actSwap} from './vip_xmas_acts.js?v=planet0102c';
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
const gun=9.5;
function makeTeam(id,radius,pass,finish,color){
 const lap=4*L+2*PI*radius,offset=id*.48;
 return {id,radius,pass,finish,color,lap,offset,pace:(lap+.09+offset)/(pass-gun-.4),anchor:(lap-.302)/(finish-pass)};
}
const gold=makeTeam(0,.86,31.75,52.5,0x62efbb),red=makeTeam(1,1,33.55,56.1,0xe22f33),blue=makeTeam(2,1.14,35.15,58.65,0x1976ec);
const teams=[gold,red,blue],G=gold.pass,F=gold.finish,first=F,party=65.1,end=68;
function lane(team,d){
 const {radius:r,lap}=team,u=((d+L-X)%lap+lap)%lap;
 if(u<2*L)return [L-u,Z+r,-PI/2];
 if(u<2*L+PI*r){const a=(u-2*L)/r;return [-L-r*sin(a),Z+r*cos(a),-PI/2-a]}
 if(u<4*L+PI*r)return [-L+u-2*L-PI*r,Z-r,PI/2];
 const a=(u-4*L-PI*r)/r;return [L+r*sin(a),Z-r*cos(a),PI/2-a];
}
const ramp=(u,h)=>u<0?0:u<h?u*u/(2*h):u-h/2;
const coast=(u,h)=>h/2-ramp(h-clamp(u,0,h),h);
const left=-PI/2;
function path(team,n,t){
 const {id,pace,anchor,pass,finish,radius,offset}=team,z=Z+radius;
 if(!n){
  if(t<gun&&!id){
   const f=E(6.45,8.15,t),inward=1-E(1.65,3.1,t);
   return [X+.09+.17*(1-f)+.28*inward,z-.22*(1-f)-.24*inward,
    left-.42*(1-f)+.76*inward+.72*pulse(t,6.7,7.95,.48)];
  }
  if(t<=pass)return lane(team,pace*ramp(t-gun,.8)-.09-offset);
  const u=t-pass;
  if(id)return [X-pace*coast(u,1.8)-(.73-.52*(id-1))*E(.45,3,u),z-(id===1?1.09:1.45)*E(0,3.3,u),left+PI*E(2.4,3.8,u)];
  const follow=E(0,1.55,u),back=E(44,47.4,t),join=E(54.9,57.3,t);
  return [X-pace*coast(u,1.4)-.92*E(.7,4.45,u)+1.53*back-.344*join,
    z-.415*follow+.09*back-.087*join,
    3.02*E(64.94,66.42,t)+left-PI*.32*pulse(u,.1,2,.7)-PI*E(42.7,44.4,t)-PI*.5*E(47,48,t)-PI*.5*E(54,55,t)-PI*.5*E(62.9,64,t)-.82*pulse(t,59.3,64,.85)];
 }
 if(t<pass){
  const f=E(pass-1.65,pass-.28,t),approach=E(pass-4.25,pass-1.7,t);
  let x=id?mix(id===1?-.56:.02,X,approach):.51+.14*E(6.35,8,t)-1.49*(ramp(t-9.5,.7)-ramp(t-12.95,.7))/3.45+1.5*E(23,27.65,t);
  const waitZ=id?(id===1?-1.91:-2.36):-1.49-.22*(1-E(6.4,8,t))-.24*(1-E(1.6,3,t));
  // Turn to the next leg of the approach before moving. Keep the same
  // angular branch as the mayor's return along the infield.
  const across=id?PI/2:left-PI;
  const yaw=id?across-PI/2*E(pass-2.05,pass-1.63,t)-PI/2*E(pass-.98,pass-.21,t)
    :left+2.43*(1-E(6.4,8.3,t))+.38*(1-E(1.8,3,t))
     -PI*E(22,23.15,t)-PI/2*E(28.05,29.93,t)-PI/2*E(pass-.98,pass-.21,t);
  return [x-anchor*ramp(t-pass+.604/anchor,.604/anchor),mix(waitZ,z,f),yaw];
 }
 if(t<=finish)return lane(team,.302+anchor*(t-pass));
 const u=t-finish;
 if(id)return [X-anchor*coast(u,id===1?5.25:3.22),z,left];
 return [X-anchor*coast(u,1.59),z-.365*E(.4,2.6,u),-3.14*E(64.94,66.42,t)+left+PI*.5*E(.55,2.5,u)+PI*.5*E(59.3,60.5,t)+PI*.5*E(62.9,64,t)+.82*pulse(t,59.3,64,.85)];
}
const who=k=>k==='m'?1:0;
// Integrate actual steps, including the return paths, independent of frame rate.
const distances=teams.map(team=>[0,1].map(n=>{
 const d=new Float32Array(end*60+1);let [x,z]=path(team,n,0);
 for(let i=1;i<d.length;i++){
  const [a,b]=path(team,n,i/60);d[i]=d[i-1]+hypot(a-x,b-z);x=a;z=b;
 }
 return d;
}));
function sample(team,n,t){
 const [x,z,yaw]=path(team,n,t),[a,b]=path(team,n,t-.005),[c,d]=path(team,n,t+.005),vx=(c-a)*100,vz=(d-b)*100;
 const table=distances[team.id][n],idx=clamp(60*t,0,table.length-1),j=Math.floor(idx);
 let facing=yaw;
 if(!team.id){
  const w=n?pulse(t,13.62,22.95,.9):pulse(t,36.2,42.75,.85)+pulse(t,47.2,53.25,.8);
  if(w){
   const [tx,tz]=path(team,1-n,t);
   const angle=Math.atan2(tx-x,tz-z);
   const wrap=(!n&&t>47)||(angle>0&&((n&&t>15&&t<23)||(!n&&t<43)));
   facing=mix(yaw,angle-(wrap?2*PI:0),w);
  }
 }
 return {x,z,yaw:facing,vx,vz,v:hypot(vx,vz),len:mix(table[j],table[j+1]??table[j],idx-j)};
}
function flexTape(o,u){
 o.visible=u>-5&&u<1.68;
 if(!o.visible)return;
 const edge=o.userData.edge,span=gold.radius-edge,p=o.geometry.attributes.position;
 const show=E(-5,-4,u)*(1-E(1.24,1.68,u)),pull=E(-.12,.26,u),open=E(.08,.84,u);
 for(let j=0;j<=32;j++){
  const f=j/32,z=edge+span*f*(1-.83*open),q=(z-.75)*2;
  const fall=E(.24+.15*f,1.18+.09*f,u),flutter=sin(12*f-11*u)*open*(1-fall);
  const x=X-.149*f*pull+.026*open*f*sin(11*f+4*u)*(1-fall)+.009*sin(PI*q)*sin(5*q+3*u)+.024*flutter*f;
  const y=mix(.263-.028*sin(PI*q)+.004*sin(2*PI*q+4*u)+.016*flutter,.013+.004*sin(9*f),fall);
  const tilt=.12*sin(PI*q+3*u)+open*sin(9*f+6*u)*(1-fall)+1.53*fall;
  for(let k=0;k<2;k++){
   const w=(k?-.017:.017)*show;
   p.setXYZ(j+33*k,x+w*sin(tilt),y+w*cos(tilt),Z+z);
  }
 }
 p.needsUpdate=true;o.geometry.computeVertexNormals();
}
function build(S,H,K){
 const doll=kind=>{const p=spawnDoll({kind,acc:'無'});S.add(p.obj);return p};
 const runners=[1,2].flatMap(i=>[0,1].map(j=>{const p=spawnDoll({kind:j?'小女孩':'小孩',sportShorts:true,hair:j?'原本':'平頭',acc:'無'});S.add(p.obj);resident(p,i,j);return p})),crowd=['叔叔','小女孩','阿姨','小孩','阿姨','叔叔','小女孩'].map(doll);
 const rods=teams.map(a=>K.cyl(S,a.color,0,0,0,.014,.18));
 const hoops=[];
 H.lot.traverse(o=>{if(o.userData.relayHoop)hoops.push({o,scale:o.scale.clone(),visible:o.visible})});
 function setHoops(k){
  for(const h of hoops){h.o.visible=h.visible&&k>0;h.o.scale.copy(h.scale).multiplyScalar(k)}
 }
 const tape=[.75,1.25].map(edge=>{
  const g=new THREE.PlaneGeometry(1,1,32,1);
  g.attributes.position.setUsage(THREE.DynamicDrawUsage);
  const o=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:ribbonMap(Math.abs(edge-gold.radius)),side:THREE.DoubleSide,roughness:.72}));
  o.frustumCulled=false;o.userData.edge=edge;S.add(o);return o;
 });
 const drops=[0,1,2,3].map(()=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:tugSweatMap(),transparent:true,depthWrite:false}));S.add(o);return o});
 const marks=[red,blue].map(team=>{const [x,z,yaw]=lane(team,-team.offset);const g=K.group(S,x,.009,z);g.rotation.y=yaw;K.box(g,0xffffff,0,0,0,.078,.005,.024);return g});
 const laugh=new THREE.Sprite(new THREE.SpriteMaterial({map:icon('laugh'),transparent:true,depthWrite:false}));
 laugh.visible=false;S.add(laugh);
 const hops=[...runners,...crowd].map((p,i)=>residentHop(p,{
  enter:i<4?2.05+i*.12:.15+(i-4)*.19
 }));
 const owned=[],burst=new THREE.Group();
 S.add(burst);
 const celebrate=createCelebration(burst,owned,{offsetZ:-.29,size:.64});
 return {owned,burst,celebrate,setHoops,hops,laugh,runners,crowd,rods,tape,drops,marks,prev:0};
}
function relayGrip(t,team,H,rod,get){
 const u=t-team.pass,p=get(u<0?0:1);rod.position.copy(p);rod.rotation.set(.12,0,.15);
 if(Math.abs(u)<.45){
  const a=get(0),b=get(1),axis=b.clone().sub(a),w=pulse(u,-.45,.45,.36);
  rod.position.lerp(a.clone().lerp(b,.5),w);
  if(axis.lengthSq()>1e-8)rod.quaternion.slerp(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),axis.normalize()),w);
 }
 const size=E(2.05+team.id*.23,2.36+team.id*.23,t)*(1-E(65.25,66.05,t));
 rod.visible=size>.001;rod.scale.setScalar(max(.001,size))
}
function raceKid(p,index,t,dt){
 const j=index%2,team=index<2?red:blue;
 const q=sample(team,j,t),d=p.d,ph=q.len*2*PI/.225,w=E(.03,.32,q.v);
 p.obj.position.set(q.x,0,q.z);p.obj.rotation.y=q.yaw;
 const wait=j?pulse(t,2.45,team.pass-4.32,.98):pulse(t,team.pass+3.35,66.02,.8);
 const redSide=team===red,beat=t*(redSide?7.9:6.45)+index;
 const breath=j?0:pulse(t,team.pass+3.35,team.pass+7.1,.64);
 const ready=j?pulse(t,2.5,5.5,.5):0;
 const win=pulse(t,team.finish,team.finish+3,.44);
 const active=wait*(1-breath)*(1-ready);
 const cheer=active*max(win,.36+.64*E(-.6,.38,sin(t*2.05+index)));
 p.anim(dt,{walk:false,face:win>.4?'laugh':wait>.2&&!breath?'smile':'normal'});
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
 if(!wait)p.trackYaw=undefined;
 if(wait>0){
  const [tx,tz]=path(team,1-j,t);
  const goal=Math.atan2(tx-q.x,tz-q.z),angle=goal-(p.trackYaw??q.yaw);
  p.trackYaw=(p.trackYaw??q.yaw)+Math.atan2(sin(angle),cos(angle))*(1-Math.exp(-dt*6));
  const diff=p.trackYaw-q.yaw;
  const turn=j?clamp(diff,-1.6,1.6):diff;
  p.obj.rotation.y+=wait*turn*.78;d.head.rotation.y=wait*clamp(turn*.22,-.65,.65);
  d.body.rotation.x=breath*(.36+.047*sin(beat))+.08*cheer;
  d.head.rotation.x=-.52*d.body.rotation.x+.06*breath;
  d.body.rotation.z+=.058*ready*sin(beat);
  const shout=redSide&&j?pulse(t,20,27,.8):0;
  for(let i=0;i<2;i++){
   const side=i?-1:1,rig=d.armRigs[i],swing=sin(beat+i*PI);
   const target=rig.shoulder.clone().add(V(side*.046,.068+.08*swing,.063));
   if(!redSide)target.set(side*(.029+.027*(1+cos(beat*1.84))),rig.shoulder.y-.032,.089);
   if(shout)target.lerp(V(side*.072,.368,.105),shout);
   if(ready)target.lerp(rig.shoulder.clone().add(V(side*.053,.074*cos(beat),.08*swing)),ready);
   if(breath)target.lerp(rig.shoulder.clone().add(V(-side*.046,-.124,.055)),breath);
   p.aimHand(i,target,max(ready,breath,shout,redSide&&i?0:cheer));
   if(j&&!redSide)d[i?'legR':'legL'].rotation.x+=ready*.25*swing;
  }
 }
 p.obj.updateMatrixWorld(true)
}
// Front row follows a particular baton. Back row follows the field.
function watch(p,i,t,dt,H,P){
 const front=i<3,team=[red,gold,blue][i]||gold,d=p.d;
 const x=front?(i-1)*.68:(i-4.5)*.50,z=front?-.40:0;
 const handoff=E(team.pass-.35,team.pass+.35,t);
 const a=path(team,0,t),b=path(team,1,t);
 let dx=mix(a[0],b[0],handoff)-x,dz=mix(a[1],b[1],handoff)-z;
 if(!front){
  // Back row watches the middle of the pack, then the finish.
  dx=dz=0;
  for(const runner of teams){
   const [rx,rz]=path(runner,+(t>=runner.pass),t);
   dx+=(rx-x)/3;dz+=(rz-z)/3;
  }
 }
 const won=pulse(t,team.finish,team.finish+2.7,.38),near=1-E(.8,1.96,hypot(dx,dz));
 const attention=1-E(front?team.finish+1:59,front?team.finish+3:61,t);
 const desired=Math.atan2(-dx,-dz)*(front?.97:.5)*attention;
 p.gaze=(p.gaze??desired)+(desired-(p.gaze??desired))*(1-Math.exp(-dt*(front?7:2.8)));
 const wave=t*(front?[7.8,9.1,6.7][i]:4.4+i*.32)+i*1.67;
 const quiet=max(pulse(t,7.7,10,.46),pulse(t,team.pass-1.7,team.pass+.3,.42));
 const cycle=.5+.5*sin(t*(1.31+i*.19)+i*2.36);
 const hype=front?max(won,.76*near,E(.14,.76,cycle)*.84):(.47+.22*pulse(t,49,61,1.2))*E(.38,.84,cycle);
 const w=(1-.94*quiet)*hype*E(.75,2,t),happy=front&&(won>.12||near>.74&&w>.54);
 p.obj.position.set(x,(front?.10:.30)-H.S.position.y+H.lot.position.y,z);
 p.obj.rotation.y=PI+.36*p.gaze;
 p.anim(dt,{walk:false,face:happy?'laugh':'smile'});

 d.head.rotation.y=.48*p.gaze;d.body.rotation.y=.16*p.gaze;
 d.body.rotation.x=.11*quiet+.035*w;d.head.rotation.x=-.75*d.body.rotation.x;
 const clapNow=i===2||i===3||i===5||front&&t>team.finish+2.8;
 if(i===1)p.obj.position.y+=.016*w*(.5+.5*cos(wave*.5));
 for(let h=0;h<2;h++){
  const rig=d.armRigs[h],side=h?-1:1,beat=sin(wave+h*PI);
  let target=rig.shoulder.clone().add(V(side*(.068+.037*beat),.087+.052*beat,.052));
  if(clapNow)target=V(side*(.028+.028*(1+cos(wave*1.66))),rig.shoulder.y-.012,.094);
  else if(i===0)target=rig.shoulder.clone().add(V(.025,.068+.078*sin(wave),.086));
  p.aimHand(h,target,!clapNow&&i!==1&&h?0:w);
 }
 if(i===1){
  const u=t>=F?t-F:t-22.1,o=P.laugh;
  o.visible=u>=0&&u<1.22;
  if(o.visible){
   o.position.copy(H.S.worldToLocal(d.head.getWorldPosition(V()))).add(V(.154,-.032,-.05));
   o.scale.setScalar(.097*(1+.17*sin(15*u)));o.material.opacity=pulse(u,0,1.22,.14);
  }
 }
}
/* 01-01 家長：接力完有頒獎。跑完站著搖晃一下 → 居民跳走 → 同一趟直接接「冠軍頒獎」（vip_school_awards.js），隊服穿到領完獎才換回來 */
function toAwards(t,H){
 if(t<end+.8||H.next)return;
 if(H.leaveAt==null){H.leaveAt=t;H.release=t+2.25}
 if(t>=H.release)actSwap('xSchoolAwards',[0,0,0],0);
}
function props(t,H,K,P){
 toAwards(t,H);

 const dt=clamp(t-P.prev,0,.07);if(t>=gun&&P.prev<gun)whistle();
 P.setHoops(1-E(.56,.86,t)+E(65.89,66.33,t));
 P.prev=t;
 P.marks.forEach(m=>m.visible=t<party+2);
 P.runners.forEach((p,i)=>raceKid(p,i,t,dt));
 P.crowd.forEach((p,i)=>watch(p,i,t,dt,H,P));
 P.hops.forEach((hop,i)=>{
  if(t>=end){
   const p=i<4?P.runners[i]:P.crowd[i-4];
   const sway=E(end,end+.7,t)*sin(t*(1.48+.037*i)+i*1.83);
   p.d.body.rotation.z+=.034*sway;p.d.head.rotation.z-=.016*sway;
  }
  hop(t,H.leaveAt==null?Infinity:H.leaveAt+.13*i);
 });
 relayGrip(t,gold,H,P.rods[0],j=>H.palm(j?'m':'a',0));
 for(const team of [red,blue])relayGrip(t,team,H,P.rods[team.id],j=>residentHand(P.runners[(team.id-1)*2+j],H));
 const u=t-first;
 P.tape.forEach(o=>flexTape(o,u));
 P.drops.forEach((o,i)=>{
  const kid=i>=2,team=i===2?red:blue;
  const v=t-(kid?team.pass+3.7:i?44.4:18.5),duration=kid?1.5:1.1;
  o.visible=v>=0&&v<duration;
  if(!o.visible)return;
  const head=kid?P.runners[(i-2)*2].d.head:globalThis.__xshow().PP[i?'m':'a'].head;
  if(!o.userData.atTemple){followSweat(o,head);o.userData.atTemple=true}
  // Screen-local arc: the texture tip faces the temple, the bulb leads outward.
  const u=v/duration,r=kid?.17:.23,travel=1-(1-u)**2;
  const x=r*(1.01+.81*travel),y=r*(.48+.38*travel-.44*u*u);
  o.position.set(x,y,.64*r);
  o.material.rotation=PI/2+Math.atan2(y-.39*r,x-.81*r);
  o.scale.setScalar(r*.70*pulse(v,0,duration,kid?.23:.18));
 });
 const pt=j=>{const [x,z]=path(gold,j,t);return V(x,.276,z)};
 const a=pt(0),m=pt(1),mid=a.clone().lerp(m,.5),at=a.clone().lerp(m,E(G-.65,G+.85,t));
 const wide=pulse(t,17.4,20.6,.65),follow=pulse(t,12,29,2)+pulse(t,36.2,49,2);
 const duo=max(1-E(12.6,15,t),pulse(t,28.6,38,1.4),E(52,53.5,t));
 const start=pulse(t,6.4,11.5,1.2),opening=1-E(1.6,3.8,t);
 const stand=pulse(t,21,26.5,1.5)+pulse(t,40,44.2,1.3);
 const close=pulse(t,29.4,33.5,1.18)+pulse(t,50,53.7,1.35);
 const finals=pulse(t,53,60,1.6);
 at.lerp(mid,duo).lerp(V(0,.21,Z),wide*.82);
 at.lerp(V(0,.24,-1.31),stand*.13).lerp(V(.35,.25,-1.04),finals*.88);
 at.lerp(V(.65,.27,-1.04),start*.42).lerp(V(.52,.23,-1.14),close*.46);
 // Continuous course angle. Ease into each semicircle before the runner turns.
 const turnAt=(dist,begin)=>{
  const arc=PI*gold.radius,soft=.68;
  return PI*(ramp(dist-begin+soft/2,soft)-ramp(dist-begin-arc+soft/2,soft))/arc;
 };
 const heading=dist=>turnAt(dist,L+X)+turnAt(dist,3*L+X+PI*gold.radius);
 const d1=clamp(gold.pace*ramp(t-gun,.8)-.09,0,gold.lap);
 const d2=clamp(.302+gold.anchor*(t-G),0,gold.lap);
 const angle=heading(d1)+heading(d2);
 const running=pulse(t,8.05,54.25,1.32);
 const bearing=PI+mix(.29,.69,running)+.105*close-.29*E(59,61,t)-.88*E(64.7,66.9,t);
 // Keep the camera on the track side of the school on both laps.
 const backStraight=pulse(t,13.85,28.85,5.65)+pulse(t,34.65,49.65,5.65);
 const yaw=mix(bearing,1.71,backStraight);
 const lead=.092*follow*(1-wide);
 at.x-=lead*cos(angle);at.z-=lead*sin(angle);
 const width=1.34+.94*follow-.38*backStraight+.28*stand+1.12*start+2.3*opening+4.1*wide+.94*finals-.18*close+.48*E(63,64,t)+1.46*E(64.75,66.7,t);

 P.burst.position.set(at.x,at.y-.055,at.z);
 P.burst.rotation.y=yaw;
 P.celebrate(t-F);
 P.idle=t>=end;
 globalThis.__actClose={cine:1,k:1,at:H.S.localToWorld(at),yaw:H.S.rotation.y+yaw,el:.22+.37*E(64.75,66.7,t)+.64*wide+.056*stand+.115*follow+.3*opening+.19*finals,w:width,h:1.16+.32*follow+2.62*wide+.54*finals};
}
function local(f){f.local=true;return f}
function arms(k,i){
 const j=who(k),s=i?-1:1;
 const pump=local(t=>{
  const phase=sample(gold,j,t).len*2*PI/(j?.2688:.23296)+i*PI;
  return V(s*.155,.346+.033*cos(phase),.064+(i?.071:.048)*sin(phase))
 });
 const cheer=local(t=>{
  const since=t-(j?10:33.5),u=since<0?t-6.55:since%3.24;
  const lift=pulse(u,0,.82,.32)+pulse(u,.89,1.73,.33);
  const rest=pulse(u,1.76,3.22,.48);
  return i?V(-.154,.49-.13*rest,.157):V(.218+.028*lift,.488+.135*lift-.125*rest,.128-.065*lift)
 });
 const clapHand=local(t=>V(s*(.036+.042*(1+cos(PI*4*t))),.401,.136));
 const wave=local(t=>V(s*(.235+.07*sin(8*t)),.583+.017*cos(8*t),.092));
 const up=[s*.235,.648,.065],fist=[s*.165,.487,.148],shout=[s*.122,.514,.184];
 const bump=()=>V(j?.453:.491,.232,-1.482);
 const ev=j?[[3.05,3.73,i?fist:null],[5.5,6.38,null],[6.48,6.93,cheer],[7.53,8.16,null],[9.3,9.89,cheer],[26.74,27.6,null],[29.68,30.34,pump]]
 :[[2.2,2.65,i?null:fist],[4.92,5.54,fist],[6.1,6.84,i?null:fist],[8.85,9.48,pump]];
 if(!i)ev.push([G-.94,G-.26,[.135,.416,j?-.19:.19]],[G+.12,G+.7,pump]);
 if(j){
  if(!i)ev.push([40.85,41.57,[.19,.539,.134]],[42.5,43.29,pump]);
  ev.push([52.19,52.92,up],[54.28,55.03,i?wave:fist],[57.68,58.42,i?null:up],[59.12,59.98,i?null:fist]);
 }else{
  ev.push([32.64,33.4,cheer],[36.78,37.31,clapHand],[38.84,39.33,cheer],[43.21,44,pump],[46.71,47.51,shout],[51.27,52.28,up],[53.04,53.51,clapHand],[59.48,60.12,i?null:fist]);
 }
 if(i===j)ev.push([j?60.62:60.25,61.53,bump],[61.98,62.69,null]);
 ev.push([63.16,63.86,up],[64.82,65.35,i?wave:null],[66.95,67.55,null]);
 return ev;
}
const wait=(k,t,H)=>swayOf(t,end-.9,H.release??t+1);
function restore(A){A.restoreRelay?.();A.restoreRelay=null}
const def={
 seconds:end,endless:true,entryBlend:.48,soft:true,afterShare:true,hops:[.19,65.42],hopEnd:63.58,jupBack:66.3,absY:true,
 slow:[[gun-.5,gun+.75,.78],[G-.73,G+.73,.55],[F-.6,F+.65,.72]],
 move:{m:[path(gold,1,0)],a:[path(gold,0,0)]},
 position:(k,t)=>sample(gold,who(k),t),
 run:(k,t,q)=>E(.012,.19,q.v),
 pose(k,t,A){
  const H=globalThis.__xshow().show;
  const w=wait(k,t,H);
  const cheer=k==='m'?pulse(t,13.7,23,.48):pulse(t,36.75,44,.48)+pulse(t,47.4,51.6,.52);
  if(cheer){
   A.body.rotation.x+=.075*cheer;
   for(let i=0;i<2;i++)A.legs[i].rotation.z+=(i?-.14:.14)*cheer;
  }
  if(w)seatTilt(A,0,SWAY_BODY*w);
  if(t>66.6){
   const b=E(66.6,67.35,t)*(H.release?1-E(H.release-.48,H.release,t):1);
   const rest=A.legs.map(l=>l.position.clone());
   A.body.position.y-=.022*b;
   for(let i=0;i<2;i++){const s=i?-1:1;legTo(A,i,V(s*(.045+.061*b),ANK,0),{rest,yaw:s*.12*b})}
  }
 },
 actor(k,t,A,H){
   if(t>=.85){if(!A.restoreRelay)A.restoreRelay=kit(A,k==='a')}
   else restore(A);
   swayHead(A,wait(k,t,H))
 },
 actorEnd(k,A){restore(A)},
 lean:{a:[[8,8.9,9.5,10.25,.14],[47,47.8,50.8,51.6,.11]],m:[[49,50.1,52.49,53.24,.14],[60,60.96,62,62.88,.12]]},
 nod:{m:[[3.85,4.18,4.24,4.68,.19],[35.54,35.86,35.92,36.27,.19]],a:[[5.28,5.61,5.69,6.16,.21],[12.24,12.59,12.67,13.05,.19]]},
 face:{a:[[0,'smile'],[5,'laugh'],[6.4,'smile'],[8,'focus'],[12,'smile'],[14,'focus'],[18,'squeeze'],[19.3,'focus'],[22,'smile'],[24,'focus'],[30,'squeeze'],[32,'laugh'],[33.5,'singOpen'],[37,'smile'],[47,'singOpen'],[51,'focus'],[F,'laugh'],[55,'smile'],[62,'laugh'],[65,'smile']],
 m:[[0,'smile'],[6.6,'singOpen'],[8,'focus'],[10,'singOpen'],[12.65,'smile'],[15,'singOpen'],[21,'smile'],[28,'focus'],[35.3,'smile'],[37,'focus'],[41,'smile'],[44,'squeeze'],[45.3,'focus'],[49,'squeeze'],[F,'laugh'],[55,'smile'],[62,'laugh'],[65,'smile']]},
 look:{a:[[0,null],[2.4,'mate'],[6.34,null],[6.96,'mate'],[7.78,null],[11.94,'mate'],[13.43,null],[22,[0,.4,-.4]],[23.2,null],[28,'mate'],[31.85,null],[33.2,'mate'],[53.6,null],[55,[1,.3,-.9]],[59.5,'mate'],[63.37,null],[65,[0,.4,-.4]],[67.27,null]],
 m:[[0,null],[2.55,'mate'],[27.85,null],[29.07,'mate'],[31.6,null],[35.24,'mate'],[36.33,null],[41,[0,.4,-.4]],[42.5,null],[49,'mate'],[50.12,null],[54.42,[1.38,.3,-.92]],[59.6,'mate'],[63.18,null],[65,[0,.4,-.4]],[67.27,null]]},
 mateCam:3.14,cam:3.14,
 fx:{a:[[5,'star'],[12,'star'],[32,'star'],[F,'joystar','only'],[63.65,'star']],m:[[35.5,'star'],[62,'laugh'],[63.65,'star']]},
 hands:{a:[arms('a',0),arms('a',1)],m:[arms('m',0),arms('m',1)]},
 build(...a){globalThis.__relayDone=false;return build(...a)},props,end(H){for(const k of ['m','a']){const A=globalThis.__xshow().PP[k];if(A)restore(A)}globalThis.__actClose=null;H.props.setHoops(1);H.props.owned.forEach(o=>o.dispose());H.props.laugh.material.dispose();H.props.tape.forEach(o=>{o.geometry.dispose();o.material.map.dispose();o.material.dispose()});H.props.drops.forEach(o=>o.material.dispose());}
};
export const RELAYS={xSchoolRelay:def};
