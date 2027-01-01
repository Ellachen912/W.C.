import {createCelebration} from './vip_symbols_fx.js?v=m1224x';
import {takePhoto,showPhoto} from './memories.js?v=mem4';
import {kit,resident} from './relay_uniform.js';
import * as THREE from 'three';
import {spawnDoll} from './people.js?v=nykid1';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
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

const podiumZ=-1.88, heights=[.215,.151,.105], centers=[0,.648,-.648];
const teams=[0,1,2],home=(id,j)=>centers[id]+(j?1:-1)*(id?.15:.165);
const hops=[3.35,7.72,44.1,45.75];
const air=(t,s)=>{const u=E(s+.32,s+.99,t);return 4*u*(1-u)};
const up=t=>t>=8.375&&t<44.755;
const startZ=podiumZ+.65;
const receive=[25.55,18.15,11.95];
const side=id=>id===2?-1:1;
function march(id,j,t){
 const f=E(5,7.6,t),v=.38*6*clamp((t-5)/2.6,0,1)*clamp((7.6-t)/2.6,0,1)/2.6;
 const z=up(t)?podiumZ:startZ-.38*f;
 const meet=pulse(t,20.68,22.65,.85)+pulse(t,26.55,30,1)+pulse(t,38,40.8,1);
 const turn=id?side(id)*pulse(t,receive[id]-1.3,receive[id]+.88,.7)*(-.68):
  (j?1:-1)*meet*.97+.94*pulse(t,9,16,.92)-.94*pulse(t,15.7,20.9,.92)-.73*pulse(t,22.5,26.6,.86);
 return {x:home(id,j),z,yaw:PI+turn,v,vx:0,vz:-v,len:.38*f}
}
function suit(p,K){
 const d=p.d;
 // spawnDoll merges clothing into vertex colours before it returns.
 const palette=[[d.mats.mTop.color.clone(),new THREE.Color(0x181921)],[d.mats.mBot.color.clone(),new THREE.Color(0x14151b)],[new THREE.Color(0x3b3036),new THREE.Color(0x101116)]];
 d.root.traverse(o=>{
  if(!o.isMesh)return;
  const a=o.geometry.attributes.color;
  for(const [from,to] of palette){
   if(!a){if(o.material.color?.equals(from))o.material=K.M(to.getHex());continue}
   for(let i=0;i<a.count;i++)if(Math.abs(a.getX(i)-from.r)+Math.abs(a.getY(i)-from.g)+Math.abs(a.getZ(i)-from.b)<.00001)a.setXYZ(i,to.r,to.g,to.b)
  }
 });
 const panel=(pts,col)=>{
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
  g.computeVertexNormals();const m=new THREE.Mesh(g,K.M(col));d.body.add(m)
 };
 panel([-.078,.365,.096,0,.19,.161,.078,.365,.096],0xfffefa);
 panel([-.021,.356,.112,0,.323,.141,.021,.356,.112],0x101019);
 panel([0,.337,.141,-.016,.258,.159,.016,.258,.159],0x101019);
 panel([-.016,.258,.159,0,.232,.166,.016,.258,.159],0x101019);
 for(const s of [-1,1]){
  const pts=[s*.094,.344,.099,s*.079,.274,.144,0,.18,.163];
  panel(s>0?pts:[...pts.slice(6),...pts.slice(3,6),...pts.slice(0,3)],0x373946)
 }
}
function build(S,H,K){
 const doll=kind=>{const p=spawnDoll({kind,acc:'無'});S.add(p.obj);return p};
 const runners=[1,2].flatMap(i=>[0,1].map(j=>{const p=spawnDoll({kind:j?'小女孩':'小孩',sportShorts:true,hair:j?'原本':'平頭',acc:'無'});S.add(p.obj);resident(p,i,j);return p})),crowd=['叔叔','小女孩','阿姨'].map(doll);

 return {runners,crowd,awards:awardSet(S,K,doll),prev:0}
}
// 三座獎盃共用柔光反射圖，僅在頒獎期間持有。
function trophyReflection(){
 const w=256,h=128,data=new Uint16Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const a=2*PI*x/w,e=PI*((y+.5)/h-.5);
  const band=Math.pow(Math.max(0,cos(4*a+.52)),9);
  const light=.075+.34*E(.06,.48,e)+.18*(1-E(-.64,-.19,e))
   +3.5*band*Math.exp(-1.6*(e-.46)**2)+1.45*Math.exp(-110*(e+.36)**2);
  const i=(y*w+x)*4;
  data.fill(THREE.DataUtils.toHalfFloat(light),i,i+3);
  data[i+3]=0x3c00;
 }
 const map=new THREE.DataTexture(data,w,h,THREE.RGBAFormat,THREE.HalfFloatType);
 map.mapping=THREE.EquirectangularReflectionMapping;
 map.minFilter=map.magFilter=THREE.LinearFilter;
 map.needsUpdate=true;
 return map
}
function awardSet(S,K,doll){
 const stage=K.group(S);stage.visible=false;
 const cups=[],owned=[];
 const envMap=trophyReflection();owned.push(envMap);
 const teacher=doll('叔叔');suit(teacher,K);teacher.obj.visible=false;
 for(let i=0;i<3;i++){
  const x=centers[i],h=heights[i];
  const block=new THREE.Mesh(new RoundedBoxGeometry(.644,h,.335,3,.022),K.M([0xe6ad32,0x93a7c1,0xc88151][i]));
  block.position.set(x,h/2,podiumZ);stage.add(block);
  const sign=document.createElement('canvas');sign.width=sign.height=128;
  const g=sign.getContext('2d');g.fillStyle='white';g.font='900 112px sans-serif';g.textAlign='center';g.fillText(i+1,64,104);
  const map=new THREE.CanvasTexture(sign),mat=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  const size=min(h*.95,.145),num=new THREE.Mesh(new THREE.PlaneGeometry(size,size),mat);owned.push(map,mat);
  num.rotation.y=PI;num.position.set(x,h/2,podiumZ-.171);stage.add(num);
  const cup=K.group(stage);
  K.cyl(cup,0x754831,0,-.045,0,.038,.022);
  const metal=new THREE.MeshStandardMaterial({color:[0xffc237,0xe2eaf5,0xd78450][i],
   metalness:.94,roughness:.19,envMap,envMapIntensity:1.3});
  owned.push(metal);
  for(const [y,r,base,height] of [[-.02,.012,.012,.046],[.021,.049,.019,.06],[.051,.051,.051,.006]]){
   const part=new THREE.Mesh(new THREE.CylinderGeometry(r,base,height,32),metal);
   part.position.y=y;cup.add(part);owned.push(part.geometry)
  }
  for(const side of [-1,1]){
   const ring=new THREE.Mesh(new THREE.TorusGeometry(.023,.005,8,24),metal);
   ring.position.set(side*.046,.023,0);cup.add(ring);owned.push(ring.geometry)
  }
  cups.push(cup)
 }
 const flowers=createCelebration(stage,owned,{offsetZ:podiumZ}),bits=[];
 for(let i=0;i<40;i++){
  bits.push(K.box(stage,i%2?0xffdb65:0xff93a5,0,0,0,.013,.058,.009))
 }
 return {stage,teacher,cups,flowers,bits,owned};
}
function celebrate(A,t){
 const burst=t<15?11.95:t<22?18.15:t<30?25.55:30;
 A.flowers(t-30);
 A.bits.forEach((b,i)=>{
  const s=i%2?1:-1,big=burst===30,v=(t-burst-i*.018)/(big?3.1:1.65);
  b.visible=v>0&&v<1&&(big||i<14);
  if(b.visible){
   const x=centers[burst<15?2:burst<22?1:0];
   b.position.set(big?s*(1.02-v*(i%12)*.083):x+.32*sin(i*3)*v,.2+(big?.77:.54)*4*v*(1-v),podiumZ+.20);
   b.rotation.set(v*13,i+v*9,v*8);b.scale.set(1,big?1:.24,1)
  }
 })
}
function gesture(k,i){
 const s=i?-1:1;
 const f=t=>{
  const v=V(s*.15,.27,.045);
  const applause=pulse(t,k==='a'?12.64:11,15,.36)+pulse(t,k==='a'?17:19.05,20.8,.3)+(k==='a'?pulse(t,23,29.8,.42):0);
  v.lerp(V(s*(.034+.046*(1+cos(t*PI*4.4+(k==='a'?1.2:0)))),.41,.167),applause);
  if(k==='a'){
   if(i)v.lerp(V(-.215+.05*sin((t-11)*8),.62,.1),pulse(t,11,12.67,.35));
   v.lerp(V(s*(.235+.029*sin(t*6)),.64+.028*cos(t*6),.073),pulse(t,29.8,34.7,.72));
   if(!i)v.lerp(V(.23+.042*sin(t*6),.61,.09),pulse(t,34.5,43.75,.52))
  }else{
   if(!i){
    const pump=pulse(t,17,17.94,.4)+pulse(t,17.94,18.9,.4);
    v.lerp(V(.195,.446+.184*pump,.13-.05*pump),pulse(t,16.85,19.1,.24))
   }
   const lift=pulse(t,29.8,36.4,1.05);
   v.lerp(V(s*.069-.132*lift,.392+.166*lift,.187-.025*lift),E(24,25,t))
  }
  return v
 };
 f.local=true;return f
}
// Residents keep full size until the apex of the departure jump.
function hopGuest(p,t,i,y){
 const a=t-(.34+i*.15),b=t-(47+i*.15);
 p.obj.visible=a>0&&b<.79;
 p.obj.scale.setScalar(max(.001,E(0,.36,a)*(1-E(.57,.79,b))));
 const bend=pulse(a,.51,.93,.19)+pulse(b,0,.32,.15);
 const lift=.127*(sin(PI*clamp(a/.62,0,1))+sin(PI*.5*E(.18,.57,b)));
 p.obj.position.y=y+lift-.023*bend;
 for(const leg of [p.d.legL,p.d.legR]){
  leg.rotation.x-=bend*.43;leg.userData.knee.rotation.x=bend*.86
 }
}
function ceremony(t,H,P,dt){
 const A=P.awards;
 A.stage.visible=t>=4.005&&t<46.405;
 if((A.time??0)<30&&t>=30)pop();A.time=t;
 celebrate(A,t);
 const jump=hops.reduce((a,s)=>a+.103*air(t,s),0);
 P.runners.forEach((p,i)=>{
  const id=i<2?1:2,j=i%2,q=march(id,j,t),u=t-receive[id],holder=j===(id===1?1:0);
  p.obj.position.set(q.x,0,q.z);
  p.obj.rotation.y=q.yaw+(j?1:-1)*.68*pulse(u,.75,2.8,.68);
  p.anim(dt,{walk:q.v>.012,ph:q.len*PI/.108,face:u>0&&u<3?'laugh':'smile'});
  if(holder)p.d.head.rotation.x+=.17*pulse(u,.14,.91,.31);
  hopGuest(p,t,i,(up(t)?heights[id]:0)+jump);
  if(t>9&&t<46.405){
   if(holder&&u>-.76){
    for(let a=0;a<2;a++)p.aimHand(a,V((a?-1:1)*.06,.29+.093*pulse(u,1,3,.6),.135),E(-.76,0,u));
   }else if(!holder&&id===1&&u>0&&u<2.8){
    for(let a=0;a<2;a++)p.aimHand(a,V((a?-1:1)*.15,.41,.055),pulse(u,0,2.8,.4))
   }else if(t<38)clap(p,t+i*.14)
  }
  p.obj.updateMatrixWorld(true)
 });
 P.crowd.forEach((p,i)=>{
  p.obj.position.x=(i-1)*.65;p.obj.rotation.y=PI;
  p.anim(dt,{walk:false,face:'smile'});
  hopGuest(p,t,4+i,.10-H.S.position.y+H.lot.position.y);
  if(t>8&&t<44)clap(p,t+i*.19)
 });
 const teacher=A.teacher,o=teacher.obj;
 o.visible=t>=4.005&&t<38;
 const a=E(14.1,17.28,t),b=E(20.05,24.54,t),exit=E(34,38,t);
 const x=-1.005+2.01*a-.635*b+1.62*exit;
 o.position.set(x,0,podiumZ-.195-.15*(pulse(t,14,17.38,.59)+pulse(t,19.9,24.6,.7)+exit));
 o.rotation.y=mix(.86,-.86,E(16.6,17.45,t))+.71*pulse(t,14,17.27,.45)-.71*pulse(t,19.9,24.66,.5)+2.43*E(33.75,34.55,t);
 teacher.anim(dt,{walk:(a>0&&a<1)||(b>0&&b<1)||(exit>0&&exit<1),ph:(2.01*a+.635*b+1.62*exit)*PI/.16,face:'smile'});
 const hand=(p,i)=>H.S.worldToLocal(p.d.armRigs[i].hand.getWorldPosition(V()));
 for(const id of [2,1,0]){
  const c=A.cups[id],u=t-receive[id];
  c.visible=u>=-.76&&t<46.405;if(!c.visible)continue;
  const p=P.runners[id===1?1:2];
  const target=id?hand(p,0).lerp(hand(p,1),.5):H.palms('m');
  const presenting=pulse(u,-1.26,.76,.46);
  if(presenting){
   for(let a=0;a<2;a++)teacher.aimHand(a,V((a?-1:1)*.065,[.34,.20,.14][id],.171),presenting);
   o.updateMatrixWorld(true)
  }
  const grip=hand(teacher,0).lerp(hand(teacher,1),.5);
  c.position.copy(grip).lerp(target,E(-.16,.17,u));
  c.scale.setScalar(E(-.76,-.6,u));
 }
 const zoom=pulse(t,22.4,37,1.6);
 const at=V(0,.35+.045*zoom,mix(-1.32,podiumZ,E(2.6,8,t)));
 globalThis.__actClose={cine:1,k:1,at:H.S.localToWorld(at),yaw:H.S.rotation.y+PI,el:.235,w:2.56-.91*zoom-.22*pulse(t,37,44,1),h:1.19};
 if(t>=42&&t<43&&!A.shot){
  A.shot=true;
  const key='wc-school-relay-champion-v1'+(window.__review?'-review':'');
  try{if(localStorage.getItem(key))return}catch{}
  takePhoto({pos:H.S.localToWorld(V(0,.86,podiumZ-2.19)),look:H.S.localToWorld(V(0,.376,podiumZ)),fov:42,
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


const arms=k=>[0,1].map(i=>[[9.2,9.6,gesture(k,i)],[46.45,46.85,null]]);
const face=[[0,'smile'],[27,'laugh'],[34,'smile']];
const look=[[0,null],[9,[-.79,.42,podiumZ]],[15,t=>V(mix(-1,1,E(14.1,17.28,t)),.4,podiumZ-.2)],[17.3,[.79,.46,podiumZ]],[20.85,'mate'],[22.1,[.37,.44,podiumZ-.2]],[26.8,'mate'],[29.9,null],[38,'mate'],[40.7,null]];
const fx=[[21,'star','only'],[25.55,'star','only'],[27.46,'laugh','only'],[30,'star','only']];
export const schoolAwards={
 seconds:50,get entryBlend(){return globalThis.__relayDone===false?1.1:.05},soft:true,afterShare:true,hops,hop:(k,t)=>up(t)?heights[0]:0,absY:true,
 move:{m:[[home(0,1),startZ,PI]],a:[[home(0,0),startZ,PI]]},position:(k,t)=>march(0,k==='m'?1:0,t),
 nod:{m:[[25.73,26,26.1,26.47,.16]]},face:{m:face,a:face},look:{m:look,a:look},fx:{m:fx,a:fx},hands:{m:arms('m'),a:arms('a')},
 gazeMate:()=>1,mateCam:PI,cam:PI,build,
 actor(k,t,A){if(!A.awardKit)A.awardKit=kit(A,k==='a')},
 actorEnd(k,A){A.awardKit?.();A.awardKit=null},
 props(t,H,K,P){
  P.crowd.forEach(p=>{p.obj.position.y=.10-H.S.position.y+H.lot.position.y;p.obj.position.z=-.40;p.obj.rotation.y=PI});
  ceremony(t,H,P,clamp(t-P.prev,0,.07));P.prev=t;if(t>=49.9)globalThis.__relayDone=true;   // 接力那一趟到這裡才算做完（visit.js 的 relayHold）
 },
 end(H){H.props.awards.closed=true;H.props.awards.owned.forEach(m=>m.dispose());globalThis.__actClose=null}
};