import {jogDemo,JOG_DEMO_SECONDS} from './vip_common.js?v=astro0102w';
import {CHAT_SECONDS,chatState,chatSide} from './vip_emotion.js';
/* 市長與 Avery 動作測試頁（12-19 家長：動作只留一份，就是遊戲裡的動作程式；這一頁直接播遊戲的程式給家長驗收）。
   ★ 新增動作時：動作寫進遊戲的動作程式（vip_pair.js 等）以後，只要在下面 ACTS 加一行，這一頁就能播。不要另外做獨立的測試頁或另一份動作程式。
   場地：一般動作在草地上；長椅動作用遊戲真的市政廳 Lv2 長椅；噴泉許願用遊戲真的市長的家 Lv5 噴泉。人物是遊戲真的市長、Avery（people_vip.js）。
   網址加 #動作代號（例如 vip-act-test.html#picnic）可以直接打開那個動作。 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as L from './lib.js';
import { forceFestival } from './festival.js';
import { forceFestival as forceFestival2 } from './festival.js?v=1ef';
forceFestival(null); forceFestival2(null);   // 平常時間（遊戲裡兩種網址都有人用，兩個都要設；不然聖誕期間長椅會變成聖誕樹）
import { BUILDINGS } from './buildings.js?v=astro0102w';
import { MAYOR } from './mayor.js?v=harvest1323';
import { makeMayor, makeAvery } from './people_vip.js?v=pair25';
import { splashStart } from './vip_splash.js?v=astro0102w';
import { PAIR_DUR, BENCH_SNACK_SEC, READ_SEC, pairStart, resetPairStage } from './vip_pair.js?v=pair25';
import { HULA_SECONDS, BAT_SECONDS, FEED_SECONDS, PITCH_SECONDS, realSeconds, DRIBBLE_SECONDS, BLOCKS_SECONDS, SOLO_SECONDS } from './vip_v6.js?v=v6d';
import { SEAT_SIT, SEAT_FRONT, seatPoint, hopSeat } from './vip_seat.js?v=x1';   // 長椅坐法（和 visit.js 同一份）

import { demoDog, DOG_DEMO_SEC, DOG_SLEEP_SEC, DOG_HAT_SEC, AT as DOG_AT, BESIDE } from './dog-demo.js?v=astro0102w';

/* ===== 動作清單：一個動作一行 =====
   label：名字　kind：分類（一般／特殊／節慶／接續）　who：誰做（雙人／市長單人／Avery 單人）
   場地 place：'grass'（草地）、'bench'（長椅，坐下才開始做）、'wish'（噴泉）
   站法：pair('代號')＝照 vip_pair.js 的 pairStart 站位（兩人一起做的舞台動作）
         two('市長的動作','Avery 的動作',秒數)＝兩人並排各做各的（單人動作另一人寫 'look' 觀看、或 null 站著） */
import { NEW_SYMBOLS } from './vip_symbols_new.js?v=m1224x';
import { NEW_LEN } from './vip_symbols_fx.js?v=m1224x';
import { SAY_SYMBOLS } from './vip_symbols_say.js?v=astro0102w';
const G=[0,0];   // 草地中心
const pair=(act,dur=PAIR_DUR[act])=>{ const s=pairStart(act), pt=q=>[G[0]+q[0],G[1]+q[1]], f=q=>[pt(q)[0]+Math.sin(q[2]),pt(q)[1]+Math.cos(q[2])];
  return {place:'grass',m:{at:pt(s.m),act,face:f(s.m)},a:{at:pt(s.a),act,face:f(s.a)},dur}; };
