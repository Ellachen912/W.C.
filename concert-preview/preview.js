import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $=selector=>document.querySelector(selector);
const canvas=$('canvas'), status=$('#status'), audioButton=$('#audio');
const renderer=new T.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.08;
const scene=new T.Scene();
const camera=new T.PerspectiveCamera(37,1,.1,100);
const controls=new OrbitControls(camera,canvas);
controls.minDistance=6.2;
controls.maxDistance=25;
controls.maxPolarAngle=Math.PI*.49;
controls.enableDamping=true;
const sky=new T.HemisphereLight('#fff6e8','#9cacac',2.05);
const sun=new T.DirectionalLight('#fff0d6',2.7);
sun.position.set(-6,11,7);
const fill=new T.DirectionalLight('#caf3ff',.50);
fill.position.set(5,5,-3);
scene.add(sky,sun,fill);
const day=new T.Color('#deecea'), night=new T.Color('#18273b');
scene.background=day.clone();
const ground=new T.Mesh(new T.PlaneGeometry(130,130),new T.MeshStandardMaterial({color:'#bed0c8',roughness:1}));
ground.rotation.x=-Math.PI/2;
ground.position.y=-.06;
scene.add(ground);

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const center=new T.Vector3(0,1.42,0);
const angles={
  front:[.15,1.9,13.7],right:[13.6,2.0,1.2],
  back:[.85,2.0,-13.8],left:[-13.6,2.1,-1.15],roof:[1.3,15,3.2],
};
const foyer=[];
let zoom, ready=false, close=false, approachRequested=false, isNight=false;
function view(near,immediate=false,angle){
  const mobile=camera.aspect<.75;
  const target=near?new T.Vector3(-.5,1.56,.42):center.clone();
  const offset=near?new T.Vector3(2.8,2.55,6.35):new T.Vector3(...(angles[angle]??[6.4,4.65,10.85]));
  if(mobile&&!near) offset.multiplyScalar(Math.min(1.38,.65/camera.aspect));
  const end=target.clone().add(offset);
  if(immediate||reduced.matches){
    camera.position.copy(end);controls.target.copy(target);zoom=null;controls.update();return;
  }
  zoom={start:camera.position.clone(),from:controls.target.clone(),end,target,time:0};
}
view(false,true);
controls.addEventListener('start',()=>{zoom=null;});
new ResizeObserver(()=>{
  const {clientWidth:w,clientHeight:h}=canvas;
  renderer.setSize(w,h,false);
  camera.aspect=w/Math.max(1,h);
  camera.fov=camera.aspect<.75?48:37;
  camera.updateProjectionMatrix();
  if(!ready) view(false,true);
}).observe(canvas);
$('#night').onclick=event=>{
  isNight=!isNight;event.currentTarget.setAttribute('aria-pressed',String(isNight));
  event.currentTarget.textContent=isNight?'日景':'夜景';
  scene.background.copy(isNight?night:day);
  for(const windowMaterial of foyer){
    windowMaterial.emissive.set(isNight?'#e6b084':'#48656e');
    windowMaterial.emissiveIntensity=isNight?.43:.06;
  }
  sky.intensity=isNight?.68:2.05;sun.intensity=isNight?.7:2.7;
  ground.material.color.set(isNight?'#304152':'#bed0c8');
};
$('#reset').onclick=()=>view(false);
for(const button of document.querySelectorAll('[data-view]')) button.onclick=()=>view(false,false,button.dataset.view);

