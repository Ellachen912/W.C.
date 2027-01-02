// 聖誕鞦韆專用：兩人共用已坐穩後的 40 秒時鐘；平常與新春不呼叫。
import * as T from 'three';
import { talkFace } from './vip_expressions.js';
import { faceAt } from './vip_act_fx.js?v=astro0102w';
import { makeButterfly } from './vip_trike.js?v=astro0102w';
export const XMAS_SWING_SECONDS=40;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
const pulse=(t,a,b,c,d)=>ease(a,b,t)*(1-ease(c,d,t));
/* 12-23 14:32 家長：雪花確定到了主畫面，再慢一點才驚嘆 → 雪花 23 秒開始飄，兩人 25.6 秒抬頭看，26.4 秒才驚嘆；雪花都從頭的外側落下，不經過臉 */
/* 12-23 家長：聊天時要有表情符號；雪花飄下來要有驚喜表情。同一件事兩個人同一種、同時 */
const SYM={xmas:[[3.4,'flower'],[8.6,'laugh'],[12.0,'flower'],[15.8,'flower'],[19.4,'laugh'],[26.4,'exclaim'],[30.15,'snow'],[32.4,'snow'],[36.9,'flower']],
  plain:[[3.2,'sun'],[7.6,'laugh'],[12.4,'idea'],[16.2,'laugh'],[20.6,'flower'],[23.7,'exclaim'],[27.5,'star'],[33.0,'laugh'],[37.2,'joystar']]};   // 12-23 家長同意：小太陽、星光、超開心（只有符號）
const LIFE={flower:1.46,snow:1.46,laugh:1.22,exclaim:1.3,idea:2.05,sun:2.6,star:1.9,joystar:2.6};
const symAt=(k,t)=>{ for(const [a,kind] of SYM[k]) if(t>=a&&t<a+LIFE[kind]) return {kind,age:t-a}; return null; };
/* 平常版 40 秒（家長 12-23：要有互動、有表情符號）：
   0～4 一起盪、互看笑 → 4～12 市長說話、Avery 點頭笑 → 12～17 想到一起踢腳：兩人輪流踢，盪得開心大笑 → 17～22 Avery 說話、市長點頭
   → 23～33 一隻蝴蝶飛來，兩人驚喜，停在 Avery 手上，市長靠過來看，蝴蝶繞兩人一圈飛走 → 33～40 開心笑、再一起踢腳、互看 */
const PF={m:[[0,'smile'],[4.4,'talk'],[7.4,'laugh'],[8.9,'talk'],[11.2,'smile'],[13.6,'laugh'],[17.6,'smile'],[23.6,'singOpen'],[25.2,'smile'],[32.9,'laugh'],[35.2,'smile'],[37.0,'laugh'],[38.6,'smile']],
  a:[[0,'smile'],[7.5,'laugh'],[9.0,'smile'],[12.3,'singOpen'],[13.6,'laugh'],[16.9,'smile'],[17.6,'talk'],[21.6,'smile'],[23.6,'singOpen'],[25.2,'smile'],[27.3,'singOpen'],[28.8,'smile'],[32.9,'laugh'],[35.2,'smile'],[37.0,'laugh'],[38.6,'smile']]};
function plainPose(t,avery){ const W=(a,b,c,d)=>pulse(t,a,b,c,d), kick=W(13.4,14,16.8,17.6)+W(35.2,35.8,38,38.8), nod=avery?W(5.6,5.8,5.9,6.2)+W(10.0,10.2,10.3,10.6):W(18.8,19.0,19.1,19.4)+W(20.9,21.1,21.2,21.5);
  return {plain:true,say:false,laugh:false,age:0,face:faceAt(PF[avery?'a':'m'],t),sym:symAt('plain',t),kick:[kick*Math.max(0,Math.sin(t*4.4+(avery?0:Math.PI))),kick*Math.max(0,Math.sin(t*4.4+Math.PI+(avery?0:Math.PI)))],
   reach:avery?W(24.0,25.1,30.4,31.3):0, tilt:.13*nod-.20*W(23.6,24.2,25.2,26.2)-.20*W(30.4,31.0,32.4,33.2)+(avery?.05:-.06)*W(26.4,27.2,30.0,30.8), lean:avery?0:.10*W(26.4,27.4,30.2,31.2), flowerAge:-1, catchAt:99}; }
/* 蝴蝶：從右前方飛來 → 停在 Avery 右手 → 繞兩個人前面一圈、往上飛走 */
export function swingButterfly(actor,palm,t,side=-1){ let F=actor.userData.swingFly; if(t==null||t<22.9||t>33.6){ if(F) F.visible=false; return; }
 if(!F){ F=makeButterfly(); F.rotation.order='YXZ'; F.traverse(o=>{o.userData.noMerge=1;o.userData.keep=1;o.userData.noRay=true;}); actor.add(F); actor.userData.swingFly=F; }
 F.visible=true; actor.updateMatrixWorld(true); const hand=actor.worldToLocal(palm.getWorldPosition(new T.Vector3())).add(new T.Vector3(side*.014,.062,.016)), V=(x,y,z)=>new T.Vector3(x,y,z), u=ease(22.9,26.6,t), v=ease(30.2,33.4,t);
 const far=V(side*.75,.95,.95), a=v*Math.PI*1.7, ring=V(side*(.36+.34*Math.cos(a+2.4)),.62+.75*v*v,.42+.26*Math.sin(a));
 const p=far.lerp(hand,u); p.y+=.16*Math.sin(Math.PI*u); if(v>0) p.lerp(ring,Math.min(1,v*2.2)); p.x+=.02*Math.sin(t*5)*(u<1||v>0?1:0); p.y+=.018*Math.sin(t*7)*(u<1||v>0?1:0); F.position.copy(p); F.scale.setScalar(1.55*ease(22.9,23.3,t)*(1-ease(33.0,33.5,t))+1e-4); F.rotation.set(.65,u<1?side*(-2.2+2.0*u):side*(-.2+a*.6),0); const fl=u>=1&&v<=0?.75+.45*Math.sin(t*3.2):.25+1.0*Math.sin(t*30); F.w.forEach((w,i)=>w.rotation.z=(i?-1:1)*fl); }
