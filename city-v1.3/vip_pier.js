import * as T from 'three';
import {makeHint,hintAt} from './vip_cart.js?v=orch0102';
const V=(...a)=>new T.Vector3(...a), E=(a,b,t)=>T.MathUtils.smoothstep(t,a,b), pi=Math.PI;
function group(p){const g=new T.Group();p.add(g);return g}
function mesh(p,geo,c,x=0,y=0,z=0){const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c}));p.add(m);m.position.set(x,y,z);return m}
function oval(p,c,x,y,z,a,b,d){let m=mesh(p,new T.SphereGeometry(1,14,10),c,x,y,z);m.scale.set(a,b,d);return m}
function line(p,r,c){const m=mesh(p,new T.CylinderGeometry(r,r,1,8),c);return (a,b)=>{m.position.lerpVectors(a,b,.5);m.scale.y=a.distanceTo(b);m.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize())}}
function fish(p,i){
 const g=group(p),c=[0x528ca7,0xe88041,0x579887][i%3];
 oval(g,c,0,0,0,.087,.041,.028);oval(g,0xf7e4ba,.008,-.015,0,.067,.027,.027);
 mesh(g,new T.ConeGeometry(.043,.061,4),c,-.097,0,0).rotation.z=-pi/2;
 for(const s of [-1,1]){oval(g,0x233340,.051,.009,s*.022,.007,.007,.005);oval(g,c,-.012,-.008,s*.028,.022,.014,.006)}
 return g
}
function dolphin(p){
 const g=group(p),c=0x528ba4;
 oval(g,c,0,0,0,.38,.125,.123);oval(g,0xd1e7e6,.065,-.05,0,.285,.087,.112);
 oval(g,c,.36,-.022,0,.13,.039,.055);
 mesh(g,new T.ConeGeometry(.106,.4,12),c,-.34,0,0).rotation.z=pi/2;
 mesh(g,new T.ConeGeometry(.087,.18,6),c,-.05,.15,0).rotation.z=.37;
 for(let s of [-1,1]){oval(g,0x1f3546,.238,.018,s*.094,.014,.014,.009);oval(g,c,-.49,0,s*.086,.078,.022,.112).rotation.y=s*.42;oval(g,c,.045,-.065,s*.139,.103,.027,.08).rotation.y=s*.6}
 return g
}
function init(c,g,k){
 const root=c.root=group(g),f=g.userData.fit;root.position.z=f?.[0]||0;root.scale.set(f?.[2]??1,1,f?.[1]??1);
 c.boat=g.userData.pierBoat;c.lion=g.userData.pierLion;c.k=k;c.time=0;
 if(k==='sail'){
 c.animals=[0,1].map(()=>dolphin(root));
 c.birds=[0,1,2].map(()=>{const b=group(root);oval(b,0xfffcf4,0,0,0,.077,.04,.04);oval(b,0xfffcf4,.064,.03,0,.037,.035,.036);oval(b,0xedb04b,.1,.027,0,.023,.009,.01);b.wings=[-1,1].map(s=>{const w=group(b);oval(w,0xa9b6be,0,0,s*.093,.049,.009,.105);return w});return b});
 }else{
 const b=c.bucket=group(root);b.position.set(k==='fish'?-1.55:-2.91,.345,k==='fish'?-.24:-.26);
 mesh(b,new T.CylinderGeometry(.146,.114,.17,24,1,true),0x418bad,0,.085).material.side=T.DoubleSide;
 mesh(b,new T.CylinderGeometry(.14,.14,.012,24),0x83d6de,0,.143);
 mesh(b,new T.TorusGeometry(.146,.011,6,24),0xe8ede4,0,.17).rotation.x=pi/2;
 c.fish=[0,1,2].map(i=>fish(root,i));
 if(k==='fish'){c.rod=line(root,.009,0x674336);c.thread=line(root,.0023,0xb6cddd);c.float=oval(root,0xf05131,0,0,0,.026,.047,.026);
 c.hint=makeHint({rect:[-1.85,-.15,-1.35,.8],poly:[[-1.85,-.15],[-1.35,-.15],[-1.35,.8],[-1.85,.8]],rad:.05,wide:.08,map:(x,z)=>[x,.333,z]});root.add(c.hint.g)}
 }
 c.drops=Array.from({length:12},()=>oval(root,0xbde9f1,0,0,0,.019,.029,.019));
}
function splash(c,p,u){c.drops.forEach((d,j)=>{d.visible=u>=0&&u<1;if(d.visible)d.position.copy(p).add(V(Math.cos(j*2.4)*u*.3,Math.sin(pi*u)*(.13+j%4*.05),Math.sin(j*2.4)*u*.3))})}
function tidy(c){if(!c.root)return;if(globalThis.__actClose===c.cam)c.cam.k=0;if(c.departed)c.boat.userData.stop();if(c.lion){delete c.lion.userData.feed;delete c.lion.userData.dive}
 c.root.removeFromParent();c.root.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});c.root=null}
