/* 木星消防總局：整格六角地，雙翼車庫朝連接正門的兩段街面。 */
import * as THREE from 'three';
import { ROOT, anims, add, rbox, cyl, mat, hexPad, wallMat, stoneTex, texMat, canvasTex, tree, flag, tiledHip } from './lib.js';
import { kit } from './s1_kit.js';

const brick='#ba7665', clay='#9c594f', cream='#f3e6d3', stone='#cbbb9f';
const slate='#45545b', roof='#776b67', gold='#c7a36d';
const glass=mat('#a7cfdd',{roughness:.36});
const amber=mat('#ffe2a6',{emissive:'#ffca78',emissiveIntensity:.26});
const signTexture=canvasTex((ctx,size)=>{
  ctx.fillStyle=clay; ctx.fillRect(0,0,size,size);
  ctx.strokeStyle='#e6c699'; ctx.lineWidth=4; ctx.strokeRect(7,13,size-14,size-26);
  ctx.translate(size/2,size/2); ctx.scale(1,3.4);
  ctx.font='bold 39px "PingFang TC","Noto Sans CJK TC",sans-serif';
  ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle='#fff3dc';
  ctx.fillText('木星消防總局',0,0);
});
const signM=new THREE.MeshStandardMaterial({map:signTexture,roughness:.8});
const emblemMap=new THREE.TextureLoader().load(new URL('./models/signs/taiwan-fire-emblem.png',import.meta.url).href);
emblemMap.colorSpace=THREE.SRGBColorSpace;
const emblemM=new THREE.MeshStandardMaterial({map:emblemMap,alphaTest:.45,roughness:.8});
const paving=texMat('fire-hq-paving',stoneTex('#e5dcd0','#c6b9a8'),1,1);

function group(x,y,z,rotation=0){
  const g=new THREE.Group();
  g.position.set(x,y,z); g.rotation.y=rotation; ROOT.add(g);
  return g;
}
function windowPanel(x,y,z,w,h,parent){
  rbox(w+.08,h+.075,.055,cream,x,y-.035,z,.012,parent);
  rbox(w,h,.03,glass,x,y,z+.027,.004,parent);
  rbox(.024,h,.037,slate,x,y,z+.043,.004,parent);
  rbox(w+.13,.036,.10,stone,x,y-.055,z+.023,.004,parent);
}
function wallLight(x,y,z,parent){
  rbox(.081,.107,.050,amber,x,y,z,.009,parent);
  rbox(.105,.024,.066,slate,x,y+.101,z,.006,parent);
}
const planterLeaf=new THREE.IcosahedronGeometry(.12,1);
const planterGreens=['#709762','#84a972','#779d68'].map(color=>mat(color,{flatShading:true}));
function sidePlanter(x,z,parent){
  rbox(.25,.13,.66,'#c1937c',x,0,z,.007,parent);
  rbox(.28,.034,.69,cream,x,.12,z,.007,parent);
  rbox(.213,.012,.61,'#867058',x,.151,z,.005,parent);
  for(const [i,offset] of [-.21,0,.21].entries()){
    const shrub=add(new THREE.Mesh(planterLeaf,planterGreens[i]),parent);
    shrub.position.set(x,.207+(i===1?.025:0),z+offset);
    shrub.scale.set(.91,.84,1);
  }
}

function garageWing(side){
  const w=2.32,d=1.55,front=d/2;
  const g=group(side*1.56,.105,-.22,side*.65);
  const masonry=wallMat(brick,w,1.08);
  // 真正挖空的車庫，從兩側街面均可看見車輛。
  rbox(w,.031,d,'#9d9291',0,0,0,.012,g);
  rbox(w,1.10,.12,masonry,0,.03,-front+.06,.016,g);
  for(const x of [-1.025,1.025]){
    rbox(.27,1.1,d,masonry,x,.03,0,.023,g);
    rbox(.16,1.00,.13,stone,x*.90,.031,front+.018,.012,g);
    wallLight(x*.92,.80,front+.102,g);
  }
  rbox(w+.12,.14,.19,cream,0,1.00,front+.026,.005,g);
  rbox(1.70,.12,.13,slate,0,.95,front-.09,.015,g);
  for(const z of [.87,1.20]){
    rbox(1.73,.011,.025,gold,0,.025,z,.003,g);
  }
  rbox(1.89,.022,.53,'#d1c5b7',0,0,1.006,.015,g);
  sidePlanter(side*1.34,.62,g);
  sidePlanter(side*1.34,-.28,g);
  for(const x of [-.43,.43]){
    kit('models/car3/firetruck.glb',x,.09,{d:1.02,y0:.034,parent:g});
  }
  rbox(.029,.01,.51,gold,0,.026,.968,.003,g);
  rbox(w+.09,.096,d+.09,cream,0,1.115,0,.005,g);
  rbox(w,.91,d,wallMat(brick,w,.91),0,1.21,0,.035,g);
  for(const x of [-.68,0,.68]) windowPanel(x,1.48,front+.013,.40,.40,g);
  rbox(w+.17,.13,d+.14,cream,0,2.06,0,.005,g);
  rbox(w,.78,d,wallMat(brick,w,.78),0,2.187,0,.019,g);
  for(const x of [-.68,0,.68]) windowPanel(x,2.394,front+.013,.40,.37,g);
  rbox(w+.17,.11,d+.14,cream,0,2.962,0,.005,g);
  rbox(w+.10,.08,d+.09,roof,0,3.067,0,.005,g);
  for(const z of [-.716,.716]) rbox(w+.09,.12,.09,clay,0,3.13,z,.005,g);
  for(const x of [-1.15,1.15]) rbox(.09,.12,1.38,clay,x,3.13,0,.005,g);
  if(side===1) rescueHelicopter(g);
  else {
    rbox(.48,.10,.34,slate,side*.56,3.14,-.18,.015,g);
    for(const x of [-.12,0,.12]) rbox(.023,.019,.26,stone,side*.56+x,3.235,-.18,.004,g);
  }
}