const two=(m,a,dur,mFace,aFace)=>({place:'grass',m:{at:[G[0]-.225,G[1]],act:m,face:mFace||[G[0]-.225,G[1]+1]},a:{at:[G[0]+.225,G[1]],act:a,face:aFace||[G[0]+.225,G[1]+1]},dur});
const SYM=[['flower','小花'],['snow','雪花'],['star','黃色星光'],['laugh','大笑'],['yummy','美味'],['exclaim','驚嘆'],['startle','小嚇一跳'],['idea','靈光乍現'],['joystar','超開心'],...SAY_SYMBOLS.map(s=>[s.k,s.label])];
const dogSym=(label,dog)=>({label,kind:'小狗',who:'小狗符號（試做，還沒放進遊戲）',place:'grass',m:{at:[-.5,-.16],act:null,face:[-.35,1]},a:{at:[.42,-.06],act:null,face:[.36,1]},dur:DOG_DEMO_SEC,dog});
const ACTS={
  dogHeart:dogSym('愛心','heart'), dogBone:{...dogSym('想吃','bone'),who:'小狗表情＋骨頭符號（試做，還沒放進遊戲）'}, dogWoof:dogSym('汪汪叫','woof'), dogHat:{...dogSym('聖誕小帽','hat'),who:'小狗聖誕小帽（試做，還沒放進遊戲）',dur:DOG_HAT_SEC}, dogLie:{...dogSym('趴下','lie'),who:'小狗姿勢（試做，還沒放進遊戲）'}, dogSleep:{...dogSym('睡覺 Zzz','zzz'),dur:DOG_SLEEP_SEC}, dogOpen:{...dogSym('開心張嘴','open'),who:'小狗表情（試做，還沒放進遊戲）'}, dogEffort:{...dogSym('用力','effort'),who:'小狗表情（試做，還沒放進遊戲）'},
  jog:{label:'雙人小跑步',kind:'互動',who:'走路 → 小跑 → 站定',...two(null,null,JOG_DEMO_SECONDS)},
  quiet:{label:'一般聊天',kind:'互動',who:'雙人',...two('chat','chat',CHAT_SECONDS,[.225,0],[-.225,0]),funny:false},
  sharedLaugh:{label:'聊天大笑',kind:'互動',who:'雙人',...two('chat','chat',CHAT_SECONDS,[.225,0],[-.225,0]),funny:true},
  exclaim:{label:'驚嘆',kind:'互動',who:'雙人展示',...two('exclaim','exclaim',2.6)},
  joystar:{label:'超開心（拍手＋星星）',kind:'互動',who:'雙人展示',...two('joystar','joystar',3.2)},
  idea:{label:'靈光乍現',kind:'互動',who:'雙人展示',...two('idea','idea',3.2)},
  startle:{label:'小嚇一跳',kind:'互動',who:'雙人展示',...two('startle','startle',2.4)},
  proudJoy:{label:'得意星光',kind:'互動',who:'雙人展示',...two('proudJoy','proudJoy',3)},
  feedBird:   {label:'餵鳥',kind:'一般',who:'Avery 單人',...two(null,'feedBird',FEED_SECONDS)},
  bubbleDuo: {label:'一起玩泡泡',kind:'一般',who:'雙人',...pair('bubbleDuo')},
  bubbles:    {label:'吹泡泡',kind:'一般',who:'Avery 單人',...two(null,'bubbles',PAIR_DUR.bubbles)},
  pretendPitch:{label:'練習投球（市長）',kind:'一般',who:'市長單人',...two('pretendPitch','look',realSeconds('pretendPitch',PITCH_SECONDS),null,[-.225,0])},
  blocks:{label:'堆木星積木',kind:'一般',who:'Avery 單人',...two(null,'blocks',BLOCKS_SECONDS)},
  bunny:{label:'玩兔子布偶',kind:'一般',who:'Avery 單人',...two(null,'bunny',SOLO_SECONDS.bunny)},
  splash:{label:'撥水池的水',kind:'特殊',who:'Avery 單人・市政廳 Lv4',place:'pool',act:'splash',dur:SOLO_SECONDS.splash},
  trike:{label:'騎三輪車',kind:'一般',who:'Avery 單人',...two(null,'trike',SOLO_SECONDS.trike)},
  dribble:{label:'足球運球（市長）',kind:'一般',who:'市長單人',...two('dribble','look',DRIBBLE_SECONDS,null,[-.225,0])},
  batSwing:   {label:'揮棒',kind:'一般',who:'市長單人',...two('batSwing','look',realSeconds('batSwing',BAT_SECONDS),null,[G[0]-.225,G[1]])},
  jupiter:    {label:'木星旅行',kind:'一般',who:'雙人',...pair('jupiter')},
  singAvery:  {label:'Avery 領唱＋合唱',kind:'一般',who:'雙人',...pair('singAvery')},
  hula:       {label:'草裙舞',kind:'特殊',who:'雙人',...two('hula','hula',HULA_SECONDS)},
  hop:        {label:'跳格子',kind:'特殊',who:'雙人',...pair('hop')},
  paintPlaza: {label:'畫市民廣場',kind:'特殊',who:'雙人',...pair('paintPlaza')},
  paintPlanets:{label:'畫八大行星',kind:'特殊',who:'雙人',...pair('paintPlanets')},
  picnic:     {label:'草地野餐',kind:'待定',who:'雙人',...pair('picnic'),wide:true},
  benchSit:   {label:'坐長椅',kind:'特殊・長椅',who:'雙人',place:'bench',act:null,sit:10.3},
  benchSnack: {label:'長椅閱讀＋點心',kind:'特殊・長椅',who:'雙人',place:'bench',act:'benchSnack',sit:BENCH_SNACK_SEC},
  wish:       {label:'噴泉許願',kind:'特殊・噴泉',who:'雙人',place:'wish',act:'wish',dur:PAIR_DUR.wish},
  smileEach:  {label:'互看笑一下',kind:'接續',who:'雙人',...pair('smileEach')},
  nodEach:    {label:'微笑點頭',kind:'接續',who:'雙人',...pair('nodEach')},
  swayEach:   {label:'左右晃一下',kind:'接續',who:'雙人',...pair('swayEach')},
  clapShort:  {label:'拍手一下',kind:'接續',who:'雙人',...pair('clapShort')},
  takeHand:   {label:'牽起手',kind:'接續',who:'雙人',...pair('takeHand')},
};
/* 表情符號展示（symbols.html 會連到這裡）：現有的和推薦的 */
for(const [k,label] of [...SYM,...NEW_SYMBOLS.map(q=>[q.k,'新：'+q.label])]) ACTS['sym-'+k]={label,kind:'表情符號',who:'雙人展示',...two('look','look',10.5),sym:k};
/* ===== 以下不用改 ===== */

