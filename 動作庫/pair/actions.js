import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {makeMayor} from '../garden/src/vip_mayor.js'
import {makeAvery} from '../garden/src/vip_avery.js'
const $=s=>document.querySelector(s),main=$('main'),scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,40),gl=new T.WebGLRenderer({antialias:true,precision:'highp'}),ctl=new OrbitControls(cam,gl.domElement)
main.append(gl.domElement);gl.setPixelRatio(Math.min(2,devicePixelRatio));ctl.enablePan=false;ctl.maxPolarAngle=1.54;ctl.minZoom=.6;ctl.maxZoom=4
const {sin,cos,PI}=Math,V=(...p)=>new T.Vector3(...p),ease=(a,b,t)=>T.MathUtils.smoothstep(t,a,b),light=new T.DirectionalLight(0xfff0d5,2.1)
light.position.set(-3,6,4);scene.add(light,new T.HemisphereLight(0xfffbfe,0xffebd3,1.65));scene.background=new T.Color(0xb9e6ee);scene.fog=new T.FogExp2(0xcdebea,.105)
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
const sphere=new T.SphereGeometry(1,16,12),mats=new Map
function oval(p,c,x,y,z,a,b=a,d=a,geo=sphere){if(!mats.has(c))mats.set(c,c.isMaterial?c:new T.MeshStandardMaterial({color:c}));let o=new T.Mesh(geo,mats.get(c));o.scale.set(a,b,d);o.position.set(x,y,z);p.add(o);return o}
const leaf=[0x74b780,0x519974,0x9acc79],pink=[0xff8666,0xfff8df,0xffb5a6]
oval(scene,0xb6d88c,0,-.15,0,25,.15,25)
function flower(p,x,y,z,s,c){let g=group(p,x,y,z);for(let j=0;j<5;j++){let a=j*1.257;oval(g,c,s*sin(a),s*cos(a),0,s*.78,s,s*.54).rotation.z=-a}oval(g,0xffc34b,0,0,s*.4,s*.68);return g}
for(let i=0;i<36;i++){let a=i*PI/18,x=1.4*sin(a),z=1.4*cos(a);oval(scene,leaf[i%3],x,0,z,.28,.19+.09*sin(i*7),.28);if(i%3===0 && z<-.6){oval(scene,0x956b49,x,.29,z,.055,.54,.055);oval(scene,leaf[(i+1)%3],x,.82+.14*sin(i),z,.37,.46,.37)}
oval(scene,0x588951,1.12*sin(a),.017,1.12*cos(a),.005,.036,.005);let f=flower(scene,1.12*sin(a),.045,1.12*cos(a),.027,pink[i%3]);f.rotation.y=a+PI;f.rotation.x=-.5}
for(let i=0;i<16;i++){let a=i*2.4;oval(scene,0x9bc775,.47*sin(a),0,.47*cos(a),.048,.004,.019).rotation.y=a}
const textures=new Map()
await Promise.all('dress cotton waist legs print glow256 glow64 orbit twill glow128'.split(' ').map(async k=>{
const img=new Image();img.src='../garden/dist/'+k+'.png';try{await img.decode();textures.set(k,img)}catch{}}))
window.preTex=(k,canvas)=>{
const tex=new T.Texture(textures.get(k)||canvas);tex.needsUpdate=true;tex.anisotropy=1;return tex}
const opt={christmas:false,newYear:false,countdown:false},A=makeAvery(opt),M=makeMayor(opt)
const names=['吹泡泡','長椅點心','噴泉許願','撿花送市長','跳格子','互看笑','微笑點頭','左右晃','拍手','牽起手'],ids=['bubbles','bench','wish','flower','hop','smileEach','nodEach','swayEach','clapShort','takeHand'],dur=[14,20,13,14,12,3,3,3.6,3,4]
/* 12-18 家長：照遊戲速度播（另一個 AI 的動作太慢，整段照比例加快；姿勢、時間點都是原版） */
const RATE=[1,1.25,1.25,1.5,1.5,1,1,1,1,1]   /* 12-19 12:05 家長：動作就是加速後的速度（不留原版）；程式裡的時間點照原本，乘這個倍數播，進度條和秒數都是加速後的 */
const props=names.map(()=>group(scene)),[bub,bench,well,bloom,tiles]=props
function box(g,c,x,y,z,w,h,d){return oval(g,c,x,y,z,1,1,1,new T.BoxGeometry(w,h,d))}
function cyl(g,c,x,y,z,r,h){return oval(g,c,x,y,z,1,1,1,new T.CylinderGeometry(r,r,h,28))}
function ring(g,c,x,y,z,r,w){return oval(g,c,x,y,z,1,1,1,new T.TorusGeometry(r,w,8,32))}
const wand=group(bub);cyl(wand,0xff9354,0,.027,0,.005,.06);const hoop=ring(wand,0xf89b47,0,.078,0,.023,.004)
const bubbles=Array.from({length:9},(_,i)=>{let g=group(bub);oval(g,new T.MeshPhongMaterial({color:[0xa6ffff,0xffbfee,0xbcbfff][i%3],transparent:true,opacity:.42,depthWrite:false}),0,0,0,.038);oval(g,0xffffff,-.014,.019,.027,.008,.004,.004);return g})
for(let i=0;i<4;i++)box(bench,0xb76b38,0,.093,-.069+.046*i,.77,.019,.041)
for(let i=0;i<3;i++)box(bench,0xd7954e,0,.15+.05*i,-.104,.77,.044,.02)
for(let d of [-1,1]){for(let z of [-.065,.065])box(bench,0x306155,d*.32,.046,z,.034,.092,.032);box(bench,0x306155,d*.32,.17,-.119,.025,.2,.025)}
const snacks=[M,A].map(()=>{let cookie=group(bench),cup=group(bench);oval(cookie,0xf1ad56,0,0,0,.032,.032,.011);for(let i=0;i<5;i++)oval(cookie,0x814227,.018*cos(i*2.51),.018*sin(i*2.51),.01,.004);cyl(cup,0x4fae99,0,0,0,.025,.066);cyl(cup,0xfff6dc,0,.034,0,.028,.008);cyl(cup,0xed8055,0,.054,0,.003,.036);return {cookie,cup}})
const stone=0xe9d0a2,water=0x57c9df
cyl(well,stone,0,.052,.3,.225,.1);cyl(well,water,0,.105,.3,.207,.01);ring(well,0xffebc5,0,.109,.3,.218,.014).rotation.x=PI/2
cyl(well,stone,0,.16,.3,.038,.115);cyl(well,stone,0,.214,.3,.09,.024)
const drops=Array.from({length:32},()=>oval(well,water,0,0,0,.009,.015,.009))
const coins=[M,A].map(()=>cyl(well,0xffb900,0,0,0,.019,.006))
const stem=group(bloom);cyl(stem,0x468449,0,.008,0,.004,.104);flower(stem,0,.064,0,.023,0xff765c);oval(stem,0x79b649,.012,.02,0,.02,.008,.006).rotation.z=.5
const squares=Array.from({length:6},(_,i)=>{let x=.17+(i%2?.034:-.034),z=-.45+i*.18;let tile=box(tiles,[0xffae76,0xfde49a,0x8cd2cd][i%3],x,.004,z,.168,.007,.168);for(let j=0;j<=i;j++)oval(tiles,0xfff7e2,x+(j%3-1)*.036,.009,z+(Math.floor(j/3)-.5)*.044,.011,.002,.011);return tile})
for(let p of [M,A]){p.hips=p.r.legs.map(l=>l.position.clone());scene.add(p.obj);p.sh=oval(scene,0x92b76d,0,.002,0,.12,.002,.067);p.s=p===A?.448:.56}
let mode=0,t=0,paused=false,slow=false,view=0
const range=$('input'),world=o=>o.getWorldPosition(V()),palm=(p,i)=>world(p.r.rigs[i].palm)
function hand(p,i,x,y,z,k){p.r.poseHand(p.r.rigs[i],V(x,y,z),k,true)}
function frame(dt){
M.obj.visible=M.sh.visible=mode!==0   /* 12-19 09:41 家長：吹泡泡改 Avery 單人，動作庫的雙人版刪掉（市長不出現、不碰泡泡） */
const E=(a,b)=>ease(a,b,t),W=(a,b,c,d)=>E(a,b)-E(c,d),D=dur[mode],k=W(0,.55,D-.55,D),w=sin(t*PI*2),phase=(...a)=>{$('b').textContent=a.filter((_,i)=>i%2===0)[a.filter((v,i)=>i%2&&t>v).length]}
for(let [j,p] of [M,A].entries()){
 let {head,body,legs,knees,ankles,dress}=p.r
 p.obj.position.set(j?.188:-.188,0,0);p.obj.rotation.y=(j?-1:1)*.25
 p.r.legs.forEach((leg,i)=>leg.position.copy(p.hips[i]))
 p.anim(dt,{walk:false,ph:t,face:mode===9?(t>3.14+j*.1?'smile':'normal'):mode===2&&t>6&&t<9?'calm':k>.3?'smile':'normal'})
 head.rotation.set(0,0,0);body.position.set(0,.004*sin(3*t+j),0);body.rotation.set(0,0,0)
 legs.forEach((l,i)=>{l.rotation.set(0,0,0);knees[i].rotation.set(0,0,0);ankles[i].rotation.set(0,0,0)})
 if(dress){dress.scale.z=1;dress.morphTargetInfluences[0]=0}
}
function clap(p,f){for(let i of [0,1])hand(p,i,(i?-1:1)*(.03+.082*(1+cos(f))),.445,.152,k)}
switch(mode){
case 0:{
phase('拿起泡泡棒',1.8,'Avery 吹泡泡',11,'收好泡泡棒')
let h=W(.5,2,10,12);hand(A,1,-.091,.472,.205,h);A.r.head.rotation.set(.16*h,-.39*h,0)
wand.position.copy(palm(A,1));wand.scale.setScalar(W(.3,1,11.6,12.5));wand.rotation.set(.57,-.64,0,"YXZ")
bubbles.forEach((o,i)=>{let age=t-2-i*.86,u=age/3.1;o.visible=u>0&&u<1
let a=world(hoop).add(V(-.006,0,.009)),end=V(-.37+.15*cos(i),.61+.11*sin(i),.24+.037*cos(i))
o.position.copy(a.lerp(end,u));o.position.y+=.045*sin(PI*u);o.position.z+=.065*sin(PI*u);o.scale.setScalar((.8+.23*sin(i))*ease(0,.17,u)*(1-ease(.93,1,u)))})
break}
case 1:{
phase('轉身坐下',3,'拿出餅乾',5,'咬一口，慢慢嚼',10,'拿起飲料',12,'喝一口',16,'放下杯子',18,'一起起身')
for(let [j,p] of [M,A].entries()){
let s=W(.6,2.8,17.4,19.6),{legs,knees,ankles,dress,head,body}=p.r
p.obj.rotation.y=0;p.obj.position.z=.202-.177*s;body.position.y=(.113/p.s-.26)*s
legs.forEach((l,i)=>{l.rotation.x=-1.53*s;knees[i].rotation.x=1.47*s;ankles[i].rotation.x=.06*s})
if(dress){dress.morphTargetInfluences[0]=s;dress.scale.z=1+.18*s}
let bite=W(4,5,5.5,6.2)+W(7,8,8.5,9),sip=W(11,12,14.5,16),{cookie,cup}=snacks[j]
hand(p,0,.125-.058*bite,.34+.15*bite,.15+.03*bite,W(2.7,4,9,10))
hand(p,1,-.127+.055*sip,.332+.103*sip,.15+.046*sip,W(10,11,16,17))
head.rotation.x=.21*bite+.12*sip+.045*w*W(5,5.3,9,9.4)
cookie.position.copy(palm(p,0)).add(V(-.014,.021+.039*bite,.006));cookie.scale.setScalar(W(3,3.5,8.24,8.5)-.34*W(5.23,5.45,8.24,8.5))
cup.position.copy(palm(p,1)).add(V(.018,.036*sip,.01));cup.scale.setScalar(W(10,10.7,16,16.8));cup.rotation.x=-.29*sip}
break}
case 2:{
phase('拿出幸運硬幣',3,'把硬幣拋進水池',5,'雙手合十',6,'閉眼許願',9,'睜開眼睛，笑一笑')
drops.forEach((o,i)=>{let u=(t*1.27+i/32)%1,a=i%8*PI/4;o.position.set(.15*u*cos(a),.23+.45*u*(1-u)-.117*u,.3+.15*u*sin(a))})
for(let [i,p] of [M,A].entries()){
let sign=i?-1:1,r=W(.5,2,3.3,4.6),pray=W(4.8,6,9.4,11),q=ease(3,4.2,t)
p.obj.rotation.y=.57*sign;p.r.head.rotation.x=.23*(pray+r)
for(let j of [0,1])hand(p,j,(j?-1:1)*(.116-.087*pray),.444+.13*q*r,.155,pray+(i===j?r:0))
let c=coins[i];c.position.copy(palm(p,i)).lerp(V(-sign*.092,.11,.28),q);c.position.y+=.2*sin(q*PI);c.rotation.x=t*9;c.scale.setScalar(W(.6,1,4.14,4.3))}
break}
case 3:{
phase('看見小花',1,'Avery 彎腰撿花',4,'走向市長',7,'把花送給市長',9,'市長接過花',11,'笑著道謝')
let bend=W(.7,2.3,2.85,4),walk=E(4,7),step=sin(4*PI*walk),offer=W(6.3,7.6,9.3,10.5),take=W(7.3,8.5,10,11.6)
A.obj.position.x=.398-.234*walk;A.obj.rotation.y=-.55-.55*walk;M.obj.rotation.y=1.1
let b=1.16*bend;A.r.body.position.y=-.203*(1-cos(b))+.017*Math.abs(step);A.r.body.rotation.x=.48*bend
A.r.legs.forEach((l,i)=>{l.rotation.x=-b-.48*bend+(i?1:-1)*step*.42;A.r.knees[i].rotation.x=2*b;A.r.ankles[i].rotation.x=-b})
A.r.head.rotation.x=.22*bend;M.r.head.rotation.x=.18*k+.16*sin(PI*E(10.6,11.8))
hand(A,1,-.136,.29+.26*offer,.081+.11*offer,bend+W(2.9,4,9.3,10.6)*(1-bend))
hand(M,0,.13,.389,.19,take);let meet=V(-.005,.213,.082)
A.obj.position.x-=.036*offer;M.obj.position.x+=.038*take
A.holdHand(-1,meet,offer);M.holdHand(1,meet,take)
let g=palm(A,1),m=palm(M,0)
stem.position.copy(V(.318,.043,.027)).lerp(g,E(2,2.4)).lerp(m,E(8.1,8.8));stem.rotation.z=.5*(1-walk)-.27*walk;stem.scale.setScalar(1-E(12.6,13.5))
break}
case 4:{
phase('單腳準備',1.4,'一格一格跳',8.8,'雙腳落地',10,'一起拍手')
let u=5*T.MathUtils.clamp((t-1.4)/7.6,0,1),n=Math.floor(u),v=u-n,air=4*v*(1-v),up=W(.4,1.4,9,9.8)
A.obj.position.set(.17-.034*cos(PI*u),.01+.09*air,-.45+.18*u);A.obj.rotation.y=0
A.r.legs[1].rotation.x=-.38*up;A.r.knees[1].rotation.x=1.44*up;A.r.head.rotation.x=.26*up
for(let i of [0,1])hand(A,i,(i?-1:1)*.309,.442+.08*air,.03,up)
if(t>9.8)clap(A,t*9);M.obj.rotation.y=1.12-.65*u/5;clap(M,9*t);squares.forEach((s,i)=>s.scale.y=i===n?1.7:1);break}
default:
$('b').textContent=names[mode]
for(let [j,p] of [M,A].entries()){
let sign=j?-1:1,h=p.r.head
if(mode<=6){h.rotation.y=sign*.76*k;h.rotation.x=(j?-.18:.18)*k+(mode===6?.27*k*(1-cos(4*PI*E(.55,2.4)))/2:0);h.rotation.z=sign*.09*k}
if(mode===7){
  const {body,legs}=p.r, waist=.315
  const wave=4*PI*(t-.09*j)/D
  const a=(j?.122:.106)*sin(wave)*k
  body.rotation.z=a
  body.position.set(waist*sin(a),waist*(1-cos(a)),0)
  // Keep both hips and feet at their rest transforms as the torso leans.
  legs.forEach((leg,i)=>{
    leg.position.copy(p.hips[i]).sub(body.position).applyAxisAngle(V(0,0,1),-a)
    leg.rotation.z=-a
  })
  h.rotation.z=.038*k*sin(wave-.43)-.52*a
}
if(mode===8)clap(p,6*PI*t/D)
if(mode===9){
  phase('牽起手',1.15,'輕輕前後擺手',2.65,'轉頭看對方',3.22,'相視而笑')
  const joined=E(.18,1.1),swing=sin(2*PI*(t-1.08)/1.32)*W(1.05,1.41,2.39,2.88)
  const look=E(2.52+.12*j,3.21+.12*j)
  p.obj.rotation.y=sign*.09
  p.obj.position.x=-sign*(.164-.027*E(0,.85))
  h.rotation.set((j?-.19:.19)*look,sign*1.04*look,sign*.068*E(3.13,3.65))
  p.holdHand(sign,V(0,.186+.014*swing*swing,.024+.055*swing),joined)
}
}}
for(let p of [M,A])p.sh.position.set(p.obj.position.x,.002,p.obj.position.z)
range.value=t/RATE[mode];$('time').textContent=(t/RATE[mode]).toFixed(1)+' / '+(+(D/RATE[mode]).toFixed(1))+' s';ctl.update();gl.render(scene,cam)}
function resize(){let w=main.clientWidth,h=main.clientHeight,v=Math.max(mode===4?.62:.46,(mode===3?.64:.51)*h/w)/(view===2?1.18:1);Object.assign(cam,{left:-v*w/h,right:v*w/h,top:v,bottom:-v});cam.updateProjectionMatrix();gl.setSize(w,h);gl.render(scene,cam)}
ctl.addEventListener('change',()=>{if(paused)gl.render(scene,cam)})
function camera(i){view=i;cam.zoom=1;ctl.target.set(mode===3?.08:0,.26,0);cam.position.set(0,i===1?2.6:mode===4?2:1.17,3);resize();ctl.update();gl.render(scene,cam)}
function pause(v){paused=v;$('#play').textContent=v?'繼續':'暫停'}
function select(i){mode=i;t=0;range.max=dur[i]/RATE[i];props.forEach((g,j)=>g.visible=j===i);document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('on',i===j));camera(view);pause(false)}
names.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>select(i);document.querySelectorAll('nav')[i<5?0:1].append(b)})
;['front','topview','near'].forEach((s,i)=>$('#'+s).onclick=()=>camera(i))
$('#play').onclick=()=>t>=dur[mode]?select(mode):pause(!paused);$('#again').onclick=()=>select(mode);$('#slow').onclick=e=>e.target.classList.toggle('on',slow=!slow)
range.oninput=()=>{pause(true);t=+range.value*RATE[mode];frame(0)}
new ResizeObserver(resize).observe(main);select(Math.max(0,ids.indexOf(location.hash.slice(1))))
let last=performance.now();function tick(now){let dt=Math.min(.06,(now-last)/1000);last=now;if(!paused){t=Math.min(dur[mode],t+dt*(slow?.43:1)*RATE[mode]);frame(dt);if(t>=dur[mode])pause(true)}else if(ctl.update())gl.render(scene,cam);requestAnimationFrame(tick)}requestAnimationFrame(tick)
