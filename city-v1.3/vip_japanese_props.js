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

// 尺寸單位 mm，與鯛魚燒同一手持比例
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const palette=new Map();
function tone(c){if(!palette.has(c)){const m=M(c);if(['#ed3434','#ff9164','#ad5420','#f6fbff'].includes(c))m.roughness=.24;palette.set(c,m)}return palette.get(c)}
function ball(g,c,x,y,z,a,b=a,d=a){const o=add(g,new THREE.SphereGeometry(1,16,12),tone(c),x,y,z);o.scale.set(a,b,d);return o}
function box(g,c,x,y,z,a,b,d,r=3){return add(g,new RoundedBoxGeometry(a,b,d,2,r),tone(c),x,y,z)}
function cyl(g,c,x,y,z,a,b,h){return add(g,new THREE.CylinderGeometry(a,b,h,28),tone(c),x,y,z)}
function dish(g){
 box(g,'#164d67',0,4,0,156,8,95,4);
 box(g,'#f6fbff',0,8,0,166,8,104,4);
 for(const s of [-1,1]){
  box(g,'#287594',0,12,s*49,160,3,3,1);
  box(g,'#287594',s*79,12,0,3,3,99,1);
  for(let j=-2;j<=2;j++)ball(g,'#68b6c3',s*72,12,j*16,2,1,3)
 }
}
function serving(k){
 const g=new THREE.Group();
 if(k==='maki'){
  cyl(g,'#183a32',0,13,0,20,20,26);
  cyl(g,'#fffbeb',0,14,0,18,18,26);
  for(const [c,x,z] of [['#ff9366',-6,-5],['#82ba49',5,-5],['#ffcd33',-6,6],['#f68ea4',5,6]])box(g,c,x,26,z,10,4,9,2);
 }else if(k==='salmon'){
  box(g,'#fff9e7',0,11,0,59,22,29,10);
  box(g,'#ff9164',0,24,0,68,11,34,5);
  for(let i=-2;i<=2;i++)line(g,[[i*11-4,22,17],[i*11-4,28,15],[i*11,29.5,2],[i*11+6,29.5,-13],[i*11+6,25,-17]],tone('#ffe4c4'),1.25);
 }else{
  ball(g,'#ffe1a6',0,12,0,32,14,15);
  ball(g,'#ca702d',0,12,9,28,10,7);
  for(let i=-3;i<=3;i++){
   const y=22-i*i*.95;
   ball(g,'#fff0cc',i*7,y,-4,5,9,6).rotation.z=-.45-i*.15;
   ball(g,'#f6a644',i*6,12+(i%2)*3,15-i*i*.36,3,2,1.5);
  }
 }
 return g;
}
export function meal(name){
 if(name==='taiyaki'||name==='dango'){const f=name==='dango'?dango():taiyaki();f.bite(0);return f}
 const g=new THREE.Group(),root=new THREE.Group();g.add(root);root.scale.setScalar(.001);
 const plated=['salmon','maki','gyoza'].includes(name), pieces=[];
 if(plated){
  dish(root);
  for(let i=0;i<2;i++){
   const p=serving(name);root.add(p);pieces.push(p);
   p.position.set((i%2?1:-1)*(name==='maki'?25:36),12,0);
   if(name==='maki'){p.rotation.x=.40;p.position.y+=6}
  }
 }else if(name==='apple'){
  cyl(root,'#d9af70',0,32,0,3,3,108);
  const a=new THREE.Group();root.add(a);pieces.push(a);
  ball(a,'#ed3434',0,107,0,48,47,47);
  ball(a,'#a71d30',0,149,0,14,6,14);
  ball(a,'#fff7ea',-19,128,34,6,11,3).rotation.z=-.5;
  ball(a,'#ffbfa6',-28,115,37,3);
 }else if(name==='yakitori'){
  cyl(root,'#d9af70',0,60,0,3,3,161);
  for(let i=0;i<4;i++){
   const b=new THREE.Group();pieces.push(b);root.add(b);b.position.y=143-32*i;b.rotation.y=i*.64;
   box(b,'#ad5420',0,0,0,44,26,37,8);
   for(const s of [-1,1])box(b,'#733919',s*9,0,18,3,20,2,1).rotation.z=.23;
   ball(b,'#ef9c43',-4,6,17,7,3,2);
   if(i<3)cyl(b,'#92bd52',0,-16,0,14,14,8).rotation.z=.08;
  }
 }else if(name==='crepe'){
  cyl(root,'#ec8697',0,22,0,27,8,81);
  cyl(root,'#fff6dd',0,52,0,26,23,10);
  cyl(root,'#efb25d',0,84,0,57,23,69);
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4,x=39*Math.cos(a),z=39*Math.sin(a);
   ball(root,'#fff7e1',x,119,z,16,18,16);
   if(i%2){ball(root,'#f04953',x,140,z,13,17,13);for(let j=-1;j<=1;j++)ball(root,'#ffde93',x+j*6,141-j*3,z+12,1.6)}
   else cyl(root,'#ffe489',x,135,z,13,13,8).rotation.x=.6;
  }
  ball(root,'#fff5e6',0,137,0,27);
 }
 if(plated){
  const rests=pieces.map(o=>o.position.clone());
  return {g,pieces,plated,rests,up:.033,eat:.06};
 }
 const edge=name==='yakitori'?[.156,.124,.092,.060,.032]:name==='apple'?[.154,.133,.111,.090,.063]:[.163,.126,.098,.066,.030];
 const start=root.children.map(o=>[o,o.position.y,o.scale.y]);
 return {g,edge,up:0,stages:Array(5),peek:.09,eat:edge[0],upright:true,bite(n){
   if(name==='yakitori'){
     pieces.forEach((o,i)=>o.visible=i>=n);
     const rod=root.children[0];rod.scale.y=(161-32*n)/161;rod.position.y=60-16*n;
   }else if(name==='apple'){
     const fruit=pieces[0];fruit.visible=n<4;fruit.scale.setScalar(1-.18*n);fruit.position.y=-12*n;
     root.children[0].scale.y=1-.06*n;root.children[0].position.y=32-3*n;
   }else{
     for(const [o,y,h] of start){
       o.visible=n<4&&(n===0||y<115)&&(n<3||y<80);
       const ratio=n<2?1:n===2?.75:.54;
       o.position.y=(y+18)*ratio-18;o.scale.y=h*ratio;
     }
   }
 }};

}
