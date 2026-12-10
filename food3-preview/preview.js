import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { HOTPOT_LV } from '../city-v1.3/s2_hotpot.js?v=n1210';
import { DONUT_LV } from '../city-v1.3/s2_donut.js?v=n1210';
import * as L from '../city-v1.3/lib.js';
import { backHedge } from '../city-v1.3/half-lot-hedge.js';
import { bakeLot } from '../city-v1.3/perf.js?v=n1210';
const SHOPS={hotpot:[HOTPOT_LV,'火鍋店','暖白灰泥牆・栗紅木格窗・屋頂鴛鴦鍋冒熱氣'],donut:[DONUT_LV,'甜甜圈店','淡天藍牆・巧克力棕門窗・屋頂大甜甜圈']};
const canvas=document.querySelector('canvas'), scene=new THREE.Scene(); scene.background=new THREE.Color('#ece7e3');
scene.add(new THREE.HemisphereLight('#fffcf6','#c7b8ad',2.1));
const key=new THREE.DirectionalLight('#fff2db',2.2); key.position.set(-4,7,5); key.castShadow=true; Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5}); key.shadow.mapSize.set(1024,1024); key.shadow.normalBias=.02; scene.add(key);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.toneMapping=THREE.ACESFilmicToneMapping;
let root=null, time=0;
function build(id){ if(root) scene.remove(root); L.puffs.length=0; L.anims.length=0; root=new THREE.Group(); scene.add(root); L.setRoot(root);
  try{ SHOPS[id][0][0][2](); backHedge(); }finally{ L.setRoot(null); }
  const r=bakeLot(root,{anims:L.anims,known:L.puffs.map(p=>p.m)}); let tri=0; root.traverse(n=>{ if(n.isMesh) tri+=(n.geometry.index?.count??n.geometry.attributes.position.count)/3; });
  L.animPuffs(time); for(const f of L.anims) f(time,0);
  document.getElementById('t').textContent=SHOPS[id][1]; document.getElementById('d').textContent=SHOPS[id][2];
  document.body.dataset.triangles=String(Math.round(tri)); document.body.dataset.shop=id;
  const box=new THREE.Box3().setFromObject(root); document.body.dataset.box=JSON.stringify([box.min.toArray().map(v=>+v.toFixed(2)),box.max.toArray().map(v=>+v.toFixed(2))]);
  for(const b of document.querySelectorAll('[data-shop]')) b.classList.toggle('on',b.dataset.shop===id); }
const camera=new THREE.OrthographicCamera(), orbit=new OrbitControls(camera,canvas); orbit.minZoom=.7; orbit.maxZoom=3.4; orbit.maxPolarAngle=Math.PI*.49;
const views={front:[[0,2.6,9],1],angle:[[4.3,5.2,9],1],close:[[2.1,2.7,7],1.5],rear:[[3.4,3.7,-8],1.1]};
function show(v){ const [e,z]=views[v]; camera.position.set(...e); orbit.target.set(0,1.2,0); camera.zoom=z; camera.updateProjectionMatrix(); orbit.update(); }
function resize(){ const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight), width=Math.max(8.55,5.3*w/h), height=width*h/w;
  Object.assign(camera,{left:-width/2,right:width/2,top:height/2,bottom:-height/2,near:.01,far:50}); camera.updateProjectionMatrix(); renderer.setSize(w,h,false); }
new ResizeObserver(resize).observe(canvas);
for(const b of document.querySelectorAll('[data-view]')) b.onclick=()=>show(b.dataset.view);
for(const b of document.querySelectorAll('[data-shop]')) b.onclick=()=>build(b.dataset.shop);
window.__show=show; window.__build=build;
build(new URLSearchParams(location.search).get('shop')||'hotpot'); show('angle'); resize();
const motion=document.getElementById('motion'), clock=new THREE.Clock();
let paused=false;
motion.onclick=()=>{
  paused=!paused;
  motion.setAttribute('aria-pressed',String(paused));
  motion.textContent=paused?'播放動畫':'暫停動畫';
};
renderer.setAnimationLoop(()=>{
  const dt=clock.getDelta();
  if(!paused) time+=dt;
  L.animPuffs(time);
  for(const f of L.anims) f(time,0);
  renderer.render(scene,camera);
});
document.body.dataset.ready='true';
