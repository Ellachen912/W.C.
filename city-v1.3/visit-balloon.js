import * as THREE from 'three';
import {add, mat, rbox} from './lib.js';

export const BALLOON_STANDS={
  dino:[-1.34,2.13],
  aquarium:[-1.38,2.72],
  zoo:[-.97,1.49],
};
const colors={dino:'#e98561',aquarium:'#509fb4',zoo:'#e7ad58'};
const knots={dino:[.051,-.118],aquarium:[-.029,-.119],zoo:[.038,-.121]};
function oval(root,color,x,y,z,sx,sy,sz,options){
  const m=add(new THREE.Mesh(new THREE.SphereGeometry(1,12,8),mat(color,options)),root);
  m.position.set(x,y,z); m.scale.set(sx,sy,sz);return m;
}
// A continuous, beveled foil silhouette with printed spots on both faces.
const giraffeWidth=.38, giraffeHeight=.49, giraffeMinX=-.19, giraffeMinY=-.16;
const foil={roughness:.30,metalness:.13};
let giraffeShape, giraffeFace, giraffeRibbon;

function foilGeometry(shape,[minX,minY,width,height]){
  const g=new THREE.ExtrudeGeometry(shape,{curveSegments:8,depth:.037,bevelEnabled:true,bevelSegments:3,bevelSize:.012,bevelThickness:.025,steps:1});
  g.translate(0,0,-.0185);
  const pos=g.getAttribute('position'),uv=g.getAttribute('uv');
  for(let i=0;i<pos.count;i++) uv.setXY(i,(pos.getX(i)-minX)/width,(pos.getY(i)-minY)/height);
  return g;
}

function fillInk(ctx,color,path){
  ctx.fillStyle=color;ctx.beginPath();path(ctx);ctx.closePath();ctx.fill();
}
function inkOval(ctx,color,x,y,rx,ry){
  fillInk(ctx,color,p=>p.ellipse(x,y,rx,ry,0,0,Math.PI*2));
}
function foilPrint([minX,minY,width,height],background,paint){
  const canvas=document.createElement('canvas');canvas.width=384;canvas.height=320;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=background;ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.translate(-minX*canvas.width/width,canvas.height+minY*canvas.height/height);
  ctx.scale(canvas.width/width,-canvas.height/height);
  paint(ctx);
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({map,...foil});
}
function foilMesh(shape,bounds,background,paint){
  return [foilGeometry(shape,bounds),foilPrint(bounds,background,paint)];
}
const profileFoils={};
function rexFoil(){
  const shape=new THREE.Shape();
  shape.moveTo(-.218,.045);
  shape.bezierCurveTo(-.164,.025,-.131,.053,-.084,.065);
  shape.quadraticCurveTo(-.028,.093,.014,.076);
  shape.quadraticCurveTo(.039,.093,.054,.126);
  shape.quadraticCurveTo(.078,.159,.129,.151);
  shape.quadraticCurveTo(.145,.151,.151,.141);
  shape.bezierCurveTo(.192,.143,.219,.137,.220,.107);
  shape.quadraticCurveTo(.226,.082,.206,.074);
  shape.quadraticCurveTo(.221,.064,.202,.052);
  shape.quadraticCurveTo(.168,.033,.123,.044);
  shape.quadraticCurveTo(.100,.045,.093,.013);
  shape.lineTo(.128,-.007);shape.quadraticCurveTo(.145,-.026,.119,-.026);
  shape.lineTo(.070,-.015);shape.quadraticCurveTo(.062,-.039,.041,-.050);
  shape.lineTo(.059,-.088);shape.quadraticCurveTo(.091,-.095,.083,-.109);
  shape.quadraticCurveTo(.066,-.126,.034,-.114);shape.lineTo(.009,-.089);
  shape.lineTo(-.005,-.062);shape.lineTo(-.037,-.087);
  shape.quadraticCurveTo(-.016,-.098,-.025,-.109);
  shape.quadraticCurveTo(-.046,-.123,-.076,-.108);
  shape.quadraticCurveTo(-.088,-.100,-.079,-.082);shape.lineTo(-.061,-.035);
  shape.quadraticCurveTo(-.089,-.021,-.093,.002);
  shape.quadraticCurveTo(-.151,-.009,-.219,.028);
  shape.quadraticCurveTo(-.233,.037,-.218,.045);
  return foilMesh(shape,[-.25,-.145,.50,.33],colors.dino,ctx=>{
    fillInk(ctx,'#ffbc7e',p=>{
      p.moveTo(-.081,.008);p.bezierCurveTo(-.032,-.016,.064,.001,.107,.051);
      p.bezierCurveTo(.128,.038,.147,.036,.169,.038);
      p.bezierCurveTo(.125,.030,.097,.023,.083,-.008);
      p.bezierCurveTo(.057,-.056,-.010,-.071,-.062,-.037);
    });
    for(const [x,y,width] of [[-.146,.033,.010],[-.110,.044,.012],[-.072,.060,.015],[-.036,.072,.018],[.001,.070,.016]]){
      fillInk(ctx,'#ab4e40',p=>{
        p.moveTo(x-width,y+.012);p.quadraticCurveTo(x,y-.031,x+width,y+.01);
        p.quadraticCurveTo(x,y+.02,x-width,y+.012);
      });
    }
    fillInk(ctx,'#663841',p=>{
      p.moveTo(.208,.088);p.quadraticCurveTo(.160,.079,.128,.064);
      p.quadraticCurveTo(.164,.042,.207,.069);p.quadraticCurveTo(.212,.076,.208,.088);
    });
    for(const [x,y] of [[.158,.072],[.175,.077],[.192,.081]]){
      fillInk(ctx,'#fff0c6',p=>{p.moveTo(x-.007,y);p.lineTo(x+.006,y+.004);p.lineTo(x+.003,y-.010);});
    }
    inkOval(ctx,'#fff0c6',.133,.109,.017,.015);
    inkOval(ctx,'#452f36',.138,.109,.010,.011);
    inkOval(ctx,'#fff6e3',.141,.113,.003,.003);
    inkOval(ctx,'#8e4540',.197,.109,.006,.004);
    fillInk(ctx,'#bc5542',p=>{
      p.moveTo(.021,-.004);p.quadraticCurveTo(.034,-.023,.062,-.016);
      p.quadraticCurveTo(.074,-.025,.062,-.030);p.quadraticCurveTo(.031,-.034,.021,-.004);
    });
  });
}

