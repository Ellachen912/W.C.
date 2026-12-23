import { deerSites, sleighDepthOffset, teaSite, HOUSE_BACK } from './xmas-layout.js?v=back1218';
import * as T from 'three'
import create from './xmas_villa.js?v=dogUp1223'
import { bakeLot } from './perf.js?v=batch1'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
/* 12-19 23:37：鞦韆轉完馬上把坐著的人一起擺好（不晚一格，visit.js 記下的 swingLocal、swingQ） */
function stick(H,riders){ H.updateMatrixWorld(true); for(const w of riders){ const v=w.vis; if(!v.swingLocal||v.standing) continue; w.P.obj.position.copy(H.localToWorld(v.swingLocal.clone())); w.P.obj.quaternion.copy(H.getWorldQuaternion(new T.Quaternion()).multiply(v.swingQ)); } }
export async function garden(g,lv,dog,api){
 const parts={},updates=[],animals=[],v=(...args)=>new T.Vector3(...args)
 const ready=create({level:lv,map:true,dog,root:g,parts,update:f=>updates.push(f)})
 const asset=n=>new GLTFLoader().loadAsync(new URL('./models/'+n+'.glb',import.meta.url).href)
const {tea,swing,seat}=parts,red=0xb32130,gold=0xf2bc52,green=0x125643,white=0xfff9e9
function obj(p,geo,c,x,y,z){let a=new T.Mesh(geo,new T.MeshStandardMaterial({color:c}));a.position.set(x,y,z);p.add(a);return a}
function ball(p,c,x,y,z,w,h=w,d=w){let a=obj(p,new T.SphereGeometry(1,12,9),c,x,y,z);a.scale.set(w,h,d);return a}
function box(p,c,x,y,z,w,h,d){return obj(p,new RoundedBoxGeometry(w,h,d,2,.015),c,x,y,z)}
function cord(p,c,pts,w){obj(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),20,w,6),c,0,0,0)}
function bow(p,x,y,z,k){for(let i of [-1,1]){ball(p,red,x+i*.09*k,y,z,.095*k,.069*k,.045*k).rotation.z=i*.39;box(p,red,x+i*.056*k,y-.09*k,z,.057*k,.184*k,.02*k).rotation.z=i*.4}ball(p,gold,x,y,z+.035*k,.046*k)}
function pine(p,x,y,z,w,h){for(let j=0;j<=w/.045;j++){let u=j*.045,X=x+u-w/2,Y=y-h*Math.sin(u*Math.PI/w);ball(p,j%2?green:0x327456,X,Y,z,.062,.07,.063);if(j%3===0)ball(p,j%2?gold:red,X,Y-.02,z+.057,.03);if(j%2===0)ball(p,white,X,Y+.052,z,.064,.034,.061)}bow(p,x,y-h,z+.093,.83)}
const before=new Set(g.children);   // 12-18：之後加在房子上的聖誕裝飾（門口花圈、燈串、襪子、門燈、屋頂積雪），Lv4 起跟著房子往後
pine(swing,0,1.16,0,1.41,0);if(lv>2)pine(g,0,1.55,.33,1.16,.085)
for(let i of [-1,1])for(let j=1;j<10;j++)ball(swing,gold,i*.61,j*.112,.35-j*.033,.021)
const cloth=document.createElement('canvas');cloth.width=512;cloth.height=128
const ctx=cloth.getContext('2d');ctx.fillStyle='#b92336';ctx.fillRect(0,0,512,128)
for(let i=0;i<512;i+=64){ctx.fillStyle='#155342cc';ctx.fillRect(i,0,23,128);ctx.fillRect(0,i,512,23);ctx.fillStyle='#ffd489';ctx.fillRect(i+37,0,3,128);ctx.fillRect(0,i+37,512,3)}
const pad=box(seat,0xffffff,0,.039,.015,.843,.044,.206)
pad.material.map=new T.CanvasTexture(cloth);pad.material.map.colorSpace=T.SRGBColorSpace;pad.material.map.anisotropy=4
/* 12-22 家長：門打開時掛圈還留在原地，人好像從掛圈穿過去 → 大門是左右兩扇，掛圈跟著分成兩半，各自固定在門扇上一起開；蝴蝶結跟著右邊那扇 */
const wreath=[-1,1].map(s=>{const h=new T.Group();h.name='門上掛圈';g.add(h);return h});
for(let j=0;j<24;j++){let a=(j+.5)*Math.PI/12;ball(wreath[Math.cos(a)<0?0:1],j%2?green:0x337651,.16*Math.cos(a),.68+.16*Math.sin(a),.005,.047)}
bow(wreath[1],0,.815,.05,.57)
const deer=(await asset('xmas/garden-deer')).scene
const sleighOffset=sleighDepthOffset(lv);
if(tea.visible)tea.position.set(teaSite.x,tea.position.y,teaSite.z);
for(const {x,z:originalZ,yaw:y} of deerSites){
const z=originalZ+sleighOffset;

let a=deer.clone();a.scale.setScalar(x< -1?.81:.95);animals.push(a);a.position.set(x,.065,z);a.rotation.y=y;a.userData.yaw=y;g.add(a)
const neck=new T.Group();neck.position.set(0,.241,.08)
for(const piece of [...a.children])if(piece.position.y>.29||piece.name.startsWith('branch')){
 piece.position.sub(neck.position);neck.add(piece)
}
a.add(neck);a.neck=neck
if(x> -1)a.traverse(o=>{if(o.material?.name==='c71726'){o.material=o.material.clone();o.material.color.set(0x52261d)}})
cord(g,0x803322,[[-1.47,.24,2.77+sleighOffset],[x-.16,.18,z-.12],[x-.075,.29,z]],.012)
}
parts.herd=animals;let sle=new T.Group();g.add(sle);sle.position.set(-1.79,.066,2.75+sleighOffset);sle.rotation.y=-.34
box(sle,red,0,.194,0,.64,.20,.38)
for(let i of [-1,1]){
cord(sle,gold,[[-.36,.027,i*.173],[.22,.027,i*.173],[.41,.067,i*.173],[.4,.146,i*.173],[.35,.147,i*.173]],.021)
for(let j of [-1,1])box(sle,gold,j*.2,.081,i*.166,.043,.11,.029)
cord(sle,gold,[[-.32,.39,i*.19],[-.12,.3,i*.19],[.32,.3,i*.19]],.017)
}
box(sle,red,-.29,.342,0,.063,.193,.38)
for(let [x,z,h,c] of [[-.17,-.07,.246,green],[.035,-.075,.19,gold],[.19,.061,.15,green],[-.091,.087,.145,0xf18a77]]){
box(sle,c,x,.29+h/2,z,.156,h,.152);box(sle,white,x,.29+h/2,z,.025,h+.004,.155);box(sle,white,x,.29+h,z,.156,.005,.023);bow(sle,x,.314+h,z,.27)}
function sized(a,h,x,y,z){let b=new T.Box3().setFromObject(a),scale=h/b.getSize(v()).y;a.scale.multiplyScalar(scale);a.position.set(x,y-b.min.y*scale,z)}
const balloon=(await asset('santa-balloon')).scene;g.add(balloon);sized(balloon,1.28,-1.42,3.15,-2.21)
let tether=cord(g,0xce9e68,[[-1.2,.065,-2.44],[-1.33,1.4,-2.32],[-1.42,3.33,-2.21]],.009)
const bulbs=[];const bulbMaterials=new Map()
function light(o){
 const key=o.material.color.getHex();
 if(!bulbMaterials.has(key)){
   o.material.emissive.copy(o.material.color);
   bulbMaterials.set(key,o.material);
   bulbs.push(o.material);
 }else{
   o.material.dispose();
   o.material=bulbMaterials.get(key);
 }
 o.material.userData.keep=true;
}
function lamps(p,x,y,z,n,w){for(let i=0;i<=n;i++)light(ball(p,[0xffc658,0xff5645,0xffeab5,0x63d1a6][i%4],x+w*(i/n-.5),y-.062*Math.sin(Math.PI*i/n),z,.022))}
lamps(g,0,lv>=3?2.15:1.25,.03,24,lv===5?2.75:2.39)
lamps(swing,0,1.15,.072,12,1.21)
for(let j of [-1,1]){
 let x=j*.44;box(g,0x28453e,x,.125,.38,.108,.105,.108);light(box(g,0xffd688,x,.243,.38,.085,.145,.085));box(g,green,x,.33,.38,.11,.037,.11)
 let sock=box(g,red,j*.77,.43,.061,.095,.163,.062);sock.rotation.z=.12;ball(g,red,j*.77+.034,.353,.061,.081,.04,.04);box(g,white,j*.77,.516,.061,.11,.044,.075)
}
for(let i=-4;i<=4;i++){let w=lv==5?2.78:2.38;ball(g,0xf9fbff,i*w/9,lv>=3?2.236:1.34,.015,.21,.063+.015*Math.cos(i),.121)}
for(let j=0;j<3;j++)ball(parts.cup,white,.016*Math.cos(2*j),.053,.013*Math.sin(2*j),.009)
/* 12-23 家長：椅背的蝴蝶結穿過椅背、碰到人 → 轉 90 度，貼在椅背外側 */
for(let j of [-1,1]){const b=new T.Group();b.position.set(j*.668,.36,-.102);b.rotation.y=Math.PI-j*1.34;tea.add(b);bow(b,0,0,0,.49)}
let roofY=lv>=3?2.16:1.26
for(let i=-1;i<=1;i++)ball(g,white,i*.3,roofY+.555,-.9,.27,.042,.084)