export function pierCleanup(w){const c=w?.vis?.pier;if(c)tidy(c)}
export function pierTapNext(w,ray,say){
 const c=w?.vis?.pier;if(!c?.waiting||!c.root)return false;
 const r=ray.clone().applyMatrix4(c.root.matrixWorld.clone().invert());
 if(!c.pending&&r.intersectsBox(new T.Box3(V(-2,.17,-.54),V(-1.18,.95,.95)))){
 c.pending=true;say(()=>{c.pending=false;c.waiting=false;c.t=0;c.n++;c.last=-1})}
 return true
}
function local(c,obj,p=V()){return c.root.worldToLocal(obj.localToWorld(p))}
function sail(c,t,i){
 const b=c.boat;
 if(t>=10&&t<44){if(!c.departed){b.userData.depart();c.departed=true}b.userData.ride=t-10}
 if(t>=44&&c.departed){b.userData.stop();c.departed=false}
 const seat=local(c,b,V(i?.69:.89,.42,i?.108:-.108)),u=Math.max(0,Math.min(1,(Math.min(t,54-t)-(i?2:0))/8));
 const start=V(.62+(i?.19:-.19),.34,-.69);
 const path=[start,V(.62,.34,-.15),V(.62,.012,.94),local(c,b,V(-.20,.41,.36)),local(c,b,V(.68,.4,.34)),seat];
 const j=Math.min(4,Math.floor(u*5)),pos=path[j].clone().lerp(path[j+1],u*5-j);
 if(!i){
 c.birds.forEach((a,n)=>{a.visible=t>=16&&t<27;const s=(t-16)/11;a.position.copy(local(c,b,V(4*s-2+n*.31,1.25+.16*Math.sin(t*2+n),.78+n*.26)));a.rotation.y=b.rotation.y;a.wings.forEach((w,j)=>w.rotation.x=(j?1:-1)*.68*Math.sin(t*8+n))});
 c.animals.forEach((a,n)=>{const h=t-24-n*.85,phase=(h%3.9)/3.9;
 a.visible=h>=0&&h<15;a.position.copy(local(c,b,V(.6+.38*Math.sin(h)-n*.84,-.13+.56*Math.sin(phase*2*pi)-E(12,15,h),1.04+.32*n+E(12,15,h)*2)));a.rotation.set(0,b.rotation.y,.52*Math.cos(phase*2*pi),'YXZ');if(!n)splash(c,a.position.clone().setY(local(c,b).y),(phase-.45)*6)});
 }
 return [pos,u>0&&u<1?Math.atan2(path[j+1].x-path[j].x,path[j+1].z-path[j].z)+(t>44?pi:0):b.rotation.y+(t>=17&&t<38?0:pi),u>0&&u<1]
}

