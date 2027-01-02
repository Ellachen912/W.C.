/* 測試頁：市政廳的動作（家長 12-18 09:58 定）。用遊戲真的市政廳（buildings.js 的 Lv1～5）、真的市長和 Avery（people_vip.js）。
   一般：撿花送市長、木星旅行（站點 A／B 和 visits/stations.js 一樣）；特殊：噴泉許願（只有 Lv5 大噴泉，站位、硬幣落點和 stations.js 一樣）。
   地上的藍圈＝市長站的位置、粉紅圈＝Avery 站的位置。 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as L from './lib.js';
import { forceFestival } from './festival.js';
forceFestival(null);
import { BUILDINGS } from './buildings.js?v=astro0102e';
import { makeMayor, makeAvery } from './people_vip.js?v=astro0102e';
import { PAIR_DUR, BENCH_SNACK_SEC, pairStart, resetPairStage } from './vip_pair.js?v=astro0102e';
import { SEAT_SIT, seatPoint, climbXZ, climbY, seatHands } from './vip_seat.js';

const $=s=>document.querySelector(s), main=$('main');
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(36,1,.05,80), gl=new THREE.WebGLRenderer({antialias:true}), ctl=new OrbitControls(cam,gl.domElement);
main.append(gl.domElement); gl.setPixelRatio(Math.min(2,devicePixelRatio)); ctl.maxPolarAngle=1.5; ctl.minDistance=.6; ctl.maxDistance=12;
scene.background=new THREE.Color(0xbfe6f5);
const sun=new THREE.DirectionalLight(0xfff2dc,2.0); sun.position.set(-4,8,5); scene.add(sun,new THREE.HemisphereLight(0xffffff,0xdcd2bf,1.5));
const grass=new THREE.Mesh(new THREE.CircleGeometry(30,48),new THREE.MeshStandardMaterial({color:0xcfe3b0})); grass.rotation.x=-Math.PI/2; grass.position.y=-.01; scene.add(grass);
let base=null;   // 測試頁換動作時把上一次留下的道具（杯子、餅乾、硬幣）清掉

/* 和 visits/stations.js 一樣 */
const D=.45;
const ST={1:{A:[-1.35,2.35],B:[1.15,1.15]},2:{A:[-1.4,2.6],B:[1.2,.85]},3:{A:[-1.35,2.45],B:[1.15,1.3]},4:{A:[-1.62,1.65],B:[1.17,1.65]},5:{A:[-.95,2.98],B:[.95,2.85]}};
const FOUNT={4:[0,1.8,.42,.215],5:[0,1.72,.68,.262]};
const ACTS={flower:{label:'撿花送市長',kind:'一般・1.5 倍'},jupiter:{label:'木星旅行',kind:'一般・1.5 倍'},wish:{label:'噴泉許願',kind:'特殊・Lv4、5・1.25 倍'},
  sit:{label:'坐長椅',kind:'長椅組・Lv2、3、5'},snack:{label:'長凳點心',kind:'長椅組・Lv2、3、5・1.25 倍'}};
