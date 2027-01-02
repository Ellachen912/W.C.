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
 const g=new THREE.Group(), stages=[], colors=[M('#a7c581'),M('#ffe385'),M('#f1a6b8')];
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
import {kitchen} from './kitchen.js?v=meal0102live';
const baked=new Map();
function serving(k){
 if(!baked.has(k)){
  const [pos,idx,colors]=kitchen[k],geo=new THREE.BufferGeometry(),c=new THREE.Color(),rgb=[];
  for(const v of colors){c.set('#'+v);rgb.push(c.r,c.g,c.b)}
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));geo.setIndex(idx);geo.computeVertexNormals();
  baked.set(k,new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:k==='grill'?.25:.52})));
 }
 return baked.get(k).clone()
}
function dish(g){
 box(g,'#153d53',0,4,0,161,9,100,4);
 box(g,'#248689',0,8,0,174,10,115,5);
 box(g,'#fff7df',0,10,0,169,9,110,4);
 for(const s of [-1,1]){
  box(g,'#d69a46',0,14,s*52,162,1.7,1.6,.7);
  box(g,'#d69a46',s*81,14,0,1.6,1.7,103,.7);
 }
}
export function meal(name){
 if(name==='taiyaki'||name==='dango'){const f=name==='dango'?dango():taiyaki();f.upright=name==='dango';f.bite(0);return f}
 const g=new THREE.Group(),root=new THREE.Group();g.add(root);root.scale.setScalar(.001);
 const plated=['sushi','grill','gyoza'].includes(name), pieces=[];
 if(plated){
  dish(root);
  if(name==='grill'){
   for(const side of [-1,1]){
    const sk=serving('grill');root.add(sk);sk.position.set(1,29,side*23);
    sk.rotation.y=-.076;pieces.push(sk);
   }
  }else for(let i=0;i<(name==='sushi'?8:4);i++){
   const k=name==='gyoza'?name:i<4?'maki':'salmon';
   const p=serving(k);root.add(p);pieces.push(p);
   p.position.set((i%4-1.5)*38,15,k==='gyoza'?0:i<4?26:-16);
   if(k==='maki'){p.rotation.x=.24;p.position.y+=4;p.scale.setScalar(.91)}
   else {p.rotation.y=k==="gyoza"?-1.17:1.40;p.scale.setScalar(k==="gyoza"?1.12:.83)}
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
  return {g,pieces,plated,rests,hot:name!=='sushi',up:.033,eat:.06};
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

// Transparent wisps, generated once for all plates. No shadow or depth writes.
let vapour;
export function hotSteam(f){
 if(!f.hot)return ()=>{};
 if(!vapour){
  const canvas=document.createElement('canvas');canvas.width=96;canvas.height=192;
  const c=canvas.getContext('2d');
  for(let j=0;j<80;j++){
   const u=j/80,x=48+Math.sin(u*7)*11,y=178-u*144,r=9+u*23;
   const grad=c.createRadialGradient(x,y,0,x,y,r);
   grad.addColorStop(0,'rgba(255,254,245,'+(.19*Math.sin(Math.PI*u))+')');grad.addColorStop(1,'rgba(255,255,255,0)');
   c.fillStyle=grad;c.fillRect(x-r,y-r,2*r,2*r);
  }
  vapour=new THREE.CanvasTexture(canvas);
 }
 const wisps=Array.from({length:6},()=>{
  const w=new THREE.Sprite(new THREE.SpriteMaterial({map:vapour,transparent:true,depthWrite:false,opacity:0}));
  w.renderOrder=4;f.g.add(w);return w
 });
 return (t,amount=1)=>wisps.forEach((w,i)=>{
  const a=t*.5+i*.5+Math.floor(i/2)*.29,u=a-Math.floor(a),x=Math.floor(i/2)-1;
  w.position.set(x*.043+.010*Math.sin(6*u+i),.057+.081*u,.008*Math.cos(5*u+i));
  w.scale.set(.034+.026*u,.063+.039*u,1);
  w.material.rotation=Math.sin(u*5+i)*.22;
  w.material.opacity=amount*.62*Math.sin(Math.PI*u);w.visible=w.material.opacity>.005;
 });
}
