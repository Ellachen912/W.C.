import * as T from 'three';
import { isNew, drawNew } from './vip_symbols_new.js?v=x1';   // 12-23 新符號的圖
import { faceCam } from './vip_face_cam.js?v=x1';
import { symbolFx } from './vip_symbols_fx.js?v=x3';          // 新符號的演法（一個符號一種，不是三個小的一起冒）
const maps=new Map();
export function icon(kind){
 if(maps.has(kind))return maps.get(kind);
 const c=document.createElement('canvas');c.width=c.height=128;
 const g=c.getContext('2d');g.translate(64,64);
 function dot(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 if(kind==='startle'){   // 小嚇一跳：上寬下窄的圓角驚嘆號（自己畫的，和燈泡、星光同一組黃＋橘邊）
  g.lineJoin='round';g.beginPath();g.moveTo(-19,-50);g.lineTo(19,-50);g.lineTo(9,14);g.lineTo(-9,14);g.closePath();
  g.lineWidth=20;g.strokeStyle='#f07a1c';g.stroke();dot(0,42,18,'#f07a1c');
  g.lineWidth=8;g.strokeStyle=g.fillStyle='#ffd93b';g.stroke();g.fill();dot(0,42,11.5,'#ffd93b');
 }else if(kind==='exclaim'){
  g.fillStyle='#e99a17';g.fillRect(-24,-61,48,122);
  g.fillStyle='#ffed51';g.fillRect(-18,-56,36,112);
 }else if(kind==='idea'){
  /* 12-23 09:57 家長選 2：原本的畫法，只把燈泡拉高（直的半徑 30→40），光芒、燈絲跟著往上；整張縮 .86 才放得下，貼上去時再放大回來 */
  g.translate(0,8.5);g.scale(.86,.86);const F=y=>37-(37-y)*40/30;
  const orange='#f65022',gold='#ffda24';
  for(const a of [-.55,0,.55]){
    g.save();g.translate(0,-13);g.rotate(a);g.fillStyle=gold;g.fillRect(-7,-69,14,21);g.restore();
  }
  dot(0,45,16,'#85501f');
  g.fillStyle='#efb426';g.fillRect(-10,46,20,4);g.fillRect(-7,53,14,3);
  g.beginPath();g.ellipse(0,-2,50,40,0,0,Math.PI*2);g.fillStyle='#ffed54';g.fill();
  g.strokeStyle=orange;g.lineWidth=10;g.stroke();
  g.beginPath();g.moveTo(-7,37);g.bezierCurveTo(-13,F(23),-23,F(8),-7,F(7));
  g.bezierCurveTo(10,F(6),3,F(25),0,F(20));g.bezierCurveTo(-7,F(15),-3,F(6),8,F(7));
  g.bezierCurveTo(22,F(9),13,F(25),7,37);g.lineWidth=5;g.stroke();
 }else if(kind==='jupiter'){
  dot(0,0,58,'#fff5d9');dot(0,0,53,'#bd7952');
  g.save();g.rotate(.14);g.beginPath();g.arc(0,0,49,0,2*Math.PI);g.clip();
  g.fillStyle='#ffdfad';g.fillRect(-50,-50,100,100);
  for(const [y,h,color] of [[-37,9,'#df9c62'],[-19,12,'#bd7243'],[3,6,'#e7a66d'],[15,12,'#c77e55'],[34,6,'#e6ad72']]){
   g.fillStyle=color;g.fillRect(-50,y,100,h);
  }
  g.fillStyle='#b84932';g.beginPath();g.ellipse(14,20,14,8,0,0,2*Math.PI);g.fill();
  g.restore();
 }else if(kind==='yummy'){
  // 家長確認的美味符號 2D 修正版；128px 共用貼圖，無外部圖片。
  g.save();g.scale(128/180,128/180);g.translate(-90,-90);
  dot(87,91,68,'#FFD344');
  g.save();g.translate(87,91);g.rotate(-7*Math.PI/180);g.translate(-87,-91);
  g.lineCap='round';g.strokeStyle='#51352B';g.lineWidth=6;
  g.beginPath();g.moveTo(43,71);g.quadraticCurveTo(54,52,66,69);g.moveTo(100,69);g.quadraticCurveTo(112,50,124,66);g.stroke();
  g.fillStyle='#EF615A';g.beginPath();g.moveTo(110,111);g.bezierCurveTo(116,100,113,78,124,77);g.bezierCurveTo(138,75,140,91,130,101);g.quadraticCurveTo(122,110,110,111);g.closePath();g.fill();
  g.beginPath();g.moveTo(40,88);g.bezierCurveTo(59,128,116,136,139,85);g.stroke();g.restore();
  g.strokeStyle='#EA9E38';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(151,35);g.lineTo(154,46);g.moveTo(165,49);g.lineTo(160,57);g.stroke();g.restore();
 }else if(kind==='flower'){
  for(let i=0;i<5;i++){dot(0,-30,22,'#ff82ad');g.rotate(Math.PI*.4)}
  dot(0,0,17,'#ffda5b');
 }else if(kind==='snow'){   // 12-23 家長：雪花表情（堆雪人、丟雪球、鞦韆接雪花用）：胖胖的六角雪花，中間一張小笑臉
  g.lineCap='round';g.lineJoin='round';
  const arms=()=>{g.beginPath();for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);g.moveTo(0,-16);g.lineTo(0,-50);g.moveTo(-12,-48);g.lineTo(0,-36);g.lineTo(12,-48);g.restore();}g.stroke();};
  g.strokeStyle='#4fa9e6';g.lineWidth=17;arms();dot(0,0,29,'#4fa9e6');
  g.strokeStyle='#ffffff';g.lineWidth=9;arms();dot(0,0,24.5,'#ffffff');
  g.fillStyle='#ffb3c4';for(const x of [-15,15]){g.beginPath();g.ellipse(x,5,5,3.4,0,0,7);g.fill();}
  dot(-8.5,-3,3.6,'#3d4a63');dot(8.5,-3,3.6,'#3d4a63');g.strokeStyle='#3d4a63';g.lineWidth=3.2;g.beginPath();g.arc(0,3,6.5,.25,Math.PI-.25);g.stroke();
 }else if(isNew(kind)){ drawNew(kind,g);
 }else if(kind==='star'){
  g.beginPath();g.moveTo(0,-57);
  for(let i=0;i<4;i++){g.quadraticCurveTo(7,-7,57,0);g.rotate(Math.PI/2)}
  g.fillStyle='#ffe259';g.fill();g.lineWidth=5;g.strokeStyle='#ed9419';g.stroke();
 }else{
  g.lineCap='round';
  for(let i=-1;i<=1;i++){
   g.beginPath();g.moveTo(-50,i*15);g.lineTo(i?40:54,i*50);   // 12-23 09:05 家長：太小看不清楚，線長一點
   g.lineWidth=20;g.strokeStyle='#fff9de';g.stroke();g.lineWidth=14.5;g.strokeStyle='#ff902b';g.stroke()
  }
 }
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;maps.set(kind,m);return m;
}
/* 12-23 18:15 家長：大笑的線不可以在市長和 Avery 中間（兩個人的會打架），一定在外側。
   鞦韆、下午茶兩個人會換邊坐，不能寫死「市長左、Avery 右」→ 看對方現在在畫面的哪一邊，線放另一邊；一次大笑從頭到尾同一邊。 */
