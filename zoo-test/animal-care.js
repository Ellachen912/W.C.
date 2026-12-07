import * as THREE from 'three';
import {animalWalkSpeed} from './motion.js';
import {shelterCenter, stations, yardGround} from './habitat-layout.js';

const {clamp, lerp} = THREE.MathUtils;
const rampStart=.40, rampEnd=2.12;
const grassStation={zone:'east',kind:'feed',x:2.54,z:1.28,height:.64};
export {grassStation};
export const grainStation={zone:'east',kind:'feed',x:4.76,z:1.33,height:.378};
export const birdWaterStation={zone:'east',kind:'water',x:4.45,z:1.53,height:.374};
const mealOrder=[
  {id:1, name:'小象', food:stations[0], water:stations[1]},
  {id:6, name:'母鹿', food:stations[2], water:stations[3]},
  {id:3, name:'長頸鹿', food:grassStation, water:stations[3]},
  {id:7, name:'公鹿', food:stations[2], water:stations[3]},
  {id:0, name:'成年大象', food:stations[0], water:stations[1]},
  {id:8, name:'鴕鳥', food:grainStation, water:birdWaterStation, heading:Math.PI},
];
const smooth=x=>{const t=clamp(x,0,1);return t*t*(3-2*t);};
const facing=(from,to)=>Math.atan2(to.x-from.x,to.y-from.y);
const rainSpeed=a=>animalWalkSpeed(a.id)*(a.id==='ostrich'?1.12:1.18);
const servingDuration=6.4, lowerDuration=1.45, raiseDuration=1.35;

function walkRate(speed,distance,length) {
  const edge=Math.min(distance,length-distance);
  return speed*lerp(.44,1,smooth(edge/.26));
}

function route(points){
  const vertices=points.map(p=>Array.isArray(p)?new THREE.Vector2(...p):p);
  const path=new THREE.CurvePath();
  for(const [index,point] of vertices.entries()) {
    if(index&&point.distanceToSquared(vertices[index-1])>.00001) path.add(new THREE.LineCurve(vertices[index-1],point));
  }
  return path;
}

