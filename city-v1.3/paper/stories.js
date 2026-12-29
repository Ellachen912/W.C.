import * as T from 'three';
import solar from './solar.js';
import liberty from './liberty.js';
import lotus from './lotus.js';
import liner from './liner.js';
import wreck from './wreck.js';
import index from './index.js';
import forest from './forest.js';
import whale from './whale.js';
import trike from './trike.js';
import rex from './rex.js';
const models={solar,liberty,lotus,liner,wreck,index,forest,whale,trike,rex};
const {clamp}=T.MathUtils;
export function makeStory(name){
 const scene=new T.Group(), data=models[name], ocean=name==='whale';
 if(ocean||name==='forest')return woodland(scene,data,ocean);
 if(name==='index')return castle(scene,data);
 return atlas(scene,data,name);
}
function woodland(scene,data,ocean){
const island=new T.Group();scene.add(island);const parts={},pivot=(name,parent,x=0,y=0,z=0)=>{let g=parts[name]=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
const a=pivot('Actor',island),v=pivot('Head',a,0,1.7),eyes=pivot('Eyes',v,0,.58);
pivot('Tail',a,-1.42,.05);pivot('Basket',a,0,1.16,.56);pivot('Cape',a,0,1.61);pivot('Wolf',island);
for(let j of [-1,1]){pivot('Leg'+j,a,j*.18,.77);pivot('Fin'+j,a,.26,-.08,-j*.44)}
for(let n of ['Girl','Whale'])pivot(n,a);
for(let n of ['Boat','Bird','Sea','Wave0','Wave1','Wave2','Wave3','Wave4'])pivot(n,island);
const drops=[];
if(ocean)for(let i=0;i<32;i++){let m=new T.Mesh(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({color:i%2?0xc5faff:0x78c9e5}));island.add(m);drops.push(m)}

for(const [key,a] of Object.entries(data)){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a[1].flatMap(i=>a[0].slice(i*3,i*3+3)),3));g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:'#'+key.slice(-6),side:T.DoubleSide,roughness:1}));
 m.castShadow=m.receiveShadow=true;
 const group=parts[key.slice(0,-6)];
 if(group){const p=group.getWorldPosition(new T.Vector3());g.translate(-p.x,-p.y,-p.z);group.add(m)}
 else (key.startsWith('Book')?scene:island).add(m);
}
return {scene,animate(t){const {sin,cos,PI}=Math;


if(ocean){
 const q=t*1.08,up=.5-.5*cos(q),arc=sin(q);
 a.position.set(.14*arc,.68+1.49*up,.04);a.rotation.set(.13*sin(q),-.15+.12*arc,.26+.51*arc);
 parts.Tail.rotation.z=.46*sin(q*3);
 for(let j of [-1,1])parts['Fin'+j].rotation.x=j*.45*sin(q*2+.2);
 parts.Boat.position.y=.057*sin(q*2);parts.Boat.rotation.x=.072*sin(q*2);
 parts.Bird.position.set(.52*sin(q*.5),.15*sin(q*2),.33*cos(q));
 for(let i=0;i<5;i++)parts['Wave'+i].position.set(.055*sin(q+i),.06*sin(q*2+i),0);
 drops.forEach((m,i)=>{let spray=i<18,w=(t/5.818+.999)%1,f=spray?(w-.35-i*.003)*3.3:((w+.08)%1-i*.002+.04)*3;
 m.visible=f>0&&f<1;if(!m.visible)return;
 let pos=spray?new T.Vector3(.68,.58,0).applyQuaternion(a.quaternion).add(a.position):new T.Vector3(-.9,.1,0);
 let radius=f*(spray?.67:1.3);m.position.set(pos.x+cos(i*2.4)*radius,pos.y+4*f*(1-f)*(.69+.34*sin(i*37)),pos.z+sin(i*2.4)*radius);m.scale.set(.046,.09,.046).multiplyScalar(sin(f*PI))})
}else{
 const q=t*3.6,walk=sin(q),peek=(1-cos(t*1.2))*.5;
 a.position.set(.125*sin(t*.8),.035*walk*walk,.22+.13*sin(t*.8));a.rotation.y=.17*sin(t*.8)-.1;
 for(let j of [-1,1])parts['Leg'+j].rotation.x=j*.28*walk;
 parts.Cape.rotation.x=.09+.069*sin(q+.4);parts.Basket.rotation.z=.07*walk;
 v.rotation.y=-.39*peek+.12;v.rotation.z=.07*sin(t*1.8);eyes.scale.y=1-.94*Math.pow(Math.max(0,cos(t*2.4)),80);
 parts.Wolf.position.set(-1.79+.62*peek,.69+.26*peek,-.39+.58*peek);parts.Wolf.rotation.z=-.21*peek;parts.Wolf.rotation.y=.38;
}

}}}
function castle(scene,data,name){
const island=new T.Group();scene.add(island);let flags=[],gate;
for(const [key,a] of Object.entries(data)){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a[1].flatMap(i=>a[0].slice(i*3,i*3+3)),3));g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:'#'+key.slice(-6),side:T.DoubleSide,roughness:1}));
 m.castShadow=m.receiveShadow=true;(key.startsWith('Book')?scene:island).add(m);
 if(key.startsWith('Flag')){g.setAttribute('base',g.attributes.position.clone());flags.push(m)}
 if(key.startsWith('Gate'))gate=m
}
return {scene,animate(t){const {sin,cos,PI}=Math;
gate.scale.y=1-.88*Math.pow(Math.max(0,Math.sin(t*.88)),2);
 for(let m of flags){const {position:p,base:b}=m.geometry.attributes;for(let i=0;i<p.count;i++)p.setZ(i,b.getZ(i)+.06*Math.sin(5*t+b.getX(i)*7));p.needsUpdate=true}

}}}
function atlas(scene,data,name){
const island=new T.Group();scene.add(island);let flags=[],gate;const seaLevel=new T.Plane(new T.Vector3(0,1,0),0);const parts={},glows=[],orbit=new T.Group();island.add(orbit);orbit.position.y=1;orbit.rotation.z=.24;
 function group(k){let p=new T.Group();parts[k]=p;if(/^P[0-7]$|^Orbit$/.test(k))orbit.add(p);else island.add(p);return p}
 
for(const [key,a] of Object.entries(data)){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a[0],3));g.setIndex(a[1]);
 const m=new T.Mesh(g.toNonIndexed(),new T.MeshStandardMaterial({color:'#'+key.slice(-6),side:T.DoubleSide,roughness:1}));
 m.geometry.computeVertexNormals();m.castShadow=m.receiveShadow=true;const k=key.slice(0,-6);
 if(k==='Book')scene.add(m);else{let p=parts[k]||group(k);p.add(m);if(p.parent===orbit)m.position.y=-1;
 if(k==='Head'||k==='Tail'||k==='Fire'||k==='Ship'){p.position.set(...({Head:[.65,1.45,0],Tail:[-.93,1.14,0],Fire:[-.81,3.75,0],Ship:[0,.1,0]})[k]);m.position.copy(p.position).negate()}
 if(k==='Skull'||k==='Rudder'){p.position.set(...(k==='Skull'?[.6,2.3,0]:[-.84,1.37,0]));m.position.copy(p.position).negate()}
 if(k==='Bow'||k==='Stern'){m.position.y=-.1;m.userData.ship=true}
 if(['Halo','Fire','Sun','Orbit'].includes(k)){m.material.emissive.copy(m.material.color);glows.push(m.material);m.castShadow=false}}
 if(key.startsWith('Flag')){g.setAttribute('base',g.attributes.position.clone());flags.push(m)}
 if(key.startsWith('Gate'))gate=m
}
if(name==='rex'||name==='trike')island.rotation.y=-Math.PI/4;
return {scene,animate(t){const {sin,cos,PI}=Math;
for(const mat of glows)mat.emissiveIntensity=.32+.19*Math.sin(t*3);
 const q=parts;if(q.Sun){for(let i=0;i<8;i++)q['P'+i].rotation.y=t*.38/(1+.45*i);q.Sun.rotation.z=t*.12}
 if(q.Head){q.Head.rotation.z=-.06-.94*Math.pow((1-Math.cos(t*1.65))/2,3);q.Tail.rotation.y=.32*Math.sin(2.65*t)}
 if(q.Boat){q.Boat.position.x=.32*Math.sin(.8*t);q.Boat.position.y=.028*Math.sin(3*t)}
 if(q.Ship){q.Ship.rotation.z=.037*Math.sin(t*1.6);q.Ship.position.y=.15+.043*Math.sin(2*t)}
 if(q.Skull){q.Skull.rotation.z=.085*Math.sin(t*2.6)-.1;q.Skull.rotation.y=.17*Math.sin(t*1.9);q.Rudder.rotation.y=.27*Math.sin(t*2.2)}
 if(q.Ice){
 const ease=(a,b)=>{let x=clamp((t-a)/(b-a),0,1);return x*x*(3-2*x)},hit=ease(2,2.2),tilt=ease(2.36,4.1),fold=ease(4.1,5.05),front=ease(5.05,6.15),settle=ease(5.05,5.66),bob=ease(5.66,6.06),tip=ease(6.53,7.67),sink=ease(7.29,8.52);
 
 const x=.81-.9*ease(.48,2.08)+.09*hit-.12*tilt;
 const y=.095+.015*Math.sin(4*t)*(1-tilt)+.029*tilt;
 const angle=.019*Math.sin(3*t)*(1-tilt)+.095*(hit-ease(2.2,2.52))+.54*tilt;
 const {Bow:A,Stern:B}=q;
 A.scale.setScalar(.73);B.scale.setScalar(.73);
 // Both halves rotate about the same keel point until the deck tears open.
 const keel=.73*(.02-.1),hx=x-keel*Math.sin(angle),hy=y+keel*Math.cos(angle);
 function pivotHalf(part,pitch,drop){
  part.rotation.z=pitch;
  part.position.set(hx+keel*Math.sin(pitch),hy-keel*Math.cos(pitch)-drop,0);
 }
 pivotHalf(A,angle+.18*fold+.36*front,1.64*front);
 // Settle to the waterline, then let the broken end dive first.
 const pitch=angle-.39*fold-.15*settle+.022*bob+1.11*tip;
 const draft=.222*settle-.044*bob+.72*tip+1.53*sink;
 pivotHalf(B,pitch,draft);
 B.position.x+=.45*tip;
 A.visible=t<6.15;B.visible=t<8.52;
 if(!q.Ripples){
  q.Ripples=new T.Group();island.add(q.Ripples);
  for(let i=0;i<5;i++){
   const ring=new T.Mesh(new T.RingGeometry(.96,1,44),new T.MeshBasicMaterial({color:0xb8f6ff,transparent:true,depthWrite:false,side:T.DoubleSide}));
   ring.rotation.x=-Math.PI/2;q.Ripples.add(ring)
  }
 }
 q.Ripples.children.forEach((m,i)=>{
  const f=clamp((t-[2,4.74,5.48,5.33,7.66][i])/1.1,0,1);
  m.position.set([-1.42,0,-.56,.74,.65][i],.018,0);m.scale.set(.08+.8*f,.04+.47*f,1);m.material.opacity=.83*Math.sin(Math.PI*f)
 });
 q.Ice.position.x=-.085*hit;
 if(!q.Spray){q.Spray=new T.Group();island.add(q.Spray);for(let i=0;i<21;i++){const m=new T.Mesh(new T.OctahedronGeometry(.061),new T.MeshBasicMaterial({color:0xdffaff}));q.Spray.add(m)}}
 q.Spray.children.forEach((m,i)=>{let f=(t-2-.04*(i%5))/.79;m.visible=f>0&&f<1;if(m.visible){m.position.set(-1.47+f*.73*Math.cos(i*8),.02+4*f*(1-f)*(.44+.17*(i%6)),.18+f*Math.sin(i*8)*.7);m.scale.setScalar(1-f*.83)}})
 }
 if(q.Fire){q.Fire.scale.y=1+.14*Math.sin(9*t);q.Fire.rotation.z=.12*Math.sin(6*t)}
 
}}}
