import * as T from 'three';
import {DOG_BOWL,DOG_DRINK} from './dog-yield.js?v=dogWalk1220c';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const X=2.23,Z=2.27,YAW=-.53;
const forward=d=>[X+Math.sin(YAW)*d,Z+Math.cos(YAW)*d];
const step= T.MathUtils.smoothstep;
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));

// Open doorway, hollow shell and a low cushion. Bake the static parts in one batch.
function kennel(root){
  const pieces=[];
  function add(g,c,x,y,z,rz=0){
    g.rotateZ(rz);g.translate(x,y,z);
    const rgb=new T.Color(c),n=g.attributes.position.count,colors=new Float32Array(n*3);
    for(let i=0;i<n;i++)rgb.toArray(colors,i*3);
    g.setAttribute('color',new T.BufferAttribute(colors,3));pieces.push(g);
  }
  const box=(w,h,d,...args)=>add(new T.BoxGeometry(w,h,d),...args);
  const trim=0xffedc8,wood=0xe8ac66,roof=0x41867b;
  box(.49,.033,.54,0xa6603d,0,.021,0);
  box(.455,.4,.025,wood,0,.228,-.247);
  box(.38,.036,.408,0xe88c79,0,.05,.021);
  for(const sign of [-1,1]){
    box(.029,.404,.50,wood,.218*sign,.23,0);
    box(.064,.39,.03,trim,.198*sign,.228,.245);
    for(let j=0;j<4;j++)box(.032,.009,.495,0xd09153,.218*sign,.091+j*.086,0);
    box(.322,.052,.61,roof,sign*.139,.506,0,-sign*.53);
    box(.323,.037,.025,trim,sign*.139,.503,.31,-sign*.53);
    for(let j=0;j<5;j++)box(.32,.012,.018,0x559d8e,sign*.151,.531,j*.123-.255,-sign*.53);
  }
  const shape=new T.Shape();shape.moveTo(-.23,.40);shape.lineTo(0,.593);shape.lineTo(.23,.40);shape.closePath();
  add(new T.ExtrudeGeometry(shape,{depth:.50,bevelEnabled:false}),wood,0,0,-.25);
  box(.344,.037,.032,trim,0,.404,.245);
  box(.063,.034,.615,0x306e65,0,.594,0);
  box(.11,.031,.09,0x985933,0,.492,.29);
  const bone=new T.Shape();
  bone.moveTo(-.061,.019);
  bone.lineTo(.061,.019);
  for(const side of [1,-1]){
    const curve=(a,b,c,d)=>bone.quadraticCurveTo(side*a,side*b,side*c,side*d);
    curve(.069,.058,.101,.041);
    curve(.124,.025,.103,0);
    curve(.124,-.025,.101,-.041);
    curve(.069,-.058,.061,-.019);
    bone.lineTo(-side*.061,-side*.019);
  }
  add(new T.ExtrudeGeometry(bone,{depth:.019,curveSegments:5,bevelSegments:1,bevelThickness:.004,bevelSize:.004}),0xfff4d6,0,.492,.331);
  const merged=mergeGeometries(pieces.map(g=>g.index?g.toNonIndexed():g));
  const house=new T.Mesh(merged,new T.MeshStandardMaterial({vertexColors:true,roughness:.9}));
  house.position.set(X,.005,Z);house.rotation.y=YAW;house.name='庭院狗窩';house.userData.noRay=true;
  root.add(house);
}
export function dogHome(root,pet,st){
  kennel(root);
  let remaining=18+Math.random()*22,phase='',age=0,kind='',lift=0;
  const path=[[1.25,2.60],[.82,3.12],[.13,3.25],[-.64,3.255],[-1.56,3.15]];
  let index=0,served=false,restNext=false;
  const entrance=forward(.54),bed=forward(.04);
  const change=name=>{age=0;phase=name;st.homePhase=name};
  const go=(x,z,dt)=>{
    const dx=x-st.x,dz=z-st.z,d=Math.hypot(dx,dz);
    if(d<.004)return true;
    const turn=angle(Math.atan2(dx,dz)-st.yaw);
    st.yaw+=turn*Math.min(1,9*dt);
    const speed=.39*Math.max(.06,Math.cos(turn));
    const k=Math.min(1,speed*dt/d);
    st.x+=dx*k;st.z+=dz*k;return false;
  };
  function finish(){
    change('');st.mode='patrol';st.idle=null;st.wait=1.25;remaining=36+Math.random()*36;
    st.homeDone=kind;if(kind==='tea')kind='';lift=0;
  }
  let born=0;
  return (dt,T,near)=>{
    /* 12-22 家長：晚上打開遊戲時，市長和 Avery 已經在家睡覺 → 小狗也直接在狗屋裡睡，不用再走進去 */
    if(born<20){ born+=dt; if(st.napWanted&&st.asleepNow&&kind!=='nap'&&!pet.userData.visit){ st.mode='home'; st.idle=null; st.vip=null; kind='nap'; st.x=bed[0]; st.z=bed[1]; st.yaw=YAW; lift=.061; change('sleep'); age=6; } }
    if(!st.teaVisit && kind!=='tea')served=false;
    if(st.teaVisit && !served && st.mode!=='home' && !pet.userData.visit){
      kind='tea';served=true;index=0;st.mode='home';st.idle=null;change('teaWalk');
    }
    /* 12-19 22:28 家長：市長和 Avery 回市長的家（進屋休息、晚上睡覺）以後，小狗也回狗屋睡覺；他們出來了小狗再起來 */
    if(st.napWanted && st.mode!=='home' && !pet.userData.visit){ kind='nap'; st.mode='home'; st.idle=null; lift=0; change('approach'); }
    if(st.homeRequest){
      kind=st.homeRequest;st.homeRequest='';st.homeDone='';
      st.mode='home';st.idle=null;lift=0;change('approach');
    }
    const expected=st.expectPlay||!!st.called;
    if(st.mode!=='home'){
      if(!(typeof DOG_PREVIEW!=='undefined' && DOG_PREVIEW) && !near && !expected && st.mode==='patrol' && !pet.userData.visit && (remaining-=dt)<=0){
        kind=restNext?'rest':'drink';restNext=!restNext;st.mode='home';st.idle=null;change('approach');
      }else return null;
    }
    age+=dt;
    const wake=expected||near?.w?.vis?.gname==='dogPlay'||pet.userData.visit>0;
    let gait=0;
    if(wake&&phase==='approach'){change('return')}
    switch(phase){
      case 'teaWalk':
        gait=2;
        if(!st.teaVisit){index=Math.max(0,index-1);change('teaBack');}
        else if(go(...path[index],dt*1.65)&&++index===path.length)change('teaSit');
        break;
      case 'teaSit':
        if(Math.hypot(st.x-path.at(-1)[0],st.z-path.at(-1)[1])>.045){age=0;gait=1;go(...path.at(-1),dt);break;}
        st.yaw+=angle(-2.98-st.yaw)*Math.min(1,dt*6);
        T.sit=step(age,0,.6);T.hp=-.27;T.wag=.19;
        if(age>5||!st.teaVisit){index=path.length-2;change('teaBack');}
        break;
      case 'teaBack':
        gait=2;
        if(go(...path[index],dt*1.65)&&--index<0)change('return');
        break;
      case 'approach':
        gait=1;
        if(kind==='nap'&&!st.napWanted){change('return');break;}
        if(go(...(kind==='drink'?DOG_DRINK:entrance),dt))change(kind==='drink'?'drink':'enter');
        break;
      case 'drink':{
        if(Math.hypot(st.x-DOG_DRINK[0],st.z-DOG_DRINK[1])>.035){age=0;gait=1;go(...DOG_DRINK,dt);break;}
        st.yaw+=angle(Math.atan2(DOG_BOWL[0]-st.x,DOG_BOWL[1]-st.z)-st.yaw)*Math.min(1,dt*9);
        if(wake&&age>1)age=Math.max(3.8,age);
        const k=step(age,.26,1.03)-step(age,3.85,4.63);
        T.bow=1.09*k;T.hp=k*(1.09+.095*Math.sin(age*12));T.wag=.13;
        if(age>4.9)change('return');
        break;}
      case 'enter':
        gait=1;
        T.hp=.17;lift=.061*step(age,.52,1.1);
        if(go(...bed,dt))change('turn');
        break;
      case 'turn':
        st.yaw+=angle(YAW-st.yaw)*Math.min(1,dt*5);
        if(age>1.1)change('sleep');
        break;
      case 'sleep':{
        const end=typeof DOG_PREVIEW!=='undefined'&&DOG_PREVIEW?4.8:12;
        if(st.napWanted&&age>6){age=6;kind='nap';}   // 他們還在屋裡：一直睡（本來在睡午覺的也接著睡）
        if(wake&&age>.85)age=Math.max(age,end-.8);
        const k=step(age,0,.8)-step(age,end-.8,end);
        T.lie=k;T.nap=k;T.hp=k*(.10+.02*Math.sin(age*2.6));T.ht=.06*k;T.wag=.04;
        if(age>end)change('exit');
        break;}
      case 'exit':
        gait=1;lift=.061*(1-step(age,.54,1.13));T.hp=.14;
        if(go(...entrance,dt))change('return');
        break;
      case 'return':
        gait=1;
        if(go(1.69,2.51,dt))finish();
        break;
    }
    T.hop=lift;return gait;
  };
}
