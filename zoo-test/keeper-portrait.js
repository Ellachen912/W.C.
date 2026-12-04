import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import * as L from '../city-v1.3/lib.js';
import {spawnKeeper} from './keeper-character.js';

const canvas=document.querySelector('canvas');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'});
renderer.setPixelRatio(Math.min(2,devicePixelRatio));
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.10;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
scene.background=new THREE.Color('#edf3e8');
scene.add(new THREE.HemisphereLight(0xfffaf0,0xb2bd9d,2.6));
const key=new THREE.DirectionalLight(0xffeed7,2.75);
key.position.set(-1.8,3.5,2.5);
key.castShadow=true;
Object.assign(key.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:.1,far:8});
key.shadow.mapSize.set(1024,1024);
key.shadow.normalBias=.006;
scene.add(key);
const fill=new THREE.DirectionalLight(0xe6f5ff,1.25);
fill.position.set(2,1.5,-2);
scene.add(fill);

const stage=new THREE.Group();
scene.add(stage);
const plinth=L.cyl(.53,.55,.043,'#d6e0cf',0,-.043,0,72,stage);
plinth.castShadow=false;
const keeper=spawnKeeper();
stage.add(keeper.obj);
const bench=new THREE.Group();
stage.add(bench);
for(const x of [-.16,.16]){
  L.rbox(.04,.112,.11,'#9d704a',x,0,-.03,.008,bench);
  L.rbox(.028,.199,.026,'#9d704a',x,0,-.105,.006,bench);
}
L.rbox(.40,.03,.148,'#b78a57',0,.11,-.027,.01,bench);
L.rbox(.40,.058,.022,'#b78a57',0,.158,-.102,.008,bench);

const camera=new THREE.OrthographicCamera();
const orbit=new OrbitControls(camera,canvas);
orbit.enablePan=false;
orbit.minZoom=.7;
orbit.maxZoom=2.35;
orbit.maxPolarAngle=1.62;
const view={
  front:[.47,.42,1.52],
  back:[-.49,.48,-1.52],
  side:[1.56,.47,.14],
  hat:[.55,.67,1.26],
};
function angle(name){
  camera.position.set(...view[name]);
  orbit.target.set(0,name==='hat'?.405:.282,0);
  camera.zoom=name==='hat'?1.76:1;
  camera.updateProjectionMatrix();
  orbit.update();
}
function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const base=Math.max(.88,.70*h/w);
  camera.left=-base*w/h/2;camera.right=base*w/h/2;
  camera.top=base/2;camera.bottom=-base/2;
  camera.near=.01;camera.far=12;
  camera.updateProjectionMatrix();
  renderer.setSize(w,h,false);
}
let pose='stand',time=0;
function applyPose(name){
  pose=name;
  for(const button of document.querySelectorAll('[data-pose]')){
    button.setAttribute('aria-pressed',String(button.dataset.pose===name));
  }
}
const labels={stand:'站立',walk:'散步',sit:'坐著休息'};
function render(dt){
  time+=dt;
  keeper.anim(dt,{walk:pose==='walk',ph:time*6.4,sit:pose==='sit',act:pose==='sit'?'sit':null});
  bench.visible=keeper.sitK>.35||pose==='sit';
  renderer.render(scene,camera);
}
for(const button of document.querySelectorAll('[data-pose]')){
  button.onclick=()=>{
    applyPose(button.dataset.pose);
    document.querySelector('#state').textContent=labels[pose];
  };
}
for(const button of document.querySelectorAll('[data-angle]')){
  button.onclick=()=>angle(button.dataset.angle);
}
const clock=new THREE.Clock();
new ResizeObserver(resize).observe(canvas);
angle('front');
resize();
if(new URLSearchParams(location.search).has('capture')){
  window.keeperCapture=(name,viewName)=>{
    applyPose(name);
    angle(viewName);
    for(let i=0;i<26;i++) keeper.anim(.05,{walk:name==='walk',ph:1.25,sit:name==='sit',act:name==='sit'?'sit':null});
    bench.visible=name==='sit';
    renderer.render(scene,camera);
    return {role:keeper.role,sit:keeper.sitK,hat:!!keeper.obj.getObjectByName('飼育員工作帽')};
  };
}else{
  renderer.setAnimationLoop(()=>render(Math.min(.06,clock.getDelta())));
}
document.body.dataset.ready='true';
