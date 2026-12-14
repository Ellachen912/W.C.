import { mergeDecorations } from './exact-batches.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as T from 'three';
import * as L from './lib.js';
import {BALLOON_STANDS, addVisitBalloonStand, makeHeldVisitBalloon} from './visit-balloon.js?v=cityReview1';

export const museumX=6.3, museumZ=-4.2*Math.sqrt(3)/2;
export const balloonPoint=BALLOON_STANDS.dino;
export const visitorPath=[[0,1.92],[-.32,2.02],[-.86,2.18],[-.55,2.65],[0,3.30]];
/* 12-08 家長：恐龍博物館的柵欄（12-06 往內收到 3.78）壓到小火車軌道 → 軌道整圈縮小一點（3.62→3.38） */
const RR=3.38, RK=RR/3.62;
const points=[];
for(let i=0;i<6;i++){
  const vertex=j=>new T.Vector3(RR*Math.cos(j*Math.PI/3),0,RR*Math.sin(j*Math.PI/3));
  const here=vertex(i);
  points.push(here.clone().lerp(vertex(i-1),.14),here.clone().lerp(vertex(i+1),.14));
}
export const rail=new T.CatmullRomCurve3(points,true,'centripetal');
export const trackLength=rail.getLength();
const palette={teal:'#318e78',sun:'#efb952',coral:'#e77b61',cream:'#fff2cd',ink:'#30474b'};
const group=(name,parent)=>{const g=new T.Group();g.name=name;parent.add(g);return g;};
function orb(g,x,y,z,w,h,d,c){
  const mesh=L.add(new T.Mesh(new T.SphereGeometry(1,10,7),L.mat(c)),g);
  mesh.position.set(x,y,z);mesh.scale.set(w,h,d);return mesh;
}
function cone(g,a,b,r,c,end=0){
  const first=new T.Vector3(...a),last=new T.Vector3(...b),diff=last.clone().sub(first);
  const m=L.add(new T.Mesh(new T.CylinderGeometry(end,r,diff.length(),8),L.mat(c)),g);
  m.position.copy(first).lerp(last,.5);m.quaternion.setFromUnitVectors(T.Object3D.DEFAULT_UP,diff.normalize());
  return m;
}
function triceratops(g,c){
  orb(g,0,0,0,.27,.26,.085,c);
  orb(g,0,-.055,.13,.19,.17,.15,c);
  orb(g,0,-.105,.24,.13,.07,.082,c);
  for(const s of [-1,1]){
    orb(g,s*.133,.028,.218,.025,.027,.015,palette.ink);
    cone(g,[s*.132,.104,.167],[s*.166,.212,.244],.040,palette.cream);
  }
  cone(g,[0,-.022,.255],[0,.054,.338],.035,palette.cream);
}
export function addDinoTrain(park){
  const railway=group('Dinosaur train loop',park);
  for(const [offset,width,height,color] of [[0,.37,.100,'#b9a181'],[-.106,.025,.123,'#5d6966'],[.106,.025,.123,'#5d6966']]){
    const vertices=[],indices=[];
    const slices=128;
    for(let i=0;i<=slices;i++){
      const t=i/slices,p=rail.getPointAt(t),d=rail.getTangentAt(t);
      for(const edge of [-width/2,width/2])vertices.push(p.x-d.z*(offset+edge),height,p.z+d.x*(offset+edge));
      if(i){const k=i*2;indices.push(k-2,k-1,k,k,k-1,k+1);}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();
    L.add(new T.Mesh(geo,L.mat(color,{side:T.DoubleSide})),railway);
  }
  for(let i=0;i<84;i++){
    const t=i/84,p=rail.getPointAt(t),d=rail.getTangentAt(t);
    L.rbox(.29,.014,.041,'#887051',p.x,.105,p.z,.002,railway).rotation.y=Math.atan2(d.x,d.z);
  }
  for(let i=0;i<6;i++)L.rbox(.10,.016,.44,i%2?'#f4e2ad':'#f9ecc8',-.25+i*.10,.125,3.13*RK,.003,railway);
  for(let i=0;i<5;i++){
    const crossing=L.rbox(.075,.015,.39,i%2?'#f4e2ad':'#f9ecc8',2.87*RK,.125,-1.28*RK,.003,railway);
    crossing.rotation.y=Math.PI/2;
    crossing.position.z+=(i-2)*.084;
  }
  const cars=[];
  for(const [i,c] of [palette.teal,palette.coral,palette.sun].entries()){
    const car=group(i?'Train carriage':'Triceratops locomotive',park);car.userData.moving=true;cars.push(car);
    L.rbox(.34,.103,.53,palette.ink,0,.058,0,.024,car);
    L.rbox(.34,.17,.51,c,0,.154,-.023,.035,car);
    for(const side of [-1,1])for(const z of [-.15,.15]){
      const wheel=L.cyl(.060,.060,.038,palette.ink,side*.171,.052,z,8,car);
      wheel.position.y=.062;wheel.rotation.z=Math.PI/2;
      orb(car,side*.194,.062,z,.012,.031,.031,palette.sun);
    }
    if(i===0){
      const nose=group('Dinosaur face',car);nose.position.set(0,.34,.150);nose.scale.setScalar(.68);triceratops(nose,palette.teal);
      L.rbox(.28,.075,.215,palette.cream,0,.382,-.15,.024,car);
      L.rbox(.24,.152,.19,c,0,.238,-.15,.025,car);
    }else{
      for(const side of [-1,1])L.rbox(.035,.118,.43,palette.cream,side*.163,.239,-.02,.015,car);
      L.rbox(.31,.082,.08,c,0,.273,-.25,.022,car);
    }
  }
  for(const car of cars)mergeDecorations(car);
  const station=group('Dinosaur train stop',park);
  L.rbox(.80,.050,.30,'#e4bc78',-.86,.066,2.31,.023,station);
  for(const x of [-1.13,-.59])L.cyl(.025,.027,.47,palette.teal,x,.089,2.29,8,station);
  L.rbox(.67,.064,.23,palette.coral,-.86,.535,2.28,.021,station);
  const previous=L.ROOT;L.setRoot(station);L.textPlate('恐龍小火車',.50,.103,palette.cream,palette.ink,-.86,.448,2.405);L.setRoot(previous);
  let previousElapsed=null;
  return elapsed=>{
    const frame=previousElapsed===null?0:Math.min(Math.max(elapsed-previousElapsed,0),.1);
    previousElapsed=elapsed;
    cars.forEach((car,i)=>{
      const t=T.MathUtils.euclideanModulo(.29+elapsed/26-i*.66/trackLength,1);
      const p=rail.getPointAt(t),d=rail.getTangentAt(t);
      const target=Math.atan2(d.x,d.z), current=car.userData.smoothedHeading;
      if(current===undefined)car.userData.smoothedHeading=target;
      else{
        const delta=T.MathUtils.euclideanModulo(target-current+Math.PI,Math.PI*2)-Math.PI;
        car.userData.smoothedHeading=current+delta*(1-Math.exp(-frame*8));
      }
      car.position.set(p.x,.122,p.z);car.rotation.y=car.userData.smoothedHeading;
    });
  };
}
export function addBalloonArea(park,hall,{demo=false}={}){
  const tether=group('Tethered dinosaur balloon',park);
  const floating=group('Dinosaur air balloon',park); floating.userData.moving=true;
  /* 12-10：氣球本體改用 blender/dino_balloon_v2.py 做的一整個充氣造型（距離場融合），不再是一顆顆橢球疊起來 */
  new GLTFLoader().loadAsync(new URL('./models/dino-balloon.glb?v=6',import.meta.url).href).then(({scene})=>{ scene.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=false;}}); floating.add(scene); });
  floating.scale.setScalar(2.7);
  L.rbox(.29,.14,.25,palette.coral,0,-.53,0,.035,floating);
  for(const side of [-1,1])cone(floating,[side*.10,-.41,0],[side*.16,-.20,0],.010,palette.cream,.010);
  const anchor=[.74,.085,-2.36];
  L.cyl(.17,.20,.070,palette.teal,anchor[0],.064,anchor[2],9,tether);
  const string=L.add(new T.Mesh(new T.CylinderGeometry(.012,.012,1,5),L.mat('#d5a762')),floating);
  const counter=addVisitBalloonStand(hall,'dino');
  const previous=L.ROOT;L.setRoot(counter);L.textPlate('暴龍氣球',.34,.12,palette.cream,palette.ink,0,.13,.15);L.setRoot(previous);
  const visitor=new T.Group();visitor.name='Museum visitor';visitor.userData.moving=true;visitor.visible=false;
  if(demo)hall.add(visitor);
  L.rbox(.19,.22,.115,'#5c8fb2',0,.155,0,.036,visitor);
  orb(visitor,0,.43,0,.097,.103,.089,'#f5cba0');
  orb(visitor,0,.484,-.013,.103,.067,.091,'#754e39');
  const legs=[-.049,.049].map(x=>{
    const pivot=group('Visitor leg',visitor);pivot.position.set(x,.184,0);
    L.rbox(.065,.143,.07,palette.ink,0,-.145,0,.015,pivot);return pivot;
  });
  const hand=group('Handheld balloon',visitor);hand.position.set(.18,.27,.04);
  hand.add(makeHeldVisitBalloon('dino',.74));
  let elapsed=0,trip=Infinity;
  const path=demo?new T.CatmullRomCurve3(visitorPath.map(([x,z])=>new T.Vector3(x,0,z))):null;
  return {
    start(){if(!demo||trip<6)return;trip=0;visitor.visible=true;},
    update(dt){
      elapsed+=dt;trip+=dt;
      floating.position.set(.60+Math.sin(elapsed*.75)*.095,3.95+Math.sin(elapsed*1.4)*.15,-2.43);
      floating.rotation.y=.45+Math.sin(elapsed*.8)*.12;
      const base=floating.worldToLocal(park.localToWorld(new T.Vector3(...anchor)));
      const top=new T.Vector3(0,-.50,0),line=top.clone().sub(base);
      string.scale.y=line.length();string.position.copy(base).lerp(top,.5);string.quaternion.setFromUnitVectors(T.Object3D.DEFAULT_UP,line.normalize());
      if(!demo)return;
      visitor.visible=trip<6;
      if(visitor.visible){
        const progress=trip<2?(trip/2)*.54:trip<2.65?.54:.54+(trip-2.65)/3.35*.46;
        const pt=path.getPointAt(progress),d=path.getTangentAt(progress);
        visitor.position.set(pt.x,.073,pt.z);visitor.rotation.y=Math.atan2(d.x,d.z);
        legs.forEach((leg,i)=>leg.rotation.x=Math.sin(trip*13+i*Math.PI)*(trip<2||trip>2.65?.32:0));
        hand.visible=trip>=2.3;
      }
    },
  };
}