const $=s=>document.querySelector(s), main=$('main');
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(36,1,.05,80), gl=new THREE.WebGLRenderer({antialias:true}), ctl=new OrbitControls(cam,gl.domElement);
main.append(gl.domElement); gl.setPixelRatio(Math.min(2,devicePixelRatio)); ctl.enablePan=true; ctl.maxPolarAngle=1.5; ctl.minDistance=.5; ctl.maxDistance=9;
scene.background=new THREE.Color(0xbfe6f5);
const sun=new THREE.DirectionalLight(0xfff2dc,2.0); sun.position.set(-4,8,5); scene.add(sun,new THREE.HemisphereLight(0xffffff,0xdcd2bf,1.5));
const grass=new THREE.Mesh(new THREE.CircleGeometry(30,48),new THREE.MeshStandardMaterial({color:0xcfe3b0})); grass.rotation.x=-Math.PI/2; grass.position.y=-.01; scene.add(grass);

/* 長椅：市政廳 Lv2 西邊的長椅（和 visits/stations.js、vip-pair-test.js 一樣）；噴泉：市長的家 Lv5 */
const BENCH={lv:2,x:-1.2,z:1.95,yaw:0,seat:.21};
const benchSeats=()=>{ const {x,z,yaw}=BENCH, fx=Math.sin(yaw), fz=Math.cos(yaw);
  return [-.14,.14].map(o=>{ const at=[x+Math.cos(yaw)*o,z-fx*o]; return {at:new THREE.Vector3(at[0],0,at[1]),face:new THREE.Vector3(at[0]+fx,0,at[1]+fz),stand:new THREE.Vector3(at[0]+fx*.45,0,at[1]+fz*.45)}; }); };
