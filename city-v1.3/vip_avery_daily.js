import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, add } from './people.js?v=nb1224d';

const cream=M('#fff4e7',{roughness:.86});
const lilac=M('#a994cb',{roughness:.86});
const blush=M('#dd9aaf',{roughness:.72});
const outsole=M('#aa737e',{roughness:.86});
const leather=M('#edb1c1',{roughness:.58});
const sleeveCotton=M('#c7b5e6',{roughness:.89});
const thread=M('#fde5e5',{roughness:.7});
const brass=M('#ecc382',{roughness:.55,metalness:.12});
const earFur=M('#fff0e9',{roughness:.91});
const earLining=M('#d997aa',{roughness:.94});
const ball=new THREE.SphereGeometry(1,16,10);
let cotton;

function daisy(g,x,y,r){
  g.fillStyle='#faf0ee';
  for(let j=0;j<5;j++){
    const a=j*Math.PI*2/5;
    g.beginPath();
    g.ellipse(x+Math.cos(a)*r*.51,y+Math.sin(a)*r*.51,r*.45,r*.29,a,0,Math.PI*2);
    g.fill();
  }
  g.fillStyle='#e7ba78';
  g.beginPath();g.arc(x,y,r*.25,0,Math.PI*2);g.fill();
}

function dressCotton(){
  if(cotton)return cotton;
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=256;
  const g=canvas.getContext('2d');
  g.fillStyle='#c7b5e6';g.fillRect(0,0,512,256);
  for(let x=0;x<512;x+=4){
    g.fillStyle=x%16===0?'rgba(255,255,255,.12)':'rgba(112,80,153,.05)';
    g.fillRect(x,0,1,256);
  }
  for(let y=0;y<256;y+=5){
    g.fillStyle='rgba(253,242,255,.10)';g.fillRect(0,y,512,1);
  }
  g.fillStyle='#f1e5f4';g.fillRect(0,238,512,18);
  g.strokeStyle='#9e83bd';g.lineWidth=1.2;
  g.beginPath();g.moveTo(0,240);g.lineTo(512,240);g.stroke();
  for(let x=0;x<=512;x+=16){
    g.fillStyle='#d0badb';g.beginPath();g.arc(x,254,2,0,Math.PI*2);g.fill();
  }
  for(const [x,y,r] of [[14,208,8],[40,190,6],[68,217,7],[103,194,8],[130,216,6],
    [160,193,7],[186,216,7],[220,192,6],[244,218,8],[276,192,6],[309,215,8],
    [340,193,7],[368,216,6],[396,192,8],[424,215,7],[453,193,6],[485,215,8]]){
    daisy(g,x,y,r);
  }
  const tex=new THREE.CanvasTexture(canvas);
  tex.userData.vipTag='dress';   // 12-17 V6 草裙舞：換衣服時用這個標記找到洋裝
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.wrapS=THREE.RepeatWrapping;
  tex.anisotropy=4;
  cotton=M('#ffffff',{map:tex,roughness:.9,side:THREE.DoubleSide});
  return cotton;
}

export function addAveryDailyDress(body,lathe){
  const profile=[[0,.219],[.165,.219],[.183,.228],[.185,.243],[.168,.286],[.149,.333],
    [.124,.369],[.118,.386],[.126,.413],[.118,.455],[.107,.49],[.072,.515],[.054,.525],[0,.525]];
  const geometry=lathe(profile,90);
  const pos=geometry.attributes.position;
  const uv=geometry.attributes.uv;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const angle=Math.atan2(x,z);
    const fold=1-THREE.MathUtils.smoothstep(y,.228,.378);
    const flare=1+fold*(.047*Math.cos(10*angle)+.011*Math.sin(20*angle));
    pos.setXYZ(i,x*flare,y+fold*.003*Math.cos(10*angle),z*.81*flare);
    uv.setY(i,(y-.219)/(.525-.219));
  }
  geometry.computeVertexNormals();
  const dress=add(body,geometry,dressCotton());
  dress.name='Avery daily lavender dress';
  for(const side of [-1,1]){
    add(dress,ball,cream,[side*.032,.491,.077],[.13,side*.26,side*.28],[.035,.014,.017]);
  }
  for(const [y,z] of [[.453,.098],[.429,.105]]){
    add(dress,ball,brass,[0,y,z],[0,0,0],[.006,.006,.003]);
  }
  return dress;
}

export function addAveryDailySleeve(arm){
  add(arm,ball,sleeveCotton,[0,-.008,0],[0,0,0],[.045,.046,.046]).userData={averySleeve:true,noMerge:1,keep:1};   // 12-17 V6 草裙舞：袖子換衣服要找得到
  add(arm,new THREE.TorusGeometry(.037,.005,7,20),lilac,[0,-.043,0],[Math.PI/2,0,0]).userData={averySleeve:true,noMerge:1,keep:1};
}

