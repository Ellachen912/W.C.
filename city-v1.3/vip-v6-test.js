/* V6 四個動作的測試頁（遊戲版）：用遊戲真正的市長、Avery（people_vip.js）和接進遊戲的動作（vip_v6.js、vip_common.js 的 clapWatch），
   不是 V6 測試頁的角色模組。一個動作 12 秒；另一個人站著拍手、看向做動作的人。 */
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { makeMayor, makeAvery } from './people_vip.js?v=harvest1262';
const $=s=>document.querySelector(s), main=$('main');
const scene=new T.Scene(), cam=new T.PerspectiveCamera(32,1,.05,60), gl=new T.WebGLRenderer({antialias:true}), ctl=new OrbitControls(cam,gl.domElement);
main.append(gl.domElement); gl.setPixelRatio(Math.min(2,devicePixelRatio)); ctl.enablePan=false; ctl.maxPolarAngle=1.54; ctl.minDistance=.5; ctl.maxDistance=6;
const light=new T.DirectionalLight(0xfff0d5,2.1); light.position.set(-3,6,4); scene.add(light,new T.HemisphereLight(0xfffbfe,0xffebd3,1.65));
scene.background=new T.Color(0xb9e6ee); scene.fog=new T.FogExp2(0xcdebea,.07);
const ground=new T.Mesh(new T.CircleGeometry(25,48),new T.MeshStandardMaterial({color:0xb6d88c})); ground.rotation.x=-Math.PI/2; scene.add(ground);

const q=new URLSearchParams(location.search);
let scn=q.get('s')||'feed', outfit=q.get('o')||'day', zoom=q.get('z')||'1';
let M=null, A=null, t=0, paused=false, slow=false, tIn=0;
const cfg={day:{countdown:false,newYear:false,christmas:false},xmas:{countdown:false,newYear:false,christmas:true}};
function build(){
  for(const p of [M,A]) if(p) scene.remove(p.obj);
  const o=cfg[outfit]; M=makeMayor(o); A=makeAvery(o);
  const g=zoom==='game'?[.56,.45]:[1,1]; M.obj.scale.setScalar(g[0]); A.obj.scale.setScalar(g[1]);
  scene.add(M.obj,A.obj); layout(); frame(); seek(0);
}
/* 站位：市長在左、Avery 在右，各自面向前方；站著拍手的那個人用 faceTo 轉向做動作的人（遊戲裡是路線檔的 face） */
function layout(){
  const gap=zoom==='game'?.3:.9;   // 遊戲裡兩人站位差約 .3 格、人高約 .3 格，所以兩人差約一個人高
  M.obj.position.set(-gap/2,0,0); A.obj.position.set(gap/2,0,0);
  const face=(a,b)=>{ a.obj.rotation.y=Math.atan2(b.obj.position.x-a.obj.position.x,b.obj.position.z-a.obj.position.z); };
  M.obj.rotation.y=A.obj.rotation.y=0;
  if(scn==='feed') face(M,A); if(scn==='bat') face(A,M);
}
const acts=()=>scn==='feed'?{m:'clapWatch',a:'feedBird'}:scn==='bat'?{m:'batSwing',a:'clapWatch'}:{m:'hula',a:'hula'};
const step=dt=>{ const s=acts(); M.anim(dt,{walk:false,ph:0,act:s.m}); A.anim(dt,{walk:false,ph:0,act:s.a}); };
function seek(x){ M.anim(1/60,{walk:false,ph:0}); A.anim(1/60,{walk:false,ph:0}); t=0; const n=Math.round(x*60); for(let i=0;i<n;i++){ step(1/60); t+=1/60; } t=x; }
function frame(){ const g=zoom==='game', y=g?.16:.52, d=(g?1.5:2.5)*(scn==='bat'?1.15:1);
  ctl.target.set(0,y,0); cam.position.set(-.25*d,y+.22*d,d); ctl.update(); }
function size(){ const w=main.clientWidth,h=main.clientHeight; gl.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); }
new ResizeObserver(size).observe(main);
const label=()=>{ const p=t; if(scn==='feed') return p<1?'Avery 伸手':p<2.15?'準備小米':p<4.3?'小鳥飛來':p<8.25?'啄食小米':p<10?'小鳥飛走':'收手';
  if(scn==='bat') return p<1.22?'伸手空抓':p<2.1?'變出球棒':p<4?'握棒站穩':p<5.2?'蓄力跨步':p<5.94?'轉髖揮棒':p<7.15?'順勢收棒':p<9.5?'回到預備姿勢':'收棒放鬆';
  return p<.53?'屈膝準備':p<1.47?'跳起換舞衣':p<9.18?'踏拍擺臀・抬手迎風':p<10.08?'收勢':p<11.05?'跳起換回日常服':'完成'; };
function pick(sel,attr,val,on){ document.querySelectorAll(sel).forEach(b=>b.classList.toggle('on',b.dataset[attr]===val)); on(); }
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>pick('[data-s]','s',scn=b.dataset.s,()=>{ layout(); frame(); seek(0); paused=false; $('#play').textContent='暫停'; }));
document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>pick('[data-o]','o',outfit=b.dataset.o,()=>{ build(); paused=false; $('#play').textContent='暫停'; }));
document.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>pick('[data-z]','z',zoom=b.dataset.z,()=>{ build(); paused=false; $('#play').textContent='暫停'; }));
$('#reset').onclick=frame; $('#again').onclick=()=>{ seek(0); paused=false; $('#play').textContent='暫停'; };
$('#play').onclick=()=>{ paused=!paused; $('#play').textContent=paused?'繼續':'暫停'; };
$('#slow').onclick=()=>$('#slow').classList.toggle('on',slow=!slow);
$('#seek').oninput=e=>{ paused=true; $('#play').textContent='繼續'; seek(+e.target.value); };
document.querySelectorAll('[data-s],[data-o],[data-z]').forEach(b=>{ const k=Object.keys(b.dataset)[0]; b.classList.toggle('on',(k==='s'?scn:k==='o'?outfit:zoom)===b.dataset[k]); });
build();
const clock=new T.Clock();
gl.setAnimationLoop(()=>{ const dt=Math.min(.07,clock.getDelta())*(slow?.35:1); if(!paused&&t<12){ step(dt); t=Math.min(12,t+dt); }
  $('#seek').value=t; $('#time').textContent=t.toFixed(1)+' / 12 s'; $('#phase').textContent=label(); gl.render(scene,cam); });
window.__v6={seek,get t(){return t},set:(s,o,z)=>{ scn=s; outfit=o||outfit; zoom=z||zoom; build(); }};
