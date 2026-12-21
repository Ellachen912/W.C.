// 聖誕鞦韆專用：兩人共用已坐穩後的 40 秒時鐘；平常與新春不呼叫。
import * as T from 'three';
export const XMAS_SWING_SECONDS=40;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
const pulse=(t,a,b,c,d)=>ease(a,b,t)*(1-ease(c,d,t));
export function swingPose(t,avery){
 const speech=avery?[12.25,18.65]:[5.25,11.65];
 const laughStart=avery?19.65:19.25, age=t-laughStart;
 const laugh=age>=0&&age<(avery?2.05:1.85);
 const say=t>=speech[0]&&t<speech[1]&&Math.sin((t-speech[0])*2.45)>-.75;
 const syllable=Math.sin(t*13+.5*Math.sin(t*4));
 const catchAt=avery?30.1:32.3;
 const reach=pulse(t,catchAt-2.25,catchAt-1.2,35.0+(avery?0:.25),36.8);
 const up=pulse(t,23+(avery?0:.46),24.1+(avery?0:.46),catchAt-.35,catchAt+.6);
 const down=pulse(t,catchAt,catchAt+.65,34.7,35.8);
 const flowerAt=avery?33.9:Infinity;
 return {say,laugh,age,face:laugh?'laugh':say?(syllable<-.55?'smile':syllable<0?'sayA':syllable<.65?'sayB':'sayC'):'smile',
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
export function swingSnow(actor,palm,pose,t,avery){
 let group=actor.userData.xmasSwingSnow;
 if(!pose||t<23||t>37){if(group)group.visible=false;return;}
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
   const pos=wp.clone().add(new T.Vector3(.035*Math.sin(Math.PI*u),.027, .025*Math.sin(Math.PI*2*u)));
   pos.y=(origin.y+.88)*(1-u)+(wp.y+.027)*u;
   s.position.copy(actor.worldToLocal(pos));show=ease(pose.catchAt-3.4,pose.catchAt-3,t)*(1-ease(pose.catchAt+1.1,pose.catchAt+2.3,t));
   size=.093*(1-.65*ease(pose.catchAt+.9,pose.catchAt+2.3,t));
   s.material.rotation=(1-u)*1.7+after*.10;
  }else{
   const start=23+(avery?.37:0)+(i-1)*.61, q=clamp((t-start)/5.2);
   const pos=new T.Vector3((i-2)*.13+(avery?.07:-.07)+.03*Math.sin(q*6+i),0,.17+i*.045).applyQuaternion(yaw).add(origin);
   pos.y=origin.y+.78-.56*q;
   s.position.copy(actor.worldToLocal(pos));show=ease(start,start+.6,t)*(1-ease(start+4.4,start+5.2,t));size=.05+i*.009;s.material.rotation=q*2.3+i;
  }
  s.visible=show>.001;s.material.opacity=show;s.scale.setScalar(size);
 }
}