const FOUNT=[0,2.0,.8,.245];   // 市長的家 Lv5 噴泉：x、z、半徑、水面高度
let lot=null, lotKind=null, M=null, A=null, cur=null, key=null, t=0, paused=false, slow=false, ground=0, seats=null;
const ray=new THREE.Raycaster();
function groundAt(x,z){ if(!lot) return 0; ray.set(new THREE.Vector3(x,5,z),new THREE.Vector3(0,-1,0)); const h=ray.intersectObject(lot,true).filter(i=>i.object.isMesh&&i.object.visible&&i.face&&i.face.normal.y>.5); return h.length?h[0].point.y:0; }
function setLot(kind){
  if(lotKind===kind) return; lotKind=kind;
  if(lot){ scene.remove(lot); lot=null; } L.anims.length=0;
  if(kind==='grass') return;
  lot=new THREE.Group(); scene.add(lot); L.setRoot(lot);
  if(kind==='bench'){ L.hexPad('#a9d98a',.42,.004,-.005); BUILDINGS.hall.levels.find(l=>l.lv===BENCH.lv).fn(); }
  else if(kind==='pool'){ L.hexPad('#a9d98a',.42,.004,-.005); BUILDINGS.hall.levels.find(l=>l.lv===4).fn(); }
  else { L.hexPad('#e9e2d3',.42,.004,-.005); MAYOR.levels.find(l=>l.lv===5).fn(); }
  lot.updateMatrixWorld(true);
}
const track=new THREE.Group(); scene.add(track);
const dot=new THREE.CircleGeometry(.032,10), tint=new THREE.MeshBasicMaterial({color:0xb1d099});
for(let j=-12;j<=26;j++)for(const side of [-1,1]){
 const m=new THREE.Mesh(dot,tint);m.rotation.x=-Math.PI/2;m.position.set(side*.51,-.008,j*.23);track.add(m);
}
const DOG=demoDog(); DOG.pet.position.set(-.05,0,.12); DOG.pet.rotation.y=.12; DOG.pet.visible=false; scene.add(DOG.pet);
const BASE=new Set(scene.children);
function people(){ for(const p of [M,A]) if(p) scene.remove(p.obj);
  for(const o of [...scene.children]) if(!BASE.has(o)&&o!==lot&&!o.userData.pairStage) scene.remove(o);   // 上一次留下的道具（書、餅乾、杯子、硬幣）
  M=makeMayor({countdown:false,newYear:false,christmas:false}); A=makeAvery({countdown:false,newYear:false,christmas:false}); scene.add(M.obj,A.obj); resetPairStage(); }