const rescueRed='#df6050', rescueWhite='#fff1d9', cockpit='#42657b';
const hull=new THREE.SphereGeometry(1,14,9);
const flights=new WeakMap();
const TAKEOFF=1.5, ORBIT=7.2, LANDING=2;
const LAND_AT=TAKEOFF+ORBIT, FLIGHT_END=LAND_AT+LANDING;
const smooth=u=>{ u=THREE.MathUtils.clamp(u,0,1); return u*u*(3-2*u); };
const flightTime=flight=>(performance.now()-flight.started)/1000;
export function heliTap(lot){
  const flight=flights.get(lot);
  if(flight&&flightTime(flight)>=FLIGHT_END) flight.started=performance.now();
}
export function heliCamPull(lot){
  const flight=flights.get(lot);
  if(!flight) return 0;
  const t=flightTime(flight);
  return smooth(t/TAKEOFF)*(1-smooth((t-LAND_AT)/LANDING));
}

function rescueHelicopter(parent){
  // 停機坪和停妥的救援直升機，沿右翼屋面配置。
  const y=3.25;
  rbox(1.94,.095,1.23,slate,0,y-.10,0,.014,parent);
  const line=add(new THREE.Mesh(new THREE.RingGeometry(.48,.505,32),mat(cream)),parent);
  line.rotation.x=-Math.PI/2;
  line.position.set(0,y,0);
  for(const x of [-.85,.85]) for(const z of [-.47,.47]){
    rbox(.062,.028,.059,amber,x,y,z,.005,parent);
  }
  const craft=new THREE.Group();
  craft.position.set(.04,y,.015);
  craft.rotation.y=Math.PI/2;
  parent.add(craft);
  function shell(color,x,h,z,rx,ry,rz){
    const mesh=add(new THREE.Mesh(hull,mat(color)),craft);
    mesh.position.set(x,h,z);
    mesh.scale.set(rx,ry,rz);
  }
  shell(rescueWhite,0,.207,.105,.195,.148,.315);
  shell(rescueRed,0,.253,-.01,.182,.123,.275);
  shell(cockpit,0,.245,.264,.159,.103,.157);
  for(const x of [-.181,.181]){
    rbox(.023,.093,.165,cockpit,x,.207,.055,.007,craft);
    rbox(.023,.035,.228,rescueRed,x,.14,.04,.004,craft);
  }
  const boom=cyl(.033,.074,.52,rescueRed,0,0,0,10,craft);
  boom.position.set(0,.244,-.436);
  boom.rotation.x=-Math.PI/2;
  const fin=rbox(.044,.16,.105,rescueRed,0,.251,-.679,.011,craft);
  fin.rotation.x=-.22;
  rbox(.28,.023,.105,rescueWhite,0,.248,-.61,.005,craft);
  const tailHub=cyl(.036,.036,.05,slate,0,0,0,8,craft);
  tailHub.rotation.z=Math.PI/2;
  tailHub.position.set(.034,.325,-.694);
  const tailBlade=rbox(.018,.214,.029,slate,.061,.217,-.695,.004,craft);
  tailBlade.rotation.x=.34;
  for(const x of [-.153,.153]){
    const skid=rbox(.034,.035,.54,slate,x,.008,.061,.008,craft);
    skid.castShadow=false;
    for(const z of [-.102,.222]) rbox(.028,.095,.031,slate,x,.037,z,.004,craft);
  }
  cyl(.022,.027,.095,slate,0,.347,0,10,craft);
  const rotor=rbox(.97,.019,.050,slate,0,.435,0,.004,craft);
  rotor.rotation.y=.24;
  const cross=rbox(.86,.017,.042,slate,0,.435,0,.004,craft);
  cross.rotation.y=Math.PI/2+.24;
  const home=craft.position.clone(), yaw=craft.rotation.y;
  const flight={started:-Infinity};
  flights.set(ROOT,flight);
  craft.userData.moving=1;
  anims.push(()=>{
    const t=flightTime(flight);
    if(t>=FLIGHT_END){
      craft.position.copy(home);
      craft.rotation.y=yaw;
      rotor.rotation.y=.24;
      cross.rotation.y=Math.PI/2+.24;
      return;
    }
    const orbit=THREE.MathUtils.clamp((t-TAKEOFF)/ORBIT,0,1);
    const angle=2*Math.PI*orbit;
    const radius=2.7;
    craft.position.set(home.x+radius*Math.sin(angle),
      home.y+1.35*smooth(t/TAKEOFF)*(1-smooth((t-LAND_AT)/LANDING)),
      home.z+radius*(1-Math.cos(angle)));
    craft.rotation.y=yaw-angle;
    rotor.rotation.y=.24+t*32;
    cross.rotation.y=rotor.rotation.y+Math.PI/2;
  });
}