function texture(draw){
  const drawing=document.createElement('canvas');drawing.width=drawing.height=256;
  draw(drawing.getContext('2d'));
  const map=new T.CanvasTexture(drawing);map.colorSpace=T.SRGBColorSpace;return map;
}
const sign=texture(ctx=>{
  ctx.font='bold 54px "PingFang TC","Microsoft JhengHei",sans-serif';
  ctx.fillStyle='#f3d594';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText('音樂廳',128,128);
});
const emblem=new T.Mesh(new T.PlaneGeometry(1.15,.64),new T.MeshBasicMaterial({map:sign,transparent:true}));
emblem.position.set(-.49,.624,1.382);
scene.add(emblem);
const notes=Array.from({length:5},(_,i)=>{
  const map=texture(ctx=>{
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 174px serif';
    ctx.strokeStyle='#fff4d6';ctx.lineWidth=10;ctx.strokeText(i%2?'♫':'♪',128,128);
    ctx.fillStyle=i%2?'#be657e':'#9c5c1f';ctx.fillText(i%2?'♫':'♪',128,128);
  });
  const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,depthTest:true}));
  sprite.visible=false;scene.add(sprite);return sprite;
});
function createCherryPetals(){
  const trees=[
    [-2.36,1.57,2.18],[2.37,1.57,2.14],
    [-2.12,1.41,-2.42],[2.02,1.34,-2.43],
  ];
  const perTree=6;
  const shape=new T.Shape();
  shape.moveTo(0,-.56);
  shape.bezierCurveTo(-.29,-.31,-.51,.03,-.45,.31);
  shape.quadraticCurveTo(-.40,.66,-.04,.39);
  shape.quadraticCurveTo(.29,.65,.43,.33);
  shape.bezierCurveTo(.51,.06,.26,-.36,0,-.56);
  const geometry=new T.ShapeGeometry(shape,5);
  const fading=new T.InstancedBufferAttribute(new Float32Array(trees.length*perTree),1);
  fading.setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('petalOpacity',fading);
  const material=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,depthWrite:false});
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float petalOpacity; varying float vPetalOpacity;\n'+shader.vertexShader
      .replace('#include <color_vertex>','#include <color_vertex>\nvPetalOpacity=petalOpacity;');
    shader.fragmentShader='varying float vPetalOpacity;\n'+shader.fragmentShader
      .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a *= vPetalOpacity;');
  };
  const mesh=new T.InstancedMesh(geometry,material,fading.count);
  mesh.name='櫻花落瓣';
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled=false;
  mesh.visible=false;
  const pose=new T.Object3D();
  const palette=['#ffc6d7','#f19ab8','#fff0e9','#e98cae'].map(c=>new T.Color(c));
  for(let i=0;i<fading.count;i++) mesh.setColorAt(i,palette[i%palette.length]);
  scene.add(mesh);

  return time=>{
    mesh.visible=ready&&!reduced.matches;
    if(!mesh.visible) return;
    for(let i=0;i<fading.count;i++){
      const tree=Math.floor(i/perTree);
      const [x,y,z]=trees[tree];
      const cycle=7.2+(i%4)*.47;
      const fall=4.4+(i%3)*.30;
      const age=(time+(i%perTree)*1.22+tree*.87)%cycle;
      const progress=Math.min(1,age/fall);
      const azimuth=i*2.39996;
      const size=.075+(i%5)*.009;
      pose.position.set(
        x+Math.cos(azimuth)*.31+.52*progress+.14*Math.sin(progress*8+azimuth),
        T.MathUtils.lerp(y+(i%3)*.10,.15,progress),
        z+Math.sin(azimuth)*.28+Math.sign(z)*.33*progress+.12*Math.cos(progress*9+azimuth),
      );
      pose.rotation.set(.74+Math.sin(age*2.2+azimuth)*.52,age*1.36+azimuth,age*1.53+azimuth);
      pose.scale.setScalar(size);
      pose.updateMatrix();
      mesh.setMatrixAt(i,pose.matrix);
      fading.setX(i,Math.min(1,progress*15,(1-progress)*5)*.92);
    }
    mesh.instanceMatrix.needsUpdate=true;
    fading.needsUpdate=true;
  };
}
const animateCherryPetals=createCherryPetals();

