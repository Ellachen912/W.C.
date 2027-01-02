/* 獨立測試頁（12-18 家長要求）：餵鳥（市長拿 Avery 風格飼料袋、指小鳥、揮手再見）、吹泡泡（市長兩手拍破三顆泡泡）。
   以下照市民廣場測試頁：用遊戲真的市民廣場（s2_plaza.js）、真的市長和 Avery（people_vip.js），
   動作和遊戲裡同一份（vip_v6.js、vip_pair.js、vip_common.js 的 clapWatch）。站位用 visits/stations.js 市民廣場的 A 站點。 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as L from './lib.js';
import { forceFestival } from './festival.js';
forceFestival(null);
/* 測試頁上架用：網頁空間不能放 .glb，所以尖塔模型另外包成 orbit-glb.js（只有測試頁會找這個檔；找不到就照原本下載 .glb） */
{ const f0=window.fetch.bind(window); window.fetch=async(u,o)=>{ if(String(u.url||u).includes('plaza-orbit.glb')){ try{ const m=await import(/* @vite-ignore */ './'+'orbit-glb.js'); const b=Uint8Array.from(atob(m.default),c=>c.charCodeAt(0)); return new Response(b,{status:200}); }catch(e){} } return f0(u,o); }; }
import { PLAZA_LV } from './s2_plaza.js';
import { makeMayor, makeAvery } from './people_vip.js?v=astro0102v';
import { PAIR_DUR, pairStart, resetPairStage } from './vip_pair.js?v=astro0102v';

const $=s=>document.querySelector(s), main=$('main');
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(36,1,.05,80), gl=new THREE.WebGLRenderer({antialias:true}), ctl=new OrbitControls(cam,gl.domElement);
main.append(gl.domElement); gl.setPixelRatio(Math.min(2,devicePixelRatio)); ctl.maxPolarAngle=1.5; ctl.minDistance=.6; ctl.maxDistance=12;
scene.background=new THREE.Color(0xbfe6f5);
const sun=new THREE.DirectionalLight(0xfff2dc,2.0); sun.position.set(-4,8,5); scene.add(sun,new THREE.HemisphereLight(0xffffff,0xdcd2bf,1.5));
const grass=new THREE.Mesh(new THREE.CircleGeometry(30,48),new THREE.MeshStandardMaterial({color:0xcfe3b0})); grass.rotation.x=-Math.PI/2; grass.position.y=-.01; scene.add(grass);
const lot=new THREE.Group(); scene.add(lot); L.setRoot(lot); L.hexPad('#a9d98a',.42,.004,-.005); PLAZA_LV[0][2]();

const CENTER=new THREE.Vector3(0,0,0), RIM=new THREE.Vector3(2.2,0,0);   // 跟 visits/stations.js 一樣：廣場中心、繞圈半徑 2.2
const ST={A:[-.8,2.2]}, D=.45, C=[ST.A[0]+D/2,ST.A[1]];
/* 每個動作：市長、Avery 的動作和站位 */
const v6=(m,a,mf,af)=>({m:{at:[ST.A[0],ST.A[1]],act:m,face:mf},a:{at:[ST.A[0]+D,ST.A[1]],act:a,face:af},dur:12});
const pair=act=>{ const s=pairStart(act), pt=q=>[C[0]+q[0],C[1]+q[1]], f=q=>[pt(q)[0]+Math.sin(q[2]),pt(q)[1]+Math.cos(q[2])];
  return {m:{at:pt(s.m),act,face:f(s.m)},a:{at:pt(s.a),act,face:f(s.a)},dur:PAIR_DUR[act]}; };
const ACTS={
  feed:{label:'餵鳥',kind:'市長拿飼料袋',...v6('feedHelp','feedBird',[ST.A[0]+D,ST.A[1]],[ST.A[0]+D,ST.A[1]+1])},
  bubbles:{label:'吹泡泡',kind:'市長拍泡泡',...pair('bubbles')},
};
let M=null, A=null, cur=null, key='paint', t=0, paused=false, slow=false;
function people(){ for(const p of [M,A]) if(p) scene.remove(p.obj);
  M=makeMayor({countdown:false,newYear:false,christmas:false}); A=makeAvery({countdown:false,newYear:false,christmas:false}); scene.add(M.obj,A.obj); resetPairStage(); }
