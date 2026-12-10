import { buildZoo, zooHalfDistance as center } from './site.js?v=1';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { bakeLot } from '../city-v1.3/perf.js?v=n1210';
import {buildRain} from './habitat-layout.js';

const canvas=document.querySelector('canvas');
const status=document.querySelector('#status');
const scene=new THREE.Scene();
const clearSky=new THREE.Color('#e1ede5'), rainSky=new THREE.Color('#a2bbc7');
scene.background=clearSky.clone();
const rainEffect=buildRain(scene,center);
scene.add(new THREE.HemisphereLight(0xdff4ff,0x8fb070,1.5));
const sun=new THREE.DirectionalLight(0xfff1d6,2.6);
sun.position.set(-8,13,8);
sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-12,right:12,top:9,bottom:-9,near:1,far:38});
sun.shadow.normalBias=.025;
scene.add(sun);

const site=new THREE.Group();
scene.add(site);
const zoo=buildZoo(site,center,{showRoutes:true,animalAssets:window.zooAnimalAssets});
const routeButton=document.querySelector('#routes');
const routeNote=document.querySelector('#route-note');
routeButton.onclick=()=>{
  zoo.routes.visible=!zoo.routes.visible;
  routeButton.setAttribute('aria-pressed',String(zoo.routes.visible));
  routeNote.hidden=!zoo.routes.visible;
};
bakeLot(site);