function whaleFoil(){
  const shape=new THREE.Shape();
  shape.moveTo(.215,.045);
  shape.bezierCurveTo(.221,.005,.184,-.030,.132,-.053);
  shape.quadraticCurveTo(.095,-.068,.056,-.064);
  shape.quadraticCurveTo(.020,-.102,-.020,-.112);
  shape.quadraticCurveTo(-.055,-.121,-.048,-.101);
  shape.quadraticCurveTo(-.047,-.081,-.017,-.057);
  shape.bezierCurveTo(-.079,-.048,-.134,-.020,-.160,.017);
  shape.quadraticCurveTo(-.205,.019,-.229,.049);
  shape.quadraticCurveTo(-.235,.062,-.214,.059);
  shape.quadraticCurveTo(-.176,.054,-.159,.059);
  shape.quadraticCurveTo(-.155,.082,-.117,.105);
  shape.quadraticCurveTo(-.096,.116,-.104,.096);
  shape.quadraticCurveTo(-.106,.064,-.129,.038);
  shape.bezierCurveTo(-.081,.005,-.044,.021,-.018,.044);
  shape.quadraticCurveTo(-.012,.061,-.026,.076);
  shape.quadraticCurveTo(-.012,.085,.013,.063);
  shape.bezierCurveTo(.080,.098,.208,.104,.215,.045);
  return foilMesh(shape,[-.25,-.15,.50,.29],colors.aquarium,ctx=>{
    fillInk(ctx,'#bde7df',p=>{
      p.moveTo(-.183,.023);p.bezierCurveTo(-.110,-.022,.012,-.041,.089,-.036);
      p.quadraticCurveTo(.170,-.033,.217,.024);
      p.lineTo(.231,-.134);p.lineTo(-.183,-.135);
    });
    fillInk(ctx,'#277184',p=>{
      p.moveTo(.085,-.030);p.quadraticCurveTo(.054,-.086,-.027,-.112);
      p.quadraticCurveTo(-.067,-.125,-.041,-.089);
      p.quadraticCurveTo(-.017,-.049,.044,-.025);p.quadraticCurveTo(.066,-.017,.085,-.030);
    });
    fillInk(ctx,'#7ac8d4',p=>{
      p.moveTo(.015,.040);p.quadraticCurveTo(.095,.093,.174,.058);
      p.quadraticCurveTo(.194,.048,.185,.042);p.quadraticCurveTo(.100,.068,.015,.040);
    });
    ctx.strokeStyle='#286778';ctx.lineWidth=.004;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(.202,.016);ctx.quadraticCurveTo(.158,-.019,.105,-.007);ctx.stroke();
    inkOval(ctx,'#224d5e',.126,.024,.010,.012);
    inkOval(ctx,'#ecf9ec',.130,.028,.003,.004);
  });
}

