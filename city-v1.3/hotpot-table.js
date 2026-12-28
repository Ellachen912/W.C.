/* 火鍋店二樓：真正的室內樓板、樓梯、三張餐桌與動作共用的尺寸（建築本地座標）。 */
import * as THREE from 'three';
import * as L from './lib.js';
export const HOTPOT_TABLE=Object.freeze({at:[-.93,-.94],x:.242,z:.045,seat:{m:.200,a:.220},top:.330,sink:{m:.110,a:.095},yaw:{m:1.12,a:-1.12}});
export const HOTPOT_ROOM=Object.freeze({floor:1.70,base:.250,stair:{right:1.18,left:.72,front:-.43,back:-1.25,landing:-1.36,n:9},fitZ:.953});
const wood='#b98156',frame='#744832',cushion='#b76051',floor='#d4b28c';
const box=(p,w,h,d,c,x,y,z,r=.006)=>L.rbox(w,h,d,c,x,y,z,r,p);
function chair(p,x,z,yaw,seat,small=false){
 const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=yaw;p.add(c);
 // 膝蓋必須在前緣之外。坐位沿用人物臀部中心，坐墊往後 .024，深度按腿長決定。
 const w=small?.18:.205,d=small?.118:.132,back=-.024;
 box(c,w,.027,d,cushion,0,seat-.027,back,.012);
 for(const a of [-1,1])for(const b of [-1,1])box(c,.024,seat-.027,.024,frame,a*(w/2-.029),0,back+b*(d/2-.024));
 for(const a of [-1,1])box(c,.025,.135,.026,frame,a*(w/2-.022),seat-.018,back-d*.43);
 box(c,w-.018,.065,.028,wood,0,seat+.050,back-d*.43,.008);
}
function crockery(g,r,top){
 const p=new THREE.Group();p.position.y=top;g.add(p);
 L.cyl(r*.49,r*.43,.019,'#5b4943',0,0,0,12,p);
 L.cyl(r*.48,r*.42,.045,'#c58b65',0,.019,0,20,p);
 L.cyl(r*.43,r*.43,.005,'#e0b783',0,.064,0,20,p);
 box(p,.008,.014,r*.83,'#c2a68d',0,.067,0,.002);
 for(const s of [-1,1]){
   L.cyl(.034,.024,.024,'#f4e8d5',s*r*.77,0,.065,12,p);
   box(p,.004,.005,.047,'#875d40',s*r*.77+.044,.005,.065,.001);
 }
 return p;
}
export function addHotpotTable(parent,{at=HOTPOT_TABLE.at,main=true}={}){
 const {x:dx,z:dz,seat,top,yaw}=HOTPOT_TABLE,g=new THREE.Group();
 g.name=main?'Hotpot dining table':'Hotpot dining table (guest)';
 g.position.set(at[0],HOTPOT_ROOM.floor,at[1]);parent.add(g);
 const r=main?.245:.15,h=top;
 L.cyl(r,r,.035,wood,0,h-.035,0,24,g);
 L.cyl(.038,.050,h-.055,frame,0,.02,0,12,g);
 L.cyl(.102,.115,.025,frame,0,0,0,16,g);
 if(main){for(const [k,s] of [['m',-1],['a',1]])chair(g,s*dx,dz,yaw[k],seat[k],k==='a');}
 else{for(const s of [-1,1])chair(g,0,s*.235,s===1?Math.PI:0,.19,true);}
 const setting=crockery(g,r,h);
 if(main){setting.name='Hotpot idle place setting';setting.userData.moving=1;}
 return g;
}
export function addHotpotInterior(parent){
 const {floor:Y,base:B,stair:S}=HOTPOT_ROOM,g=new THREE.Group();g.name='Hotpot interior';parent.add(g);
 const r=(w,h,d,c,x,y,z)=>box(g,w,h,d,c,x,y,z);
 // 一樓入口與室內地板；二樓右側留出真正的樓梯井，不用透明假樓梯。
 r(3.00,.010,1.28,floor,0,B-.010,-.85); // 基座頂 .24，室內地面頂 .25，不再共面
 r(1.96,.10,1.20,floor,-.48,Y-.10,-.85);
 r(.48,.10,.23,floor,.75,Y-.10,-.315);
 // 兩段折返實體樓梯，踏面與路線共同使用同一份尺寸。
 const rise=(Y-B)/(S.n*2),run=(S.front-S.back)/S.n,width=.39,mid=B+S.n*rise;
 for(let i=0;i<S.n;i++){
   const y=B+(i+1)*rise,z=S.front-(i+.5)*run;
   r(width,y-B-.018,run-.0008,wood,S.right,B,z);
   r(width,.018,run-.0008, '#d7b18a',S.right,y-.018,z);
   const y2=mid+(i+1)*rise,z2=S.back+(i+.5)*run;
   r(width,y2-mid-.018,run-.0008,wood,S.left,mid,z2);
   r(width,.018,run-.0008,'#d7b18a',S.left,y2-.018,z2);
 }
 r(.90,.10,.215,wood,.95,mid-.10,S.back-.1085);
 // 分隔欄和扶手以欄杆而非實牆保持室內通透。
 for(const [x,z0,z1,y0,y1] of [[1.40,S.front,S.back,B,mid],[.50,S.back,S.front,mid,Y]]){
   for(let i=0;i<5;i++){const u=i/4;r(.023,.25,.023,frame,x,y0+(y1-y0)*u,z0+(z1-z0)*u);}
   const rail=r(.035,.035,Math.hypot(z1-z0,y1-y0),wood,x,(y0+y1)/2+.23,(z0+z1)/2);
   rail.rotation.x=-Math.atan2(y1-y0,z1-z0);
 }
 // 二樓走道邊緣；從樓梯頂端左轉走向桌位。
 for(const z of [-1.39,-1.08,-.77,-.48])r(.027,.24,.027,frame,.49,Y,z);
 r(.038,.038,1.00,wood,.49,Y+.23,-.935);
 addHotpotTable(g);
 addHotpotTable(g,{main:false,at:[-.25,-1.02]});
 addHotpotTable(g,{main:false,at:[.15,-1.02]});
 return g;
}
