/* 火鍋店二樓：真正的室內樓板、樓梯、單張主餐桌與梅花佈置與動作共用的尺寸（建築本地座標）。 */
import * as THREE from 'three';
import * as L from './lib.js';
export const HOTPOT_TABLE=Object.freeze({at:[-.36,-.94],x:.320,z:.125,seat:{m:.180,a:.190},top:.260,sink:{m:.176,a:.146},yaw:{m:1.12,a:-1.12}});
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
// 中式室內裝飾：背牆內表面 z=-1.424，保持獨立幾何間距以免重新造成閃圖。
function addDiningDecor(parent,Y){
 const decor=new THREE.Group();decor.name='Hotpot plum blossom and lantern decor';parent.add(decor);
 const plaster='#e5c8a3', gold='#c5a36b', red='#b44b42', dark='#704033';
 // 暖木牆裙、細線框及頂部木飾條，呼應原火鍋店木家具。
 box(decor,2.74,.205,.022,plaster,0,Y+.002,-1.405,.003);
 for(const x of [-1.33,-1.01,-.69,-.37,-.05,.27,.59,.91,1.23])box(decor,.009,.18,.012,'#c9a17b',x,Y+.012,-1.382,.001);
 box(decor,2.74,.026,.038,wood,0,Y+.195,-1.386,.004);
 box(decor,2.74,.023,.034,dark,0,Y+.838,-1.389,.004);
 // 三幅連續的梅花枝條掛畫，使用單張原創繪製紋理而非重疊平面。
 const art=(j)=>L.canvasTex((c,S)=>{
   c.fillStyle='#f4e9d8';c.fillRect(0,0,S,S);
   c.strokeStyle='#bea886';c.lineWidth=3;c.strokeRect(12,12,S-24,S-24);
   c.save(); if(j===1){c.translate(S,0);c.scale(-1,1);}if(j===2){c.translate(-18,24);c.scale(1.12,.90);}
   c.strokeStyle='#775248';c.lineCap='round';c.lineWidth=8;
   c.beginPath();c.moveTo(10,235);c.bezierCurveTo(57,170,140,88,242,58);c.stroke();
   const twig=[[69,173,45,90],[116,124,93,43],[167,91,215,120],[45,204,123,213]];
   for(const [x,y,a,b] of twig){c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+a)/2,y-24,a,b);c.stroke();}
   for(const [x,y,r] of [[45,90,13],[93,43,14],[116,86,10],[144,99,12],[187,76,14],[215,120,13],[236,57,12],[75,132,13],[123,213,11],[65,193,10]]){
     c.fillStyle=j===1?'#df9da1':j===2?'#b76473':'#c3767a';for(let i=0;i<5;i++){const a=i*Math.PI*2/5;c.beginPath();c.ellipse(x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52,r*.56,r*.49,0,0,Math.PI*2);c.fill();}
     c.fillStyle='#f3cf9d';c.beginPath();c.arc(x,y,r*.24,0,Math.PI*2);c.fill();
   }c.restore();
 },256);
 for(const [j,[x,w]] of [[-.98,.26],[-.62,.26],[.10,.30]].entries()){
   box(decor,w,.35,.027,dark,x,Y+.39,-1.401,.006);
   box(decor,w-.024,.326,.018,gold,x,Y+.402,-1.380,.003);
   const panel=new THREE.Mesh(new THREE.PlaneGeometry(w-.045,.306),new THREE.MeshStandardMaterial({map:art(j),roughness:.92}));
   panel.position.set(x,Y+.565,-1.368);decor.add(panel);
 }
 // 小紅燈籠：頂部木掛桿、金色箍、柔和暖紅燈罩與短流蘇，避開人物頭頂活動區。
 const shade=new THREE.MeshStandardMaterial({color:red,roughness:.7,emissive:'#7b251a',emissiveIntensity:.22});
 for(const x of [-1.26,.36]){
   const z=-1.30,y=Y+.74;
   box(decor,.09,.025,.14,dark,x,Y+.80,z-.045,.004);
   L.cyl(.004,.004,.07,gold,x,y+.065,z,8,decor);
   const shell=new THREE.Mesh(new THREE.SphereGeometry(.058,16,12),shade);shell.scale.set(1,.83,1);shell.position.set(x,y,z);decor.add(shell);
   for(const d of [-.040,.040])L.cyl(.029,.029,.012,gold,x,y+d-.006,z,12,decor);
   L.cyl(.005,.005,.045,red,x,y-.092,z,8,decor);
   L.cyl(.010,.006,.021,gold,x,y-.108,z,8,decor);
 }
 // 騰出的右邊小桌位置：落地瓷瓶，梅枝自然向上伸展。
 const vase=new THREE.Group();vase.name='Floor plum blossom vase';vase.position.set(.22,Y,-1.24);decor.add(vase);
 const profile=[[0,0],[.056,0],[.068,.028],[.078,.095],[.067,.17],[.039,.235],[.035,.286],[.045,.302],[.045,.315],[.033,.315],[.032,.298],[.030,.267],[0,.25]].map(([x,y])=>new THREE.Vector2(x,y));
 const porcelain=new THREE.Mesh(new THREE.LatheGeometry(profile,24),new THREE.MeshStandardMaterial({color:'#f2e4cb',roughness:.45}));vase.add(porcelain);
 for(const y of [.058,.144,.253,.29]){const rr=y<.10?.073:y<.2?.074:.037;const o=new THREE.Mesh(new THREE.TorusGeometry(rr,.0024,6,24),new THREE.MeshStandardMaterial({color:'#9d684c',roughness:.7}));o.rotation.x=Math.PI/2;o.position.y=y;vase.add(o);}
 const twigmat=new THREE.MeshStandardMaterial({color:'#795249',roughness:1}),petal=[new THREE.MeshStandardMaterial({color:'#e7b1b6',roughness:.8}),new THREE.MeshStandardMaterial({color:'#c97682',roughness:.85})],center=new THREE.MeshStandardMaterial({color:'#efce9c',roughness:.7});
 const v=(x,y,z)=>new THREE.Vector3(x,y,z), branch=(a,b,r)=>{const d=b.clone().sub(a);const o=new THREE.Mesh(new THREE.CylinderGeometry(r*.58,r,d.length(),7),twigmat);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());vase.add(o);};
 const pg=new THREE.SphereGeometry(.010,7,5),cg=new THREE.SphereGeometry(.004,6,4);
 const flower=(p,i)=>{const q=new THREE.Group();q.position.copy(p);q.rotation.set(.3*Math.sin(i),.7*Math.sin(i*1.7),.3*Math.cos(i));vase.add(q);for(let j=0;j<5;j++){const t=j*Math.PI*2/5,o=new THREE.Mesh(pg,petal[i%3===0?1:0]);o.position.set(.010*Math.cos(t),.010*Math.sin(t),0);o.scale.set(1,.88,.40);q.add(o);}const o=new THREE.Mesh(cg,center);o.position.z=.005;q.add(o);};
 const sprays=[[[0,.29,0],[-.04,.46,-.017],[-.13,.60,.015]],[ [0,.30,0],[.032,.49,.015],[.11,.67,.007] ],[[.01,.30,.015],[.025,.46,.065],[.061,.58,.105]],[[0,.29,0],[-.015,.49,-.025],[.02,.72,-.028]]];
 let j=0;for(const a of sprays){const [A,B,C]=a.map(p=>v(...p));branch(A,B,.006);branch(B,C,.004);for(let i=0;i<3;i++){ const u=.32+i*.30,p=B.clone().lerp(C,u),tip=p.clone().add(v((i%2?1:-1)*.039,.038,.026));branch(p,tip,.0025);flower(tip,j++);flower(p.clone().lerp(tip,.55),j++);}flower(C,j++);}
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
 addDiningDecor(g,Y);
 return g;
}
