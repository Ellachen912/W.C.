import {takePhoto,showPhoto} from './memories.js?v=mem4';
import {resident} from './relay_uniform.js';
import * as THREE from 'three';
import {spawnDoll} from './people.js?v=nykid1';
import {audioOut} from './ambient.js?v=sl1';
const {sin,cos,PI,min,max,hypot}=Math,L=1.1,Z=-1.95,X=.66;
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b),mix=THREE.MathUtils.lerp,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(x,a,b)=>max(a,min(b,x)),pulse=(t,a,b,r=.4)=>E(a,a+r,t)*(1-E(b-r,b,t));

function clap(p,t){
 const a=.028+.022*(1+Math.cos(t*PI*5));for(let i=0;i<2;i++){const r=p.d.armRigs[i];p.aimHand(i,V((i? -1:1)*a,.302,.12),1);}
}

function pop(){
 const a=audioOut();if(!a||a.ctx.state!=='running'||globalThis.__wcMuted)return;
 const {ctx,master}=a,n=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.25),ctx.sampleRate),data=n.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.22*Math.exp(-7*i/data.length);
 const src=ctx.createBufferSource();src.buffer=n;src.connect(master);src.start();
}

const starts=[[[0.65875,-1.28,3.141593],[0.27,-1.265,-3.141593]],[[-0.645375,-1.505,1.570796],[-0.456,-0.975,-1.570796]],[[-0.1795,-1.428,1.570796],[-0.077032,-0.898,-1.570796]]],gold={id:0},red={id:1},blue={id:2},who=k=>k==='m'?1:0;
function build(S,H,K){
 const doll=kind=>{const p=spawnDoll({kind,acc:'無'});S.add(p.obj);return p};
 const runners=[1,2].flatMap(i=>[0,1].map(j=>{const p=spawnDoll({kind:j?'小女孩':'小孩',sportShorts:true,hair:j?'原本':'平頭',acc:'無'});S.add(p.obj);resident(p,i,j);return p})),crowd=['叔叔','小女孩','阿姨'].map(doll);

 return {runners,crowd,awards:awardSet(S,K,doll),prev:0}
}
// Award sequence, in school stage coordinates. Camera looks toward +Z.
const award=0, podiumZ=-1.88, podiumH=[.17,.114,.062], center=[0,.78,-.78];
const hopTimes=[4.45,9.55,46,47.55];
const air=(t,s)=>{const u=E(s+.32,s+.99,t);return 4*u*(1-u)};
const level=(id,t)=>t>=10.205&&t<46.655?podiumH[id]:0;
const home=(id,j)=>center[id]+(j?.18:-.18);
function parade(team,j,t){
 const id=team.id,x=home(id,j),[a,b,r]=starts[id][j];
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


const arms=k=>[0,1].map(i=>[[10.8,11.25,awardArm(k,i)],[45.75,46,null]]);
const face=[[0,'smile'],[25.6,'laugh'],[33,'smile'],[36.6,'laugh'],[40,'smile']];
const look=[[0,'mate'],[1.9,null],[26,'mate'],[28,null],[36,'mate'],[40,null]];
const fx=[[.1,'star','only'],[25.7,'star','only'],[36.6,'laugh','only']];
export const schoolAwards={
 seconds:52,entryBlend:.48,soft:true,afterShare:true,hops:hopTimes,hop:(k,t)=>level(0,t),absY:true,
 move:{m:[starts[0][1]],a:[starts[0][0]]},position:(k,t)=>parade(gold,who(k),t),
 face:{m:face,a:face},look:{m:look,a:look},fx:{m:fx,a:fx},hands:{m:arms('m'),a:arms('a')},
 gazeMate:()=>1,mateCam:3.14,cam:3.14,build,
 props(t,H,K,P){
  P.crowd.forEach(p=>{p.obj.position.y=.10-H.S.position.y+H.lot.position.y;p.obj.position.z=-.66;p.obj.rotation.y=PI});
  ceremony(t,H,P,clamp(t-P.prev,0,.07));P.prev=t
 },
 end(H){H.props.awards.closed=true;H.props.awards.owned.forEach(m=>m.dispose());globalThis.__actClose=null}
};