export function pierStep(w,dt){
 const {P,vis:v}=w,c=v.pier,g=v.g,k=v.G.pierAct,i=P.avery?1:0,o=P.obj;
 if(c.done)return true;
 if(!c.root)init(c,g,k);
 if(!i&&!c.waiting)c.t+=dt;
 const t=c.t,fishMode=k==='fish',feed=k==='seal',ride=k==='sail',end=ride?54:feed?48:40;
 if(t>=end){
  if(fishMode&&!window.__review&&c.n<2){c.waiting=true;c.t=40}
  else{c.done=true;tidy(c);return true}
 }
 const span=(a,b,d=.5)=>E(a,a+d,t)*(1-E(b-d,b,t)),wave=ride?(t>10&&t<17||t>17.8&&t<23||t>29&&t<42):feed&&t>31&&t<45;
 let pos=fishMode?V(i?-1.24:-1.85,.344,-.46):V(i?-2.68:-3.15,.344,-.47),yaw=feed?-1.02:i?-.55:.32,walk=false;
 if(ride)[pos,yaw,walk]=sail(c,t,i);
 const hop=feed?Math.sin(pi*E(1,2,t))+.0+Math.sin(pi*E(46,47,t)):0;
 pos.y+=.105*hop;
 const show=fishMode?span(22,31,1.2):0,clap=i&&(fishMode?t>24&&t<29:feed&&t>14&&t<17),pick=feed&&(i?t>=17&&t<20:t>=5&&t<8);
 if(!i&&fishMode)yaw+=show*.66;
 if(feed&&t>30&&t<42){const q=local(c,c.lion);yaw=Math.atan2(q.x-pos.x,q.z-pos.z)}
 const world=c.root.localToWorld(pos.clone());o.position.copy(world);o.visible=true;
 const desired=yaw+g.rotation.y,delta=desired-o.rotation.y;
 o.rotation.y+=T.MathUtils.clamp(Math.atan2(Math.sin(delta),Math.cos(delta)),-dt*2.25,dt*2.25);
 if(walk)w.ph=(w.ph||0)+dt*11;
 const laugh=ride?t>28&&t<34:feed?t>26&&t<30:false;
 P.anim(dt,{walk,ph:w.ph,wave,act:pick?'crouch':clap?'clapWatch':undefined,face:laugh?'laugh':fishMode&&t<18?'focus':'smile'});
 const {rigs,head,poseHandV6,bendArm}=P.pierRig;
 const hand=(j,x,y,z,s=1)=>{poseHandV6(rigs[j],V(x,y,z),s,true);bendArm(rigs[j])};
 const at=j=>local(c,rigs[j].palm);
 const fx=(name,start,len)=>{if(t>=start&&t<start+len){if(name==='startle'||name==='exclaim')P.playReaction(name,t-start,[]);else P.reaction(name,t-start)}};
 head.rotation.x+=ride?-.19*span(17,24)+.19*span(25,39):fishMode?.2*(1-show):.12;
 if(ride){
 fx('star',18,1.9);fx('exclaim',24,1.3);fx('laugh',29,1.2);
 if(i&&t>24&&t<28)hand(0,.14,.51,.21,span(24,28));
 if(!wave&&!walk&&t>10&&t<44)for(let j of [0,1])hand(j,j?-.115:.115,.345,.172);
 }else if(feed){
 const lion=c.lion, start=i?24:10,catchAt=i?27:14,grab=i?19:7,b=c.bucket;
 b.visible=t>=1.5&&t<46.5;
 const a=span(grab-1,start+1,.75);if(a)hand(i,i?-.09:.09,.29+.21*E(grab,start,t)+.12*span(start-1,start+1),.157,a);
 const f=c.fish[i];f.visible=b.visible&&t<catchAt;
 const p=b.position.clone().add(V((i?1:-1)*.047,.17,0)),palm=at(i);
 if(t<start)f.position.lerpVectors(p,palm,E(grab-.45,grab+.2,t));
 else if(t<catchAt){
 c.throws??=[];const from=c.throws[i]??=palm;
 const u=(t-start)/(catchAt-start),nose=local(c,lion.userData.nose||lion,V(.154,.1,0));
 f.position.lerpVectors(from,nose,u);f.position.y+=.75*Math.sin(pi*u);
 }
 c.fish[2].visible=false;
 if(!i){lion.userData.feed=.2+.68*(span(6,15)+span(21,28));lion.userData.dive=(t-30)*4.7/11;
 const p=local(c,lion);splash(c,p,(t-32)/1.05);if(t>40)splash(c,p,(t-40)/.85)}
 fx('star',14,1.9);fx('laugh',27,1.2);fx('exclaim',30,1.3);
 }else{
 fx('startle',18,1.2);fx('star',24,1.9);
 if(!i){
 const a=E(1,4,t),pull=E(18,21,t),angle=1.25-a*1.05+pull*.92;
 hand(1,-.118,.376+.063*pull,.164);hand(0,.13,.33+.094*show,.17,span(20,34));
 const grip=at(1),tip=grip.clone().add(V(.13,Math.sin(angle)*.86,Math.cos(angle)*.86));
 c.rod(grip,tip);
 const float=V(-1.69,-.36+.018*Math.sin(t*4)-.09*span(17,19),.94);
 float.lerpVectors(tip,float,a);float.y+=.47*Math.sin(pi*a);
 const caught=E(18,22,t),palm=at(0),b=c.bucket;
 float.lerp(palm,caught);float.y+=.48*Math.sin(pi*caught);
 c.float.visible=t<21;c.float.position.copy(float);c.thread(tip,float.clone().lerp(tip,E(21,22,t)));
 splash(c,V(-1.69,-.36,.94),t<10?(t-4)/.8:(t-18)/.9);
 const f=c.fish[c.n],put=E(30,34,t);
 c.fish.forEach((m,j)=>{m.visible=j<c.n||j===c.n&&t>=18;
 const q=c.time+j*2*pi/3,swim=b.position.clone().add(V(.072*Math.sin(q),.157,.072*Math.cos(q)));
 if(j<c.n||j===c.n&&t>=34){m.position.copy(swim);m.rotation.y=q;m.scale.setScalar(.57)}});
 if(t<34){f.position.lerpVectors(float,b.position.clone().add(V(.072*Math.sin(c.time+c.n*2*pi/3),.157,.072*Math.cos(c.time+c.n*2*pi/3))),put);f.position.y+=.07*Math.sin(pi*put);f.scale.setScalar(1+.75*span(23,30,1)-.43*put);f.rotation.y=o.rotation.y-g.rotation.y}
 hintAt(c.hint,c.waiting&&!c.pending?1:0,c.time,0);
 }
 }
 if(!i){
 c.time+=dt;
 const cam=c.cam??={cine:1,front:1,at:V()};
 globalThis.__actClose=cam;cam.yaw=g.rotation.y;cam.el=.49;
 cam.k=span(0,end,1);
 if(feed){
   cam.at.copy(world).lerp(c.lion.getWorldPosition(V()),.49);cam.at.y+=.18;
   cam.yaw+=.65;cam.el=.58;cam.w=5.3;cam.h=3.2;
 }else if(ride){
   cam.at.copy(world);cam.at.y+=.38;cam.w=4.5;cam.h=3;cam.el=.52;
 }else{
   const z=span(22,31,1.3);
   cam.at.copy(c.root.localToWorld(V(-1.56,.33,.07))).lerp(c.fish[c.n].getWorldPosition(V()),z*.93);
   cam.w=1.95-1.1*z;cam.h=1.72-.89*z;cam.el=.55-.36*z;cam.yaw+=.32*z;
 }
}
 return false
}
