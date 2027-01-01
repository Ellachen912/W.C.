import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
export const names=['Milk','Orange','Onigiri','Sandwich','Hotdog','Popcorn','SweetPotato','Corn','Pudding','Yogurt']
// Game-world lengths; orange juice is the shared 1.00 reference (0.09 world units).
// Ratios follow typical single-serving packages, not the character's body scale.
export const sizeRatios={Milk:.87,Orange:1,Onigiri:.66,Sandwich:.72,Hotdog:1.03,Popcorn:.85,SweetPotato:.90,Corn:1.08,Pudding:.46,Yogurt:.59};
const library=new Map(),loader=new GLTFLoader()
let pending;
export function preload(){return pending??=Promise.all(names.map(async name=>{
 const {scene}=await loader.loadAsync(new URL('./goods/'+name+'.glb',import.meta.url).href)
 const bounds=new T.Box3().setFromObject(scene),sz=bounds.getSize(new T.Vector3())
 const scale=.09*sizeRatios[name]/Math.max(sz.x,sz.y,sz.z)
 scene.position.copy(bounds.getCenter(new T.Vector3())).multiplyScalar(-scale)
 scene.scale.setScalar(scale)
 scene.userData.productWorldExtent=.09*sizeRatios[name]
 library.set(name,{scene,up:sz.y*scale*.48})
}))}
export function grocery(name){
 const {scene,up}=library.get(name),g=new T.Group()
 g.add(scene.clone());g.userData.item=name;g.name='conv-'+name
 if(name==='Corn'||name==='SweetPotato'){const mist=[];for(let i=0;i<3;i++){const puff=new T.Mesh(new T.SphereGeometry(.0045,8,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false}));mist.push(puff);g.add(puff)}g.userData.steam=t=>mist.forEach((p,i)=>{const v=(t*.72+i/3)%1;p.position.set(.007*(i-1)+.003*Math.sin(7*v+i),up+.004+v*.028,0);p.scale.set(.6+v,1+v,.6+v);p.material.opacity=.52*Math.sin(v*Math.PI)})}
 return {g,name,up,yaw:name==='Sandwich'?1.08:name==='Milk'?-.32:.16}
}