export function createAnimalCare(center,deerGround,random=Math.random) {
  let animals=[], raining=false, storm=0, focus=null, nextMeal=9, round=null, requested=null;
  const lastMeals=new Map();
  let lastTime=0;
  const here=({obj})=>new THREE.Vector2(obj.position.x+obj.parent.position.x,obj.position.z);
  const position=new THREE.Vector2(), ahead=new THREE.Vector2(), back=new THREE.Vector2();

  function altitude(a,x,z){
    const local=x-center;
    if(a.deer && local>=rampStart && local<=rampEnd){
      if(z<=.65) return deerGround(z)+.016;
      if(z<1.05) return lerp(deerGround(.65)+.016,yardGround,(z-.65)/.40);
    }
    if(a.index===0 && x<-center-.12){
      return lerp(.158,yardGround,smooth((x+center+1.01)/.89));
    }
    return yardGround;
  }
  /* 12-08 家長：長頸鹿、鴕鳥會倒退走。原因：轉身有速度上限（每秒 1.5／2.9 弧度），但位置一開始就往回走 → 轉完 180° 前都在倒退。
     改成：方向差太多時先站在原地轉身，轉到差不多朝前才開始走。 */
  function turnFirst(a,way,distance,reverse,time,dt) {
    const length=way.getLength();
    const ratio=clamp(distance/length,0,1);
    way.getPoint(ratio,position);
    way.getPoint(clamp(ratio+.025,0,1),ahead);
    way.getPoint(clamp(ratio-.025,0,1),back);
    const bearing=facing(back,ahead)+(reverse?Math.PI:0);
    const angle=bearing-a.forward-a.obj.rotation.y;
    if(Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)))<.45) return false;
    applyPose(a,position,bearing,time,dt,{distance:reverse?length-distance:distance,walking:0});
    return true;
  }
  function walk(a,way,distance,reverse,time,dt) {
    const length=way.getLength();
    const ratio=clamp(distance/length,0,1);
    way.getPoint(ratio,position);
    way.getPoint(clamp(ratio+.025,0,1),ahead);
    way.getPoint(clamp(ratio-.025,0,1),back);
    const bearing=facing(back,ahead)+(reverse?Math.PI:0);
    const moving=smooth(distance/.16)*smooth((length-distance)/.16);
    const grade=(altitude(a,ahead.x,ahead.y)-altitude(a,back.x,back.y))/
      Math.max(.02,ahead.distanceTo(back));
    applyPose(a,position,bearing,time,dt,{distance:reverse?length-distance:distance,walking:moving,pitch:-Math.atan(grade)*(reverse?-1:1)});
  }
  function applyPose(a,point,heading,time,dt,{distance=0,walking=0,bite=0,pitch=0,curl=0,browse=true}={}) {
    const angle=heading-a.forward-a.obj.rotation.y;
    const limit=dt*(a.id==='ostrich'?2.9:1.5);
    a.obj.rotation.y+=clamp(Math.atan2(Math.sin(angle),Math.cos(angle)),-limit,limit);
    a.obj.position.set(point.x-a.obj.parent.position.x,altitude(a,point.x,point.y),point.y);
    a.pose({time,distance,walking,pitch,bite,curl,browse});
  }
  function access(a,start,exitZ=1.07){
    if(a.deer && start.y<1.04) return [[start.x,.66],[start.x,exitZ]];
    if(a.index===0 && start.x<-center-.12) return [[-center-.16, Math.max(.48,start.y)]];
    if(a.index===4||a.index===5||a.index===8){
      const forestEdge=a.index===8?2.91:6.91;
      return [[forestEdge,Math.max(.96,start.y)],[forestEdge,.94]];
    }
    return [];
  }
  function canStartMeal(){
    return !!animals.length&&!raining&&!focus&&!animals.some(a=>a.shelter);
  }
  function reachStation(mouth,height,browse){
    const relative=height-yardGround;
    const poses=mouth.poses;
    if(!browse||!poses?.length){
      const bite=clamp((mouth.y-relative)/mouth.drop,.14,1.14);
      return {bite,forward:mouth.forward+mouth.reach*bite};
    }
    let upper=mouth;
    for(const [i,lower] of poses.entries()){
      if(lower.y<=relative&&relative<=upper.y){
        const alpha=clamp((upper.y-relative)/Math.max(.001,upper.y-lower.y),0,1);
        return {bite:(i+alpha)/poses.length,forward:lerp(upper.forward,lower.forward,alpha)};
      }
      upper=lower;
    }
    return {bite:1,forward:upper.forward};
  }
  function startMeal(entry,kind,roundMeal){
    const {id,name,heading=0}=entry;
    const a=animals[id];
    if(!a) return false;
    const station=entry[kind];
    const origin=here(a);
    const browse=kind==='food'||a.id==='ostrich';
    const pose=reachStation(a.mouth,station.height,browse);
    const bite=pose.bite;
    const muzzle=Math.max(.22,pose.forward);
    const direction=new THREE.Vector2(Math.sin(heading),Math.cos(heading));
    const target=new THREE.Vector2(station.x,station.z).addScaledVector(direction,-muzzle-.018);
    const approach=target.clone().addScaledVector(direction,-.24);
    const accessPoints=id===8?[[origin.x,Math.max(origin.y,approach.y)]]:access(a,origin);
    const way=route([origin,...accessPoints,approach,target]);
    focus={a,station,name,heading,kind,way,bite,target,browse,roundMeal,distance:0,serving:0,returning:false};
    return true;
  }
  function startRoundMeal(){
    if(!round){
      const start=Math.floor(random()*mealOrder.length);
      const end=Math.floor(random()*mealOrder.length);
      round={next:start,left:(end-start+mealOrder.length)%mealOrder.length+1};
    }
    const entry=mealOrder[round.next];
    const prior=lastMeals.get(entry.id);
    const kind=prior?(prior==='food'?'water':'food'):(random()<.5?'food':'water');
    if(!startMeal(entry,kind,true)) return false;
    lastMeals.set(entry.id,kind);
    round.next=(round.next+1)%mealOrder.length;
    round.left--;
    return true;
  }
  function feed(){
    return canStartMeal()&&startRoundMeal();
  }
  function requestMeal(id,kind){
    const entry=mealOrder.find(entry=>entry.id===id);
    if(!entry||(kind!=='food'&&kind!=='water')) return false;
    if(focus?.a.index===id&&focus.kind===kind) return true;
    requested={entry,kind};
    if(canStartMeal()) startRequest();
    return true;
  }
  function startRequest(){
    const {entry,kind}=requested;
    if(startMeal(entry,kind,false)) requested=null;
  }
  function settleWeather(on) {
    if(on===raining) return;
    raining=on;
    if(!on){
      const remaining=animals.filter(a=>a.shelter).sort((a,b)=>Number(b.shelter.visible)-Number(a.shelter.visible));
      for(const [index,a] of remaining.entries()) a.shelter.departure=index*1.05;
      return;
    }
    const continuing=animals.some(animal=>animal.shelter);
    const front=(continuing?storm-1:storm++)%2===0?1:2;
    const incoming=[];
    for(const a of animals){
      if(a.shelter) continue;
      const start=here(a);
      const visible=a.index===front;
      const lane=a.index<2?-1.54:a.index>3?1.64:.23;
      const through=[shelterCenter-.37,-.84];
      const marks=visible?
        [[shelterCenter+.82,-.10],[shelterCenter+.83,-.87]]:
        [through,[shelterCenter-.37,-1.23],[shelterCenter-.37,-1.63]];
      const common=a.index<2?[[-2.10,Math.max(start.y,.35)]]:a.index>3?[[2.51,.72]]:[];
      const way=route([start,...access(a,start),...common,[lane,.24],...marks]);
      const arrival=way.getLength()/rainSpeed(a);
      a.shelter={way,visible,distance:0,delay:0,departure:0,
        hiddenAt:visible?Infinity:way.getLength()-.06};
      incoming.push({a,arrival});
    }
    let opening=0;
    for(const {a,arrival} of incoming.sort((a,b)=>a.arrival-b.arrival)){
      const turn=Math.max(opening,arrival);
      a.shelter.delay=turn-arrival;
      opening=turn+1.30;
    }
  }
  function animateMeal(time,dt) {
    const {a,station,way,target,heading,browse,roundMeal}=focus;
    if(a.shelter) return;
    const length=way.getLength();
    const rate=walkRate(animalWalkSpeed(a.id),focus.distance,length);
    if(focus.returning){
      if(focus.distance>.02&&turnFirst(a,way,focus.distance,true,time,dt)) return;
      focus.distance=Math.max(0,focus.distance-dt*rate);
      walk(a,way,focus.distance,true,time,dt);
      if(!focus.distance){
        focus=null;
        if(roundMeal&&!round.left){
          round=null;
          nextMeal=time+11+random()*9;
        }else{
          nextMeal=time+5;
        }
      }
    }else if(focus.distance<length){
      if(focus.distance<length-.02&&turnFirst(a,way,focus.distance,false,time,dt)) return;
      focus.distance=Math.min(length,focus.distance+dt*rate);
      walk(a,way,focus.distance,false,time,dt);
    }else{
      focus.serving+=dt;
      const elapsed=focus.serving;
      const amount=smooth(elapsed/lowerDuration)*smooth((servingDuration-elapsed)/raiseDuration);
      const nibble=1-(station.kind==='feed'?.047:.022)*(1+Math.sin(time*3.4));
      const browsing=browse&&(a.deer||a.id==='giraffe');
      let bite=focus.bite*amount*(browsing?.984+.016*Math.sin(time*3.4):nibble);
      let curl=0;
      if(a.id==='elephant'){
        const transfer=smooth((elapsed-2.65)/1.45);
        bite=focus.bite*smooth(elapsed/lowerDuration)*(1-transfer);
        curl=transfer*smooth((servingDuration-elapsed)/1.10);
      }else if(a.id==='ostrich'&&station.kind==='feed'){
        bite=focus.bite*amount*(.94+.06*Math.pow(.5+.5*Math.sin(elapsed*8),2));
      }else if(a.id==='ostrich'){
        bite=focus.bite*amount*(1-.76*smooth((elapsed-3.10)/1.12));
      }
      applyPose(a,target,heading,time,dt,{bite,curl,browse});
      focus.returning=focus.serving>=servingDuration;
    }
  }
  function update(time) {
    const dt=clamp(time-lastTime,0,.15);
    lastTime=time;
    for(const a of animals){
      if(!a.shelter){
        if(focus?.a!==a){
          a.clock+=dt;
          a.normal(a.clock);
        }
        continue;
      }
      const s=a.shelter;
      if(raining && s.delay>0){
        s.delay-=dt;
        continue;
      }
      if(!raining&&s.departure>0&&s.distance>0){
        s.departure-=dt;
        continue;
      }
      const length=s.way.getLength();
      const pace=raining?rainSpeed(a):animalWalkSpeed(a.id);
      s.distance=clamp(s.distance+dt*walkRate(pace,s.distance,length)*(raining?1:-1),0,length);
      a.obj.visible=s.distance<s.hiddenAt;
      if(a.obj.visible){
        if(s.visible&&s.distance===length){
          s.way.getPoint(1,position);
          applyPose(a,position,.52,time,dt);
        }else{
          walk(a,s.way,s.distance,!raining,time,dt);
        }
      }
      if(!raining&&s.distance===0){
        a.obj.visible=true;
        a.shelter=null;
      }
    }
    if(focus) animateMeal(time,dt);
    else if(requested&&canStartMeal()) startRequest();
    else if(time>=nextMeal) feed();
  }
  return {
    attach(items){animals=items.filter(Boolean);for(const a of animals) a.normal(0);},
    update,feed,requestMeal,settleWeather,
    get activeFeeding(){
      return focus?{id:focus.a.index,kind:focus.kind,zone:focus.station.zone}:null;
    },
    get drinking(){
      return !raining&&focus?.station.kind==='water'&&focus.serving>lowerDuration&&
        focus.serving<(focus.a.id==='elephant'||focus.a.id==='ostrich'?2.95:servingDuration-raiseDuration)&&!focus.returning
        ?focus.station:null;
    },
    get status(){
      if(raining) return animals.some(a=>a.shelter?.distance<a.shelter?.way.getLength())?'動物往休息棚避雨':'動物正在棚裡休息';
      if(animals.some(a=>a.shelter)) return '雨停了，動物陸續回到草地';
      if(requested) return `下一個示範：${requested.entry.name}${requested.kind==='food'?'吃飼料':'喝水'}`;
      if(focus?.serving>0&&!focus.returning){
        return `${focus.name}${focus.kind==='food'?'正在吃飼料':'正在喝水'}`;
      }
      return focus&&!focus.returning?`${focus.name}正走向食水槽`:'';
    },
    snapshot(){return animals.map(a=>({id:a.index,visible:a.obj.visible,point:here(a).toArray(),
      mouth:a.mouth,covered:!!a.shelter&&a.shelter.distance===a.shelter.way.getLength()}));},
  };
}