/* 長椅組（和 visits/hall.js 的 benchVisit 一樣：西邊長椅、兩個坐位、坐位高 .21、站起來先往前挪） */
const BENCH={2:[-1.2,1.95,0],3:[-1.1,1.75,0],5:[-1.55,2.2,.35]};
const benchSeats=(x,z,yaw)=>{ const fx=Math.sin(yaw), fz=Math.cos(yaw); return [-.14,.14].map(o=>{ const at=[x+Math.cos(yaw)*o,z-fx*o]; return {at,face:[at[0]+fx,at[1]+fz],stand:[at[0]+fx*.45,at[1]+fz*.45]}; }); };
const isBench=()=>key==='sit'||key==='snack';
const BENCH_ONLY=!!window.BENCH_ONLY;   // 只放長椅組（原本給動作庫「爬上長椅坐下」頁用；動作庫 12-19 已刪）
const TURN=.7;   // 先走到椅子前面、轉身背對椅子（和 visit.js 一樣），再坐
const SIT_END=()=>TURN+(key==='sit'?10:BENCH_SNACK_SEC-.3);   // 坐長椅 10 秒（路線檔 sec）；長凳點心坐好後照遊戲速度吃完才起身
let lot=null, M=null, A=null, lv=5, sta='A', key='flower', cur=null, t=0, paused=false, slow=false, marks=null;
const ray=new THREE.Raycaster();
function groundAt(x,z){ lot.updateMatrixWorld(true); ray.set(new THREE.Vector3(x,5,z),new THREE.Vector3(0,-1,0)); const h=ray.intersectObject(lot,true).filter(i=>i.object.isMesh&&i.object.visible&&i.face&&i.face.normal.y>.5&&i.point.y<.2); return h.length?h[0].point.y:0; }
function buildLot(){ if(!base) base=new Set(scene.children); for(const c of [...scene.children]) if(!base.has(c)) scene.remove(c); if(lot) scene.remove(lot); L.anims.length=0; lot=new THREE.Group(); scene.add(lot); L.setRoot(lot); L.hexPad('#a9d98a',.42,.004,-.005); BUILDINGS.hall.levels.find(l=>l.lv===lv).fn(); }
function plan(){
  if(isBench()) return {dur:SIT_END()+1.2,per:benchSeats(...BENCH[lv])};
  if(key==='wish'){ const [fx,fz,r,wy]=FOUNT[lv], d=r+.3; return {dur:PAIR_DUR.wish,per:[-1,1].map(sx=>({at:[fx+sx*.188,fz+d],face:[fx,fz],coin:new THREE.Vector3(fx+sx*.094,wy,fz+r*.45)}))}; }
  const m=ST[lv][sta], C=[m[0]+D/2,m[1]], s=pairStart(key), pt=q=>[C[0]+q[0],C[1]+q[1]], f=q=>[pt(q)[0]+Math.sin(q[2]),pt(q)[1]+Math.cos(q[2])];
  return {dur:PAIR_DUR[key],per:[s.m,s.a].map(q=>({at:pt(q),face:f(q)}))};
}
function showMarks(){ if(marks) scene.remove(marks); marks=new THREE.Group(); scene.add(marks);
  for(const [n,m] of Object.entries(ST[lv])) for(const [i,x] of [[0,m[0]],[1,m[0]+D]]){ const g=new THREE.Mesh(new THREE.RingGeometry(.05,.068,28),new THREE.MeshBasicMaterial({color:i?0xff5d8f:0x2f7de1,transparent:true,opacity:n===sta&&key!=='wish'?.95:.4,side:2})); g.rotation.x=-Math.PI/2; g.position.set(x,groundAt(x,m[1])+.006,m[1]); marks.add(g); } }
function build(){
  if(key==='wish'&&!FOUNT[lv]) lv=5;
  if(isBench()&&!BENCH[lv]) lv=5;
  buildLot(); cur=plan(); showMarks();
  for(const p of [M,A]) if(p) scene.remove(p.obj);
  M=makeMayor({countdown:false,newYear:false,christmas:false}); A=makeAvery({countdown:false,newYear:false,christmas:false}); scene.add(M.obj,A.obj); resetPairStage();
  cur.ground=groundAt(cur.per[0].at[0]+(isBench()?.3:0),cur.per[0].at[1]+(isBench()?.3:0));
  [M,A].forEach((p,i)=>{ const s=cur.per[i]; p.obj.position.set(s.at[0],groundAt(s.at[0],s.at[1]),s.at[1]); p.obj.rotation.y=Math.atan2(s.face[0]-s.at[0],s.face[1]-s.at[1]); p.anim(1/30,{walk:false,ph:0}); });
  t=0; frame(); $('#seek').max=cur.dur;
  document.querySelectorAll('[data-a]').forEach(b=>b.classList.toggle('on',b.dataset.a===key));
  document.querySelectorAll('[data-l]').forEach(b=>{ b.classList.toggle('on',+b.dataset.l===lv); b.disabled=(key==='wish'&&!FOUNT[+b.dataset.l])||(isBench()&&!BENCH[+b.dataset.l]); });
  document.querySelectorAll('[data-s]').forEach(b=>{ b.classList.toggle('on',b.dataset.s===sta); b.disabled=key==='wish'||isBench(); });
  $('#title').textContent='市政廳 Lv'+lv+'・'+ACTS[key].label+(key==='wish'||isBench()?'':'（站點 '+sta+'）');
}
function step(dt){ t+=dt; const run=t<cur.dur;
  if(isBench()){ const sitting=t>TURN&&t<SIT_END();
    [M,A].forEach((p,i)=>{ const s=cur.per[i], o=p.obj, k0=p.sitK??0;
      const fx=s.face[0]-s.at[0], fz=s.face[1]-s.at[1], fl=Math.hypot(fx,fz)||1, c={x:s.at[0],z:s.at[1]}, f={x:fx/fl,z:fz/fl}, yaw=Math.atan2(fx,fz), S=seatPoint(c,f,SEAT_SIT);
      o.rotation.y=yaw+Math.PI*(1-THREE.MathUtils.smoothstep(t,0,TURN));
      const act=key==='snack'&&sitting&&k0>.8?'benchSnack':undefined, drop=p.sitDrop??.125;
      p.anim(dt,{walk:false,ph:t,sit:sitting,act,climb:t<SIT_END(),mountHands:t<SIT_END()&&i===0?seatHands(c,f,.21,false,THREE.Vector3):null});   // 和 visit.js 一樣（vip_seat.js）
      const kk=p.sitK??0, m=p.mountK??kk;
      if(t<SIT_END()){ const q=climbXZ(c,f,m); o.position.set(q.x,climbY(cur.ground,.21-drop,m),q.z); return; }
      const u=1-kk, dx=s.stand[0]-S.x, dz=s.stand[1]-S.z, d=Math.hypot(dx,dz)||1, mm=Math.min(.16,d)*Math.min(1,u*2);
      o.position.set(S.x+dx/d*mm,cur.ground+(.21-drop-cur.ground)*Math.min(1,kk*2),S.z+dz/d*mm); });
    for(const f of L.anims) f(t,dt); return; }
  [M,A].forEach((p,i)=>p.anim(dt,{walk:false,ph:t,act:run?key:undefined,coin:cur.per[i].coin}));
  for(const f of L.anims) f(t,dt); }
