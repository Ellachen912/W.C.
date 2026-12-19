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
import { BUILDINGS } from './buildings.js';
import { MAYOR } from './mayor.js';
import { makeMayor, makeAvery } from './people_vip.js?v=pair22';
import { PAIR_DUR, BENCH_SNACK_SEC, READ_SEC, pairStart, resetPairStage } from './vip_pair.js?v=pair22';
import { V6_SECONDS, BAT_SECONDS } from './vip_v6.js?v=v6c';

/* ===== 動作清單：一個動作一行 =====
   label：名字　kind：分類（一般／特殊／節慶／接續）　who：誰做（雙人／市長單人／Avery 單人）
   場地 place：'grass'（草地）、'bench'（長椅，坐下才開始做）、'wish'（噴泉）
   站法：pair('代號')＝照 vip_pair.js 的 pairStart 站位（兩人一起做的舞台動作）
         two('市長的動作','Avery 的動作',秒數)＝兩人並排各做各的（單人動作另一人寫 'look' 觀看、或 null 站著） */
const G=[0,0];   // 草地中心
const pair=(act,dur=PAIR_DUR[act])=>{ const s=pairStart(act), pt=q=>[G[0]+q[0],G[1]+q[1]], f=q=>[pt(q)[0]+Math.sin(q[2]),pt(q)[1]+Math.cos(q[2])];
  return {place:'grass',m:{at:pt(s.m),act,face:f(s.m)},a:{at:pt(s.a),act,face:f(s.a)},dur}; };
const two=(m,a,dur,mFace,aFace)=>({place:'grass',m:{at:[G[0]-.225,G[1]],act:m,face:mFace||[G[0]-.225,G[1]+1]},a:{at:[G[0]+.225,G[1]],act:a,face:aFace||[G[0]+.225,G[1]+1]},dur});
const ACTS={
  feedBird:   {label:'餵鳥',kind:'一般',who:'Avery 單人',...two(null,'feedBird',V6_SECONDS)},
  bubbles:    {label:'吹泡泡',kind:'一般',who:'Avery 單人',...two(null,'bubbles',PAIR_DUR.bubbles)},
  batSwing:   {label:'揮棒',kind:'一般',who:'市長單人',...two('batSwing','look',BAT_SECONDS,null,[G[0]-.225,G[1]])},
  flower:     {label:'撿花送市長',kind:'一般',who:'雙人',...pair('flower')},
  jupiter:    {label:'木星旅行',kind:'一般',who:'雙人',...pair('jupiter')},
  singMayor:  {label:'市長唱歌',kind:'一般',who:'雙人',...pair('singMayor')},
  singAvery:  {label:'Avery 唱歌',kind:'一般',who:'雙人',...pair('singAvery')},
  hula:       {label:'草裙舞',kind:'特殊',who:'雙人',...two('hula','hula',V6_SECONDS)},
  hop:        {label:'跳格子',kind:'特殊',who:'雙人',...pair('hop')},
  paintPlaza: {label:'畫市民廣場',kind:'特殊',who:'雙人',...pair('paintPlaza')},
  paintPlanets:{label:'畫八大行星',kind:'特殊',who:'雙人',...pair('paintPlanets')},
  picnic:     {label:'草地野餐',kind:'待定',who:'雙人',...pair('picnic'),wide:true},
  benchSnack: {label:'長凳點心',kind:'特殊・長椅',who:'雙人',place:'bench',act:'benchSnack',sit:BENCH_SNACK_SEC},
  readBook:   {label:'一起看書',kind:'特殊・長椅',who:'雙人',place:'bench',act:'readBook',sit:READ_SEC},
  wish:       {label:'噴泉許願',kind:'特殊・噴泉',who:'雙人',place:'wish',act:'wish',dur:PAIR_DUR.wish},
  smileEach:  {label:'互看笑一下',kind:'接續',who:'雙人',...pair('smileEach')},
  nodEach:    {label:'微笑點頭',kind:'接續',who:'雙人',...pair('nodEach')},
  swayEach:   {label:'左右晃一下',kind:'接續',who:'雙人',...pair('swayEach')},
  clapShort:  {label:'拍手一下',kind:'接續',who:'雙人',...pair('clapShort')},
  takeHand:   {label:'牽起手',kind:'接續',who:'雙人',...pair('takeHand')},
};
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
  else { L.hexPad('#e9e2d3',.42,.004,-.005); MAYOR.levels.find(l=>l.lv===5).fn(); }
  lot.updateMatrixWorld(true);
}
const BASE=new Set(scene.children);
function people(){ for(const p of [M,A]) if(p) scene.remove(p.obj);
  for(const o of [...scene.children]) if(!BASE.has(o)&&o!==lot&&!o.userData.pairStage) scene.remove(o);   // 上一次留下的道具（書、餅乾、杯子、硬幣）
  M=makeMayor({countdown:false,newYear:false,christmas:false}); A=makeAvery({countdown:false,newYear:false,christmas:false}); scene.add(M.obj,A.obj); resetPairStage(); }
