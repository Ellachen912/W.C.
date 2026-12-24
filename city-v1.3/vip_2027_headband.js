import * as THREE from 'three';
import { M, add } from './people.js?v=nb1224c';
import { newYearFabric } from './vip_mayor_new_year.js?v=nb1224d';
const gold=M('#f4ca72',{metalness:.25,roughness:.4,emissive:'#ffb844',emissiveIntensity:1.15});
const shadow=M('#553420',{roughness:.85});
function tube(group,points,radius,material=gold,closed=false){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)),closed);
 return add(group,new THREE.TubeGeometry(curve,Math.max(16,points.length*3),radius,6,closed),material);
}
function digit(group,value,x,y){
 const paths={
  2:[[-.018,.048],[-.016,.062],[0,.068],[.017,.058],[.016,.041],[-.018,.003],[.020,.003]],
  7:[[-.020,.066],[.022,.066],[.011,.045],[-.011,0]],
 };
 if(value===0){
   const pts=Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return [x+.020*Math.cos(a),y+.034+.034*Math.sin(a),.088]});
   tube(group,pts,.0048,gold,true);
 }else tube(group,paths[value].map(([a,b])=>[x+a,y+b,.088]),.0048);
 tube(group,[[x,y-.003,.085],[x,y-.022,.080]],.0024);
}
export function create2027Headband(){
 const group=new THREE.Group();group.name='2027金星鈴鐺髮箍';
 const red=newYearFabric('sleeve').clone();red.color.set('#963b4a');
 const bandPoint=a=>[.247*Math.cos(a),.035+.225*Math.sin(a),.074];
 tube(group,Array.from({length:43},(_,i)=>bandPoint(-.18+i*(Math.PI+.36)/42)),.013,red);
 const movers=[];
 for(const side of [-1,1]){
  const a=side<0?2.23:.91,base=bandPoint(a);
  const pivot=new THREE.Group();pivot.position.set(...base);pivot.userData.keep=1;group.add(pivot);
  const spring=Array.from({length:37},(_,i)=>{const t=i/36,angle=t*Math.PI*8;return [side*.027*t+.009*Math.cos(angle),t*.055,.009*Math.sin(angle)]});
  tube(pivot,spring,.0025);
  const star=new THREE.Shape();
  for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.021:.045;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?star.lineTo(x,y):star.moveTo(x,y);}
  star.closePath();
  add(pivot,new THREE.ExtrudeGeometry(star,{depth:.009,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:1,steps:1}),gold,[side*.027,.099,-.003]);
  movers.push({pivot,side});
  const bell=new THREE.Group();bell.position.set(...bandPoint(side<0?2.91:.23));group.add(bell);
  add(bell,new THREE.TorusGeometry(.007,.002,5,12),gold,[0,-.017,.009]);
  add(bell,new THREE.SphereGeometry(.017,16,10),gold,[0,-.040,.009],[0,0,0],[1,1.08,1]);
  add(bell,new THREE.TorusGeometry(.017,.002,5,16),gold,[0,-.044,.009],[Math.PI/2,0,0]);
  add(bell,new THREE.BoxGeometry(.0025,.012,.001),shadow,[0,-.047,.0255]);
  add(bell,new THREE.SphereGeometry(.0036,8,6),shadow,[0,-.042,.0255]);
 }
 [2,0,2,7].forEach((n,i)=>digit(group,n,-.086+i*.057,.277-Math.abs(i-1.5)*.005));
 // Preserve the glowing material when the character batches static geometry.
 group.traverse(node=>{if(node.isMesh&&node.material===gold)node.userData.noMerge=1;});
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
 const context=canvas.getContext('2d');
 const gradient=context.createRadialGradient(32,32,2,32,32,32);
 gradient.addColorStop(0,'rgba(255,212,116,.33)');
 gradient.addColorStop(.38,'rgba(255,190,69,.13)');
 gradient.addColorStop(1,'rgba(255,176,47,0)');
 context.fillStyle=gradient;context.fillRect(0,0,64,64);
 const glowMap=new THREE.CanvasTexture(canvas);
 const glowMaterial=new THREE.MeshBasicMaterial({map:glowMap,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});
 for(const {pivot,side} of movers){
   add(pivot,new THREE.PlaneGeometry(.145,.145),glowMaterial,[side*.027,.099,-.013]);
 }
 for(let i=0;i<4;i++)add(group,new THREE.PlaneGeometry(.09,.11),glowMaterial,[-.086+i*.057,.307,.072]);
 group.userData.animate=(time,walking)=>{
  for(const {pivot,side} of movers){
   pivot.rotation.z=-side*.17+Math.sin(time*(walking?8:3)+side)* (walking?.11:.035);
   pivot.rotation.x=Math.sin(time*3.2+side)*.032;
  }
 };
 return group;
}