function seek(x){ build(); const n=Math.round(x*30); for(let i=0;i<n;i++) step(1/30); }
function frame(){ const a=cur.per[0].at, b=cur.per[1].at, c=new THREE.Vector3((a[0]+b[0])/2,.3,(a[1]+b[1])/2);
  ctl.target.copy(c); if(isBench()){ const yw=BENCH[lv][2]; ctl.target.set(c.x,.28,c.z); cam.position.set(c.x+Math.sin(yw)*1.25+.35,.72,c.z+Math.cos(yw)*1.25); ctl.update(); return; }   /* 從長椅正前方看 */ if(key==='wish') cam.position.set(c.x+1.1,.95,c.z+1.5); else cam.position.set(c.x+.3,1.05,c.z+1.9); ctl.update(); }
function size(){ const w=main.clientWidth,h=main.clientHeight; gl.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); }
new ResizeObserver(size).observe(main);
const mk=(box,attr,items)=>{ for(const [v,txt] of items){ const b=document.createElement('button'); b.dataset[attr]=v; b.innerHTML=txt; b.onclick=()=>{ if(attr==='a') key=v; if(attr==='l') lv=+v; if(attr==='s') sta=v; build(); paused=false; $('#play').textContent='暫停'; }; $(box).append(b); } };
if(BENCH_ONLY){ key='sit'; lv=2; for(const k of Object.keys(ACTS)) if(!['sit','snack'].includes(k)) delete ACTS[k]; $('#sts').style.display='none'; }
mk('#acts','a',Object.entries(ACTS).map(([k,a])=>[k,a.label+'<small>'+a.kind+'</small>']));
mk('#lvs','l',[1,2,3,4,5].map(n=>[n,'Lv'+n]));
mk('#sts','s',[['A','站點 A'],['B','站點 B']]);
$('#reset').onclick=frame; $('#again').onclick=()=>{ build(); paused=false; $('#play').textContent='暫停'; };
$('#play').onclick=()=>{ paused=!paused; $('#play').textContent=paused?'繼續':'暫停'; };
$('#slow').onclick=()=>$('#slow').classList.toggle('on',slow=!slow);
$('#seek').oninput=e=>{ paused=true; $('#play').textContent='繼續'; seek(+e.target.value); };
build();
const clock=new THREE.Clock();
let fps=0, fpsN=0, fpsT=0, speed=1;   // speed：家長比較快慢用（1、1.25、1.5、2 倍）
for(const v of [1,1.25,1.5,2]){ const b=document.createElement('button'); b.textContent=v+' 倍'; b.dataset.sp=v; b.onclick=()=>{ speed=v; document.querySelectorAll('[data-sp]').forEach(x=>x.classList.toggle('on',+x.dataset.sp===v)); }; $('#sps').append(b); }
document.querySelector('[data-sp="1"]').classList.add('on');
gl.setAnimationLoop(()=>{ const raw=clock.getDelta(); fpsN++; fpsT+=raw; if(fpsT>1){ fps=Math.round(fpsN/fpsT); fpsN=0; fpsT=0; }
  /* 12-18 家長覺得動作很慢 → 測試頁照真實時間播（原本每格最多算 0.05 秒，手機一秒畫不到 20 格時，動作會被拉長）；一格超過 0.1 秒才分兩步算 */
  let dt=raw*(slow?.35:1)*speed; if(!paused&&t<cur.dur+1.5){ while(dt>.1){ step(.05); dt-=.05; } step(dt); } else for(const f of L.anims) f(t,dt);
  $('#seek').value=Math.min(t,cur.dur); $('#time').textContent=Math.min(t,cur.dur).toFixed(1)+' / '+cur.dur.toFixed(1)+' s　每秒 '+fps+' 格'; ctl.update(); gl.render(scene,cam); });
window.__ht={seek,build,cam,ctl,get M(){return M},get A(){return A},set(k,l,s){ key=k; lv=l; sta=s; build(); },get t(){return t}};