const TURN=.7;   // 長椅：先背對椅子（和 visit.js 一樣），再用「長椅坐法」爬上去
const SIT_END=()=>TURN+cur.sit-.3;
const dur=()=>cur.place==='bench'?SIT_END()+1.2:cur.dur;
function face(p,at,f){ p.obj.rotation.set(0,Math.atan2(f[0]-at[0],f[1]-at[1]),0); }
let cameraSide=1;
function build(k,keepCamera=false){
  if(key==='jog'){cam.position.z-=M.obj.position.z;ctl.target.z-=M.obj.position.z;}
  key=k; cur=ACTS[k];track.visible=k==='jog'; DOG.pet.visible=!!cur.dog;
  if(!keepCamera)cameraSide=1;
  for(const id of ['camM','camA'])document.getElementById(id).hidden=cur.funny===undefined&&k!=='proudJoy'&&k!=='dribble'&&k!=='blocks'&&k!=='bunny'; setLot(cur.place); people(); t=0;
  if(cur.place==='grass'){ ground=0; for(const [p,s] of [[M,cur.m],[A,cur.a]]){ p.obj.position.set(s.at[0],0,s.at[1]); face(p,s.at,s.face); } }
  if(cur.place==='bench'){ seats=benchSeats(); ground=groundAt(seats[0].at.x+.3,seats[0].at.z+.3); }
  if(cur.place==='pool'){ const s=splashStart(); ground=s.ground; A.obj.position.set(s.at[0],ground,s.at[1]); face(A,s.at,s.face); M.obj.position.set(-.86,ground,1.95); face(M,[-.86,1.95],[-.3,1.6]); }
  if(cur.place==='wish'){ const [fx,fz,r,wy]=FOUNT, d=r+.175;   // 12-23 站噴泉左右兩邊、面對面
    seats=[-1,1].map(sx=>({at:new THREE.Vector3(fx+sx*d,0,fz+.24),face:new THREE.Vector3(fx,0,fz+.33),coin:new THREE.Vector3(fx,wy,fz),rim:new THREE.Vector3(fx+r,wy,fz)}));
    ground=groundAt(seats[0].at.x,seats[0].at.z); }
  step(0); if(!keepCamera)frame();
  document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===k));
  $('#title').textContent=cur.label; $('#info').textContent=cur.kind+'・'+cur.who+'・'+(+dur().toFixed(1))+' 秒';
  $('#seek').max=dur(); location.replace('#'+k);
}
/* 長椅：照 visit.js 的「長椅坐法」（vip_seat.js）：背對椅子、退到椅邊、市長手撐、撐高、腿抬平、往後挪坐好；坐好（sitK>.8）才開始做；時間到先往前挪再下來 */
function benchPlace(p,i,dt){
  const s=seats[i], o=p.obj, k0=p.sitK??0, sitting=t>TURN&&t<SIT_END();
  const fx=s.face.x-s.at.x, fz=s.face.z-s.at.z, fl=Math.hypot(fx,fz)||1, c={x:s.at.x,z:s.at.z}, f={x:fx/fl,z:fz/fl}, yaw=Math.atan2(fx,fz), S=seatPoint(c,f,SEAT_SIT);
  o.rotation.y=yaw+Math.PI*(1-THREE.MathUtils.smoothstep(t,0,TURN));
  const act=cur.act&&sitting&&k0>.8?cur.act:undefined, drop=p.sitDrop??.125;
  p.anim(dt,{walk:false,ph:t,sit:sitting,act,climb:t<SIT_END(),hopSeat:true});
  const kk=p.sitK??0, m=p.mountK??kk, q=hopSeat(seatPoint(c,f,SEAT_FRONT),S,ground,BENCH.seat-drop,BENCH.seat,m); o.position.set(q.x,q.y,q.z);   /* 12-23 和城市裡一樣：跳上去，不穿過坐墊 */
}
function step(dt){
  t+=dt; const run=t<dur();
  if(key==='jog'){
    const prev=M.obj.position.z;
    for(const p of [M,A]){
      const {distance,state}=jogDemo(t,p===A);
      p.obj.position.z=distance;p.anim(dt,state);
    }
    const dz=M.obj.position.z-prev;cam.position.z+=dz;ctl.target.z+=dz;
  }else if(run&&cur.funny!==undefined){
    for(const [p,other] of [[M,A],[A,M]])p.anim(dt,{walk:false,ph:t,...chatState(t,cur.funny,other.obj.position,(p===M?-1:1)*cameraSide)});
  } else if(cur.sym){ const k=cur.sym, u=t%((NEW_LEN[k]||1.9)+.5), trio=k==='flower'||k==='snow'||NEW_SYMBOLS.some(q=>q.k===k); for(const P of [M,A]){ P.anim(dt,{walk:false,ph:t,face:k==='startle'||k==='ask'?'normal':k==='laugh'||k==='joystar'||k==='exclaim'?'laugh':'smile'}); if(['startle','exclaim','idea','ask','joystar'].includes(k)) P.playReaction(k,u,[0,1]); else P.reaction(k,u,trio?3:false); } }
  else if(cur.place==='grass'){ M.anim(dt,{walk:false,ph:t,act:run&&cur.m.act||undefined}); A.anim(dt,{walk:false,ph:t,act:run&&cur.a.act||undefined}); }
  else if(cur.place==='pool'){ M.anim(dt,{walk:false,ph:t,act:'look',look:{x:A.obj.position.x,z:A.obj.position.z}}); A.anim(dt,{walk:false,ph:t,act:run?cur.act:undefined}); }
  else if(cur.place==='bench'){ benchPlace(M,0,dt); benchPlace(A,1,dt); }
  else for(const [i,p] of [M,A].entries()){ const s=seats[i]; p.obj.position.set(s.at.x,ground,s.at.z); p.obj.rotation.set(0,Math.atan2(s.face.x-s.at.x,s.face.z-s.at.z),0); p.anim(dt,{walk:false,ph:t,act:run?cur.act:undefined,coin:s.coin,rim:s.rim}); }
  if(cur.dog){ DOG.pose(cur.dog,t,cam); const [k,n]=BESIDE[cur.dog]||[]; if(k&&t>DOG_AT) A.reaction(k,t-DOG_AT,n); }   // Avery 同時出現原本的符號，方便比風格
  for(const f of L.anims) f(t,dt);
}
function seek(x){ build(key,true); const n=Math.round(x*30); for(let i=0;i<n;i++) step(1/30); }
function frame(){
  cam.fov=cur.funny!==undefined?10:36; cam.updateProjectionMatrix();
  if(key==='jog'){
    const z=M.obj.position.z;ctl.target.set(0,.29,z);cam.position.set(.89,.56,z+1.25);ctl.update();return;
  }
  if(key==='blocks'||key==='bunny'){
    ctl.target.set(.18,.19,.03);cam.position.set(.62,.52,Math.max(1.05,1.35/cam.aspect));ctl.update();return;
  }
  if(key==='splash'){
    ctl.target.set(-.33,.27,1.62);cam.position.set(.30,.62,1.62+Math.max(1.25,1.55/cam.aspect));ctl.update();return;
  }
  if(key==='trike'){
    ctl.target.set(.55,.16,.06);cam.position.set(1.05,1.05,Math.max(2.1,2.7/cam.aspect));ctl.update();return;
  }
  if(key==='feedBird'){
    ctl.target.set(.23,.26,.18);cam.position.set(.95,.72,Math.max(1.75,2.1/cam.aspect));ctl.update();return;
  }
  if(key==='dribble'){
    ctl.target.set(-.33,.25,0);cam.position.set(-.18,.80,Math.max(1.75,2.3/cam.aspect));ctl.update();return;
  }
  if(cur.dog){ ctl.target.set(-.03,.29,0); cam.position.set(.12,.62,Math.max(1.55,1.75/cam.aspect)); ctl.update(); return; }
  if(key==='pretendPitch'){
    const x=cur.m.at[0];
    ctl.target.set(x,.31,0);cam.position.set(x-.76,.68,1.3);ctl.update();return;
  }
  if(key==='idea'||key==='exclaim'||key==='startle'||key==='joystar'||cur.sym){ctl.target.set(0,cur.sym?.40:.34,0);cam.position.set(0,cur.sym?.45:.39,Math.max(1.36,1.63/cam.aspect));ctl.update();return;}
  if(key==='bubbleDuo'){
    ctl.target.set(-.14,.31,.16);cam.position.set(-.14,.75,.16+Math.max(1.84,2.24/cam.aspect));ctl.update();return;
  }
  if(cur.funny!==undefined||key==='proudJoy'){
    ctl.target.set(0,.31,0); cam.position.set(0,.47,cur.funny!==undefined?5.25:1.42); ctl.update(); return;
  }
  let c, back;
  if(cur.place==='grass'){ c=new THREE.Vector3((cur.m.at[0]+cur.a.at[0])/2,.3,(cur.m.at[1]+cur.a.at[1])/2); if(cur.wide){ c.z+=.35; c.y=.15; back=2.3; } else back=1.9; ctl.target.copy(c); cam.position.set(c.x+.35,cur.wide?2.1:1.1,c.z+back); }
  else { const a=seats[0].at.clone().lerp(seats[1].at,.5), f=seats[0].face.clone().sub(seats[0].at).normalize(); c=a; ctl.target.set(a.x,ground+.3,a.z); cam.position.set(a.x+f.x*1.7+.4,ground+1.0,a.z+f.z*1.7); }
  ctl.update();
}
function size(){ const w=main.clientWidth,h=main.clientHeight; gl.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); }
new ResizeObserver(size).observe(main);
const groups={};
for(const [k,a] of Object.entries(ACTS)){ const g=a.kind.split('・')[0]; if(!groups[g]){ const row=document.createElement('div'); row.className='row'; row.innerHTML='<span class="lab">'+g+'</span>'; $('#acts').append(row); groups[g]=row; }
  const b=document.createElement('button'); b.dataset.s=k; b.textContent=a.label; b.onclick=()=>{ build(k); paused=false; $('#play').textContent='暫停'; }; groups[g].append(b); }