const dur=()=>cur.place==='bench'?cur.sit+1.6:cur.dur;
function face(p,at,f){ p.obj.rotation.set(0,Math.atan2(f[0]-at[0],f[1]-at[1]),0); }
function build(k){
  key=k; cur=ACTS[k]; setLot(cur.place); people(); t=0;
  if(cur.place==='grass'){ ground=0; for(const [p,s] of [[M,cur.m],[A,cur.a]]){ p.obj.position.set(s.at[0],0,s.at[1]); face(p,s.at,s.face); } }
  if(cur.place==='bench'){ seats=benchSeats(); ground=groundAt(seats[0].stand.x,seats[0].stand.z); }
  if(cur.place==='wish'){ const [fx,fz,r,wy]=FOUNT, d=r+.3;
    seats=[-1,1].map(sx=>({at:new THREE.Vector3(fx+sx*.188,0,fz+d),face:new THREE.Vector3(fx,0,fz),coin:new THREE.Vector3(fx+sx*.094,wy,fz+r*.45)}));
    ground=groundAt(seats[0].at.x,seats[0].at.z); }
  step(0); frame();
  document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===k));
  $('#title').textContent=cur.label; $('#info').textContent=cur.kind+'・'+cur.who+'・'+(+dur().toFixed(1))+' 秒';
  $('#seek').max=dur(); location.replace('#'+k);
}
/* 長椅：照 visit.js：坐下、坐穩（sitK>.8）才開始做；時間到站起來，站的時候先往前挪一點 */
function benchPlace(p,i,dt){
  const s=seats[i], o=p.obj; o.rotation.y=Math.atan2(s.face.x-s.at.x,s.face.z-s.at.z);
  const sitting=t<cur.sit, k=p.sitK??0, act=sitting&&k>.8?cur.act:undefined;
  p.anim(dt,{walk:false,ph:t,sit:sitting,act});
  const kk=p.sitK??0; let x=s.at.x, z=s.at.z, kY=kk;
  if(!sitting){ const u=1-kk, dx=s.stand.x-s.at.x, dz=s.stand.z-s.at.z, d=Math.hypot(dx,dz)||1, m=Math.min(.16,d)*Math.min(1,u*2); x+=dx/d*m; z+=dz/d*m; kY=Math.min(1,kk*2); }
  o.position.set(x,ground+(BENCH.seat-(p.sitDrop??.125)-ground)*kY,z);
}
function step(dt){
  t+=dt; const run=t<dur();
  if(cur.place==='grass'){ M.anim(dt,{walk:false,ph:t,act:run&&cur.m.act||undefined}); A.anim(dt,{walk:false,ph:t,act:run&&cur.a.act||undefined}); }
  else if(cur.place==='bench'){ benchPlace(M,0,dt); benchPlace(A,1,dt); }
  else for(const [i,p] of [M,A].entries()){ const s=seats[i]; p.obj.position.set(s.at.x,ground,s.at.z); p.obj.rotation.set(0,Math.atan2(s.face.x-s.at.x,s.face.z-s.at.z),0); p.anim(dt,{walk:false,ph:t,act:run?cur.act:undefined,coin:s.coin}); }
  for(const f of L.anims) f(t,dt);
}
function seek(x){ build(key); const n=Math.round(x*30); for(let i=0;i<n;i++) step(1/30); }
function frame(){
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
$('#reset').onclick=frame; $('#again').onclick=()=>{ build(key); paused=false; $('#play').textContent='暫停'; };
$('#play').onclick=()=>{ if(t>=dur()){ build(key); paused=false; } else paused=!paused; $('#play').textContent=paused?'繼續':'暫停'; };
$('#slow').onclick=()=>$('#slow').classList.toggle('on',slow=!slow);
$('#seek').oninput=e=>{ paused=true; $('#play').textContent='繼續'; seek(+e.target.value); };
build(ACTS[location.hash.slice(1)]?location.hash.slice(1):'singMayor');
const clock=new THREE.Clock();
gl.setAnimationLoop(()=>{ const dt=Math.min(.05,clock.getDelta())*(slow?.35:1); if(!paused&&t<dur()+1) step(dt); else for(const f of L.anims) f(t,0);
  $('#seek').value=Math.min(t,dur()); $('#time').textContent=Math.min(t,dur()).toFixed(1)+' / '+(+dur().toFixed(1))+' s'; ctl.update(); gl.render(scene,cam); });
window.__act={seek,build,step,cam,ctl,ACTS,pause(){ paused=true; },get t(){return t},get M(){return M},get A(){return A}};   // 自動測試用
