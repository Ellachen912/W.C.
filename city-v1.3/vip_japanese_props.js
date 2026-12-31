/* Japanese takeaway snacks. Hand origin at bottom; every stage is a closed,
   opaque mesh. Lengths remain constant except actual eaten portions. */
import * as THREE from 'three';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.72});
const crust=M('#d69b4a'), ridge=M('#ab642e'), crumb=M('#f4d28a'), bean=M('#844631'), stick=M('#bd9256');
function add(g,geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m;}
function line(g,pts,mat=ridge,r=.0017){const c=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));return add(g,new THREE.TubeGeometry(c,Math.max(8,pts.length*4),r,5,false),mat);}
// Molded sea bream, broadside to the camera, tail resting across the palm.
export function taiyaki(){
 const g=new THREE.Group(), stages=[], cuts=[.105,.064,.018,-.045];
 const outline=new THREE.Shape();
 outline.moveTo(-.128,.101);
 outline.bezierCurveTo(-.099,.099,-.088,.083,-.071,.080);
 outline.quadraticCurveTo(-.045,.110,-.015,.113);
 outline.lineTo(-.012,.125);outline.quadraticCurveTo(.021,.123,.044,.108);
 outline.bezierCurveTo(.082,.108,.098,.088,.105,.077);
 outline.quadraticCurveTo(.111,.071,.100,.067);
 outline.bezierCurveTo(.094,.041,.054,.017,.012,.018);
 outline.quadraticCurveTo(-.028,.012,-.065,.054);
 outline.quadraticCurveTo(-.083,.058,-.119,.025);
 outline.quadraticCurveTo(-.131,.036,-.118,.064);
 outline.quadraticCurveTo(-.132,.083,-.128,.101);
 const points=outline.getPoints(20);
 for(const [i,cut] of cuts.entries()){
  const clipped=[];
  for(let j=0;j<points.length;j++){
   const a=points[j],b=points[(j+1)%points.length];
   if(a.x<=cut||i===0)clipped.push(a.clone());
   if(i&&((a.x<=cut)!==(b.x<=cut)))clipped.push(a.clone().lerp(b,(cut-a.x)/(b.x-a.x)));
  }
  const stage=new THREE.Group();stages.push(stage);g.add(stage);
  const shape=new THREE.Shape(clipped), geo=new THREE.ExtrudeGeometry(shape,{depth:.019,bevelEnabled:true,bevelThickness:.009,bevelSize:.003,bevelSegments:4});
  geo.translate(0,0,-.0095);
  const pos=geo.attributes.position,colors=[],c=new THREE.Color();
  for(let j=0;j<pos.count;j++){const y=pos.getY(j),x=pos.getX(j),z=pos.getZ(j);
   const toast=.5+.32*Math.sin(37*x+21*y)+.12*Math.cos(75*y);
   c.set(Math.abs(z)<.010?'#bf7834':'#ffcf83').lerp(new THREE.Color('#bf7532'),toast*.52);colors.push(c.r,c.g,c.b);}
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3)); add(stage,geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.84}),0,0,0);
  for(const side of [-1,1]){const z=side*.019;
   for(const y of [.040,.061,.083])line(stage,[[-.118,y,z],[-.098,.060+(y-.061)*.6,z],[-.076,.068,z]],ridge,.0016);
   for(let row=0;row<3;row++)for(let col=0;col<4;col++){const x=-.051+col*.022+(row%2)*.009,y=.048+row*.018;if(x+.013>cut||row===0&&col===0)continue;
    line(stage,[[x+.011,y+.008,z],[x+.001,y+.006,z],[x-.003,y,z],[x+.002,y-.006,z],[x+.010,y-.008,z]],ridge,.0017);}
   if(i<2)line(stage,[[.049,.098,z],[.039,.080,z],[.041,.061,z],[.052,.049,z]],ridge,.0024);
   if(!i){add(stage,new THREE.SphereGeometry(.006,12,8),ridge,.077,.085,z);line(stage,[[.085,.063,z],[.093,.066,z],[.100,.069,z]],ridge);}
  }
  if(i){const ys=clipped.filter(p=>Math.abs(p.x-cut)<.00001).map(p=>p.y);const fill=add(stage,new THREE.SphereGeometry(1,16,10),bean,cut+.003,(Math.min(...ys)+Math.max(...ys))/2,0);fill.scale.set(.002,(Math.max(...ys)-Math.min(...ys))*.31,.008);}
 }
 return {g,stages,edge:[.073,.074,.069,.065,.06],biteX:cuts,peek:.065,eat:.09,up:.005,bite:n=>stages.forEach((v,i)=>v.visible=i===n)};
}
export function dango(){
 const g=new THREE.Group(), stages=[], colors=[M('#a7c581'),M('#fff3df'),M('#f1a6b8')];
 for(let n=0;n<=4;n++){
  const p=new THREE.Group();g.add(p);stages.push(p);
  const top=[.143,.120,.096,.046,.018][n], bottom=-.029;
  add(p,new THREE.CylinderGeometry(.003,.003,top-bottom,8),stick,0,(top+bottom)/2,0);
  for(let i=0;i<3-Math.max(0,n-1);i++){
   if(n===1&&i===2){ const m=add(p,new THREE.SphereGeometry(.0235,24,16,0,Math.PI*2,Math.PI/2,Math.PI/2),colors[i],0,.129,0); const cap=add(p,new THREE.CircleGeometry(.0235,24),colors[i],0,.129,0);cap.rotation.x=-Math.PI/2; }
   else add(p,new THREE.SphereGeometry(.0235,24,16),colors[i],0,.031+i*.049,0);
 }
 }
 return {g,stages,edge:[.153,.129,.104,.055,.014],peek:.085,eat:.13,up:.004,bite:n=>stages.forEach((v,i)=>v.visible=i===n)};
}