function giraffeGeometry(){
  const face=new THREE.Shape();
  face.moveTo(-.151,.027);
  face.quadraticCurveTo(-.17,.073,-.126,.088);
  face.bezierCurveTo(-.086,.106,-.043,.077,-.004,.087);
  face.bezierCurveTo(.028,.098,.039,.176,.052,.227);
  face.quadraticCurveTo(.057,.246,.071,.253);
  face.quadraticCurveTo(.054,.291,.087,.278);
  face.quadraticCurveTo(.099,.273,.104,.260);
  face.quadraticCurveTo(.139,.270,.144,.249);
  face.quadraticCurveTo(.169,.251,.174,.230);
  face.quadraticCurveTo(.179,.206,.145,.202);
  face.quadraticCurveTo(.127,.196,.106,.207);
  face.bezierCurveTo(.096,.161,.074,.079,.062,.034);
  face.quadraticCurveTo(.057,.009,.054,-.017);
  face.lineTo(.058,-.108);face.quadraticCurveTo(.039,-.125,.018,-.112);face.lineTo(.005,-.025);
  face.quadraticCurveTo(-.035,-.039,-.078,-.027);
  face.lineTo(-.097,-.111);face.quadraticCurveTo(-.116,-.125,-.135,-.110);face.lineTo(-.125,-.018);
  face.quadraticCurveTo(-.146,-.006,-.151,.027);
  return foilGeometry(face,[giraffeMinX,giraffeMinY,giraffeWidth,giraffeHeight]);
}

function giraffePrint(){
  const canvas=document.createElement('canvas');canvas.width=256;canvas.height=320;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#ffc65e';ctx.fillRect(0,0,256,320);
  ctx.save();
  ctx.translate(-giraffeMinX*256/giraffeWidth,320+giraffeMinY*320/giraffeHeight);
  ctx.scale(256/giraffeWidth,-320/giraffeHeight);
  ctx.fillStyle='#a75d38';
  for(const [j,[x,y,rx,ry]] of [
    [-.119,.053,.023,.019],[-.067,.064,.021,.017],[-.022,.053,.019,.015],[-.090,.022,.025,.017],
    [-.043,.015,.018,.019],[.006,.012,.019,.016],[.035,.059,.015,.019],[.050,.099,.015,.018],
    [.065,.131,.014,.017],[.074,.172,.015,.019],[.083,.200,.012,.012],
    [-.113,-.054,.010,.017],[.030,-.054,.011,.017],[-.125,.014,.015,.013],
  ].entries()){
    const points=Array.from({length:6},(_,i)=>{
      const a=(i+j*.13)*Math.PI/3,r=.82+.16*Math.sin(i*4.21+j*1.3);
      return [x+rx*Math.cos(a)*r,y+ry*Math.sin(a)*r];
    });
    ctx.beginPath();
    for(let i=0;i<points.length;i++){
      const [x0,y0]=points[i],[xn,yn]=points[(i+1)%points.length];
      if(i===0){const tail=points.at(-1);ctx.moveTo((x0+tail[0])/2,(y0+tail[1])/2);}
      ctx.quadraticCurveTo(x0,y0,(x0+xn)/2,(y0+yn)/2);
    }
    ctx.fill();
  }
  const ovalInk=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill();};
  ovalInk('#ffe3a4',.154,.223,.023,.014);
  ovalInk('#52372d',.120,.244,.008,.009);
  ovalInk('#fff6d7',.122,.247,.0027,.003);
  ovalInk('#a05f43',.165,.225,.0037,.0028);
  ctx.restore();
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({map,...foil});
}

function addGiraffeFoil(root){
  giraffeShape??=giraffeGeometry();
  giraffeFace??=giraffePrint();
  add(new THREE.Mesh(giraffeShape,[giraffeFace,giraffeFace]),root);
  const gold='#e9a84b',dark='#9b5c3a';
  // The other two legs sit behind the printed side profile.
  for(const [x,y,angle] of [[-.069,-.057,-.07],[-.011,-.057,.11]]){
    const leg=oval(root,gold,x,y,-.036,.016,.060,.019,foil);leg.rotation.z=angle;
    oval(root,dark,x,-.111,-.036,.019,.014,.020,foil);
  }
  for(const x of [-.117,.038])oval(root,dark,x,-.109,.002,.020,.014,.026,foil);
  for(const [x,y,z] of [[.108,.271,.020],[.130,.267,-.021]]){
    oval(root,gold,x,y+.012,z,.009,.024,.010,foil);
    oval(root,dark,x,y+.031,z,.010,.010,.011,foil);
  }
  const tail=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-.137,.052,0),new THREE.Vector3(-.166,.034,0),new THREE.Vector3(-.177,-.004,0),
  ]);
  add(new THREE.Mesh(new THREE.TubeGeometry(tail,7,.007,5,false),mat(gold,foil)),root);
  oval(root,dark,-.177,-.004,0,.011,.016,.010,foil);
}