const FLOOR=.074;   // 遊戲裡市長、Avery 在廣場上的高度（廣場地磚面 .064，遊戲實測人物 .074）
function place(p,s){ p.obj.position.set(s.at[0],FLOOR,s.at[1]); p.obj.rotation.set(0,Math.atan2(s.face[0]-s.at[0],s.face[1]-s.at[1]),0); }
function build(k){ key=k; cur=ACTS[k]; people(); place(M,cur.m); place(A,cur.a); M.anim(1/30,{walk:false,ph:0}); A.anim(1/30,{walk:false,ph:0}); t=0; frame();
  document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===k)); $('#title').textContent=cur.label+'（'+cur.kind+'）'; $('#seek').max=cur.dur; }
function step(dt){ t+=dt; const run=t<cur.dur;
  M.anim(dt,{walk:false,ph:t,act:run?cur.m.act:undefined,center:CENTER,rim:RIM}); A.anim(dt,{walk:false,ph:t,act:run?cur.a.act:undefined,center:CENTER,rim:RIM});
  for(const f of L.anims) f(t,dt); }
function seek(x){ build(key); const n=Math.round(x*30); for(let i=0;i<n;i++) step(1/30); }
function frame(){ if(key==='feed'){ ctl.target.set(-.57,.32,2.3); cam.position.set(-.45,.5,4.1); ctl.update(); return; } if(key==='bubbles'){ ctl.target.set(-.62,.28,2.3); cam.position.set(-.55,.48,4.25); ctl.update(); return; } if(cur.wide){ ctl.target.set(0,.4,0); cam.position.set(.6,6.6,5.4); ctl.update(); return; } const c=new THREE.Vector3((cur.m.at[0]+cur.a.at[0])/2,.3,(cur.m.at[1]+cur.a.at[1])/2); ctl.target.copy(c); cam.position.set(c.x+.35,1.1,c.z+1.9); ctl.update(); }
function size(){ const w=main.clientWidth,h=main.clientHeight; gl.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); }
new ResizeObserver(size).observe(main);
const nav=$('#acts'); for(const [k,a] of Object.entries(ACTS)){ const b=document.createElement('button'); b.dataset.s=k; b.innerHTML=a.label+'<small>'+a.kind+'</small>'; b.onclick=()=>{ build(k); paused=false; $('#play').textContent='暫停'; }; nav.append(b); }
$('#reset').onclick=frame; $('#again').onclick=()=>{ build(key); paused=false; $('#play').textContent='暫停'; };
$('#play').onclick=()=>{ paused=!paused; $('#play').textContent=paused?'繼續':'暫停'; };
$('#slow').onclick=()=>$('#slow').classList.toggle('on',slow=!slow);
$('#seek').oninput=e=>{ paused=true; $('#play').textContent='繼續'; seek(+e.target.value); };
build('feed');
const clock=new THREE.Clock();
gl.setAnimationLoop(()=>{ const dt=Math.min(.05,clock.getDelta())*(slow?.35:1); if(!paused&&t<cur.dur+1.5) step(dt); $('#seek').value=Math.min(t,cur.dur); $('#time').textContent=Math.min(t,cur.dur).toFixed(1)+' / '+cur.dur+' s'; ctl.update(); gl.render(scene,cam); });
window.__pl={seek,build,cam,ctl,get t(){return t},get M(){return M},get A(){return A},
  follow(yaw,dist=1.5,h=.9){ const m=M.obj.children[0].getWorldPosition(new THREE.Vector3()), a=A.obj.children[0].getWorldPosition(new THREE.Vector3()), c=m.clone().add(a).multiplyScalar(.5);
    if(yaw==='front'){ const sx=a.x-m.x, sz=a.z-m.z; yaw=Math.atan2(-sz,sx)+.5; }
    ctl.target.set(c.x,.3,c.z); cam.position.set(c.x+dist*Math.sin(yaw),h,c.z+dist*Math.cos(yaw)); ctl.update(); }};   // 測試用：鏡頭跟著兩人