for(const [id,side] of [['camM',1],['camA',-1]]){
  document.getElementById(id).onclick=()=>{
    cam.fov=36;cam.updateProjectionMatrix();const p=side===1?M:A;
    ctl.target.copy(p.obj.position);ctl.target.y+=side===1?.43:.35;
    const angle=cur.funny===undefined?0:side*1.03;
    cam.position.copy(ctl.target).add(new THREE.Vector3(.76*Math.sin(angle),.07,.76*Math.cos(angle)));
    ctl.update();
  };
}
$('#reset').onclick=frame; $('#again').onclick=()=>{ cameraSide=chatSide(M.obj.position,A.obj.position,cam.position); build(key,true); paused=false; $('#play').textContent='暫停'; };
$('#play').onclick=()=>{ if(t>=dur()){ build(key,true); paused=false; } else paused=!paused; $('#play').textContent=paused?'繼續':'暫停'; };
$('#slow').onclick=()=>$('#slow').classList.toggle('on',slow=!slow);
$('#seek').oninput=e=>{ paused=true; $('#play').textContent='繼續'; seek(+e.target.value); };
build(location.hash==='#readBook'?'benchSnack':location.hash==='#singMayor'?'singAvery':ACTS[location.hash.slice(1)]?location.hash.slice(1):'singAvery');
const clock=new THREE.Clock();
gl.setAnimationLoop(()=>{ const dt=Math.min(.05,clock.getDelta())*(slow?.35:1); if(!paused&&cur.funny!==undefined&&t>=dur()+1){cameraSide=chatSide(M.obj.position,A.obj.position,cam.position);t=0;}
  if(!paused&&cur.dog&&t>=dur()) t=0;
  if(!paused&&t<dur()+1) step(dt); else { for(const f of L.anims) f(t,0); if(cur.dog) DOG.pose(cur.dog,t,cam); }
  $('#seek').value=Math.min(t,dur()); $('#time').textContent=Math.min(t,dur()).toFixed(1)+' / '+(+dur().toFixed(1))+' s'; ctl.update(); gl.render(scene,cam); });
window.__act={seek,build,step,cam,ctl,ACTS,pause(){ paused=true; },get t(){return t},get M(){return M},get A(){return A}};   // 自動測試用