export function addAveryDailyShoes(leg,side){
  add(leg,new THREE.CylinderGeometry(.045,.044,.069,20),cream,[0,-.181,0]);
  add(leg,new THREE.TorusGeometry(.045,.005,8,24),cream,[0,-.153,0],[Math.PI/2,0,0]);
  for(let i=0;i<12;i++){
    const a=Math.PI*2*i/12;
    add(leg,ball,cream,[.043*Math.cos(a),-.150,.043*Math.sin(a)],[0,0,0],[.006,.006,.006]);
  }

  const soleShape=new RoundedBoxGeometry(.111,.111,.139,4,.035);
  soleShape.scale(1,.19,1);
  const sole=add(leg,soleShape,outsole,[0,-.249,.026]);
  sole.name='Avery daily Mary Janes';
  const upper=new RoundedBoxGeometry(.106,.106,.131,4,.032);
  upper.scale(1,.46,1);
  add(leg,upper,leather,[0,-.227,.026]);
  add(leg,ball,leather,[0,-.216,-.018],[0,0,0],[.047,.025,.030]);

  const strap=new THREE.CatmullRomCurve3([
    [-.046,-.214,.031],[-.038,-.197,.037],[0,-.187,.051],[.038,-.197,.037],[.046,-.214,.031],
  ].map(([x,y,z])=>new THREE.Vector3(x,y+.195,z)));
  add(leg,new THREE.TubeGeometry(strap,14,.0065,8),blush,[0,-.195,0]);
  for(let j=-3;j<=3;j++){
    const x=j*.009;
    add(leg,ball,thread,[x,-.203-.00036*j*j,.066-.00105*j*j],[0,0,0],[.0025,.0011,.0011]);
  }
  const flower=new THREE.Group();
  flower.position.set(side*.044,-.196,.039);
  flower.rotation.y=side*.63;
  leg.add(flower);
  for(let i=0;i<5;i++){
    const a=i*Math.PI*2/5;
    add(flower,ball,cream,[Math.cos(a)*.007,Math.sin(a)*.007,0],[0,0,a],[.006,.004,.0028]);
  }
  add(flower,ball,brass,[0,0,.0025],[0,0,0],[.004,.004,.0026]);
}

function rabbitEar(){
  const outline=new THREE.Shape();
  outline.moveTo(-.020,0);
  outline.bezierCurveTo(-.040,.039,-.054,.108,-.049,.158);
  outline.bezierCurveTo(-.046,.199,-.025,.238,-.004,.241);
  outline.bezierCurveTo(.022,.248,.046,.219,.052,.178);
  outline.bezierCurveTo(.063,.112,.045,.063,.023,.004);
  outline.quadraticCurveTo(0,-.009,-.020,0);
  const contour=outline.getSpacedPoints(36).slice(0,-1);
  const layers=[[0,-.030],[.62,-.030],[.91,-.018],[1,-.004],[.95,.012],[.78,.017],[.65,.011],[.38,.002],[0,-.002]];
  const positions=[],indices=[];
  const geometry=new THREE.BufferGeometry();
  const count=contour.length;
  for(const [ring,[scale,depth]] of layers.entries()){
    for(const [i,point] of contour.entries()){
      const x=point.x*scale;
      const y=.119+(point.y-.119)*scale;
      positions.push(x,y,depth-.46*y*y+.09*x);
      if(ring===0)continue;
      const a=(ring-1)*count+i,b=(ring-1)*count+(i+1)%count;
      indices.push(a,a+count,b,b,a+count,b+count);
    }
  }
  const rim=5*count*6;
  geometry.addGroup(0,rim,0);
  geometry.addGroup(rim,indices.length-rim,1);
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function createAveryRabbitBand(radius){
  const band=new THREE.Group();
  band.name='Avery daily rabbit ears';
  band.position.set(0,.002,.057);
  band.rotation.x=.05;
  const r=radius*1.10;
  add(band,new THREE.TorusGeometry(r,.012,9,44,Math.PI*.96),lilac,[0,0,0],[0,0,Math.PI*.02]);
  const geometry=rabbitEar();
  const ears=[];
  for(const side of [-1,1]){
    const hinge=new THREE.Group();
    hinge.position.set(side*.084,Math.sqrt(r*r-.084**2)-.004,0);
    hinge.rotation.set(0,side*.10,-side*(side>0?.23:.16));
    hinge.scale.setScalar(side>0?.93:1);
    add(hinge,geometry,[earFur,earLining]);
    band.add(hinge);
    ears.push(hinge);
  }
  return {band,ears};
}