let renderer;
try{
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'low-power'});
}catch(error){
  status.textContent='這個瀏覽器無法顯示 3D。請用「複製網址」換一個瀏覽器開啟。';
  throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
const camera=new THREE.OrthographicCamera();
const orbit=new OrbitControls(camera,canvas);
orbit.minZoom=.65;
orbit.maxZoom=4.4;
orbit.maxPolarAngle=Math.PI*.49;
const views={
  all:{eye:[4.2,10,17],target:[0,.30,0],zoom:1},
  creek:{eye:[-center+.55,3.45,7.15],target:[-center-.18,.42,.30],zoom:2.55},
  keeper:{eye:[-3.7,5.8,-.26],target:[-4.35,.30,1.38],zoom:2.12},
  shelter:{eye:[3.3,4.15,9.0],target:[.02,1.12,-1.02],zoom:2.65},
  west:{eye:[-5.2,3.85,5.0],target:[-2.81,.51,.69],zoom:2.95},
  birdMeal:{eye:[8.3,1.66,3.0],target:[4.62,.53,1.72],zoom:4.3},
  east:{eye:[5.8,3.7,6.0],target:[3.64,.55,.95],zoom:2.95},
  deer:{eye:[center+.98,2.67,4.18],target:[center+1.22,.99,-.50],zoom:3.25},
  giraffe:{eye:[4.7,2.15,5.1],target:[1.6,.92,.11],zoom:4.25},
  forest:{eye:[center-.8,2.35,5.1],target:[2.35,.71,-.46],zoom:2.35},
};
let followingKeeper=false;
const followPoint=new THREE.Vector3();
function go(view){
  followingKeeper=false;
  const {eye,target,zoom}=views[view];
  camera.position.set(...eye);
  camera.zoom=zoom;
  orbit.target.set(...target);
  camera.updateProjectionMatrix();
  orbit.update();
}
function resize(){
  const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);
  const width=Math.max(17.8,10*w/h),height=width*h/w;
  Object.assign(camera,{left:-width/2,right:width/2,top:height/2,bottom:-height/2,near:.01,far:80});
  camera.updateProjectionMatrix();
  renderer.setSize(w,h,false);
}
for(const button of document.querySelectorAll('[data-view]')) button.onclick=()=>go(button.dataset.view);
new ResizeObserver(resize).observe(canvas);
go('all');
resize();
renderer.shadowMap.needsUpdate=true;
const motionToggle=document.querySelector('#motion');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let playing=!reducedMotion.matches;
let time=0,keeperTime=0,raining=false,stormMix=0;
const weatherButton=document.querySelector('#weather');
const mealButton=document.querySelector('#meal');
const mealChoice=document.querySelector('#meal-choice');
let followMeal=null;
function changeWeather(on){
  raining=on;
  zoo.care.settleWeather(on);
  weatherButton.textContent=on?'切換晴天':'模擬下雨';
  weatherButton.setAttribute('aria-pressed',String(on));
  if(on) go('shelter');
  playing=true;
  syncMotion();
}
weatherButton.onclick=()=>changeWeather(!raining);
mealButton.onclick=()=>{
  if(mealChoice.value){
    const [id,kind]=mealChoice.value.split(':');
    zoo.care.requestMeal(Number(id),kind);
    followMeal={id:Number(id),kind};
  }else{
    zoo.care.feed();
    const meal=zoo.care.activeFeeding;
    if(meal) go(meal.zone);
  }
  if(raining) status.textContent='已排入，等雨停後開始吃喝';
  playing=true;
  syncMotion();
};
const capture=new URLSearchParams(location.search).has('capture');
if(capture) playing=false;
document.querySelector('#care-start').onclick=()=>{
  go('keeper');
  followingKeeper=true;
  followPoint.copy(zoo.keeper.actor.position).add(new THREE.Vector3(0,.24,.05));
  camera.position.copy(followPoint).add(new THREE.Vector3(1.8,1.45,2.4));
  orbit.target.copy(followPoint);
  camera.zoom=4.4;
  camera.updateProjectionMatrix();
  orbit.update();
  playing=true;
  syncMotion();
};
function syncMotion(){
  motionToggle.textContent=playing?'暫停動作':'播放動作';
  motionToggle.setAttribute('aria-pressed',String(!playing));
}
syncMotion();
motionToggle.onclick=()=>{ playing=!playing; syncMotion(); };
reducedMotion.addEventListener('change',event=>{ playing=!event.matches; syncMotion(); });
function frame(dt){
  time+=dt;
  keeperTime+=dt;
  zoo.update(time,keeperTime);
  if(followMeal&&!raining){
    const meal=zoo.care.activeFeeding;
    if(meal?.id===followMeal.id&&meal.kind===followMeal.kind){
      go(meal.id===8?'birdMeal':meal.zone);
      followMeal=null;
    }
  }
  if(followingKeeper){
    followPoint.copy(zoo.keeper.actor.position);
    followPoint.y+=.24;
    followPoint.z+=.05;
    camera.position.add(followPoint.sub(orbit.target));
    orbit.target.add(followPoint);
    orbit.update();
  }
  stormMix=THREE.MathUtils.lerp(stormMix,raining?1:0,1-Math.exp(-dt*3));
  scene.background.copy(clearSky).lerp(rainSky,stormMix);
  sun.intensity=THREE.MathUtils.lerp(2.6,1.55,stormMix);
  rainEffect(time,raining);
  const message=followingKeeper?zoo.keeper.activity:zoo.care.status||zoo.keeper.activity;
  if(status.textContent!==message) status.textContent=message;
}
const clock=new THREE.Clock();
renderer.setAnimationLoop(()=>{
  const dt=Math.min(.065,clock.getDelta());
  if(playing&&!capture) frame(dt);
  if(!capture) renderer.render(scene,camera);
});
try{
  await zoo.ready;
  motionToggle.disabled=false;
  weatherButton.disabled=false;
  mealButton.disabled=false;
  mealChoice.disabled=false;
  renderer.shadowMap.needsUpdate=true;
  status.textContent='拖曳旋轉 · 雙指縮放';
  document.body.dataset.ready='true';
  const directMeal=new URLSearchParams(location.search).get('meal');
  if(!capture&&directMeal&&Array.from(mealChoice.options).some(option=>option.value===directMeal)){
    mealChoice.value=directMeal;
    mealButton.click();
  }
  if(capture) window.zooCapture=({advance=0,view,weather,meal}={})=>{
    if(weather!==undefined) changeWeather(weather);
    if(meal) zoo.care.requestMeal(meal.id,meal.kind);
    if(view) go(view);
    while(advance>0){
      const dt=Math.min(.05,advance);
      frame(dt);
      advance-=dt;
    }
    renderer.render(scene,camera);
    return {animals:zoo.care.snapshot(),status:status.textContent,meal:zoo.care.activeFeeding,
      keeper:{activity:zoo.keeper.activity,point:zoo.keeper.actor.position.toArray(),
        cart:zoo.keeper.cartVisible,visible:zoo.keeper.actor.visible}};
  };
}catch(error){
  status.textContent='部分動物未能載入';
  console.error(error);
}
