/* 12-28 美食區：依照已確認分鏡，使用正式雙人引擎、真實商店及固定長度骨架。 */
import * as THREE from 'three';
import {HOTPOT_TABLE,HOTPOT_ROOM} from './hotpot-table.js?v=bh1228r6focus';
import {hopSeat,HOP0,HOP1} from './vip_seat.js?v=xm1223';
import {SHOPKIT} from './vip_shop.js?v=fd5';
import {visitDoorFor,approachVisitDoor} from './visit-doors.js?v=fd5';
import {V,group,tea,rabbit,meat,vegetable,plate,bowl,tool,pot} from './vip_food_extra_props.js?v=bh1228';
const {E,IN,SC,OUT,HH,PP,heights,fade}=SHOPKIT;
const {PI,sin,cos,min,max,hypot,abs}=Math, keys=['m','a'], Y=V(0,1,0);
const inHand=k=>k==='m'?0:1,outHand=k=>1-inHand(k);
const arc=(a,b,t)=>t>a&&t<b?sin(PI*(t-a)/(b-a)):0;
const curve=(a,b,points,yaw)=>({t0:a,t1:b,curve:points,yaw,steady:true});
const mouth=(k,H)=>H.S.worldToLocal(PP()[k].head.localToWorld(V(0,k==='m'?-.094:-.067,.245)));
const vec=(k,x,y,z,t)=>HH().front(k,x,y,z,t);
const camera=()=>{const c=globalThis.__actClose??={k:0,at:V()};c.cine=1;c.front=1;c.k=0;};
const closeCamera=()=>{const c=globalThis.__actClose;if(c)c.k=c.cine=c.front=0;};
const addHand=(list,a,b,target,arc=0)=>list.push([a,b,target,arc]);
const trackAt=(H,k)=>PP()[k]?.on&&PP()[k].rigs;
function orientation(H,A){return A.body.getWorldQuaternion(new THREE.Quaternion()).premultiply(H.S.getWorldQuaternion(new THREE.Quaternion()).invert());}
function boba(info){
  const move={},face={},look={},hands={},fx={},nod={},lean={},squat={};
  const get={a:5.25,m:8.1}, offs={a:.24,m:0}, pick={m:[-.25,-.68],a:[.27,-.68]}, start={m:[-.25,-.02],a:[.27,.08]};
  const sips={m:[21.8],a:[22.1]}, drinkEnd=k=>sips[k][0]+3.5;
  const holding=(k,t)=>t>get[k]+.5&&t<40.76+offs[k];
  const sip=(k,t)=>IN(sips[k][0]-.75,sips[k][0],drinkEnd(k),drinkEnd(k)+.38,t);
  const dance=(k,t)=>IN(25.9+offs[k],26.35+offs[k],39.75+offs[k],40.1+offs[k],t);
  const jump=(k,t)=>{let h=.055*arc(get[k]-.34,get[k]+.66,t);for(const x of [32.05,33.15,34.25,40.25])h+=(x>40?.095:.064)*arc(x+offs[k],x+.84+offs[k],t);return h;};
  for(const k of keys){
    const o=OUT[k],d=offs[k],x=o*.30,f=start[k],p=pick[k],pickT=k==='a'?2.7:5.60,back=k==='a'?7.4:9.45,home=k==='a'?11.7:12.9,show=k==='a'?12.9:14.4;
    move[k]=[[...f,-o*.7],[pickT-1.25,pickT-.05,...f,PI],curve(pickT,pickT+(k==='a'?2.2:1.95),[f,[p[0],-.36],p],PI),[get[k]+.35,back-.02,...p,0],curve(back,home,[p,[p[0],-.20],[x,.03]],-o*.2)];
    for(let j=0;j<6;j++){const a=26.1+j*.92+d,dx=(j%2?-1:1)*.063;move[k].push([a,a+.68,x+dx,.03,-o*.13,1]);}
    move[k].push([32+d,32.4+d,x,.03,-o*.16,1],[36+d,37.35+d,x,.03,-o*.87,1],[38.3+d,39.6+d,x,.03,-o*.85,1],[41.05+d,42+d,o*.140,.03,-o*.90,1],[42.7+d,43.6+d,x,.03,-o*.40,1],[46.65,47.25,x,.10,0,1]);
    face[k]=[[0,'smile'],[get[k]+.4,'laugh'],[10.5,'smile'],[show,'laugh'],[show+1,'smile'],[19.2+d,'smile'],...sips[k].flatMap(a=>[[a-.25,'blow'],[drinkEnd(k)+.1,'laugh']]),[26.2+d,'smile'],[32.2+d,'laugh'],[38+d,'smile'],[42.1,'laugh'],[46.50,'smile']].sort((a,b)=>a[0]-b[0]);
    look[k]=[[0,'mate'],[1,null],[get[k]-.35,()=>vec(k,0,.66,.34)],[back,null],[home,'mate'],[show,'cam'],[show+1,'mate'],[16.0,()=>HH().props?.[k]?.g.position.clone()||vec(k,0,.35,.2)],[21.0,'mate'],[25.8,'cam'],[26,'mate'],[32,'cam'],[36,'mate'],[44,'cam']];
    nod[k]=[[.2,.4,.55,.9,.13],...sips[k].map(a=>[drinkEnd(k),drinkEnd(k)+.08,drinkEnd(k)+.18,drinkEnd(k)+.30,.10])];
    lean[k]=sips[k].map(a=>[a-.6,a-.12,drinkEnd(k),drinkEnd(k)+.38,.06]);
    squat[k]=[get[k]-.5,32+d,33.1+d,34.2+d,40.2+d].map(a=>[a-.15,a,a+.07,a+.22,.22]);
    fx[k]=[[show+.3,'star'],[drinkEnd(k)+.10,'flower',null,3],[43.85,'joystar',[0,1]]];
    const carry=[o*.095,.32,.19], sipTarget=t=>{
      const H=HH(),A=PP()[k],q=orientation(H,A).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.10,0,0)));
      // 依真實吸管頂端反算握持點：嘴前保留 0.012 世界單位，杯緣仍遠低於臉。
      const c=H.S.worldToLocal(A.head.localToWorld(V(0,k==='m'?-.092:-.086,.217)));
      const f=A.head.getWorldQuaternion(new THREE.Quaternion()).premultiply(H.S.getWorldQuaternion(new THREE.Quaternion()).invert());
      c.add(V(0,0,.012).applyQuaternion(f));
      return c.sub(V(-o*.014+.012,-.036+.034+.149,.024).applyQuaternion(q));
    };
    const shake=t=>vec(k,o*.055+.036*sin((t-d)*2*PI/1.05),.34+.034*sin((t-d)*2*PI/.525),.18,t);
    const innerShake=t=>{const H=HH(),p=H.props?.[k];return p?.g.visible?p.g.position.clone().add(V(-o*.030,.044,-.006).applyQuaternion(p.g.quaternion)):vec(k,-o*.064,.34,.18,t);};
    const out=[[get[k]-.35,get[k]+.32,[o*.10,.51,.19]],[get[k]+.7,get[k]+1.15,carry],[show,show+.45,[o*.09,.43,.21]],[show+.95,show+1.26,carry]];
    for(const a of sips[k])out.push([a-.75,a,sipTarget],[drinkEnd(k),drinkEnd(k)+.38,carry]);
    out.push([25.9+d,26.35+d,shake],[40.05+d,40.21+d,shake],[40.8+d,41.25+d,null]);
    const meet=t=>{const H=HH(),m=H.front('m',.045,.41,.22),a=H.front('a',-.045,.42,.22);return m.lerp(a,.5);};
    out.push([42.65,42.90,null]);
    const inn=[[16.2+d,16.7+d,t=>{const p=HH().props[k];return p.g.localToWorld(V(.012,.145-.071*E(17+offs[k],19+offs[k],HH().t),0)).applyMatrix4(HH().S.matrixWorld.clone().invert());}],[19.5+d,20.1+d,null],[25.9+d,26.35+d,innerShake],[40.8+d,41.25+d,null],[42,42.55,meet],[42.65,42.95,null]];
    hands[k]=[];hands[k][outHand(k)]=out;hands[k][inHand(k)]=inn;
  }
  return {seconds:47.5,absY:true,cam:1.3,mateCam:1.3,move,face,look,hands,fx,nod,lean,squat,
    run:(k,t)=>t>(k==='a'?2.7:5.60)&&t<(k==='a'?4.90:7.55)?1:0,
    hop:jump,pose(k,t,A,{body,legs,knees,going}){const w=dance(k,t);if(!w||going)return;const u=(t-offs[k]-26)*2*PI/1.84;body.rotation.z+=.10*w*sin(u);body.rotation.y+=.06*w*cos(u);if(t>32&&t<35.8){legs.forEach((l,i)=>l.rotation.x-=.2*jump(k,t)/.064);knees.forEach(q=>q.rotation.x+=.35*jump(k,t)/.064);}},
    build(S,H){const P={};for(const k of keys){P[k]=tea(S,k);P[k].g.visible=false;}return P;},
    props(t,H,K,P){camera();for(const k of keys){if(!trackAt(H,k))continue;const A=PP()[k],p=P[k],o=OUT[k],q=orientation(H,A),palm=H.palm(k,outHand(k)),s=sip(k,t),w=dance(k,t);
      p.g.visible=holding(k,t);if(!p.g.visible)continue;
      q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.10*s,0,.06*w*sin((t-offs[k])*6))));p.g.quaternion.copy(q);
      p.g.position.copy(palm).add(V(-o*.014,-.036,.024).applyQuaternion(q));
      const u=E(17+offs[k],19+offs[k],t);p.straw.visible=t>=16.5+offs[k];p.straw.position.y=.105-.071*u;
      p.level(1-E(sips[k][0],drinkEnd(k),t));p.g.updateMatrixWorld(true);
    }},end:closeCamera};
}
boba.soft=true;

