import * as THREE from 'three';
import * as L from '../city-v1.3/lib.js';
import {spawnKeeper} from './keeper-character.js';
import {stations, yardGround} from './habitat-layout.js';

const wood='#986842', cream='#f0d6a1', teal='#328679', metal='#52686a',
  hay='#dba849', straw='#f5c970', water='#70bdd4';
const ground=yardGround+.009;
const studioX=-7.25,studioZ=1.14;
const path=[
  new THREE.Vector3(studioX,ground,1.66),
  new THREE.Vector3(-6.53,ground,1.83),
  ...stations.slice(0,2).map(({x,z})=>new THREE.Vector3(x,ground,z+.61)),
  new THREE.Vector3(0,ground,1.38),
  ...stations.slice(2).map(({x,z})=>new THREE.Vector3(x,ground,z+.61)),
  new THREE.Vector3(4.74,ground,1.95),
];

function bundle(g,x,y,z){
  const b=L.rbox(.20,.10,.15,hay,x,y,z,.022,g);
  for(const off of [-.049,.048]) L.rbox(.012,.104,.154,straw,x+off,y+.002,z,.007,g);
  return b;
}
function group(parent,name){
  const g=new THREE.Group();g.name=name;parent.add(g);return g;
}
function bin(site,x,z,kind){
  const g=group(site,kind);
  g.position.set(x,ground,z);
  L.rbox(.61,.059,.36,wood,0,0,0,.034,g);
  for(const side of [-1,1]){
    L.rbox(.61,.097,.039,wood,0,.057,side*.16,.012,g);
    L.rbox(.040,.097,.29,wood,side*.286,.057,0,.012,g);
  }
  return g;
}

