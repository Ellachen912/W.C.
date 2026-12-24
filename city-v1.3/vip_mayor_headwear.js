import * as THREE from 'three';
import { M, add } from './people.js?v=nb1224c';

const red=M('#ae292f',{roughness:.88});
const cream=M('#fff0d7',{roughness:.9});
const fur=M('#b78158',{roughness:.83});
const pink=M('#e7af96',{roughness:.86});
const antler=M('#986543',{roughness:.8});
const leaf=M('#416d43',{roughness:.79,side:THREE.DoubleSide});
const berry=M('#bc3038',{roughness:.56});
const ball=new THREE.SphereGeometry(1,18,12);

function oval(group,mat,pos,scale,roll=0){
  return add(group,ball,mat,pos,[0,0,roll],scale);
}

function sprig(group,x,y,z,size,tilt=0){
  const sprig=new THREE.Group();
  sprig.position.set(x,y,z);
  sprig.scale.setScalar(size);
  group.add(sprig);
  const outline=new THREE.Shape();
  outline.moveTo(0,0);
  for (const [px,py] of [[-.20,.15],[-.61,.28],[-.38,.41],[-.62,.63],[-.32,.69],[0,1],[.31,.69],[.59,.62],[.37,.43],[.56,.28],[.19,.15],[0,0]]) outline.lineTo(px,py);
  const geometry=new THREE.ExtrudeGeometry(outline,{depth:.045,bevelEnabled:true,bevelThickness:.026,bevelSize:.024,bevelSegments:2});
  add(sprig,geometry,leaf,[0,0,0],[0,0,.56+tilt]);
  add(sprig,geometry,leaf,[0,0,0],[0,0,-.82+tilt],[.91,.87,1]);
  for(const [u,v] of [[-.16,.01],[.16,.09],[.02,-.20]]) oval(sprig,berry,[u,v,.13],[.16,.16,.13]);
  return sprig;
}