export function swingPose(t,avery,kind){
 if(kind==='plain') return plainPose(t,avery);
 const speech=avery?[12.25,18.65]:[5.25,11.65];
 const laughStart=avery?19.65:19.25, age=t-laughStart;
 const laugh=age>=0&&age<(avery?2.05:1.85);
 const say=t>=speech[0]&&t<speech[1];
 const catchAt=avery?30.1:32.3;
 const reach=pulse(t,catchAt-2.25,catchAt-1.2,35.0+(avery?0:.25),36.8);
 const up=pulse(t,25.4+(avery?0:.2),26.2+(avery?0:.2),catchAt-.35,catchAt+.6);
 const down=pulse(t,catchAt,catchAt+.65,34.7,35.8);
 const flowerAt=avery?33.9:Infinity;
 return {say,laugh:false,age,sym:symAt('xmas',t),face:laugh||t>8.6&&t<9.8?'laugh':say?talkFace(t):t>26.3&&t<28.1?'singOpen':t>=catchAt-.1&&t<catchAt+1.6?'singOpen':t>36.8&&t<38.4?'laugh':'smile',
  reach,tilt:-.23*up+.16*down,catchAt,flowerAge:t-flowerAt};
}
let texture;
function iceTexture(){
 if(texture)return texture;
 const c=document.createElement('canvas');c.width=c.height=192;
 const g=c.getContext('2d');g.translate(96,96);g.lineCap='round';g.lineJoin='round';
 const shape=()=>{g.beginPath();for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);
  g.moveTo(0,0);g.lineTo(0,-73);
  for(const [y,w,h] of [[-24,19,17],[-43,16,15],[-59,10,9]]){g.moveTo(-w,y-h);g.lineTo(0,y);g.lineTo(w,y-h);}
  g.restore();}g.stroke();};
 g.shadowBlur=10;g.shadowColor='#c8eeff';g.strokeStyle='#71b5e0';g.lineWidth=8;shape();g.shadowBlur=0;
 g.strokeStyle='#e6f8ff';g.lineWidth=4;shape();
 g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3-Math.PI/2;g.lineTo(10*Math.cos(a),10*Math.sin(a));}g.closePath();g.fillStyle='#fff';g.fill();
 texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;return texture;
}
// 只在聖誕活動中建立，每人三片遠處小雪花與一片接住的冰晶。
export function swingSnow(actor,palm,pose,t,avery,side){
 const outer=side>0?-1:side<0?1:avery?1:-1;   // 兩人左右會換，雪花都落在自己的外側（side：對方在自己的左手邊 1、右手邊 -1）
 let group=actor.userData.xmasSwingSnow;
 if(!pose||pose.plain||t<23||t>37){if(group)group.visible=false;return;}
 if(!group){group=new T.Group();group.name='xmasSwingSnow';group.userData.noMerge=true;actor.add(group);actor.userData.xmasSwingSnow=group;
  for(let i=0;i<4;i++){const s=new T.Sprite(new T.SpriteMaterial({map:iceTexture(),transparent:true,depthWrite:false}));s.userData.noMerge=true;group.add(s);}
 }
 group.visible=true;actor.updateMatrixWorld(true);
 const wp=palm.getWorldPosition(new T.Vector3()), origin=actor.getWorldPosition(new T.Vector3()), yaw=actor.getWorldQuaternion(new T.Quaternion());
 for(let i=0;i<4;i++){
  const s=group.children[i];let show=0,size=.075;
  if(i===0){
   const u=clamp((t-(pose.catchAt-3.4))/3.4),after=t-pose.catchAt;
   // 落點每格取真正手掌；接住後只停留在掌心，直到融化。
   const lp=actor.worldToLocal(wp.clone()).x, pos=wp.clone().add(new T.Vector3(Math.sign(lp)*(Math.sign(lp)===outer?.15:.10)*ease(0,.24,1-u),0,0).applyQuaternion(yaw)).add(new T.Vector3(.035*Math.sin(Math.PI*u),.027,.025*Math.sin(Math.PI*2*u))).add(new T.Vector3(0,0,.20*(1-u)*(1-u)).applyQuaternion(yaw));
   pos.y=(origin.y+.88)*(1-u)+(wp.y+.027)*u;
   s.position.copy(actor.worldToLocal(pos));show=ease(pose.catchAt-3.4,pose.catchAt-3,t)*(1-ease(pose.catchAt+1.1,pose.catchAt+2.3,t));
   size=.093*(1-.65*ease(pose.catchAt+.9,pose.catchAt+2.3,t));
   s.material.rotation=(1-u)*1.7+after*.10;
  }else{
   const start=23+(avery?.37:0)+(i-1)*.61, q=clamp((t-start)/6.4);
   const pos=new T.Vector3(outer*[0,.34,.245,.40][i]+.025*Math.sin(q*6+i),0,.12+i*.045).applyQuaternion(yaw).add(origin);
   pos.y=origin.y+.78-.56*q;
   s.position.copy(actor.worldToLocal(pos));show=ease(start,start+.6,t)*(1-ease(start+5.6,start+6.4,t));size=.05+i*.009;s.material.rotation=q*2.3+i;
  }
  s.visible=show>.001;s.material.opacity=show;s.scale.setScalar(size);
 }
}
