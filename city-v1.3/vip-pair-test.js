/* 測試頁：長椅點心、噴泉許願（12-17 家長要看）。
   用遊戲真的建築（市政廳 buildings.js、市長的家 mayor.js）、真的長椅和噴泉、真的市長和 Avery（people_vip.js，動作在 vip_pair.js）。
   坐下、起身照 visit.js 的做法（坐位高度、站起來先往前挪）。站位、坐位、硬幣落點和 visits/stations.js、visits/hall.js、visits/mayor.js 一樣。 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as L from './lib.js';
import { forceFestival } from './festival.js';
forceFestival(null);   // 平常時間（聖誕期間市政廳 Lv2 西邊長椅會換成聖誕樹）
import { BUILDINGS } from './buildings.js?v=harvest1254';
import { MAYOR } from './mayor.js?v=harvest1254';
import { makeMayor, makeAvery } from './people_vip.js?v=harvest1254';

const $=s=>document.querySelector(s), main=$('main');
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(36,1,.05,80), gl=new THREE.WebGLRenderer({antialias:true}), ctl=new OrbitControls(cam,gl.domElement);
main.append(gl.domElement); gl.setPixelRatio(Math.min(2,devicePixelRatio)); ctl.enablePan=true; ctl.maxPolarAngle=1.5; ctl.minDistance=.6; ctl.maxDistance=9;
scene.background=new THREE.Color(0xbfe6f5);
const sun=new THREE.DirectionalLight(0xfff2dc,2.0); sun.position.set(-4,8,5); scene.add(sun,new THREE.HemisphereLight(0xffffff,0xdcd2bf,1.5));
const grass=new THREE.Mesh(new THREE.CircleGeometry(30,48),new THREE.MeshStandardMaterial({color:0xcfe3b0})); grass.rotation.x=-Math.PI/2; grass.position.y=-.01; scene.add(grass);

/* 場景設定 */
const benchSeats=(x,z,yaw)=>{ const fx=Math.sin(yaw), fz=Math.cos(yaw);
  return [-.14,.14].map(o=>{ const at=[x+Math.cos(yaw)*o,z-fx*o]; return {at,face:[at[0]+fx,at[1]+fz],stand:[at[0]+fx*.45,at[1]+fz*.45]}; }); };
const FOUNT={mayor:{2:[0,2.0,.5,.245],3:[0,2.0,.62,.245],4:[0,2.0,.7,.245],5:[0,2.0,.8,.245]},hall:{5:[0,1.72,.68,.262]}};
const SCENES={
  'snack-hall2':{kind:'snack',b:'hall',lv:2,seats:benchSeats(-1.2,1.95,0),seat:.21,label:'長椅點心・市政廳 Lv2'},
  'snack-hall3':{kind:'snack',b:'hall',lv:3,seats:benchSeats(-1.1,1.75,0),seat:.21,label:'長椅點心・市政廳 Lv3'},
  'snack-hall5':{kind:'snack',b:'hall',lv:5,seats:benchSeats(-1.55,2.2,.35),seat:.21,label:'長椅點心・市政廳 Lv5'},
  'snack-mayor5':{kind:'snack',b:'mayor',lv:5,seats:[{at:[-2.27,1.48],face:[-2.27,2.1],stand:[-2.27,2.04]},{at:[-1.93,1.48],face:[-1.93,2.1],stand:[-1.93,2.04]}],seat:.315,label:'長椅點心・市長的家 Lv5 涼亭'},
  'wish-mayor2':{kind:'wish',b:'mayor',lv:2,label:'噴泉許願・市長的家 Lv2'},
  'wish-mayor3':{kind:'wish',b:'mayor',lv:3,label:'噴泉許願・市長的家 Lv3'},
  'wish-mayor4':{kind:'wish',b:'mayor',lv:4,label:'噴泉許願・市長的家 Lv4'},
  'wish-mayor5':{kind:'wish',b:'mayor',lv:5,label:'噴泉許願・市長的家 Lv5'},
  'wish-hall5':{kind:'wish',b:'hall',lv:5,label:'噴泉許願・市政廳 Lv5'},
};
const PAD={hall:'#a9d98a',mayor:'#e9e2d3'};
let lot=null, M=null, A=null, cur=null, t=0, paused=false, slow=false, ground=0, people=[];
const ray=new THREE.Raycaster();
function groundAt(x,z){ ray.set(new THREE.Vector3(x,5,z),new THREE.Vector3(0,-1,0)); const h=ray.intersectObject(lot,true).filter(i=>i.object.isMesh&&i.object.visible&&i.face&&i.face.normal.y>.5); return h.length?h[0].point.y:0; }