for(let side of [-1,1]){
 for(let i=0;i<5;i++){let a=ball(g,0xf3f7fb,side*(.21+i*.148),roofY+.54-.105*i,-.9+.175*i,.235,.037,.153);a.rotation.x=.535}
}
 if(lv>=3)for(const o of g.children)if(!before.has(o)&&o.isMesh&&o.geometry?.type!=='TubeGeometry'&&o.position.z<.5&&o.position.z>-1.5)o.position.z+=HOUSE_BACK;
 {const door=g.getObjectByName('Visitor entrance'),hinges=door?door.children.filter(o=>o.userData.moving).sort((a,b)=>a.position.x-b.position.x):[];
  if(lv>=3)for(const h of wreath)if(HOUSE_BACK)h.position.z+=HOUSE_BACK;
  if(hinges.length===2){g.updateMatrixWorld(true);wreath.forEach((h,k)=>{hinges[k].attach(h);h.traverse(o=>{o.userData.moving=true;o.userData.noRay=true})})}}
 await ready
 // Each batch stays in its own local space and keeps its click target.
 const teaProps=[parts.cup,parts.cup2,parts.bite,parts.ginger2,...parts.sets.flatMap(({bowl,spoon,ball,toast})=>[bowl,spoon,ball,toast])];
 const swingProps=[parts.hanger,...parts.sideRails];
 for(const [group,known] of [[tea,teaProps],[swing,swingProps],[seat,[parts.handles]],[sle,[]],...animals.flatMap(animal=>[[animal,[animal.neck]],[animal.neck,[]]])]){
   if(group.visible)bakeLot(group,{known});
 }
 // These lights share a single intensity curve. Batch by colour.

 for(const [part,name] of [[tea,'tea'],[swing,'swing'],[sle,'pet'],...animals.map(a=>[a,'pet'])]){
   if(!part.visible)continue
   part.userData.gardenAction=name
   part.userData.moving=true
 }
 for(const part of [parts.player.obj,parts.girl.obj,parts.bite,parts.ginger2,parts.cup,parts.cup2])part.userData.moving=true
 parts.hanger.name='yardSwingHanger'; parts.hanger.userData.seatTop=seat.position.y+.061;   /* 12-20：椅墊頂面在 hanger 裡的高度（visit.js 用） */
 let elapsed=0, swingWeight=0, swingIdle=1;
 /* 12-22 聖誕動作 40 秒版（vip_xmas_yard.js）：餵紅蘿蔔時由動作決定麋鹿低頭多少；下午茶拿的就是桌上本來的杯子和薑餅人 */
 api.deer=i=>animals[i]; api.deerHold=[null,null]; api.teaMugs=()=>[parts.cup,parts.cup2]; api.teaGinger=()=>[parts.ginger2,parts.bite];
 api.petTarget=i=>animals[i]?.neck.localToWorld(v(-.044,.08,.178));
 api.tick=(dt,walkers)=>{
   const present=action=>walkers?.some(({vis})=>vis?.phase==='stay'&&vis.g===g.parent&&vis.G.gardenAction===action&&!vis.standing);
   elapsed+=dt;
   const petting=present('pet');
   /* 12-19 23:37 家長：鞦韆要等兩個人都坐好了才開始盪；要下來之前先慢慢停住，兩人才下來（visit.js 的 swingStop）。有人要來坐、正在爬上去或下來時，鞦韆不動 */
   const riders=(walkers||[]).filter(({vis})=>vis&&vis.g===g.parent&&vis.G.gardenAction==='swing'&&vis.phase!=='out');
   const seated=riders.length>0&&riders.every(w=>w.vis.phase==='stay'&&!w.vis.standing&&!w.vis.swingStop&&w.vis.swingLocal);   // swingLocal：人已經黏在鞦韆上（visit.js）
   swingWeight=T.MathUtils.damp(swingWeight,seated?1:0,2.2,dt); swingIdle=T.MathUtils.damp(swingIdle,riders.length?0:1,3,dt);
   for(const b of bulbs)b.emissiveIntensity=.12+.86*(globalThis.__wcNight||0)
   balloon.position.y=3.15+.04*Math.sin(elapsed);
   animals.forEach((animal,i)=>{
     animal.rotation.y=animal.userData.yaw+(petting?.05:.135)*Math.sin(1.5*elapsed+i*3);
     const hold=api.deerHold[i]; if(hold){ animal.rotation.y=animal.userData.yaw; animal.neck.rotation.set(hold.x,hold.y||0,0); return; } animal.neck.rotation.y=0;
     animal.neck.rotation.x=petting?.49+.097*Math.sin(elapsed*2.1+i*2):.048*Math.sin(elapsed*1.6+i*3);
   });
   updates.forEach(f=>f(elapsed,dt));
   const amp=.04*swingIdle+.21*swingWeight; parts.hanger.userData.amp=amp;
   parts.hanger.rotation.x=amp*Math.sin(elapsed*2.45);
   stick(parts.hanger,riders);
 };

}