export function buildKeeper(site){
  const room=group(site,'飼育員工作室');
  room.position.set(studioX,ground,studioZ);
  room.rotation.y=Math.PI;
  L.rbox(1.05,.08,.84,wood,0,0,0,.04,room);
  // Model a real opening so the keeper can walk behind the threshold.
  L.rbox(.98,.61,.073,cream,0,.08,.349,.02,room);
  for(const x of [-.452,.452]){
    L.rbox(.075,.61,.70,cream,x,.08,0,.012,room);
  }
  L.rbox(.43,.61,.081,cream,-.225,.08,-.346,.013,room);
  L.rbox(.17,.61,.081,cream,.402,.08,-.346,.013,room);
  L.rbox(.36,.10,.081,cream,.15,.59,-.346,.012,room);
  L.tiledHip(1.11,.88,.23,teal,0,.68,0,room);
  const door=group(room,'飼育室門');
  door.position.set(-.023,.085,-.383);
  door.userData.moving=1;
  L.rbox(.34,.499,.031,teal,.17,0,0,.012,door);
  L.rbox(.012,.047,.024,'#ffcd66',.30,.247,-.022,.004,door);
  L.rbox(.24,.17,.04,'#6d9a94',-.27,.31,-.394,.019,room);
  L.rbox(.24,.02,.045,'#eee3b8',-.27,.385,-.421,.006,room);
  L.rbox(.29,.024,.052,wood,-.27,.29,-.42,.006,room);
  const sign=group(room,'飼育室門牌');sign.rotation.y=Math.PI;sign.position.z=-.419;
  const prior=L.ROOT;L.setRoot(sign);
  L.textPlate('飼育室',.47,.103,'#f6e3b9','#2e685b',0,.55,0);
  L.setRoot(prior);
  bundle(room,-.42,.012,-.63);
  bundle(room,-.42,.115,-.63);
  const supplies=stations.map(({x,z,kind})=>{
    const trough=bin(site,x,z,kind==='feed'?'草料槽':'飲水槽');
    const contents=group(trough,kind==='feed'?'草料':'飲水');
    contents.userData.moving=1;
    let restock, ripples=[];
    if(kind==='feed'){
      bundle(contents,-.12,.064,0);
      restock=group(contents,'補上的草料');
      bundle(restock,.12,.064,0);
    }else{
      L.rbox(.531,.018,.264,water,0,0,0,.014,contents);
      ripples=[0,1].map(()=>{
        const ring=new THREE.Mesh(new THREE.RingGeometry(.84,1,20),new THREE.MeshBasicMaterial({
          color:'#d4f2ff',transparent:true,depthWrite:false,
        }));
        ring.rotation.x=-Math.PI/2;
        ring.position.y=.020;
        contents.add(ring);
        return ring;
      });
    }
    return {contents,restock,ripples};
  });

  const actor=group(site,'飼育員與草料車');
  actor.userData.moving=1;
  const resident=spawnKeeper();
  actor.add(resident.obj);
  const restPoint=new THREE.Vector3(studioX-.15,ground+.08,studioZ+.17);
  const threshold=new THREE.Vector3(studioX-.15,ground+.064,studioZ+.40);
  const porchLink=new THREE.CurvePath();
  porchLink.add(new THREE.LineCurve3(restPoint,threshold));
  porchLink.add(new THREE.LineCurve3(threshold,path[0]));
  const stroll=new THREE.CatmullRomCurve3([path[0],...path.slice(1,3),
    new THREE.Vector3(-2.99,ground,1.62)]);
  const cart=group(actor,'飼育員手推車');cart.position.z=.40;
  L.rbox(.27,.053,.32,teal,0,.083,.079,.028,cart);
  for(const side of [-1,1]){
    L.rbox(.027,.068,.32,teal,side*.125,.126,.079,.01,cart);
    const handle=L.rbox(.02,.024,.26,wood,side*.086,.162,-.124,.007,cart);
    handle.rotation.x=-.19;
  }
  L.rbox(.26,.067,.028,teal,0,.127,.234,.01,cart);
  const wheels=[-.137,.137].map(x=>{
    const pivot=group(cart,'車輪');
    pivot.position.set(x,.083,.105);
    const tire=L.cyl(.083,.083,.036,'#393f39',0,-.018,0,12,pivot);
    tire.rotation.z=Math.PI/2;tire.position.y=0;
    const cap=L.rbox(.044,.044,.044,cream,Math.sign(x)*.016,-.022,0,.01,pivot);
    cap.rotation.x=.39;
    return pivot;
  });
  const load=group(cart,'車上草料');bundle(load,0,.14,.079);
  const carried=group(site,'搬運草料');carried.userData.moving=1;bundle(carried,0,0,0);
  const can=group(cart,'澆水壺');
  L.cyl(.037,.045,.081,'#7db2c6',-.065,.143,.18,9,can);
  L.rbox(.075,.017,.03,'#578291',-.029,.195,.20,.004,can).rotation.z=.38;
  const raisedCan=group(site,'正在傾倒的水壺');raisedCan.userData.moving=1;
  L.cyl(.036,.046,.086,'#7db2c6',0,0,0,9,raisedCan);
  const nozzle=L.rbox(.022,.023,.084,'#578291',0,.057,-.055,.007,raisedCan);
  nozzle.rotation.x=.27;
  const stream=group(site,'補水水珠');stream.userData.moving=1;
  const drops=Array.from({length:5},()=>L.sphere(.016,water,0,0,0,{},stream));
  const curve=new THREE.CatmullRomCurve3(path);
  const arcSamples=curve.getLengths(280);
  const routeLength=curve.getLength();
  const pauses=stations.map((station,index)=>({
    ...station,at:arcSamples[(index+2+(index>=2?1:0))*40]/routeLength,seconds:station.kind==='feed'?3.1:3.6,
  }));
  const trip=[];
  let from=0,clock=1;
  for(const pause of pauses){
    const arrival=clock+(pause.at-from)*routeLength/1.14;
    trip.push({start:clock,end:arrival,from,to:pause.at});
    trip.push({start:arrival,end:arrival+pause.seconds,from:pause.at,to:pause.at,pause});
    from=pause.at;
    clock=arrival+pause.seconds;
  }
  const turnAt=clock+(1-from)*routeLength/1.14;
  const backAt=turnAt+1;
  const backDone=backAt+routeLength/1.29;
  const workWindow=126;
  const cycle=workWindow+backDone+3;
  const strollStart=44, lookStart=56, strollBack=60, strollEnd=72;
  const lookAt=new THREE.Vector3(-4.9,.8,-.45);

  trip.push({start:clock,end:turnAt,from,to:1});
  trip.push({start:turnAt,end:backAt,from:1,to:1});
  trip.push({start:backAt,end:backDone,from:1,to:0});
  const footprint=new THREE.Shape();
  const left=[],right=[];
  for(let i=0;i<=24;i++){
    const point=curve.getPointAt(i/24), tangent=curve.getTangentAt(i/24);
    left.push([point.x-tangent.z*.17,-point.z-tangent.x*.17]);
    right.push([point.x+tangent.z*.17,-point.z+tangent.x*.17]);
  }
  const outline=[...left,...right.reverse()];
  footprint.moveTo(...outline[0]);
  for(const point of outline.slice(1)) footprint.lineTo(...point);
  footprint.closePath();
  const paving=L.add(new THREE.Mesh(new THREE.ShapeGeometry(footprint),L.mat('#c5a978')),site);
  paving.rotation.x=-Math.PI/2;paving.position.y=.099;paving.castShadow=false;
  const pose=new THREE.Vector3();
  const direction=new THREE.Vector3();
  const lerp=THREE.MathUtils.lerp;
  const clamp=t=>THREE.MathUtils.clamp(t,0,1);
  const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
  let previous=0,activity='在小屋休息';
  const toolStart=new THREE.Vector3(), toolEnd=new THREE.Vector3();
  const yawFor=v=>Math.atan2(v.x,v.z);
  const turnAngle=(a,b,u)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*u;
  let onDuty=true;
  function update(time, drinking){
    const day=((time%cycle)+cycle)%cycle;
    const t=day-workWindow;
    const dt=Math.max(0,Math.min(.06,time-previous));previous=time;
    const service=t>=0&&t<backDone;
    const outing=day>=strollStart&&day<strollEnd;
    const leaveForStroll=day>=strollStart-1.8&&day<strollStart;
    const returnFromStroll=day>=strollEnd&&day<strollEnd+1.8;
    const headingOut=t>=-1.8&&t<0||leaveForStroll;
    const headingHome=t>=backDone&&t<backDone+1.8||returnFromStroll;
    const leg=service?trip.find(leg=>t>=leg.start&&t<leg.end):null;
    const u=leg?smooth((t-leg.start)/(leg.end-leg.start)):0;
    const move=leg?lerp(leg.from,leg.to,u):0;
    const current=leg?.pause;
    const workTime=current?t-leg.start:0;
    const feeding=current?.kind==='feed', watering=current?.kind==='water';
    let walk=!!leg&&leg.from!==leg.to;
    let looking=false;
    if(service){
      curve.getPointAt(move,pose);curve.getTangentAt(move,direction);
      actor.position.copy(pose);
      const turn=t<backAt?smooth((t-turnAt)/(backAt-turnAt)):1;
      // The keeper handles supplies from the path side of the trough.
      const faceTrough=current?smooth(workTime/.55)*smooth((current.seconds-workTime)/.55):0;
      actor.rotation.y=yawFor(direction)+Math.PI*turn-Math.PI*.48*faceTrough;
    }else if(outing){
      const back=day>=strollBack;
      const fraction=back?1-smooth((day-strollBack)/(strollEnd-strollBack)):smooth((day-strollStart)/(lookStart-strollStart));
      stroll.getPointAt(fraction,pose);stroll.getTangentAt(fraction,direction);
      actor.position.copy(pose);
      const heading=yawFor(direction);
      const pondHeading=Math.atan2(lookAt.x-pose.x,lookAt.z-pose.z);
      if(day<lookStart) actor.rotation.y=turnAngle(heading,pondHeading,smooth((day-lookStart+1.2)/1.2));
      else if(back) actor.rotation.y=turnAngle(pondHeading,heading+Math.PI,smooth((day-strollBack)/1.25));
      else actor.rotation.y=pondHeading;
      if(back) actor.rotation.y=turnAngle(actor.rotation.y,Math.PI,smooth((day-strollEnd+.8)/.8));
      looking=!back&&day>=lookStart;
      walk=!looking;
    }else if(headingOut||headingHome){
      const elapsed=leaveForStroll?day-strollStart+1.8:returnFromStroll?day-strollEnd:headingOut?t+1.8:t-backDone;
      const fraction=headingOut?smooth((elapsed-.18)/1.62):1-smooth(elapsed/1.8);
      porchLink.getPoint(fraction,actor.position);
      porchLink.getTangent(fraction,direction);
      actor.rotation.y=yawFor(direction)+(headingHome?Math.PI:0);
      walk=true;
    }else{
      actor.position.copy(restPoint);
      actor.rotation.y=.72;
    }
    actor.visible=service||outing||headingOut||headingHome;
    const byDoor=headingOut||headingHome;
    door.rotation.y=THREE.MathUtils.damp(door.rotation.y,byDoor?-1.48:0,10,dt);
    cart.visible=service;
    resident.anim(dt,{walk,ph:time*5.7,pushCart:service&&walk,
      act:feeding||watering?'crouch':looking?'look':null,
      look:looking?lookAt:undefined});
    for(const wheel of wheels) wheel.rotation.x=-move*routeLength/.083;
    for(const [index,supply] of supplies.entries()){
      const stop=trip[index*2+1];
      const elapsed=t-stop.start;
      if(supply.restock) supply.restock.visible=!service||elapsed<0||elapsed>2.08;
      else{
        supply.contents.position.y=service&&elapsed>=0?.085+.028*smooth((elapsed-.75)/1.7):.108;
        for(const [j,ring] of supply.ripples.entries()){
          ring.visible=drinking===stations[index];
          if(ring.visible){
            const phase=(time*1.4+j*.50)%1;
            ring.scale.setScalar(.017+phase*.10);
            ring.material.opacity=(1-phase)*.82;
          }
        }
      }
    }
    const finishFeeding=trip[5].start+1.1;
    const nextLoad=trip[3].end;
    load.visible=(t<trip[1].start+1.10)||(t>=nextLoad&&t<finishFeeding);
    carried.visible=!!feeding&&workTime>=1.1&&workTime<2.08;
    if(carried.visible){
      actor.updateMatrixWorld(true);
      toolStart.set(.04,.36,.19);
      actor.localToWorld(toolStart);
      toolEnd.set(current.x,ground+.107,current.z);
      const pass=smooth((workTime-1.1)/.98);
      carried.position.copy(toolStart).lerp(toolEnd,pass);
      carried.position.y+=.13*Math.sin(Math.PI*pass);
      carried.rotation.x=-.24*Math.sin(pass*Math.PI);
    }
    can.visible=!watering;
    raisedCan.visible=!!watering;
    stream.visible=!!watering&&workTime>.85&&workTime<2.85;
    if(watering){
      actor.updateMatrixWorld(true);
      toolStart.set(.07,.34,.22);
      actor.localToWorld(toolStart);
      toolEnd.set(current.x,ground+.32,current.z+.13);
      raisedCan.position.copy(toolStart).lerp(toolEnd,smooth(workTime/.8)*smooth((3.45-workTime)/.5));
      raisedCan.rotation.x=-.76*smooth((workTime-.68)/.4)*smooth((3.13-workTime)/.5);
    }
    if(stream.visible){
      for(const [i,drop] of drops.entries()){
        const progress=((workTime-.85)*3.2-i*.2+1)%1;
        drop.position.set(current.x,lerp(ground+.34,ground+.127,progress),lerp(current.z+.07,current.z,progress));
      }
    }
    if(feeding) activity='補草料';
    else if(watering) activity='補水';
    else if(service) activity=t>backAt?'推車回小棚':'推車補給';
    else if(outing) activity=looking?'停下看看動物':'園區散步';
    else activity=headingHome?'走回小屋':headingOut?'從小屋出來':'在小屋休息';
    if(!onDuty){ actor.visible=false; carried.visible=false; raisedCan.visible=false; stream.visible=false; cart.visible=false; }   // 12-04 飼育員下班：人不在園區
  }

  update(0);
  function setDuty(on){ on=!!on; actor.userData.duty=on; if(on===onDuty) return; onDuty=on; if(!on){ actor.visible=false; carried.visible=false; raisedCan.visible=false; stream.visible=false; cart.visible=false; } }
  return {update,setDuty,actor,get activity(){return activity;},get cartVisible(){return cart.visible;} };
}