async function build(key){
  cur=SCENES[key];
  if(lot) scene.remove(lot); L.anims.length=0;
  lot=new THREE.Group(); scene.add(lot); L.setRoot(lot);
  L.hexPad(PAD[cur.b],.42,.004,-.005);
  const levels=cur.b==='hall'?BUILDINGS.hall.levels:MAYOR.levels;
  levels.find(l=>l.lv===cur.lv).fn();
  for(const p of people) scene.remove(p.obj);
  M=makeMayor({countdown:false,newYear:false,christmas:false}); A=makeAvery({countdown:false,newYear:false,christmas:false});
  people=[M,A]; scene.add(M.obj,A.obj);
  /* 站位 */
  if(cur.kind==='snack'){
    cur.pos=cur.seats.map(s=>({at:new THREE.Vector3(s.at[0],0,s.at[1]),face:new THREE.Vector3(s.face[0],0,s.face[1]),stand:new THREE.Vector3(s.stand[0],0,s.stand[1])}));
    lot.updateMatrixWorld(true); ground=groundAt(cur.pos[0].stand.x,cur.pos[0].stand.z);
  } else {
    const [fx,fz,r,wy]=FOUNT[cur.b][cur.lv], d=r+.3;
    cur.pos=[-1,1].map(sx=>({at:new THREE.Vector3(fx+sx*.188,0,fz+d),face:new THREE.Vector3(fx,0,fz),coin:new THREE.Vector3(fx+sx*.094,wy,fz+r*.45)}));
    lot.updateMatrixWorld(true); ground=groundAt(cur.pos[0].at.x,cur.pos[0].at.z);
  }
  frame(true); seek(0);
  document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===key));
  $('#title').textContent=cur.label;
}
const TOTAL=()=>cur.kind==='snack'?18.5:13;
/* 照 visit.js：sitK 坐下、坐穩（k>.8）才開始吃點心；16 秒後站起來，站的時候先往前挪一點 */
function place(p,i,dt){
  const s=cur.pos[i], o=p.obj;
  o.rotation.y=Math.atan2(s.face.x-s.at.x,s.face.z-s.at.z);
  if(cur.kind==='wish'){ o.position.set(s.at.x,ground,s.at.z); p.anim(dt,{walk:false,ph:t,act:'wish',coin:s.coin}); return; }
  const sitting=t<16.4, k=p.sitK??0;
  const act=sitting&&k>.8?'benchSnack':undefined;
  p.anim(dt,{walk:false,ph:t,sit:sitting,act});
  const kk=p.sitK??0; let x=s.at.x, z=s.at.z, kY=kk;
  if(!sitting){ const u=1-kk, dx=s.stand.x-s.at.x, dz=s.stand.z-s.at.z, d=Math.hypot(dx,dz)||1, m=Math.min(.16,d)*Math.min(1,u*2); x+=dx/d*m; z+=dz/d*m; kY=Math.min(1,kk*2); }
  o.position.set(x,ground+(cur.seat-(p.sitDrop??.125)-ground)*kY,z);
}
function step(dt){ t+=dt; place(M,0,dt); place(A,1,dt); for(const f of L.anims) f(t,dt); }
function seek(x){ const keep=t; t=0; for(const p of people){ p.anim(1/30,{walk:false,ph:0}); } build2(); const n=Math.round(x*30); for(let i=0;i<n;i++) step(1/30); t=Math.max(t,0); }
function build2(){ /* 重播：重新做人（動作的內部時間從 0 開始） */
  for(const p of people) scene.remove(p.obj);
  M=makeMayor({countdown:false,newYear:false,christmas:false}); A=makeAvery({countdown:false,newYear:false,christmas:false}); people=[M,A]; scene.add(M.obj,A.obj); t=0; }
function frame(reset){ const c=cur.kind==='snack'?cur.pos[0].at.clone().lerp(cur.pos[1].at,.5):cur.pos[0].at.clone().lerp(cur.pos[1].at,.5).lerp(cur.pos[0].face,.35);
  const f=cur.kind==='snack'?cur.pos[0].face.clone().sub(cur.pos[0].at).normalize():new THREE.Vector3(1,0,.25).normalize();
  ctl.target.set(c.x,ground+.3,c.z); cam.position.set(c.x+f.x*1.7+(cur.kind==='snack'?.5:0),ground+1.0,c.z+f.z*1.7+(cur.kind==='wish'?1.2:0)); ctl.update(); }
function size(){ const w=main.clientWidth,h=main.clientHeight; gl.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); }
new ResizeObserver(size).observe(main);
const label=()=>{ if(cur.kind==='wish'){ const p=t; return p<.5?'走到噴泉前':p<3?'拿出幸運硬幣':p<5?'把硬幣拋進水池':p<6?'雙手合十':p<9?'閉眼許願':'睜開眼睛，笑一笑'; }
  const a=2.2+Math.max(0,t-.65); return t>16.4?'一起起身':a<2.25?'坐上長凳':a<3.4?'拿起飲料和餅乾':a<5.48?'喝一口':a<7.6?'咬一口':a<9.68?'再喝一口':a<11.8?'再咬一口':a<13.88?'喝最後一口':a<15.95?'吃完餅乾':a<16.56?'相視微笑':'好吃，點點頭'; };
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{ build(b.dataset.s); paused=false; $('#play').textContent='暫停'; });
$('#reset').onclick=()=>frame(true); $('#again').onclick=()=>{ seek(0); paused=false; $('#play').textContent='暫停'; };
$('#play').onclick=()=>{ paused=!paused; $('#play').textContent=paused?'繼續':'暫停'; };
$('#slow').onclick=()=>$('#slow').classList.toggle('on',slow=!slow);
$('#seek').oninput=e=>{ paused=true; $('#play').textContent='繼續'; seek(+e.target.value); };
const first=(location.hash.slice(1)&&SCENES[location.hash.slice(1)])?location.hash.slice(1):'snack-hall2';
await build(first);
const clock=new THREE.Clock();
gl.setAnimationLoop(()=>{ const dt=Math.min(.05,clock.getDelta())*(slow?.35:1); $('#seek').max=TOTAL(); if(!paused&&t<TOTAL()) step(dt); else if(!paused) for(const f of L.anims) f(t,dt);
  $('#seek').value=t; $('#time').textContent=t.toFixed(1)+' / '+TOTAL()+' s'; $('#phase').textContent=label(); ctl.update(); gl.render(scene,cam); });
window.__pt={seek,build,get t(){return t}};