function santaHat(){
  const hat=new THREE.Group(); hat.name='聖誕軟帽';
  // Front of the ring is raised a little so the hairline stays visible.
  const bandPath=[];
  for(let i=0;i<=44;i++){
    const a=i/44*Math.PI*2;
    bandPath.push(new THREE.Vector3(.207*Math.cos(a),.122+.012*Math.sin(a),.201*Math.sin(a)));
  }
  add(hat,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bandPath.slice(0,-1),true),60,.026,12,true),cream);

  // The broad lower rings cover the hair. The ring tilt changes gradually as the tip bends.
  const sections=[
    [[0,.124,0],.212,.205,0],[[0,.155,0],.222,.216,0],
    [[-.005,.201,.003],.216,.206,0],[[-.017,.246,.005],.198,.179,.08],
    [[-.046,.286,.008],.164,.148,.16],[[-.090,.313,.010],.119,.112,.38],
    [[-.145,.323,.013],.080,.078,.81],[[-.191,.314,.017],.054,.056,1.40],
    [[-.229,.285,.024],.038,.043,1.90],[[-.253,.250,.033],.025,.030,2.20],
    [[-.263,.218,.040],.012,.017,2.38],
  ];
  const path=new THREE.CatmullRomCurve3(sections.map(([p])=>new THREE.Vector3(...p)),false,'catmullrom');
  const ringShape=new THREE.CatmullRomCurve3(
    sections.map(([,width,depth,tilt])=>new THREE.Vector3(width,depth,tilt)),false,'catmullrom'
  );
  const positions=[],indices=[],segments=40,steps=35;
  for(let i=0;i<=steps;i++){
    const t=i/steps, center=path.getPoint(t);
    const {x:rx,y:rz,z:tilt}=ringShape.getPoint(t);
    const axis=new THREE.Vector3(Math.cos(tilt),Math.sin(tilt),0);
    for(let j=0;j<segments;j++){
      const angle=j/segments*Math.PI*2;
      const p=center.clone().addScaledVector(axis,rx*Math.cos(angle));
      p.z+=rz*Math.sin(angle);
      positions.push(p.x,p.y,p.z);
      if(i===0) continue;
      const a=(i-1)*segments+j,b=(i-1)*segments+(j+1)%segments;
      indices.push(a,a+segments,b,b,a+segments,b+segments);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  add(hat,geometry,red);
  oval(hat,cream,[-.269,.200,.044],[.043,.040,.040]);
  const holly=sprig(hat,.082,.170,.207,.087,-.17);
  holly.rotation.set(-.54,.37,0);
  return hat;
}

function reindeerEar(band,side){
  // A pinched base opens into a shallow cup and tapers to a soft, swept tip.
  const outline=new THREE.Shape();
  outline.moveTo(.003,-.009);
  outline.bezierCurveTo(.025,-.023,.069,-.012,.098,.012);
  outline.bezierCurveTo(.125,.035,.132,.063,.137,.087);
  outline.bezierCurveTo(.138,.094,.135,.097,.130,.096);
  outline.bezierCurveTo(.108,.091,.083,.091,.054,.074);
  outline.bezierCurveTo(.026,.058,.009,.033,.001,.014);
  outline.bezierCurveTo(-.004,.004,-.003,-.005,.003,-.009);

  const contour=outline.getSpacedPoints(32).slice(0,-1);
  const center=new THREE.Vector2(.066,.035);
  const layers=[
    [0,-.025],[.65,-.023],[.93,-.011],[1,0],[.91,.010],[.76,.013],[.64,.009],[.38,.001],[0,-.002],
  ];
  const positions=[],indices=[];
  const geometry=new THREE.BufferGeometry();
  const count=contour.length;
  for(const [ring,[scale,depth]] of layers.entries()){
    for(const [i,point] of contour.entries()){
      const x=THREE.MathUtils.lerp(center.x,point.x,scale);
      const y=THREE.MathUtils.lerp(center.y,point.y,scale);
      positions.push(side*(.199+x),.133+y,.064+depth-.16*x+.15*y);
      if(ring===0) continue;
      const a=(ring-1)*count+i,b=(ring-1)*count+(i+1)%count;
      if(side>0) indices.push(a,b,a+count,b,b+count,a+count);
      else indices.push(a,a+count,b,b,a+count,b+count);
    }
  }
  const inset=5*count*6;
  geometry.addGroup(0,inset,0);
  geometry.addGroup(inset,indices.length-inset,1);
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  add(band,geometry,[fur,pink]);
}

function antlerBand(){
  const band=new THREE.Group(); band.name='聖誕麋鹿髮箍';
  const ring=new THREE.TorusGeometry(.253,.013,9,44,Math.PI*1.04);
  add(band,ring,red,[0,.005,.045],[0,0,-.02]);
  const branch=(side,points,thickness)=>{
    const curve=new THREE.CatmullRomCurve3(points.map(([x,y,z])=>new THREE.Vector3(side*x,y,z)));
    add(band,new THREE.TubeGeometry(curve,9,thickness,7,false),antler);
    const [x,y,z]=points.at(-1);
    oval(band,antler,[side*x,y,z],[thickness,thickness,thickness]);
  };
  for(const side of [-1,1]){
    reindeerEar(band,side);
    branch(side,[[.145,.188,.042],[.165,.235,.033],[.177,.287,.016],[.170,.340,.005]],.018);
    branch(side,[[.167,.248,.029],[.207,.264,.025],[.225,.292,.022]],.014);
    branch(side,[[.176,.282,.017],[.145,.301,.025],[.137,.327,.027]],.012);
    sprig(band,side*.160,.180,.068,.054,side*.30);
    oval(band,red,[side*.157,.174,.089],[.026,.009,.009],side*.31);
  }
  return band;
}

export function createMayorChristmasHeadwear(name){
  return name==='reindeer'?antlerBand():santaHat();
}