function foilRibbon(height,width){
  giraffeRibbon??=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0,0,0),new THREE.Vector3(.022,.25,.012),new THREE.Vector3(-.017,.57,-.014),
    new THREE.Vector3(.009,.84,.008),new THREE.Vector3(0,1,0),
  ]),11,.0033,5,false);
  const ribbon=new THREE.Mesh(giraffeRibbon,mat('#f3e6c8',{roughness:.88}));
  ribbon.scale.set(width,height,width);
  return ribbon;
}

export function makeVisitBalloon(kind){
  const root=new THREE.Group();
  if(kind==='zoo'){
    addGiraffeFoil(root);
  }else{
    const [geometry,material]=profileFoils[kind]??=(kind==='aquarium'?whaleFoil():rexFoil());
    add(new THREE.Mesh(geometry,[material,material]),root);
  }
  const knot=add(new THREE.Mesh(new THREE.ConeGeometry(.015,.026,6),mat(colors[kind])),root);
  const [x,y]=knots[kind];
  knot.position.set(x,y,0);
  root.traverse(o=>{o.castShadow=false;o.receiveShadow=false;o.userData.noRay=true;});
  return root;
}

export function makeHeldVisitBalloon(kind,scale=1){
  const group=new THREE.Group();
  const [x,y]=knots[kind];
  const string=foilRibbon(.57+y-.013,.83);
  group.add(string);
  string.castShadow=false;
  const balloon=makeVisitBalloon(kind);
  balloon.position.set(-x,.57,0);
  group.add(balloon);
  group.position.z=.025;
  group.scale.setScalar(scale);
  return group;
}

export function makeDeerHeadband(radius){
  const group=new THREE.Group();
  const band=add(new THREE.Mesh(new THREE.TorusGeometry(radius,.018,7,22,Math.PI*.91),mat('#aa785b')),group);
  band.rotation.z=.045*Math.PI;
  band.position.z=.018;
  const wood=mat('#8a6043'), cream=mat('#ad825c');
  for(const side of [-1,1]){
    const at=(x,y,z)=>new THREE.Vector3(side*x*radius,y*radius,z*radius);
    const branch=(coords,width,color)=>{
      const curve=new THREE.CatmullRomCurve3(coords.map(p=>at(...p)));
      add(new THREE.Mesh(new THREE.TubeGeometry(curve,7,width*radius,5,false),color),group);
    };
    branch([[.47,.88,.07],[.70,1.17,.01],[.86,1.48,-.13],[.88,1.79,-.17]],.087,wood);
    branch([[.72,1.23,.01],[1.03,1.30,-.07],[1.16,1.51,-.12]],.064,cream);
    branch([[.83,1.43,-.08],[.60,1.53,-.13],[.56,1.73,-.17]],.058,cream);
  }
  group.traverse(o=>{o.castShadow=false;o.receiveShadow=false;});
  return group;
}

export function addVisitBalloonStand(parent,kind){
  const [x,z]=BALLOON_STANDS[kind];
  const group=new THREE.Group();
  parent.add(group);
  group.position.set(x,.065,z);
  rbox(.40,.31,.29,'#367867',0,0,0,.035,group);
  rbox(.46,.054,.34,'#fff0cb',0,.31,0,.024,group);
  const scale=kind==='zoo'?.52:.44;
  const [knotX,knotY]=knots[kind];
  for(const [i,dx] of [-.216,0,.216].entries()){
    const height=[.18,.30,.22][i],z=[-.018,-.083,.008][i];
    const line=foilRibbon(height,1);
    line.position.set(dx,.363,z);
    group.add(line);
    const balloon=makeVisitBalloon(kind);
    balloon.position.set(dx-knotX*scale,.363+height-(knotY-.013)*scale,z);
    balloon.scale.setScalar(scale);
    group.add(balloon);
  }
  if(kind==='zoo'){
    const antlers=makeDeerHeadband(.073);
    antlers.position.set(.24,.37,-.02);
    group.add(antlers);
  }
  group.traverse(o=>{o.userData.noRay=true;});
  return group;
}