const HEADS=new Set(), hp=new T.Vector3(), mp=new T.Vector3(), rt=new T.Vector3();
const inScene=o=>{ for(;o;o=o.parent){ if(!o.visible) return false; if(o.isScene) return true; } return false; };
function outerSide(head,avery,cam){ head.getWorldPosition(hp); rt.setFromMatrixColumn(cam.matrixWorld,0); let best=1.3, x=0; for(const h of HEADS){ if(h.avery===avery||!inScene(h.head)) continue; const d=h.head.getWorldPosition(mp).distanceTo(hp); if(d<best){ best=d; x=mp.sub(hp).dot(rt); } } return Math.abs(x)>.04?(x>0?-1:1):(avery?1:-1); }
export function reactions(head,avery){
 let sprites=[], extra=null, laughT=null, laughSide=0; HEADS.add({head,avery:!!avery});
 return function(kind,t,single=false){
  if(kind!=='laugh') laughT=null; else { if(laughT==null||t<laughT) laughSide=0; laughT=t; }
  for(const s of sprites)if(s)s.visible=false;
  if(isNew(kind)||kind==='joystar'||kind==='pant'){ (extra??=symbolFx(head,avery))(kind,t,single); return; }
  extra?.(null,0);
  if(!kind)return;
  const near=kind==='exclaim'&&single==='near';   // 兩人站得近時用：只留頭頂三條、縮小、收的時候變短，不會左右疊在一起（12-23 16:34 點心時間）
  const planet=kind==='jupiter', star=kind==='star', yummy=kind==='yummy', count=kind==='startle'?2:kind==='exclaim'?(near?3:7):kind==='idea'?1:(kind==='flower'||kind==='snow')&&single===3?3:single?1:star?5:planet||yummy||kind==='laugh'?1:2;
  for(let i=0;i<count;i++){
   const burst=kind==='exclaim', bulb=kind==='idea';
   const small=kind==='startle';
   const life=small?1.05:burst?1.08:bulb?1.72:star?1.42:1.22,u=t-i*(small?.045:burst?.014:star?.10:.24);if(u<0||u>life)continue;
   if(!sprites[i]){
    const s=new T.Sprite(new T.SpriteMaterial({map:icon(kind),transparent:true,depthWrite:false}));
    faceCam(s,head);const draw=s.onBeforeRender;s.onBeforeRender=(r,sc,cam)=>{ if(laughT!=null&&!laughSide){ laughSide=outerSide(head,!!avery,cam); s.position.x=Math.abs(s.position.x)*laughSide; s.material.rotation=laughSide<0?Math.PI:0; s.updateMatrix(); } draw(r,sc,cam); };head.add(s);sprites[i]=s;
   }
   const s=sprites[i],laugh=kind==='laugh',side=laugh&&laughSide?laughSide:(avery?1:-1)*(i?-1:1);
   s.visible=true;s.material.map=icon(kind);s.material.opacity=Math.min(1,u*9,(life-u)*5);
   if(burst||bulb){
    const pop=1-Math.pow(1-Math.min(1,u/.21),3)+.1*Math.sin(Math.PI*Math.min(1,u/.36));
    const z=avery?.95:1;
    if(bulb){
      s.position.set(0,.528+.056*pop,.055);s.material.rotation=0;s.scale.setScalar(.3605*z*pop);
    }else{
      if(near){ const e=Math.max(0,Math.min(1,(life-u)/.20)), a=[0,-.42,.42][i], len=[.165,.120,.120][i]*z, w=.105*z, r=(.300+.030*pop+.5*len/z+.010*Math.sin(u*16))*z; s.material.opacity=1; s.position.set(Math.sin(a)*r,.145+Math.cos(a)*r,.055); s.material.rotation=-a; s.scale.set(Math.max(.001,w*pop*(.4+.6*e)),Math.max(.001,len*pop*e),1); continue; }
      const a=[.08,-.76,.79,-1.34,1.38,-1.97,2][i],length=[.224,.099,.113,.188,.174,.094,.104][i],
            r=(.257+.05*pop+.49*length+.012*u)*z;
      s.position.set(Math.sin(a)*r,.145+Math.cos(a)*r,.055);
      s.material.rotation=-a;
      s.scale.set((length>.15?.148:.108)*z*pop,length*z*pop,1);
    }
    continue;
   }
   if(small){
    // 只在頭的一側放兩個驚嘆號（一大一小）；不加短光芒，才不會和聊天大笑的三道線混在一起
    const pop=1-Math.pow(1-Math.min(1,u/.18),3)+.16*Math.sin(Math.PI*Math.min(1,u/.30));
    const shake=Math.sin(u*34)*.085*Math.exp(-u*4.2), m=avery?1:-1;
    const [a,r,w,h]=[[.62,.385,.150,.215],[.93,.385,.112,.160]][i];
    const d=r+.022*pop;
    s.position.set(m*Math.sin(a)*d,.045+Math.cos(a)*d,.09);
    s.material.rotation=-m*a*.62+shake;
    s.scale.set(w*pop,h*pop,1);
    continue;
   }
   if(star){
    // 黃色星光（12-23 07:03 家長：獨立出來，開心、得意、驚喜都能用，不只得意）；錯落分布在臉旁，不遮住眉眼。
    const layout=[[-.34,.13,.115],[.34,.27,.10],[-.32,.35,.085],[.36,.055,.078],[.06,.43,.074]];
    const [x,y,sz]=layout[i], mirror=avery?-1:1;
    s.material.rotation=(i%2?1:-1)*.12;
    s.position.set(mirror*x*(1+.05*u),y+.035*u,.10);
    s.scale.setScalar(sz*(.88+.24*Math.sin(u*12+i*1.1)));
    continue;
   }
   if(yummy){
    s.material.rotation=0;
    s.position.set(side*.33,.26+.06*u,.10);
    s.scale.setScalar(.20*(.92+.08*Math.sin(u*8)));
    continue;
   }
   if(planet){
    s.material.rotation=0;
    s.position.set(-.16,.365+.065*u,-.18);
    s.scale.setScalar(.175*(1+.1*Math.sin(5*u)));
    continue;
   }
   if((kind==='flower'||kind==='snow')&&single===3){
    const positions=[[-.32,.19,.11],[.32,.31,.096],[.08,.46,.076]];
    const [x,y,size]=positions[i];
    s.position.set(x*(1+.08*u),y+.09*u,.10);
    s.material.rotation=(i-1)*.2;
    s.scale.setScalar(size*(kind==='snow'?1.42:1)*(1+(kind==='snow'?.08:.14)*Math.sin(u*15)));if(kind==='snow')s.material.rotation=.35*Math.sin(u*3+i*2);
    continue;
   }
   s.material.rotation=side<0?Math.PI:0;
   s.position.set(side*((laugh?.375:.32)+.035*u),laugh?-.125+.02*Math.sin(15*u):.09+.15*u,laugh?(single===2?.12:-.245):.06);   /* single 2：放前面一點，不被鞦韆、椅子的靠枕擋住 */
   s.scale.setScalar((laugh?.235:.109)*(1+.17*Math.sin(u*15)));
  }
 };
}
export const CHAT_SECONDS=20;
export function chatSide(m,a,cam){
 return (a.x-m.x)*(cam.z-m.z)-(a.z-m.z)*(cam.x-m.x)<0?-1:1;
}
export function chatState(chatTime,funny,look,chatOpening){
 return {act:'chat',socialMotion:true,chatTime,funny,look,chatOpening};
}
export function dialogue(time,avery,funny){
 const t=time%CHAT_SECONDS, start=avery?17.38:17.81, laugh=funny&&t>=start&&t<start+1.62;
 const spans=avery?[[3.18,4.96],[7.41,9.66],[12.53,14.82]]:[[.65,2.89],[5.26,6.94],[10.06,12.14],[15.21,17.26]];
 const say=spans.some(([a,b])=>t>a&&t<b);
 const v=Math.sin(t*18+.8*Math.sin(t*5))+.36*Math.cos(t*27);
 const smile=!funny&&!say&&(avery?(t>1.52&&t<2.56||t>6.35&&t<7.32||t>11.05&&t<11.86||t>17.4&&t<18.45||t>18.9&&t<19.73):(t>3.92&&t<4.82||t>7.82&&t<8.67||t>13.43&&t<14.21||t>18.28&&t<19.5));
 return {say,laugh,age:t-start,face:laugh?'laugh':smile?'smile':!say||v<-.68?'normal':v<0?'sayA':v<.85?'sayB':'sayC'};
}