const TABLE=HOTPOT_TABLE, DROP=[35.87,38.87];
function hotpot(info){
  const move={},face={},hands={},look={},fx={},nod={},lean={},squat={};
  const YAW=TABLE.yaw,R=HOTPOT_ROOM,S=R.stair,[TX,TZ]=TABLE.at;
  const local=(x,z)=>[x-TX,(z-TZ)*R.fitZ], pos={m:[-TABLE.x,TABLE.z*R.fitZ],a:[TABLE.x,TABLE.z*R.fitZ]};
  const initial={m:[.51,.82],a:[1.06,1.05]}, outside={m:[.51,.82],a:[1.06,1.05]}, route={};
  const dir=(a,b)=>Math.atan2(b[0]-a[0],(b[1]-a[1])*R.fitZ), distance=(a,b)=>Math.hypot(a[0]-b[0],(a[1]-b[1])*R.fitZ);
  // 每段採同一個步速（曲線已含自然緩起、緩停）。高度跟著實體踏階走。
  function walker(k,start,t0,yaw){
    let a=start,t=t0,y=yaw;const rows=[[...local(...start),yaw]],height=[];
    const turn=(next)=>{if(Math.abs(Math.atan2(Math.sin(next-y),Math.cos(next-y)))>.10){rows.push([t,t+.64,...local(...a),next]);t+=.64;y=next;}};
    const walk=(b,v=.225,level0=R.base,level1=level0,run=false)=>{
      const yy=dir(a,b);turn(yy);const dt=Math.max(.40,distance(a,b)/v/.88),end=t+dt;
      rows.push(curve(t,end,[local(...a),local(...b)],yy));height.push({a:t,b:end,y0:level0,y1:level1,run});
      a=b;t=end;y=yy;return end;
    };
    return {rows,height,turn,walk,get t(){return t;},get a(){return a;},set time(v){t=v;},pause(sec){t+=sec;}};
  }
  const M0=HOP0+(HOP1-HOP0)*.30,M1=HOP0+(HOP1-HOP0)*.72;
  const mid=(R.floor+R.base)/2,dining={m:[TX-TABLE.x,TZ+TABLE.z],a:[TX+TABLE.x,TZ+TABLE.z]};
  for(const k of keys){
    const w=walker(k,initial[k],k==='m'?1.10:5.80,k==='m'?.65:-.65);
    w.walk([.80,.23],.38,.11,.11,true);
    w.walk([.80,-.29],.28,.11,R.base,true);
    w.walk([S.right,S.front],.22);
    w.walk([S.right,S.back],.18,R.base,mid);
    w.walk([S.right,S.landing],.18,mid);w.walk([S.left,S.landing],.18,mid);w.walk([S.left,S.back],.18,mid);
    w.walk([S.left,S.front],.18,mid,R.floor);
    w.walk([S.left,-.315],.225,R.floor);
    // 沿前走道進桌位，角色不會穿過其他兩桌。
    w.walk([dining[k][0],-.315],.235,R.floor);
    w.walk([dining[k][0],dining[k][1]+.190],.225,R.floor);
    w.turn(YAW[k]);
    const seat=w.t;w.rows.push([seat+M0*1.8,seat+M1*1.8,...pos[k],YAW[k],1]);
    route[k]={seat,rows:w.rows,height:w.height};
  }
  const delay=Math.max(route.m.seat,route.a.seat)-13.5+1.75;
  // 12-28 家長確認：食物夾起 .7s、送入口 1s、入口 .5s、自然放下 .7s。
  // 原分鏡只壓縮吃食物的兩段，所有後續路線、表情、符號、道具同一個時鐘。
  const BITE=2.2, bites=[[27,33.8],[47,51.7]];
  const mealTime=t=>{let d=0;for(const [a,b] of bites){if(t<=a)break;if(t<b)return a-d+(t-a)*BITE/(b-a);d+=b-a-BITE;}return t-d;};
  const storyTime=t=>{let d=0;for(const [a,b] of bites){const start=a-d;if(t<=start)break;if(t<start+BITE)return a+(t-start)*(b-a)/BITE;d+=b-a-BITE;}return t+d;};
  const clock=t=>delay+mealTime(t-delay), story=t=>delay+storyTime(t-delay);
  const biteAt=(r,sec)=>r.a+(r.b-r.a)*sec/BITE;
  const down0=delay+66.60;
  // Avery 的椅子較靠樓梯：先離桌，市長保持後方距離，兩人依序走下樓。
  for(const k of keys){
    const d=k==='a'?0:4.0,W=route[k],p=dining[k],riseT=delay+64+(k==='m'?.25:0);
    W.stand=riseT; W.rows.push([riseT+(1-M1)*1.5,riseT+(1-M0)*1.5,...local(p[0],p[1]+.190),YAW[k],1]);
    const w=walker(k,[p[0],p[1]+.190],down0+d,YAW[k]);
    w.walk([p[0],-.315],.225,R.floor);w.walk([S.left,-.315],.235,R.floor);w.walk([S.left,S.front],.18,R.floor);
    w.walk([S.left,S.back],.18,R.floor,mid);
    w.walk([S.left,S.landing],.18,mid);w.walk([S.right,S.landing],.18,mid);w.walk([S.right,S.back],.18,mid);
    w.walk([S.right,S.front],.18,mid,R.base);
    w.walk([.80,-.29],.20);w.walk([.80,.23],.225,R.base,.11);
    w.walk(outside[k],.235,.11);w.turn(k==='m'?.72:-.72);
    W.done=w.t;W.rows.push(...w.rows.slice(1));W.height.push(...w.height);move[k]=W.rows;
  }
  const joy=Math.max(route.m.done,route.a.done)+.3, duration=joy+3.05;
  const seatMount=(k,t)=>{const r=route[k];return t<r.seat||t>=r.stand+1.5?null:t<r.stand?min(1,(t-r.seat)/1.8):max(0,1-(t-r.stand)/1.5);};
  const chairK=(k,t)=>E(.42,.78,seatMount(k,t)??0);
  const settled=(k,t)=>E(route[k].seat+1.65,route[k].seat+1.96,t)*(1-E(route[k].stand-.3,route[k].stand,t));
  const levelAt=(k,t)=>{let y=.11; for(const r of route[k].height){if(t<r.a)break;if(t>=r.b){y=r.y1;continue;}const u=Math.min(1,Math.max(0,(t-r.a)/(r.b-r.a))),ramp=.12,v=1/(1-ramp),q=u<ramp?v*u*u/(2*ramp):u>1-ramp?1-v*(1-u)*(1-u)/(2*ramp):v*(u-ramp/2);return r.y0+(r.y1-r.y0)*q;}return y;};
  const tablePoint=(H,x,z,y=0)=>V(x,(H.props?.ty||.38)+y,z);
  const roles={
    m:[{a:15.2,b:18.7,type:'chop',from:'meatRaw',to:'meatPot',eat:false},{a:27,b:33.8,type:'chop',from:'meatPot',to:'mouth',eat:true},{a:40,b:45.1,type:'ladle',from:'rabbitHelp',to:'share',eat:false}],
    a:[{a:15.6,b:18.8,type:'chop',from:'vegRaw',to:'vegPot',eat:false},{a:19,b:22,type:'chop',from:'rabbitRaw',to:'rabbitPot',eat:false},{a:34,b:36.8,type:'chop',from:'rabbitPot',to:'rabbitMid',slip:true},{a:37,b:39.65,type:'chop',from:'rabbitMid',to:'rabbitHelp',slip:true},{a:45.15,b:46.7,type:'spoon',from:'share',to:'bowl',eat:false},{a:47,b:51.7,type:'spoon',from:'bowl',to:'mouth',eat:true}]
  };
  const point=(k,id,H)=>{
    const o=OUT[k];switch(id){case 'meatRaw':return tablePoint(H,-.165,-.022,.025);case 'vegRaw':return tablePoint(H,.164,-.062,.025);case 'rabbitRaw':return tablePoint(H,.171,.014,.018);case 'meatPot':return tablePoint(H,-.040,.034,.052);case 'vegPot':return tablePoint(H,.052,-.025,.052);case 'rabbitPot':return tablePoint(H,.068,.025,.052);case 'rabbitMid':return tablePoint(H,.063,.031,.052);case 'rabbitHelp':return tablePoint(H,-.048,.036,.052);case 'share':return tablePoint(H,-.005,.168,.019);case 'bowl':return tablePoint(H,o*.182,.127,.023);case 'mouth':return k==='m'?tablePoint(H,-.156,.143,.160):tablePoint(H,.191,.166,.123);default:return tablePoint(H,0,0);}
  };
  const active=(k,t)=>roles[k].find(r=>t>=r.a&&t<=r.b);
  const portion=(r,t)=>{const D=r.b-r.a;if(r.slip)return IN(r.a+.58,r.a+1.1,r.a+1.33,r.b-.12,t);if(r.eat)return E(.70,1.70,mealTime(t)-mealTime(r.a));return E(r.a+D*.30,r.a+D*.76,t);};
  const tipTarget=(k,r,t,H)=>{
    const start=point(k,r.from,H),end=point(k,r.to,H),w=portion(r,t),v=start.clone().lerp(end,w);
    if(r.slip){v.copy(start);v.y+=.060*w;}
    else if(r.eat){
      // 食物夾起後越過鍋緣，再小幅弧線送嘴前；入口時不再來回尋找嘴的位置。
      const sec=mealTime(t)-mealTime(r.a),lift=E(.26,.70,sec);
      v.copy(start).lerp(end,w);v.y+=.046*lift*(1-w);
    }else {const crosses=r.from.includes("Pot")||r.to.includes("Pot")||r.from==="rabbitHelp"; if(crosses){const m=E(.20,.80,w);v.copy(start).lerp(end,m);v.y+=.090*E(0,.18,w)*(1-E(.82,1,w));}else v.y+=.050*sin(PI*w);}
    return v;
  };
  const handLocal=(k,i,x,y,z)=>{const H=HH(),A=PP()[k];return H.S.worldToLocal(A.body.localToWorld(V((i===0?1:-1)*x,y,z)));};
  const readyHand=(k,i=inHand(k))=>handLocal(k,i,.145,.397,.135);
  const restHand=(k,i)=>handLocal(k,i,.155,.263,.012);
  const gripTarget=(k,r,t)=>{
    const H=HH(),p=tipTarget(k,r,t,H),len=H.props?.[k]?.[r.type]?.L??.09,A=PP()[k],q=H.pos(k);
    // 夾取、入口一律用固定座標的連續手腕路徑；不再每格讓頭部的上一個姿勢
    // 及候選角度反覆決定手掌。固定餐具長度；靠近嘴時轉為自然的由下向上持握。
    if(r.slip||r.eat){
      const shoulder=tablePoint(H,k==='m'?-.276:.270,k==='m'?.068:.081,k==='m'?.081:.055);
      const dir=shoulder.sub(p);dir.y=Math.max(dir.y,.014);
      dir.normalize();
      if(r.eat){
        const eat=E(.03,.83,portion(r,t));
        const mouthDir=k==='m'?V(-.040,-.081,-.006):V(.024,-.058,-.016);
        dir.lerp(mouthDir.normalize(),eat).normalize();
      }
      return p.clone().addScaledVector(dir,len);
    }
    // Fixed-length grip: choose a direction in the reachable cone from desired tip toward the actor.
    const shoulder=H.S.worldToLocal(A.rigs[inHand(k)].arm.getWorldPosition(V()));
    const axis=shoulder.clone().sub(p).normalize(),forward=V(0,0,1).applyAxisAngle(Y,q.yaw), lateral=V(1,0,0).applyAxisAngle(Y,q.yaw);
    const hc=H.S.worldToLocal(A.head.localToWorld(V())),bc=bowlHome(k,H),rad=.23*A.s;
    const lo=.097*A.s,hi=(-A.rigs[inHand(k)].handY-.0052)*A.s;
    // Find a fixed-length handle direction with palm outside bowl/face and shoulder reach.
    // A soft score makes the grip direction vary continuously instead of switching discontinuously.
    const ideal=axis.clone(); ideal.y=Math.max(ideal.y,.32);ideal.normalize();
    const eat=r.to==='mouth'?E(.60,.93,portion(r,t)):0;
    if(eat>0)ideal.lerp(V(0,-.9,0).addScaledVector(forward,.43).addScaledVector(lateral,k==='m'?.24:-.24).normalize(),eat).normalize();
    const u0=ideal.clone(),u1=V(0,1,0).cross(ideal);if(u1.lengthSq()<.00001)u1.copy(lateral);u1.normalize();const u2=ideal.clone().cross(u1).normalize();
    const candidates=[u0];for(let j=1;j<=5;j++){const theta=j*.27;for(let i=0;i<12;i++){const a=i*PI/6;candidates.push(ideal.clone().multiplyScalar(cos(theta)).addScaledVector(u1,sin(theta)*cos(a)).addScaledVector(u2,sin(theta)*sin(a)));}}
    let best=Infinity,chosen=u0;const rated=[];
    for(const u of candidates){const g=p.clone().addScaledVector(u,len),reach=g.distanceTo(shoulder),head=Math.max(0,rad+.022-g.distanceTo(hc)),nearBowl=Math.max(0,.064-Math.hypot(g.x-bc.x,g.z-bc.z))*E(bc.y+.082,bc.y+.025,g.y),tab=Math.max(0,H.props.ty+.025-g.y);
      const penalty=2500*(Math.max(0,reach-hi)**2+Math.max(0,lo-reach)**2)+6000*(head*head+nearBowl*nearBowl+tab*tab)+.055*(1-u.dot(ideal));
      rated.push([u,penalty]);if(penalty<best){best=penalty;chosen=u;}
    }
    const smooth=V();for(const [u,c] of rated)smooth.addScaledVector(u,Math.exp(-(c-best)/.075));if(smooth.lengthSq()>.000001)chosen=smooth.normalize();
    return p.clone().addScaledVector(chosen,len);
  };
  const bowlHome=(k,H)=>tablePoint(H,OUT[k]*.182,.127,.003);
  function bowlPose(k,t,H){
    const d=k==='a'?.25:0, w=IN(52.55+d,53.60+d,56.75+d,57.55+d,t);
    const home=bowlHome(k,H), yaw=k==='m'?1.45:-1.45;
    // 近側碗唇是喝湯的支點：負的 pitch 讓靠嘴的一邊低、另一邊高。
    const tilt=-.22*E(.76,1,w);
    const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(tilt,yaw,0,'YXZ'));
    const rim=tablePoint(H,k==='m'?-.174:.200,k==='m'?.136:.134,k==='m'?.142:.106);
    const dest=rim.clone().sub(V(0,.035,-.042).applyQuaternion(q));
    const base=home.clone().lerp(dest,w);
    return {base,q,w,tilt};
  }
  const bowlGrip=(k,i,t)=>{
    const H=HH(),b=bowlPose(k,t,H);
    const side=i===0?1:-1;
    const palm=V(side*.039,.022,-.034).lerp(V(side*.029,.006,-.053),E(.18,.78,b.w));
    return b.base.clone().add(palm.applyQuaternion(b.q));
  };
  for(const k of keys){
    const o=OUT[k],d=k==='a'?.25:0;
    face[k]=[[0,'smile'],[15,'smile'],[23.2+d,'laugh'],[26.5,'smile'],...(k==='m'?[[biteAt(roles.m[1],1.54),'singOpen'],[roles.m[1].b,'smile'],[34,'focus'],[35.87,'normal'],[37.07,'focus'],[38.87,'normal'],[40.07,'smile'],[50.9,'proudSmile'],[52.3,'smile']]:[[34,'focus'],[35.87,'normal'],[37.07,'focus'],[38.87,'normal'],[40.07,'laugh'],[44.7,'smile'],[biteAt(roles.a[5],1.54),'singOpen'],[roles.a[5].b,'smile']]),[53.0+d,'singOpen'],[57.6+d,'smile'],[59.3+d,'laugh'],[62.7,'smile']].sort((a,b)=>a[0]-b[0]);
    look[k]=[[0,'mate'],[1,null],[15,()=>tablePoint(HH(),0,0,.06)],[23,'mate'],[27,()=>tablePoint(HH(),0,0,.07)],[34,()=>tablePoint(HH(),.070,.028,.080)],[40,()=>tablePoint(HH(),0,.07,.04)],[46.55,'mate'],[52,()=>tablePoint(HH(),o*.15,.190,.020)],[59,'mate']];
    fx[k]=[...(k==='m'?[[roles.m[1].b+.03,'flower',null,3],[51,'star']]:[[roles.a[5].b+.03,'star']]),...DROP.map(t=>[t,'startle',[]])].sort((a,b)=>a[0]-b[0]);
    nod[k]=[[biteAt(k==='m'?roles.m[1]:roles.a[5],1.70),biteAt(k==='m'?roles.m[1]:roles.a[5],1.83),biteAt(k==='m'?roles.m[1]:roles.a[5],1.99),biteAt(k==='m'?roles.m[1]:roles.a[5],2.17),.035],[53.05+d,53.55+d,56.75+d,57.60+d,.20],[55+d,55.3+d,55.5+d,55.85+d,.025]];
    lean[k]=[[15,15.4,22.0,22.5,.10],[34,34.5,45.4,45.9,.11],[47,47.3,51.2,51.8,.08],[59,59.5,62,63,-.12]];
    squat[k]=[[63.7+d,64+d,64.2+d,64.5+d,.15]];
    const out=[],inn=[];
    for(const r of roles[k]){
      // 單手取用所有餐具：使用靠近鍋的同一隻手，不以遠側手硬跨半張桌。
      const list=inn,idx=roles[k].indexOf(r),prev=roles[k][idx-1],next=roles[k][idx+1],joinPrev=prev&&prev.type===r.type&&r.a-prev.b<.45,joinNext=next&&next.type===r.type&&next.a-r.b<.45;
      if(joinPrev)addHand(list,prev.b-.12,r.a+.20,t=>gripTarget(k,r,t));
      else{addHand(list,r.a-.88,r.a-.39,()=>readyHand(k));addHand(list,r.a-.38,r.a+.18,t=>gripTarget(k,r,t),.075);}
      if(!joinNext){addHand(list,r.b+.01,r.b+.34,()=>readyHand(k),.065);if(!(k==='a'&&r.b===51.7))addHand(list,r.b+.34,r.b+.70,()=>restHand(k,inHand(k)));}
    }
    // 原先野餐的雙手托杯概念：從碗的左右外壁接住，再一起隨碗抬起。
    addHand(out,51.65+d,52.12+d,()=>readyHand(k,outHand(k)));
    addHand(out,52.12+d,52.55+d,t=>bowlGrip(k,outHand(k),t),.075);
    if(k==='m')addHand(inn,51.65+d,52.08+d,()=>readyHand(k,inHand(k)));
    addHand(inn,52.08+d,52.55+d,t=>bowlGrip(k,inHand(k),t),.075);
    addHand(out,57.55+d,57.92+d,()=>readyHand(k,outHand(k)),.075);
    addHand(inn,57.55+d,57.92+d,()=>readyHand(k),.075);
    addHand(out,57.92+d,58.30+d,()=>restHand(k,outHand(k)));addHand(inn,57.92+d,58.30+d,()=>restHand(k,inHand(k)));
    for(const list of [out,inn]){addHand(list,60+d,60.45+d,()=>handLocal(k,list===out?outHand(k):inHand(k),.12,.308,.155));addHand(list,62.5+d,63+d,()=>restHand(k,list===out?outHand(k):inHand(k)));list.sort((a,b)=>a[0]-b[0]);}
    // 所有用餐分鏡一起平移至兩人皆已就座之後，不縮短任何一段。
    const shift=(list,n)=>list.map(row=>row.map((v,i)=>i<n&&typeof v==='number'?clock(v+delay):v));
    face[k]=[[0,'smile'],[route[k].seat+.65,'smile'],...shift(face[k].filter(p=>p[0]>=15),1),[clock(joy),'laugh'],[clock(joy+2.65),'smile']];
    look[k]=[[0,'mate'],[1,null],[route[k].seat+.65,'mate'],...shift(look[k].filter(p=>p[0]>=15),1),[clock(delay+64),null],[clock(joy),'mate']];
    fx[k]=[...shift(fx[k].filter(p=>p.length>=2),1),[clock(joy),'joystar',[0,1]]];
    nod[k]=[[.15,.40,.55,.85,.13],...shift(nod[k],4)];
    lean[k]=shift(lean[k],4);
    squat[k]=shift(squat[k],4);
    const shiftHands=list=>shift(list,2).map(([a,b,f,v])=>[a,b,typeof f==='function'?(t=>f(story(t)-delay)):f,v]);
    hands[k]=[];for(const [j,list] of [[outHand(k),out],[inHand(k),inn]]){hands[k][j]=[[route[k].seat+1.8,route[k].seat+2.12,()=>restHand(k,j)],...shiftHands(list),[clock(route[k].stand-.30),clock(route[k].stand),null]];}
  }
  for(const k of keys)move[k]=move[k].map((r,i)=>i===0?r:Array.isArray(r)?[clock(r[0]),clock(r[1]),...r.slice(2)]:{...r,t0:clock(r.t0),t1:clock(r.t1)});
  return {seconds:clock(duration),afterShare:true,absY:true,cam:1.4,mateCam:1.28,camF:1.6,move,face,look,hands,fx,nod,lean,squat,sitK:(k,t)=>chairK(k,story(t)),sitSink:TABLE.sink,seatMount:(k,t)=>seatMount(k,story(t)),
    elbowPole:(k,t,i)=>{
      const tt=story(t)-delay;if(chairK(k,story(t))<=.9)return null;
      const side=i?-1:1,pole=V(side*1.10,.52,-.90);
      const d=k==='a'?.25:0,drink=IN(52.70+d,53.35+d,56.95+d,57.35+d,tt);
      if(i===inHand(k)){
        const bite=roles[k].find(r=>r.eat),w=IN(bite.a-.90,bite.a-.42,bite.b+.22,bite.b+.76,tt);
        // 餐具抬向嘴時手肘預先轉往外下方；不等手腕超過限制才瞬間翻肘。
        pole.lerp(V(side*.78,-1,-.25),w);
      }
      pole.lerp(V(side*.80,-1,-.25),drink);
      return pole;
    },
    run:(k,t)=>route[k].height.some(r=>r.run&&story(t)>=r.a&&story(t)<r.b)?1:0,
    hop(k,t){
      t=story(t);const P=HH()?.props;if(!P)return 0;const g=P.base+levelAt(k,t),m=seatMount(k,t);
      if(m==null)return g;
      const [x,z]=pos[k];
      return hopSeat({x,z:z+.190*R.fitZ},{x,z},g,P.lift[k],P.seatY[k],m).y;
    },
    pose(k,t,A,{body,legs,knees,ankles}){
      t=story(t);const w=settled(k,t);if(w<.001)return;const q=new THREE.Quaternion(),kick=IN(59,59.6,62,62.8,t-delay)*sin(t*4+(k==='a'?1.3:0));
      // 野餐坐姿的核心：大腿向前、雙腿微開、小腿不再垂直插入坐墊。上身獨立前傾，臀部及大腿仍貼在椅面。
      const reach=roles[k].reduce((a,r)=>Math.max(a,IN(r.a-.35,r.a+.22,r.b-.18,r.b+.34,t-delay)),0);const hip=V(0,.26,0),anchor=hip.clone().applyQuaternion(body.quaternion).add(body.position);const closeReach=k==='a'?IN(33.55,34.15,39.60,40.15,t-delay):0;const d=k==='a'?.25:0,drink=IN(52.05+d,52.58+d,57.55+d,58.12+d,t-delay);body.rotation.x+=w*(.12*reach+.20*closeReach+.045*drink);body.rotation.y+=-OUT[k]*.30*drink;
      body.position.copy(anchor.sub(hip.clone().applyQuaternion(body.quaternion)));
      const inv=body.quaternion.clone().invert();
      for(let i=0;i<2;i++){
        const d=i?-1:1;
        legs[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(-1.43,0,d*.19,'YXZ')).premultiply(inv),w);
        knees[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(.42+.16*kick,0,0)),w);
        ankles[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(.15,0,0)),w);
      }
    },
    build(S,H){const P={lift:{},seatY:{}};P.door=visitDoorFor(H.lot);P.cover=H.lot.getObjectByName('Hotpot cutaway');P.idle=H.lot.getObjectByName('Hotpot idle place setting');
      const anchor=H.lot.getObjectByName('Hotpot dining table');const y=S.getWorldPosition(V()).y, actual=anchor.getWorldPosition(V()).y;
      P.ty=actual+TABLE.top-y;P.base=actual-R.floor-y;
      if(P.idle)P.idle.visible=false;
      P.set=group(S);P.set.position.y=P.ty;P.pot=pot(P.set);
      P.splash=group(P.set);P.splash.name='Hotpot rabbit splash';P.splash.visible=false;
      const dropMat=new THREE.MeshStandardMaterial({color:'#f8dfac',roughness:.35,transparent:true,opacity:.92,depthWrite:false});
      const dropletGeo=new THREE.SphereGeometry(.005,8,6);
      P.drops=Array.from({length:9},(_,i)=>{const o=new THREE.Mesh(dropletGeo,dropMat);P.splash.add(o);return o;});
      P.ripple=new THREE.Mesh(new THREE.TorusGeometry(.019,.0015,5,24),new THREE.MeshBasicMaterial({color:'#fff0c9',transparent:true,opacity:.85,depthWrite:false}));P.ripple.rotation.x=-Math.PI/2;P.splash.add(P.ripple);
      P.share=plate(P.set,.043);P.share.position.set(-.005,.002,.168);P.rabbitPlate=plate(P.set,.048);P.rabbitPlate.position.set(.165,.002,.015);
      for(const k of keys){const o=OUT[k];P.seatY[k]=actual+TABLE.seat[k]-y;P.lift[k]=P.seatY[k]-TABLE.sink[k];P[k]={chop:tool(S,'chop'),ladle:tool(S,'ladle'),spoon:tool(S,'spoon'),bowl:bowl(P.set),raw:plate(P.set,.049)};P[k].raw.position.set(k==='m'?-.165:.164,.002,k==='m'?-.022:-.062);P[k].bowl.g.position.set(o*.182,.003,.127);for(const q of ['chop','ladle','spoon'])P[k][q].g.visible=false;}
      P.meat=meat(S);P.meat2=meat(P.set);P.meat2.g.position.set(-.165,.013,-.045);P.meat2.g.rotation.y=.52;P.rabbit=rabbit(S);P.rabbit2=rabbit(P.set);P.rabbit2.position.set(.185,.014,.011);P.rabbit2.rotation.y=-.5;
      P.veg=vegetable(S);P.veg2=vegetable(P.set);P.veg2.position.set(.166,.013,-.078);return P;
    },
    actor(k,t,A,H){const P=H.props;if(!P)return;if(P.door&&levelAt(k,story(t))<R.base+.08)approachVisitDoor(P.door,A.out.obj.position);fade(A,1);},actorEnd(k,A){fade(A,1);},
    props(t,H,K,P){
      const actual=story(t), wide=IN(delay+10.3,delay+11.7,delay+64.1,delay+65.6,actual),meal=E(delay+14.1,delay+15.45,actual);
      if(P.cover){const cut=actual>5.3&&actual<Math.max(route.m.done,route.a.done)-.4;P.cover.visible=!cut;}
      const c=globalThis.__actClose??={k:0,at:V()};
      c.front=1;c.cine=1;c.k=wide;
      c.at.copy(H.S.localToWorld(V(.63*(1-meal),P.ty+.055-.12*(1-meal),.02)));
      const v=H.S.localToWorld(V(0,0,1)).sub(H.S.localToWorld(V()));c.yaw=Math.atan2(v.x,v.z);c.el=.57-.10*meal;c.w=2.70-1.62*meal;c.h=1.45-.59*meal;
      t=actual-delay;P.set.visible=true;P.pot.heat(t,IN(21,22,61,64,t));
      const impact=DROP.findIndex(a=>t>=a&&t<a+.68);P.splash.visible=impact>=0;
      if(impact>=0){const u=(t-DROP[impact])/.68,point0=impact===0?[.063,.031]:[-.048,.036],x=point0[0],z=point0[1];
        P.splash.position.set(x,.050,z);P.drops.forEach((o,i)=>{const a=i*PI*2/9+.3,v=.022*(.7+.3*sin(i*2.1))*u,dx=cos(a)*v,dz=sin(a)*v,oX=x+dx,oZ=z+dz;
          const r=hypot(oX,oZ),f=r>.087?.087/r:1;
          o.position.set(oX*f-x,.060*sin(PI*u)*( .75+.25*cos(i*1.7)),oZ*f-z);o.scale.setScalar(1-.65*u);});
        P.ripple.position.y=.002;P.ripple.scale.setScalar(.35+1.05*u);P.ripple.material.opacity=.8*(1-u);
      }
      const tools={};P.contact={};for(const k of keys){if(!trackAt(H,k))continue;const r=active(k,t),p=P[k];for(const type of ['chop','ladle','spoon'])p[type].g.visible=!!r&&r.type===type;
        if(r){
          const u=p[r.type],palm=H.palm(k,inHand(k)),tip=tipTarget(k,r,t,H),v=tip.clone().sub(palm);
          if(v.lengthSq()<1e-8)v.set(0,0,1);v.normalize();
          // 固定長度不變。餐具尖與勺腹必須在桌面之上，絕不從桌面下方往上穿。
          let minEnd=P.ty+.017;
          // During a pot transfer, preserve contact with the *actual* fixed-length tip
          // while keeping the bottom of the held portion above the metal rim.
          const D=r.b-r.a,ph=(t-r.a)/D, crossing=(!r.slip&&ph>.20&&ph<.85&&(r.from.includes('Pot')||r.to.includes('Pot')||r.from==='rabbitHelp'));
          const rr=Math.hypot(palm.x+v.x*u.L,palm.z+v.z*u.L),margin=k==='m'&&r.type==='chop'?.044:.030;
          if(crossing){const edge=IN(.097-margin,.097-margin+.018,.106+margin-.018,.106+margin,rr);minEnd+=.059*edge;}
          if(palm.y+v.y*u.L<minEnd){const vy=min(.999,max(v.y,(minEnd-palm.y)/u.L)),h=hypot(v.x,v.z)||1,f=Math.sqrt(1-vy*vy)/h;v.set(v.x*f,vy,v.z*f);}
          u.g.position.copy(palm);
          // 使用固定的上向量讓勺口保持朝上，不會沿手臂翻到桌下。
          const side=V(0,1,0).cross(v);if(side.lengthSq()<1e-8)side.set(1,0,0);side.normalize();
          const up=v.clone().cross(side).normalize();
          u.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side,up,v));u.g.updateMatrixWorld(true);
          tools[k]={tip:H.S.worldToLocal(u.tip.getWorldPosition(V())),r}; P.contact[k]={tip:tools[k].tip.clone(),target:tip.clone(),phase:portion(r,t),from:r.from,to:r.to};
        }
        const d=k==='a'?.25:0,b=p.bowl.g, bp=bowlPose(k,t,H);
        b.position.copy(bp.base).sub(V(0,P.ty,0));b.quaternion.copy(bp.q);// 湯量只有碗口到嘴前才逐漸減少；不在桌面上直接消失。
        const remaining=1-E(53.75+d,56.45+d,t);
        p.bowl.soup.visible=remaining>.01;
        const theta=bp.tilt??0, slope=Math.abs(sin(theta));
        // 水平湯面：只在碗內，依碗底/內壁與傾角限制半徑及高度。
        const fill=.006+.020*remaining-.0015*(slope/.218)*remaining;
        const radius=min(.034,(.020+.933*max(0,fill-.005))/(1+.933*slope),
                         max(.002,(fill-.005)/max(.001,slope)),max(.002,(.034-fill)/max(.001,slope)));
        p.bowl.soup.quaternion.setFromAxisAngle(V(1,0,0),-theta);
        p.bowl.soup.position.set(0,fill,0);
        p.bowl.soup.scale.set(radius/.034,.65,radius/.034);
      }
      function itemTravel(item,who,legs,done){
        item.visible=t<done;
        let pos=point(who,legs[0].from,H).sub(V(0,.006,0));
        for(const r of legs){
          if(t<r.a)break;
          const k=roles.m.includes(r)?'m':'a',b=point(k,r.to,H).sub(V(0,.006,0)),a=point(k,r.from,H).sub(V(0,.006,0)),D=r.b-r.a;
          if(t>=r.b){pos=b;continue;}
          const u=tools[k]?.r===r?tools[k].tip:tipTarget(k,r,t,H);
          if(r.eat){
            const sec=mealTime(t)-mealTime(r.a),lift=E(.12,.55,sec);
            pos=a.clone().lerp(u,lift);if(lift>=.999)pos.copy(u);pos.y-=.006*lift;
          }else if(r.slip){
            const lift=E(r.a+.45,r.a+.95,t),drop=E(r.a+1.34,r.a+1.87,t);
            pos=a.clone().lerp(u,lift).lerp(b,drop*drop);
            if(drop>0&&drop<1)pos.y+=.055*sin(PI*drop); 
          }else{
            const lift=E(r.a+D*.20,r.a+D*.33,t),release=E(r.a+D*.77,r.b,t);
            pos=a.clone().lerp(u,lift).lerp(b,release);
            if((r.to.includes("Pot")||r.from.includes("Pot")||r.from==="rabbitHelp")&&release>0&&release<1)pos.y+=.075*sin(PI*release);
          }break;
        }
        item.position.copy(pos);
      }
      itemTravel(P.meat.g,'m',[roles.m[0],roles.m[1]],33.8);P.meat.cook(E(19,26,t));
      itemTravel(P.veg,'a',[roles.a[0]],65);
      itemTravel(P.rabbit,'a',[roles.a[1],roles.a[2],roles.a[3],roles.m[2],roles.a[4],roles.a[5]],51.7);
      // 其餘盤中份量保留，只有真正入口的食材才消失。
    },end(H){const P=H.props;P?.pot?.dispose();if(P?.cover)P.cover.visible=true;if(P?.idle)P.idle.visible=true;closeCamera();}
  };
}
hotpot.soft=true;
export const EXTRA_FOODS={xFoodBoba:boba,xFoodHotpot:hotpot};

