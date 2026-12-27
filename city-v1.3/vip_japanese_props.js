/* Japanese takeaway snacks. Hand origin at bottom; every stage is a closed,
   opaque mesh. Lengths remain constant except actual eaten portions. */
import * as THREE from 'three';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.72});
const crust=M('#d69b4a'), ridge=M('#ab642e'), crumb=M('#f4d28a'), bean=M('#844631'), stick=M('#bd9256');
function add(g,geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m;}
function line(g,pts,mat=ridge,r=.0017){const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));return add(g,new THREE.TubeGeometry(c,Math.max(8,pts.length*4),r,5,false),mat);}
function fishShape(n){
 const s=new THREE.Shape();
 s.moveTo(0,.015);s.lineTo(-.045,.002);s.quadraticCurveTo(-.053,.012,-.032,.048);
 s.quadraticCurveTo(-.064,.064,-.051,.103);
 if(n===0){s.quadraticCurveTo(-.05,.154,0,.16);s.quadraticCurveTo(.057,.159,.065,.121);s.quadraticCurveTo(.066,.090,.043,.063);}
 else if(n===1){s.quadraticCurveTo(-.046,.120,-.033,.132);s.quadraticCurveTo(-.020,.111,-.009,.126);s.quadraticCurveTo(.008,.101,.022,.116);s.quadraticCurveTo(.039,.093,.057,.107);s.quadraticCurveTo(.057,.085,.043,.063);}
 else{s.lineTo(-.043,.082);s.quadraticCurveTo(-.020,.065,-.002,.081);s.quadraticCurveTo(.015,.064,.042,.075);s.lineTo(.043,.063);}
 s.quadraticCurveTo(.024,.046,.032,.02);s.lineTo(.049,.002);s.lineTo(0,.015);s.closePath();
 return s;
}
export function taiyaki(){
 const g=new THREE.Group(), stages=[];
 for(let n=0;n<3;n++){
  const p=new THREE.Group();g.add(p);stages.push(p);
  const geo=new THREE.ExtrudeGeometry(fishShape(n),{depth:.021,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.003,bevelThickness:.004,curveSegments:12});
  geo.translate(0,0,-.0105); add(p,geo,crust);
  // On both sides, embossed tail rays, scale rows, gill and eye.
  for(const side of [-1,1]){
   const z=side*.014;
   for(const x of [-.025,0,.025])line(p,[[x,.012,z],[x*.4,.028,z],[0,.043,z]],ridge,.0014);
   for(let y=.054;y<(n===2?.072:n===1?.104:.119);y+=.017){
    for(const x of [-.022,.005,.029])line(p,[[x-.010,y+.006,z],[x,y,z],[x+.010,y+.006,z]],ridge,.0013);
   }
   if(n===0){line(p,[[.019,.10,z],[.012,.123,z],[.019,.145,z]],ridge);add(p,new THREE.SphereGeometry(.0047,12,8),ridge,.037,.135,z);}
   if(n>0){const y=n===1?.116:.075;line(p,[[-.030,y,z],[-.012,y-.011,z],[.008,y-.008,z],[.030,y-.013,z]],crumb,.004);line(p,[[-.022,y-.006,z],[0,y-.014,z],[.023,y-.016,z]],bean,.0021);}
  }
 }
 return {g,stages,edge:[.162,.13,.082],eat:.145,up:.005,bite:n=>stages.forEach((v,i)=>v.visible=i===n)};
}
export function dango(){
 const g=new THREE.Group(), stages=[], colors=[M('#a7c581'),M('#fff3df'),M('#f1a6b8')];
 for(let n=0;n<=3;n++){
  const p=new THREE.Group();g.add(p);stages.push(p);
  add(p,new THREE.CylinderGeometry(.003,.003,.172,8),stick,0,.057,0);
  for(let i=0;i<3-n;i++)add(p,new THREE.SphereGeometry(.0235,24,16),colors[i],0,.031+i*.049,0);
 }
 return {g,stages,edge:[.153,.104,.055,.014],eat:.13,up:.004,bite:n=>stages.forEach((v,i)=>v.visible=i===n)};
}