function fireHQ(){
  const pad=hexPad(paving,.45,.09);
  const pos=pad.geometry.attributes.position,uv=pad.geometry.attributes.uv;
  for(let i=0;i<uv.count;i++) uv.setXY(i,pos.getX(i)*.87,pos.getZ(i)*.87);
  uv.needsUpdate=true;

  garageWing(-1);
  garageWing(1);

  // 圓角量體將兩翼連在一起，街角正面保留獨立的行人入口。
  cyl(.92,.92,3.24,wallMat(brick,2,2.4),0,.105,.62,24);
  cyl(.96,.96,.10,stone,0,.105,.62,24);
  cyl(.95,.95,.095,cream,0,1.21,.62,24);
  cyl(.95,.95,.095,cream,0,2.21,.62,24);
  cyl(.99,.99,.12,cream,0,3.32,.62,24);
  cyl(.94,.94,.095,roof,0,3.43,.62,24);
  cyl(.945,.945,.024,gold,0,3.498,.62,24);
  cyl(.69,.76,.125,clay,0,3.523,.62,24);
  cyl(.75,.75,.044,cream,0,3.64,.62,24);
  rbox(1.10,.065,.39,stone,0,.096,1.65,.025);
  rbox(.93,.079,.25,cream,0,.15,1.64,.021);
  rbox(.91,.81,.14,cream,0,.208,1.52,.033);
  rbox(.75,.70,.064,slate,0,.245,1.604,.015);
  for(const x of [-.185,.185]){
    rbox(.337,.60,.027,glass,x,.281,1.642,.01);
    rbox(.022,.115,.026,gold,x*.23,.49,1.668,.005);
  }
  for(const x of [-.52,.52]) wallLight(x,.70,1.46);
  for(const x of [-.59,.59]){
    rbox(.21,.10,.22,stone,x,.103,1.53,.012);
    rbox(.133,.80,.135,cream,x,.195,1.53,.006);
    rbox(.20,.065,.192,cream,x,.96,1.53,.008);
  }
  rbox(1.43,.111,.43,cream,0,1.005,1.53,.014);
  rbox(1.47,.035,.45,gold,0,1.105,1.53,.004);
  rbox(1.30,.27,.101,clay,0,1.16,1.53,.022);
  const sign=add(new THREE.Mesh(new THREE.PlaneGeometry(1.25,.235),signM));
  sign.position.set(0,1.295,1.583);
  rbox(.54,.60,.115,slate,0,1.57,1.534,.062);
  const badgeRim=add(new THREE.Mesh(new THREE.TorusGeometry(.273,.017,5,28),mat(gold,{metalness:.22})));
  badgeRim.scale.y=1.11;
  badgeRim.position.set(0,1.874,1.595);
  const emblem=add(new THREE.Mesh(new THREE.PlaneGeometry(.43,.499),emblemM));
  emblem.position.set(0,1.874,1.595);
  for(const side of [-1,1]){
    const wing=group(side*.60,1.64,1.327,side*.66);
    windowPanel(0,0,0,.28,.44,wing);
    const upper=group(side*.60,2.58,1.327,side*.66);
    windowPanel(0,0,0,.28,.41,upper);
  }

  windowPanel(0,2.58,1.547,.32,.41);

  // 後方訓練塔：連續磚身、白色樓層線腳與低調的四角壓頂。
  const towerZ=-.90;
  rbox(.92,3.40,.90,wallMat(clay,.92,3.4),0,.105,towerZ,.045);
  for(const y of [1.01,1.92,2.78]){
    rbox(.98,.075,.96,cream,0,y,towerZ,.005);
    windowPanel(0,y+.17,towerZ+.46,.29,.39);
  }
  rbox(1.06,.13,1.02,cream,0,3.46,towerZ,.005);
  rbox(.93,.10,.89,roof,0,3.57,towerZ,.021);
  tiledHip(1.02,.98,.31,slate,0,3.65,towerZ);
  flag(-.16,towerZ,.47,'city',3.93);
  for(const side of [-1,1]){
    cyl(.21,.16,.18,stone,side*.77,.096,1.81,10);
    tree(side*.77,1.81,.48,'#79a16d');
    tree(side*1.58,-1.80,.64,'#78a06a');
  }
}

export const FIRE_HQ_LV=[['firedept','消防總局',fireHQ,'whole']];
export const FIRE_HQ_TOP=[0,4.49];