let ctx, gain, audioData, source, soundEnabled=false, loadAudio, audioFailed=false;
function initAudio(){
  const AudioContext=window.AudioContext||window.webkitAudioContext;
  if(!AudioContext){audioFailed=true;return Promise.resolve();}
  if(!ctx){
    ctx=new AudioContext();
    gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);
  }
  const resumed=ctx.resume();
  loadAudio??=fetch('./spring.mp3').then(response=>{
    if(!response.ok) throw Error('Audio request failed');
    return response.arrayBuffer();
  }).then(bytes=>ctx.decodeAudioData(bytes)).then(data=>{audioData=data;});
  return Promise.all([resumed,loadAudio]).catch(()=>{audioFailed=true;loadAudio=null;});
}
function setAudio(on){
  soundEnabled=on;
  audioButton.setAttribute('aria-pressed',String(on));
  audioButton.textContent=on?'關閉音效':'開啟音效';
  if(on){audioFailed=false;void initAudio();}
}
audioButton.onclick=()=>setAudio(!soundEnabled);
$('#approach').onclick=()=>{
  approachRequested=true;
  if(!soundEnabled) setAudio(true);
  view(true);
};

const loader=new GLTFLoader();
try{
  const {scene:hall}=await loader.loadAsync('./concert-hall.glb');
  hall.traverse(object=>{
    if(object.isMesh&&/^(青藍玻璃|青灰玻璃)/.test(object.material.name)) foyer.push(object.material);
  });
  scene.add(hall);ready=true;document.body.dataset.ready='true';
  view(approachRequested,true);
}catch{
  status.textContent='音樂廳模型載入失敗，請重新整理。';
}

let elapsed=0, previous=0, silent=0;
const position=new T.Vector3(-.75,1.15,1.50);
function audioFrame(dt,distance){
  const playing=ready&&close&&soundEnabled&&!document.hidden&&audioData&&ctx?.state==='running';
  if(playing&&!source){
    source=ctx.createBufferSource();source.buffer=audioData;source.loop=true;
    source.connect(gain);source.start();
  }
  if(gain){
    const amplitude=playing?T.MathUtils.clamp((11.0-distance)/5,0,.48):0;
    gain.gain.setTargetAtTime(amplitude,ctx.currentTime,.19);
  }
  silent=playing?0:silent+dt;
  if(source&&silent>.85){source.stop();source.disconnect();source=null;}
  document.body.dataset.playing=String(Boolean(playing&&source));
  const label=audioFailed?'音樂暫時無法播放。':close?
    (playing?'正在播放｜韋瓦第《四季・春》第一樂章':soundEnabled?'韋瓦第《四季・春》載入中…':'已靠近音樂廳 · 可開啟音效'):
    '拖曳旋轉、縮放，或按「走近音樂廳」。';
  if(ready&&status.textContent!==label) status.textContent=label;
}
renderer.setAnimationLoop(ms=>{
  const dt=Math.min(.05,previous?(ms-previous)/1000:0);previous=ms;elapsed+=dt;
  if(zoom){
    zoom.time+=dt;
    const progress=Math.min(1,zoom.time/1.22), smooth=progress*progress*(3-2*progress);
    camera.position.lerpVectors(zoom.start,zoom.end,smooth);
    controls.target.lerpVectors(zoom.from,zoom.target,smooth);
    if(progress===1)zoom=null;
  }
  controls.update();
  const distance=camera.position.distanceTo(position);
  close=distance<(close?10.7:9.7);
  document.body.dataset.near=String(close);
  audioFrame(dt,distance);
  notes.forEach((sprite,i)=>{
    const age=((elapsed+i*2.19)%9.6);
    sprite.visible=ready&&close&&(reduced.matches?i===0:age<2.7);
    if(!sprite.visible)return;
    const p=reduced.matches?.55:age/2.7;
    sprite.position.set(-1.08+(i%3)*.38+Math.sin(p*3+i)*.20,.92+p*1.53,1.57+p*.49);
    sprite.scale.setScalar(.27+p*.18);sprite.material.opacity=reduced.matches?.85:Math.min(1,p*7,(1-p)*4);
  });
  animateCherryPetals(elapsed);
  renderer.render(scene,camera);
});
