import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {setRoot} from '../city-v1.3/lib.js';
import {bakeLot} from '../city-v1.3/perf.js';
import {shoeStore,clothingStore} from '../city-v1.3/s2_fashion.js?v=7';
const holder=document.querySelector('#stage'),status=document.querySelector('#status');
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor('#d7e2ec');renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.NoToneMapping;
holder.prepend(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#d7e2ec');
const camera=new THREE.OrthographicCamera(-5,5,5,-5,.1,100);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.enablePan=true;controls.minZoom=.65;controls.maxZoom=3.4;controls.maxPolarAngle=Math.PI*.49;
const hemi=new THREE.HemisphereLight('#f9fbff','#aa9d84',2.30);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff3df',2.4);sun.position.set(-5,8,7);sun.target.position.set(0,0,0);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-10,right:10,top:8,bottom:-8,near:.1,far:35});sun.shadow.normalBias=.025;sun.shadow.bias=-.0001;scene.add(sun,sun.target);
const fill=new THREE.DirectionalLight('#d4eaff',.65);fill.position.set(5,4,-5);scene.add(fill);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:'#cbd7df',roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.019;floor.receiveShadow=true;scene.add(floor);
function metrics(g){let triangles=0,meshes=0;let bbox=new THREE.Box3().setFromObject(g);g.traverse(o=>{if(!o.isMesh)return;meshes++;triangles+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});return {triangles,meshes,bounds:{min:bbox.min.toArray(),max:bbox.max.toArray()}}}
const units={};
for(const [key,fn] of [['shoe',shoeStore],['clothes',clothingStore]]){
 const unit=new THREE.Group();setRoot(unit);fn();const before=metrics(unit);bakeLot(unit);scene.add(unit);units[key]={unit,before,after:metrics(unit)};
}

let mode='shoe',view='angle',span=5.2,night=false;
const nightButton=document.querySelector('#night');
const nightMaterials=new Map(),reflectionMaterials=new Map();
units.shoe.unit.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m.userData.shoeLight||m.userData.shoeInterior)nightMaterials.set(m,m.emissiveIntensity);if(m.userData.shoeReflection)reflectionMaterials.set(m,m.envMapIntensity)}});
function setNight(on){
 night=!!on;nightButton.setAttribute('aria-pressed',String(night));nightButton.textContent=night?'白天':'夜間';
 scene.background.set(night?'#253448':'#d7e2ec');renderer.setClearColor(scene.background);
 hemi.intensity=night?.68:2.30;sun.intensity=night?.46:2.4;fill.intensity=night?.40:.65;
 floor.material.color.set(night?'#64758A':'#cbd7df');
 for(const [m,base] of nightMaterials)m.emissiveIntensity=night?(m.userData.shoeInterior?.43:m.userData.shoeSign?.55:1.35):base;
 for(const [m,base] of reflectionMaterials)m.envMapIntensity=night?base*.35:base;
 renderer.shadowMap.needsUpdate=true;
}
function layout(){const a=units.shoe.unit,b=units.clothes.unit;a.visible=mode!=='clothes';b.visible=mode!=='shoe';a.position.x=mode==='both'?-4.25:0;b.position.x=mode==='both'?4.25:0;sun.shadow.needsUpdate=true;renderer.shadowMap.needsUpdate=true;updateStatus();}
function updateStatus(){let list=mode==='both'?['shoe','clothes']:[mode];const t=list.reduce((sum,k)=>sum+units[k].after.triangles,0);status.textContent=(mode==='shoe'?'鞋店':mode==='clothes'?'服飾店':'兩棟')+' ｜ '+Math.round(t).toLocaleString()+' 三角形';}
function resize(){const w=holder.clientWidth,h=holder.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);
 let ar=w/h;const v=span/Math.min(1,ar);camera.left=-v*ar/2;camera.right=v*ar/2;camera.top=v/2;camera.bottom=-v/2;camera.updateProjectionMatrix();}
function setView(v){view=v;if(v==='roof'&&mode==='clothes'){const target=new THREE.Vector3(-.42,3.02,-.42);span=3.15;camera.position.copy(target).add(new THREE.Vector3(4.7,7.0,5.2));controls.target.copy(target);camera.zoom=1;resize();controls.update();return;}const both=mode==='both',target=new THREE.Vector3(0,v==='close'?1.85:(v==='left'||v==='right')?1.7:1.5,-.12),delta=v==='front'?[0,1.3,10]:v==='close'?[4.0,2.65,8]:v==='left'?[-10,2.1,1.6]:v==='right'?[10,2.1,1.6]:[4.85,4.0,8.6];span=both?(v==='close'?10.5:13.2):v==='close'?4.65:v==='front'?7.3:(v==='left'||v==='right')?5.3:5.9;camera.position.copy(target).add(new THREE.Vector3(...delta));controls.target.copy(target);camera.zoom=1;resize();controls.update();}
function show(m){if(m!=='shoe'&&night)setNight(false);mode=m;nightButton.hidden=m!=='shoe';document.querySelector('[data-roof-view]').hidden=m!=='clothes';document.querySelectorAll('[data-shop]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.shop===m)));document.querySelectorAll('[data-clothes-view]').forEach(el=>el.hidden=m==='both');layout();setView('angle');}
document.querySelectorAll('[data-shop]').forEach(e=>e.onclick=()=>show(e.dataset.shop));
document.querySelectorAll('[data-view]').forEach(e=>e.onclick=()=>setView(e.dataset.view));document.querySelector('#reset').onclick=()=>setView('angle');nightButton.onclick=()=>setNight(!night);
new ResizeObserver(resize).observe(holder);const initial=new URLSearchParams(location.search);const initialShop=initial.get('shop')==='clothes'?'clothes':'shoe';show(initialShop);if(initialShop==='clothes'&&initial.get('view')==='roof')setView('roof');renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
window.__wcReady=true;window.__wcPreview={units,show,setView,renderer,scene,camera,metrics,setNight,get mode(){return mode}};document.querySelector('#fallback').classList.remove('show');renderer.domElement.removeAttribute('hidden');

