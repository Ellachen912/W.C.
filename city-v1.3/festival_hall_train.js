import * as THREE from 'three';
import { anims } from './lib.js';
const T=THREE
function railway(parent,tx,tz,level,{obj,box,ball,light}){
 const center=new T.Group();parent.add(center);center.position.set(tx,.082,tz)
 const red=0xb5232c,green=0x075744,gold=0xf3b649,black=0x262732,cream=0xffe8b5
 const R=[0,.568,.573,.493,.606,.697][level],scale=R/.69,tau=2*Math.PI
 const cars=[],wheels=[]
 for(const r of [R-.051*scale,R+.051*scale])obj(center,new T.TorusGeometry(r,.009,5,96),gold,0,.016,0).rotation.x=Math.PI/2
 const ties=new T.InstancedMesh(new T.BoxGeometry(.031,.014,.146*scale),new T.MeshStandardMaterial({color:0x744634}),50)
 for(let i=0;i<50;i++){let a=tau*i/50;ties.setMatrixAt(i,new T.Matrix4().makeRotationY(a).setPosition(Math.sin(a)*R,0,Math.cos(a)*R))}
 center.add(ties)
 function drum(p,c,r,h,x,y,z,ax){
 const m=obj(p,new T.CylinderGeometry(r,r,h,14),c,x,y,z);if(ax)m.rotation[ax]=Math.PI/2;return m}
 for(let i=0;i<3;i++){
 const p=new T.Group();center.add(p);cars.push(p);p.scale.setScalar(scale)
 box(p,green,0,.084,0,.284,.05,.15);box(p,gold,0,.106,0,.293,.012,.155)
 if(i)box(p,black,.16,.073,.034,.092,.018,.014)
 for(let x of [-.092,.092])for(let j of [-1,1]){
 const w=new T.Group();p.add(w);wheels.push(w);w.position.set(x,.043,j*.062)
 drum(w,black,.043,.027,0,0,0,'x');drum(w,red,.033,.01,0,0,j*.016,'x');drum(w,gold,.012,.015,0,0,j*.021,'x');ball(w,cream,.019,0,.025*j,.005)
 }
 if(!i){
 box(p,red,-.082,.181,0,.116,.155,.145)
 box(p,green,-.082,.27,0,.157,.033,.192)
 box(p,gold,-.082,.251,0,.147,.012,.179)
 for(let j of [-1,1]){box(p,gold,-.082,.204,.074*j,.082,.071,.01);box(p,black,-.082,.204,.08*j,.062,.053,.009)}
 drum(p,red,.061,.171,.057,.165,0,'z')
 for(let x of [.005,.111,.144])drum(p,gold,.063,.013,x,.165,0,'z')
 drum(p,black,.046,.018,.159,.165,0,'z');light(ball(p,cream,.173,.165,0,.023))
 drum(p,black,.024,.084,.096,.252,0);drum(p,gold,.035,.018,.096,.296,0);ball(p,gold,.008,.227,0,.026)
 }else{
 box(p,i===1?red:green,0,.139,0,.266,.056,.14)
 for(let j of [-1,1]){let x=.062*j,h=j===1?.078:.122
 box(p,[green,0x639bb7,red,cream][(i-1)*2+(j+1)/2],x,.163+h/2,0,.109,h,.12)
 box(p,gold,x,.163+h/2,0,.024,h+.003,.125)
 for(let side of [-1,1])ball(p,gold,x+.016*side,.169+h,0,.022,.014,.014).rotation.z=side*.5}
 }}
 const steam=Array.from({length:4},()=>{let o=ball(center,0xffffff,0,0,0,.025);o.material.transparent=true;o.material.depthWrite=false;return o})
 let elapsed=0
 function step(dt){
 elapsed+=dt;let angle=.43+tau*Math.min(1,elapsed/14)
 cars.forEach((p,i)=>{let a=angle-i*.51;p.rotation.y=a;p.position.set(R*Math.sin(a),.026,R*Math.cos(a))})
 wheels.forEach(w=>w.rotation.z=-angle*R/(.043*scale))
 steam.forEach((o,i)=>{let f=(elapsed*1.6+i/4)%1;o.visible=elapsed<14;o.position.copy(cars[0].localToWorld(new T.Vector3(.096-f*.11,.33+f*.19,0)));center.worldToLocal(o.position);o.material.opacity=.69*(1-f);o.scale.setScalar(.025*scale*(.8+f))})
 }
 step(0);return {center,step,start(){elapsed=0}}
}

export function addChristmasTrain(parent,x,z,level){const mat=c=>new THREE.MeshStandardMaterial({color:c});const obj=(p,geo,c,x,y,z)=>{const m=new THREE.Mesh(geo,mat(c));m.position.set(x,y,z);p.add(m);return m};const box=(p,c,x,y,z,w,h,d)=>obj(p,new THREE.BoxGeometry(w,h,d),c,x,y,z);const ball=(p,c,x,y,z,w)=>obj(p,new THREE.SphereGeometry(w,8,6),c,x,y,z);const light=m=>{m.material.emissive=m.material.color.clone()};const train=railway(parent,x,z,level,{obj,box,ball,light});anims.push((t,dt)=>train.step(dt));return train}
