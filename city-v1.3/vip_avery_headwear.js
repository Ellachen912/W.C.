import * as THREE from 'three';
import { M, add } from './people.js?v=nb1224c';

function extrude(outline,depth,bevel){
  return new THREE.ExtrudeGeometry(outline,{
    depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,
    bevelSegments:2,curveSegments:8,
  });
}

let bowFabric;
function ribbonMaterial(){
  if(bowFabric)return bowFabric;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const g=canvas.getContext('2d');
  g.fillStyle='#bc3443';g.fillRect(0,0,128,128);
  for(let n=8;n<128;n+=29){
    g.fillStyle='rgba(107,27,43,.52)';g.fillRect(n,0,11,128);g.fillRect(0,n,128,11);
    g.fillStyle='rgba(252,172,165,.68)';g.fillRect(n+14,0,2,128);g.fillRect(0,n+14,128,2);
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  bowFabric=M('#ffffff',{map,roughness:.82});
  return bowFabric;
}

function ribbonGeometry(outline){
  const geometry=extrude(outline,.13,.05);
  const position=geometry.attributes.position;
  const uv=geometry.attributes.uv;
  for(let i=0;i<position.count;i++)uv.setXY(i,(position.getX(i)+1.28)/2.56,(position.getY(i)+.82)/1.54);
  return geometry;
}

function cookieOutline(){
  const shape=new THREE.Shape();
  shape.moveTo(-.17,.16);
  shape.bezierCurveTo(-.56,.45,-.37,.86,0,.85);
  shape.bezierCurveTo(.37,.86,.56,.45,.17,.16);
  shape.bezierCurveTo(.39,.14,.65,.25,.66,.02);
  shape.quadraticCurveTo(.66,-.13,.33,-.19);
  shape.quadraticCurveTo(.29,-.24,.44,-.52);
  shape.bezierCurveTo(.55,-.80,.24,-.92,.10,-.68);
  shape.lineTo(0,-.50);
  shape.lineTo(-.10,-.68);
  shape.bezierCurveTo(-.24,-.92,-.55,-.80,-.44,-.52);
  shape.quadraticCurveTo(-.29,-.24,-.33,-.19);
  shape.quadraticCurveTo(-.66,-.13,-.66,.02);
  shape.bezierCurveTo(-.65,.25,-.39,.14,-.17,.16);
  return shape;
}

export function createAveryGingerbreadBow(){
  const clip=new THREE.Group();
  clip.name='Avery 薑餅人蝴蝶結髮夾';
  clip.scale.setScalar(.058);
  const bow=ribbonMaterial();
  const cookie=M('#b97945',{roughness:.79});
  const icing=M('#fff0db',{roughness:.82});
  const sugar=M('#d58da9',{roughness:.73});
  const bead=new THREE.SphereGeometry(1,12,8);

  for(const side of [-1,1]){
    const loop=new THREE.Shape();
    loop.moveTo(0,0);
    loop.bezierCurveTo(side*.40,.22,side*.78,.63,side*1.13,.60);
    loop.quadraticCurveTo(side*1.35,.23,side*1.11,-.22);
    loop.quadraticCurveTo(side*.68,-.31,0,0);
    add(clip,ribbonGeometry(loop),bow,[0,0,.16]);
    const tail=new THREE.Shape();
    tail.moveTo(side*.20,.04);
    tail.quadraticCurveTo(side*.72,-.15,side*1.00,-.62);
    tail.lineTo(side*.70,-.55);
    tail.lineTo(side*.57,-.76);
    tail.quadraticCurveTo(side*.43,-.28,0,-.13);
    tail.closePath();
    add(clip,ribbonGeometry(tail),bow,[0,0,.09]);
  }

  const gingerbread=new THREE.Group();
  clip.add(gingerbread);
  gingerbread.position.set(.01,-.02,.29);
  gingerbread.rotation.z=.10;
  gingerbread.scale.setScalar(.86);
  add(gingerbread,extrude(cookieOutline(),.13,.045),cookie);
  const dot=(x,y,r,material)=>add(gingerbread,bead,material,[x,y,.166],[0,0,0],[r,r,r*.43]);
  dot(-.13,.55,.048,icing);
  dot(.13,.55,.048,icing);
  dot(0,-.07,.060,sugar);
  dot(0,-.25,.053,icing);
  for(const points of [
    [[-.14,.39],[0,.32],[.14,.39]],
    [[-.53,.09],[-.48,.025],[-.51,-.064]],
    [[.53,.09],[.48,.025],[.51,-.064]],
    [[-.40,-.59],[-.31,-.64],[-.22,-.62]],
    [[.40,-.59],[.31,-.64],[.22,-.62]],
  ]){
    const curve=new THREE.CatmullRomCurve3(points.map(([x,y])=>new THREE.Vector3(x,y,.166)));
    add(gingerbread,new THREE.TubeGeometry(curve,9,.024,6),icing);
  }
  return clip;
}
