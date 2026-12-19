/* 畫市民廣場（家長 12-18 08:00）：從草地音樂會「畫八大行星」（vip-meadow-six 8503b06）新增的動作，原版不動。
   差別只有三樣：① 畫架、畫框、畫布改成直的；② 畫的內容改成市民廣場中間的尖塔（方尖碑）、圓形地磚、花台、後面的山丘和天上的軌道線；
   ③ 畫法改成彩色鉛筆風（短筆觸、斜線排線、紙紋，不寫實但看得出很會畫），手上的筆改成彩色鉛筆。動作時間、走位、退後欣賞、拍手、跳起收畫架都和原版一樣。 */
import {Texture,$,main,scene,cam,gl,ctl,sin,cos,PI,V,ease,group,oval,flower,A,M,box,cyl,ring} from '../meadow/runtime.js'
const names=['市長唱歌','Avery 唱歌','畫市民廣場','一起看書','長凳點心','草地野餐','木星旅行'],ids=['mayor','avery','paint','read','drink','picnic','jupiter'],dur=[14,14,26,16,20,46.5,21],SPD=[1,1,1.25,1,1.25,1,1.5]   /* 12-19 12:05 家長：動作就是加速後的速度（不留原版）；程式裡的時間點照原本，乘這個倍數播，進度條和秒數都是加速後的 */
const border=scene.children.filter(o=>!o.isLight&&Math.hypot(o.position.x,o.position.z)>.94)
function clearView(){for(let o of border)o.visible=o.position.y<.25&&o.position.dot(cam.position)<.54}
ctl.addEventListener('change',clearView)
const props=names.map(()=>group(scene)),[solo,duet,art,library,snack,picnic]=props
const cream=0xffedbd,red=0xe9624a,blue=0x247e90,wood=0xad653b,gold=0xffc24a,ink=0x283959
const bar=(g,c,a,b,r)=>{let d=b.clone().sub(a),o=cyl(g,c,0,0,0,r,d.length());o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
const songs=[solo,duet].map((g,j)=>{
 const mic=group(g);cyl(mic,ink,0,0,0,.012,.069);cyl(mic,j?red:blue,0,.023,0,.013,.018)
 oval(mic,0x545067,0,.05,0,.025);cyl(mic,gold,0,.049,0,.026,.004)
 const notes=Array.from({length:5},(_,i)=>{let q=group(g),c=[gold,red,blue][i%3];oval(q,c,0,0,0,.016,.011,.007).rotation.z=.36;box(q,c,.012,.025,0,.006,.054,.005);box(q,c,.021,.048,0,.022,.009,.005).rotation.z=-.4;return q})
 return {mic,notes}
})
const stand=group(art,0,0,-.09),brush=group(art)
for(let d of [-1,1])bar(stand,wood,V(d*.12,0,0),V(d*.03,.6,0),.011)
bar(stand,wood,V(0,0,-.18),V(0,.53,0),.012)
box(stand,wood,0,.347,0,.283,.38,.026)                   // 直的畫框
const surface=box(stand,0xffffff,0,.347,.016,.26,.354,.009)   // 直的畫布
box(stand,0xe59e51,0,.152,.018,.31,.022,.05)
box(stand,gold,0,.532,.026,.066,.025,.012)
function canvas(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')}
function printOn(o,c){let map=new Texture(c.canvas);map.colorSpace='srgb';map.anisotropy=4;map.needsUpdate=true;o.material=o.material.clone();o.material.map=map;return map}
let sky=canvas(660,900),skyMap=printOn(surface,sky),lastQ=-1
/* 八個步驟各自的位置 [x,y,範圍]（畫布 660×900，直的），筆在這附近畫圈 */
const planets=[[330,200,120],[150,520,70],[330,770,110],[330,430,46],[350,330,40],[150,690,58],[510,690,58],[470,190,80]]
const labels=['天空','山丘','地磚','尖塔','尖塔的光影','左邊的花台','右邊的花台','天上的軌道']
/* 彩色鉛筆：固定亂數，每次畫一樣；短筆觸、半透明、斜線排線，邊緣有點抖 */
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hatch(c,f,seed,box2,col,n,len,ang,w,inside){
 const r=rng(seed),m=Math.floor(n*f)
 c.strokeStyle=col;c.lineCap='round'
 for(let k=0;k<m;k++){
  const x=box2[0]+r()*box2[2],y=box2[1]+r()*box2[3],a=ang+(r()-.5)*.35,l=len*(.6+.6*r())
  if(inside&&!inside(x,y))continue
  c.globalAlpha=.32+.3*r();c.lineWidth=w*(.7+.6*r())
  c.beginPath();c.moveTo(x-cos(a)*l/2,y-sin(a)*l/2);c.quadraticCurveTo(x+(r()-.5)*3,y+(r()-.5)*3,x+cos(a)*l/2,y+sin(a)*l/2);c.stroke()
 }
 c.globalAlpha=1
}
function wobble(c,pts,f,col,w,seed,close){   // 鉛筆描線：照順序畫到 f，線有一點抖
 const r=rng(seed),n=pts.length-(close?0:1),m=n*f
 c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.globalAlpha=.85
 for(let pass=0;pass<2;pass++){c.beginPath()
  for(let k=0;k<=Math.min(n,Math.ceil(m));k++){const p=pts[k%pts.length],q=pts[(k+1)%pts.length],u=k<Math.floor(m)?1:m-Math.floor(m)
   const x=p[0]+(r()-.5)*2.2,y=p[1]+(r()-.5)*2.2;if(k===0)c.moveTo(x,y);else c.lineTo(x,y)
   if(k===Math.floor(m)&&u<1){c.lineTo(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u);break}}
  c.stroke()}
 c.globalAlpha=1
}
const tower=[[302,620],[315,262],[330,200],[345,262],[358,620]]          // 方尖碑
const inTower=(x,y)=>y>200&&y<620&&Math.abs(x-330)<(y<262?15*(y-200)/62:15+13*(y-262)/358)
const hill=(x,base,amp,ph)=>base-amp*Math.max(0,sin((x/660)*PI*1.2+ph))
function stage(c,i,f){
 if(f<=0)return
 if(i===0){   // 天空：淺藍斜線，越上面越深；太陽
  hatch(c,f,11,[0,0,660,560],'#8fc8ec',1700,34,-.55,3.6,(x,y)=>r0(x,y))
  hatch(c,f,12,[0,0,660,300],'#6fb2e2',800,30,-.55,3)
  c.globalAlpha=.9*f;c.fillStyle='#ffe28a';c.beginPath();c.arc(560,110,38,0,2*PI);c.fill();c.globalAlpha=1
  hatch(c,f,13,[520,72,80,76],'#ffb84d',120,14,.8,2.4,(x,y)=>Math.hypot(x-560,y-110)<38)
 }
 if(i===1){   // 山丘：兩層綠，前面深
  hatch(c,f,21,[0,380,660,240],'#9ed37f',1700,30,-.3,3.6,(x,y)=>y>hill(x,520,150,.2)&&y<640)
  hatch(c,f,22,[0,430,660,210],'#5fae60',1300,28,.4,3.4,(x,y)=>y>hill(x,580,120,1.6)&&y<640)
  wobble(c,Array.from({length:23},(_,k)=>[k*30,hill(k*30,520,150,.2)]),f,'#4c8a4e',2.4,23)
 }
 if(i===2){   // 地磚：同心圓、米色排線
  hatch(c,f,31,[0,600,660,300],'#e3d3b4',2000,26,0,3.4)
  for(const [rx,col] of [[300,'#c9a87c'],[210,'#d8bf96'],[120,'#c9a87c']])wobble(c,Array.from({length:41},(_,k)=>[330+rx*cos(k*PI/20),640+rx*.32*sin(k*PI/20)]),f,col,3,rx,true)
  hatch(c,f,32,[120,600,420,90],'#d6c09c',300,18,0,2.4,(x,y)=>((x-330)/210)**2+((y-640)/67)**2<1)
 }
 if(i===3){   // 尖塔：外框＋白灰排線
  c.globalAlpha=Math.min(1,f*1.4);c.fillStyle='#fbfaf4';c.beginPath();tower.forEach(([x,y],k)=>k?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();c.globalAlpha=1
  hatch(c,f,41,[300,200,60,420],'#dcdad0',700,16,1.45,3,inTower)
  wobble(c,tower,f,'#7d8794',3,41)
  c.globalAlpha=.85*f;c.fillStyle='#f4f1e8';c.beginPath();c.ellipse(330,624,58,14,0,0,2*PI);c.fill();c.globalAlpha=1
  wobble(c,Array.from({length:25},(_,k)=>[330+58*cos(k*PI/12),624+14*sin(k*PI/12)]),f,'#8f96a0',2.4,43,true)
 }
 if(i===4){   // 光影：右半邊灰藍陰影、左邊亮光
  hatch(c,f,51,[330,200,30,420],'#8d9db0',520,14,1.5,2.8,(x,y)=>inTower(x,y)&&x>332)
  hatch(c,f,52,[304,262,24,360],'#ffffff',180,16,1.5,2.4,(x,y)=>inTower(x,y)&&x<322)
  hatch(c,f,53,[260,630,170,30],'#b7ad9a',120,20,0,2.6,(x,y)=>y>628&&Math.abs(x-360)<70)
 }
 if(i===5||i===6){   // 花台：綠色長台＋一排小花
  const x0=i===5?60:420,seed=i*10
  c.globalAlpha=.9*f;c.fillStyle='#e9e4d6';c.fillRect(x0,690,180,42);c.globalAlpha=1
  wobble(c,[[x0,690],[x0+180,690],[x0+180,732],[x0,732]],f,'#9a9483',2.6,seed,true)
  hatch(c,f,seed+1,[x0,676,180,18],'#6aa35a',220,12,-.4,3)
  const cols=['#f28c8c','#ffd15c','#ffffff','#f6a6c8']
  for(let k=0;k<6;k++){if(k/6>f)break;const fx=x0+16+k*30,fy=640+(k%2)*8
   c.strokeStyle='#4f8a46';c.lineWidth=3;c.beginPath();c.moveTo(fx,688);c.quadraticCurveTo(fx+4,666,fx,fy);c.stroke()
   for(let p=0;p<5;p++){c.fillStyle=cols[(k+i)%4];c.globalAlpha=.85;c.beginPath();c.ellipse(fx+9*cos(p*1.257),fy+9*sin(p*1.257),7,5,p*1.257,0,2*PI);c.fill()}
   c.globalAlpha=1;c.fillStyle='#f2a73b';c.beginPath();c.arc(fx,fy,4.5,0,2*PI);c.fill()}
 }
 if(i===7){   // 天上的軌道線、亮點、簽名
  for(const [rx,ry,col,sd] of [[230,60,'#c9a7e8',71],[170,42,'#f5b7c8',72]])wobble(c,Array.from({length:41},(_,k)=>[330+rx*cos(k*PI/20),250+ry*sin(k*PI/20)]),f,col,2.6,sd,true)
  const r=rng(77);for(let k=0;k<14*f;k++){c.fillStyle=['#ffd15c','#ffffff','#f6a6c8'][k%3];const x=40+r()*580,y=30+r()*300;c.beginPath();c.arc(x,y,3+r()*3,0,2*PI);c.fill()}
  if(f>.8){c.globalAlpha=(f-.8)*5;c.fillStyle='#53627a';c.font='italic 30px serif';c.fillText('W.',590,872);c.globalAlpha=1}
 }
}
const r0=(x,y)=>y<hill(x,560,150,.2)
/* 已經畫完的步驟存在底圖，只重畫正在畫的那一步 */
const done=canvas(660,900);let doneN=-1
function paper(c){c.fillStyle='#fffdf6';c.fillRect(0,0,660,900);const r=rng(5);c.fillStyle='#e9e2cf';for(let k=0;k<2600;k++){c.globalAlpha=.25+.3*r();c.fillRect(r()*660,r()*900,1.2,1.2)}c.globalAlpha=1}
function paint(q){
 if(Math.abs(lastQ-q)<.004)return;lastQ=q
 const n=Math.min(8,Math.floor(q))
 if(n!==doneN){paper(done);for(let i=0;i<n;i++)stage(done,i,1);doneN=n}
 const c=sky;c.drawImage(done.canvas,0,0)
 if(n<8)stage(c,n,ease(0,.88,q-n))
 skyMap.needsUpdate=true
}
// 彩色鉛筆（取代原版的畫筆）：六角筆桿、削尖的木頭、彩色筆芯
brush.clear();cyl(brush,0x3a8fd6,0,.03,0,.0075,.11);cyl(brush,0xf3d3a2,0,.093,0,.0045,.018);oval(brush,0x2f6fb0,0,.105,0,.0025,.008,.0025);cyl(brush,0xf2c14e,0,-.026,0,.0076,.004)
for(let bench of [library,snack]){
for(let i=0;i<4;i++)box(bench,0xb76b38,0,.093,-.069+.046*i,.77,.019,.041)
for(let i=0;i<3;i++)box(bench,0xd7954e,0,.15+.05*i,-.104,.77,.044,.02)
for(let d of [-1,1]){for(let z of [-.065,.065])box(bench,0x306155,d*.32,.046,z,.034,.092,.032);box(bench,0x306155,d*.32,.17,-.119,.025,.2,.025)}
}
const books=[0,1].map(i=>{
 let g=group(library),page=group(g,0,.015,0)
 for(let d of [-1,1]){
 let leaf=group(g);leaf.rotation.z=.19*d
 box(leaf,i?red:blue,d*.044,0,0,.089,.009,.114)
 if(d===1){
 oval(leaf,gold,.045,-.006,0,.024,.001,.024)
 ring(leaf,cream,.045,-.008,0,.031,.002).rotation.x=PI/2
 for(let j=0;j<3;j++)oval(leaf,cream,.023+.019*j,-.007,.039,.003)
 }
 box(leaf,cream,d*.044,.007,0,.081,.008,.105)
 oval(leaf,d===1?gold:0x8bcda9,d*.043,.012,.019,.019,.001,.019)
 for(let n=0;n<3;n++)box(leaf,wood,d*.044,.012,-.01-n*.012,.051,.001,.003)
 }
 box(page,0xfff6db,.043,0,0,.081,.003,.105)
 for(const side of [-1,1]){
  oval(page,side>0?gold:0x8bcda9,.043,side*.002,.019,.019,.001,.019)
  for(let n=0;n<3;n++)box(page,wood,.043,side*.002,-.01-n*.012,.051,.0008,.003)
 }
 return {g,page}
})
function biscuit(parent){
 const g=group(parent)
 for(let j=0;j<3;j++){let x=(j-1)*.016
 oval(g,0xeaa44d,x,0,0,.013,j===1?.031:.025,.009)
 for(let i of [-1,1])oval(g,0x753b2b,x,.012*i,.008,.004)}
 return g
}
const mat=group(picnic,0,0,.047)
function checks(n){let c=canvas(512,512);for(let y=0;y<n;y++)for(let x=0;x<n;x++){c.fillStyle=['#fff4dc','#f59887','#df5c54'][x%2+y%2];c.fillRect(x*512/n,y*512/n,512/n,512/n)}return c}
printOn(box(mat,0xffffff,0,.006,0,1.06,.012,1.06),checks(16))
const basket=group(mat,0,.015,-.254);basket.rotation.y=-.27
const weave=canvas(512,256)
weave.fillStyle='#87461f';weave.fillRect(0,0,512,256)
for(let i=0;i<11;i++)for(let j=-1;j<12;j++){
 let y=i*24,x=j*48+24*(i%2),c=weave.createLinearGradient(x,y,x,y+23)
 c.addColorStop(0,'#ae612c');c.addColorStop(.3,'#f7c47a');c.addColorStop(.65,'#dc9147');c.addColorStop(1,'#8e4921')
 weave.fillStyle=c;weave.beginPath();weave.roundRect(x,y,47,23,8);weave.fill()
}
let basketBody=cyl(basket,0xffffff,0,.065,0,.135,.123);basketBody.scale.z=.68;printOn(basketBody,weave)
for(let y of [.012,.12,.136]){let rim=ring(basket,0xb96a30,0,y,0,.132,.007);rim.rotation.x=PI/2;rim.scale.y=.685}
let lid=cyl(basket,0xffffff,0,.134,0,.13,.009);lid.scale.z=.68;printOn(lid,weave)
for(let i=0;i<20;i++){let point=a=>V(.119*cos(a),.13+.154*sin(a),0);bar(basket,i%2?0xbd7437:0xd7914e,point(i*PI/20),point((i+1)*PI/20),.01)}
let cloth=checks(6);printOn(box(basket,0xffffff,-.009,.144,.047,.108,.006,.114),cloth)
let fold=box(basket,0xffffff,-.009,.105,.098,.108,.09,.006);fold.rotation.x=-.14;printOn(fold,cloth)
const cups=[],benchCups=[],sandwiches=[]
for(let d of [-1,1]){
 let g=group(mat,d*.331,.016,.044)
 cyl(g,d>0?0xef8b82:0xf4ad4f,0,.057,0,.042,.112)
 cyl(g,0xfff9e6,0,.114,0,.047,.011)
 cyl(g,cream,0,.02,0,.0425,.006)
 bar(g,blue,V(0,.117,0),V(.012*d,.177,0),.005);bar(g,blue,V(.012*d,.177,0),V(.038*d,.187,0),.005)
 g.scale.setScalar(.8);cups.push(g)
 const b=g.clone();snack.add(b);benchCups.push(b)
 g.userData.home=g.position.clone()
}
const dish=group(mat,0,.021,.216)
cyl(dish,0xb57136,0,0,0,.133,.017);ring(dish,0xe6a255,0,.01,0,.131,.007).rotation.x=PI/2
function wedge(g,col,y,h){
 let o=box(g,col,0,y,0,.113,h,.102),p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++)if(p.getZ(i)<0)p.setX(i,p.getX(i)*.03)
 p.needsUpdate=true;o.geometry.computeVertexNormals()
}
for(let j of [-1,1]){let g=group(dish,.054*j,.012,0);g.rotation.y=j*.52;g.rotation.z=-j*.17;sandwiches.push(g);g.userData.home=g.position.clone()
 ;[0xdb934e,cream,0x7ab546,red,0xffcd55,cream,0xd79146].forEach((c,i)=>wedge(g,c,.007+i*.012,.013))}
const bowl=group(mat,.192,.019,.338)
oval(bowl,0xc78343,0,.032,0,.092,.045,.092);ring(bowl,0xeab278,0,.054,0,.088,.007).rotation.x=PI/2
for(let i=0;i<7;i++){
 let a=i*1.047,g=group(bowl,i===6?0:.052*sin(a),i===6?.095:.072,i===6?0:.052*cos(a));g.rotation.z=.55*cos(a)
 oval(g,i%2?0xec3b35:0xd42627,0,0,0,.028,.034,.028)
 for(let j=0;j<5;j++){let b=j*1.257;oval(g,0x53823b,.011*sin(b),.031,.011*cos(b),.009,.004,.01);oval(g,cream,.026*sin(b),.006*cos(2*b),.026*cos(b),.002,.003,.002)}
}
const bird=group(picnic),chest=group(bird,0,.04,0),head=group(chest,0,.022,.025),wings=[]
oval(chest,0x478bbe,0,0,0,.034,.033,.052);oval(chest,0xffe6a3,0,-.006,.014,.031,.029,.04)
oval(head,0x539dcc,0,0,0,.034,.033,.034);oval(head,0xffeed0,0,-.009,.012,.032,.023,.026)
oval(head,0xf79c30,0,-.005,.041,.009,.022,.009).rotation.x=PI/2
for(let s of [-1,1]){
oval(head,0x202c42,.022*s,.003,.025,.006);oval(head,0xffffff,.024*s,.005,.029,.002)
oval(chest,0x255985,s*.009,.006,-.052,.012,.008,.044).rotation.x=.24
let wing=group(chest,.027*s,.009,-.006);wings.push(wing);oval(wing,0x276e9e,.033*s,0,0,.045,.009,.025)
for(let i=0;i<3;i++)oval(wing,0x529dce,.061*s,0,-.02+i*.015,.03,.006,.009)
oval(bird,0xe99838,s*.012,.012,0,.003,.013,.003);oval(bird,0xe99838,s*.012,.003,.003,.004,.003,.012)}
bird.scale.setScalar(.92)
const berry=bowl.children[7]
function visitor(t){
 const F=(a,b)=>ease(a,b,t),land=F(33.6,35.55),out=F(39.4,41.87),air=1-land+out
 const peck=a=>F(a,a+.28)-F(a+.34,a+.68)
 const bite=peck(35.91)+peck(36.84)+peck(37.72)
 bird.visible=t>=33.6&&t<41.87
 bird.position.set(.105-.99*(1-land)+1.03*out,.077+.424*air+.065*sin(PI*air),.429+.18*air)
 bird.rotation.y=1.62+.49*F(35,35.8)-1.56*F(38.72,39.51)
 chest.rotation.x=.43*bite-.16*air
 head.rotation.x=.32*bite-.14*F(38.35,38.78)
 head.rotation.z=.23*(F(38.36,38.66)-F(39,39.32))
 const flap=1-F(35.34,35.75)+F(39.13,39.6)
 wings.forEach((w,i)=>w.rotation.set(0,(i?1:-1)*1.48*(1-flap),(i?1:-1)*(-.17*(1-flap)+flap*sin(t*34)*.97),'YXZ'))
 berry.scale.setScalar(Math.max(0,1-.3*F(36.17,36.32)-.32*F(37.14,37.3)-.38*F(38,38.14)))
}

const benchBiscuits=[biscuit(snack),biscuit(snack)]
const cookies=[biscuit(picnic),biscuit(picnic)]
for(let p of [M,A]){p.hips=p.r.legs.map(l=>l.position.clone());scene.add(p.obj);p.sh=oval(scene,0x92b76d,0,.002,0,.12,.002,.067);p.s=p===A?.448:.56}
let mode=0,t=0,paused=false,slow=false,view=0
const range=$('input'),world=o=>o.getWorldPosition(V()),palm=(p,i)=>world(p.r.rigs[i].palm)
function hand(p,i,x,y,z,k){p.r.poseHand(p.r.rigs[i],V(x,y,z),k,true)}
// All segments share the same clock, including the original ribbon and sparks.
let jupiter
M.obj.traverse(o=>{if(o.userData.ball?.isMesh&&o.userData.flightTrail)jupiter=o})
function flight(time,center){
 const tau=2*PI
 const normal=(u,angle)=>V(-.274+.2464*cos(angle),.2184+.014*sin(1.8*u)+.0112*sin(2*angle+.5),.2464*sin(angle))
 const start=u=>normal(u,-1.36+2.1*(u-2.1))
 const finish=u=>normal(u,PI/2+2.1*(u-18.7))
 const palmLoop=u=>{
  const f=(u-3.6)/2.6;let a=-PI/2+tau*(f+f*f-f*f*f)
  return center.clone().add(V(.042*cos(a),.009*sin(a*2),.039*sin(a)))
 }
 const around=u=>{
  let a=PI+tau*(u-9)/3
  return V(.26+.206*cos(a),.288+.044*sin(a+.34)+.013*sin(2*a),.194*sin(a))
 }
 const rest=u=>center.clone().add(V(0,-.012+.003*cos((u-16.6)*3.7),0))
 // Cubic Hermite connectors take the actual velocities of each adjacent orbit.
 function join(a,b,f,g){
  let x=(time-a)/(b-a),y=1-x
  const velocity=(curve,u)=>curve(u+.001).sub(curve(u-.001)).multiplyScalar((b-a)*500)
  return f(a).multiplyScalar(y*y*(1+2*x)).addScaledVector(g(b),x*x*(3-2*x))
   .addScaledVector(velocity(f,a),x*y*y).addScaledVector(velocity(g,b),-x*x*y)
 }
 if(time<2.1)return start(time)
 if(time<3.6)return join(2.1,3.6,start,palmLoop)
 if(time<6.2)return palmLoop(time)
 if(time<7.6)return palmLoop(6.2)
 if(time<9)return join(7.6,9,()=>palmLoop(6.2),around)
 if(time<15)return around(time)
 if(time<16.6)return join(15,16.6,around,rest)
 if(time<17.65)return rest(time)
 if(time<18.7)return join(17.65,18.7,rest,finish)
 return finish(time)
}
function frame(dt){
const E=(a,b)=>ease(a,b,t),W=(a,b,c,d)=>E(a,b)-E(c,d),D=dur[mode],k=W(0,.55,D-.55,D),w=sin(t*PI*2),phase=(...a)=>{$('b').textContent=a.filter((_,i)=>i%2===0)[a.filter((v,i)=>i%2&&t>v).length]}
for(let [j,p] of [M,A].entries()){
 let {head,body,legs,knees,ankles,dress}=p.r
 p.obj.position.set(j?.188:-.188,0,0);p.obj.rotation.y=(j?-1:1)*.25
 p.r.legs.forEach((leg,i)=>leg.position.copy(p.hips[i]))
 p.anim(dt,{walk:false,ph:t,face:mode===5&&!j&&t>38.38&&t<39.86?"laugh":mode===6&&j&&t>8.6&&t<15.65?"laugh":mode<2&&mode===j&&t>1.4&&t<12?(sin(12*t)>.12?'laugh':'normal'):mode===3&&t<11?'normal':k>.3?'smile':'normal'})
 head.rotation.set(0,0,0);body.position.set(0,.004*sin(3*t+j),0);body.rotation.set(0,0,0)
 legs.forEach((l,i)=>{l.rotation.set(0,0,0);knees[i].rotation.set(0,0,0);ankles[i].rotation.set(0,0,0)})
 if(dress){dress.scale.z=1;dress.morphTargetInfluences[0]=0}
}
function jump(p,start){
 const u=ease(start+.32,start+.99,t),air=4*u*(1-u)
 const bend=.62*(W(start,start+.24,start+.24,start+.36)+W(start+.95,start+1.08,start+1.08,start+1.38))
 p.obj.position.y+=air*.103;p.r.body.position.y-=.203*(1-cos(bend))
 p.r.legs.forEach((l,i)=>{l.rotation.x=-bend;p.r.knees[i].rotation.x=2*bend;p.r.ankles[i].rotation.x=-bend})
 for(let i of [0,1])hand(p,i,i?-.28:.28,.49,.05,air)
}
function beat(p,q,f){
 for(let i of [0,1])hand(p,i,(i?-1:1)*(.028+.073*(1+cos(f))),.445+.021*sin(f),.153,q)
 p.r.head.rotation.x+=.093*q*(1-cos(f))
}
function sit(p,s,ground){
 const {body,legs,knees,ankles,dress}=p.r
 body.position.y+=((ground?.051:.115)/p.s-.26)*s
 legs.forEach((l,i)=>{l.rotation.x=-(ground?1.41:1.54)*s;l.rotation.z=(i?-1:1)*(ground?.29:.04)*s;knees[i].rotation.x=(ground?.25:1.48)*s;ankles[i].rotation.x=ground?.22*s:.06*s})
 if(dress){dress.morphTargetInfluences[0]=s;dress.scale.z=1+.18*s}
}
function eat(p,j,u,c){
 const F=(a,b)=>ease(a,b,u),bite=(a)=>F(a,a+.69)-F(a+1.05,a+1.62)
 const lift=bite(1)+bite(3.2)+bite(5.4),grip=F(0,.9)-F(6.6,7.52)
 hand(p,0,.133-.073*lift,.335+.157*lift,.146+.039*lift,grip)
 p.r.head.rotation.x+=.17*lift+.025*sin(14*u)*grip+.245*sin(PI*F(7.14,7.94))+.135*sin(PI*F(7.94,8.62))
 c.position.copy(palm(p,0)).add(V(-.019,.022+.028*lift,.012))
 c.scale.setScalar(F(.36,.86));c.rotation.z=-.45*lift
 c.children.forEach((o,i)=>o.visible=u<1.96+i*2.2)
}
if(mode===6){
 phase('市長伸出手',2.1,'木星飛向掌心',3.6,'掌上繞一圈',6.2,'市長點頭',7.6,'飛向 Avery',9,'繞 Avery 第一圈',12,'繞 Avery 第二圈',15,'飛回掌心',16.6,'回到掌心',17.65,'回到原來的軌道',18.7,'繼續繞著市長轉')
 M.obj.position.x=-.274;A.obj.position.x=.26
 M.r.body.position.y=0
 const up=W(.72,2.94,18.26,19.62)
 hand(M,0,.236,.538,.112,up)
 const center=palm(M,0).add(V(.018,.069,.022))
 const pt=flight(t,center),root=jupiter.parent
 root.updateWorldMatrix(true,false)
 const inv=root.matrixWorld.clone().invert()
 jupiter.position.copy(pt).applyMatrix4(inv)
 jupiter.userData.ball.rotation.y=2.2*t
 jupiter.userData.flightTrail.tick(2.1*t,t,(a,u)=>flight(t+(a-2.1*t)/2.1,center).applyMatrix4(inv).toArray())
 const watch=W(.5,2.6,18.1,19.78)
 M.r.head.rotation.y=watch*(.75+.36*W(7.65,9.1,14.9,16.4))
 M.r.head.rotation.x=watch*(.084-(pt.y-.32)*.96)+.29*sin(PI*E(6.37,7.44))
 const joy=W(8.15,8.97,15.23,16.12)
 A.r.head.rotation.y=-.65*watch*(1-joy)+.79*joy*cos(PI+(t-9)*PI*2/3)
 A.r.head.rotation.x=watch*(-.21+.14*joy+.12*joy*sin((t-9)*PI*2/3))
 for(let at of [9.15,11.19,13.27])if(t>=at&&t<at+1.4)jump(A,at)
 const angle=(t-9.83)*PI*2/.69
 const lift=A.obj.position.y/.103
 for(let i of [0,1])hand(A,i,(i?-1:1)*(.029+.081*(1-cos(angle))),.436+.096*lift,.151,joy)
}else if(mode<2){

 const singer=mode?A:M,partner=mode?M:A,{mic,notes}=songs[mode]
 phase('拿起麥克風',1.4,'唱一段，跟著拍',6.4,'換一段旋律',12,'最後一拍',13,'放下麥克風')
 let play=W(1,1.55,11.82,12.55),f=(t-1.4)*PI*3.4,hold=W(.32,1.39,12.11,13.45)
 let dir=mode?-1:1
 hand(singer,mode,.073*dir,.469+.009*sin(f),.193,hold)
 mic.position.copy(palm(singer,mode));mic.rotation.set(.34*hold,0,dir*.39*hold);mic.scale.setScalar(W(.12,.6,13.26,13.86))
 hand(singer,1-mode,-dir*.275,.452+.098*sin(f/2),.075,play)
 singer.r.body.rotation.z=.059*play*sin(f/4);singer.r.head.rotation.x=-.114*play+.056*sin(f)*play
 partner.r.head.rotation.y=-dir*.69*k;beat(partner,play,f)
 notes.forEach((o,i)=>{let u=((t+i*.49)%2.45)/2.45;o.position.set(singer.obj.position.x+dir*(.14+.14*u),.37+.33*u+(mode?-.072:0),.126+.025*sin(f));o.scale.setScalar(play*sin(PI*u));o.rotation.z=.22*sin(f*.4+i)})
}else if(mode===2){
 let q=Math.max(0,Math.min(8,(t-2.4)/2)),i=Math.min(7,Math.floor(q)),u=q-i
 phase('一起跳起來',.68,'架好畫架',2.4,'畫'+labels[i],18.4,'退後看一看',19.63,'欣賞市民廣場',20.38,'市長點點頭',23,'跳起收畫架',24.5,'完成')
 stand.scale.setScalar(W(.57,.92,23.55,23.95))
 let work=W(1.48,2.39,18.47,19.86),applause=W(19.48,19.93,21.53,21.96)
 paint(q)
 const [x,y,r]=planets[i],next=planets[Math.min(7,i+1)],shift=ease(.84,1,u),radius=r*.78*ease(0,.85,u)
 const px=(x+radius*cos(4*PI*u))*(1-shift)+shift*next[0],py=(y+radius*sin(4*PI*u))*(1-shift)+shift*next[1]
 let tip=V((px-330)*.354/900,.347+(.5-py/900)*.354,-.069)   // 直的畫布：同樣每像素 .354/900
 const travel=(x+(next[0]-x)*ease(.6,1,u)-150)*.354/900,stride=.36*sin(travel*PI*18)*work
 M.obj.position.set(-.35+work*(.099+travel),.006*Math.abs(stride),.084);A.obj.position.x=.354   // 畫布窄了，市長站的位置跟著筆尖（和原版一樣離筆尖 .18）
 M.obj.rotation.y=1.11+work*.1;A.obj.rotation.y=-.92
 const back=E(18.47,19.86),step=.37*sin(4*PI*back)
 M.obj.position.y+=.012*Math.abs(step)
 M.r.legs[0].rotation.x=stride+step;M.r.legs[1].rotation.x=-stride-step
 const admire=W(19.05,19.8,22.35,22.98)
 M.r.head.rotation.z=-.119*W(19.45,20.14,20.6,21.22)
 M.r.head.rotation.y=.74*work+admire*(.57+.18*sin(3.22*(t-19.76)));A.r.head.rotation.y=-.43*k+.57*applause
 M.r.head.rotation.x=(.29-tip.y)*2*work+.31*sin(PI*E(20.43,21.36))+.19*sin(PI*E(21.47,22.32))-.046*admire
 const shoulder=world(M.r.rigs[0].arm),axis=tip.clone().sub(shoulder),dist=axis.length()
 axis.normalize()
 const offset=V(0,-1,0).addScaledVector(axis,axis.y).normalize()
 const along=(dist*dist+.121**2-.119**2)/(2*dist)
 const grip=tip.clone().addScaledVector(axis,-along).addScaledVector(offset,Math.sqrt(Math.max(0,.121**2-along**2)))
 M.holdHand(1,grip,work)
 brush.position.copy(palm(M,0));brush.visible=t>1.63&&t<19.19
 brush.quaternion.setFromUnitVectors(V(0,1,0),tip.clone().sub(brush.position).normalize())
 beat(A,applause,PI*4*(t-19))
 if(t<1.4||t>=23)for(let p of [M,A])jump(p,t<1.4?0:23)
}else{
 const ground=mode===5,read=mode===3
 if(ground){phase('一起跳起來',.64,'鋪好野餐墊',1.56,'走到墊子上',4.6,'坐下',6.4,'一起吃餅乾',13.94,'好吃嗎？',15.5,'拿三明治',17,'一起吃三明治',22.6,'相視微笑',24,'拿起飲料',25.7,'一起舉杯',27.4,'喝飲料',30.8,'放下杯子',32,'點頭微笑',33.6,'小鳥飛來了',35.9,'偷吃一顆草莓',38.36,'市長笑了',39.4,'小鳥飛走了',42.35,'起身',44.4,'跳起收拾',45.9,'完成')
 visitor(t);mat.scale.setScalar(W(.55,.98,44.94,45.36))}
 else if(read)phase('坐上長凳',2.5,'打開書',4,'一起閱讀',7,'翻一頁',10,'闔上書',11.45,'相視而笑',13.82,'一起起身')
 else phase('坐上長凳',2.25,'拿起飲料和餅乾',3.4,'喝一口',5.48,'咬一口',7.6,'再喝一口',9.68,'再咬一口',11.8,'喝最後一口',13.88,'吃完餅乾',15.95,'相視微笑',16.56,'好吃，點點頭',17.8,'一起起身')
 for(let [j,p] of [M,A].entries()){
 let d=j?-1:1,s=ground?W(4.52,6.18,42.35,44.23):W(.28,2.2,D-2.28,D-.28)
 p.obj.rotation.y=ground?d*.32*s:0;p.obj.position.z=.2-.174*s
 if(ground){
 let go=E(1.5,4.5),stride=sin(go*6*PI)
 p.obj.position.set(-d*(.229-.032*go),.016*go+.014*Math.abs(stride),-.635+.657*go)
 p.r.legs.forEach((l,i)=>{l.rotation.x=(i?-1:1)*stride*.44;p.r.rigs[i].arm.rotation.x=(i?1:-1)*stride*.34})
 if(t<1.4||t>=44.4)jump(p,t<1.4?0:44.4)
 }
 if(s>0)sit(p,s,ground)
 if(read){
 let {g,page}=books[j],held=W(2.2,3.35,10.13,11.25),look=W(11.23,12.04,13.31,13.92)
 p.r.head.rotation.set(.387*held+d*.13*look,d*.94*look+.12*held*sin(t*2.1),.05*d*look)
 for(let r of [0,1])hand(p,r,r?-.152:.152,.383,.166,held)
 g.position.copy(palm(p,0)).lerp(palm(p,1),.5).add(V(0,.019,.012));g.rotation.x=-.81;g.scale.setScalar(held)
 const flip=E(6.89+j*.3,8.19+j*.3)
 page.visible=flip>0&&flip<1
 page.rotation.z=.19+(PI-.38)*flip
 g.children.slice(1).forEach((o,i)=>o.rotation.z=(i?1:-1)*(.19+1.27*(1-held)))
 }else{
 // Vary the pauses between bites while keeping each prop on its own actor's clock.
 const delay=.48*W(2,3.45,5.1,7.55)+.69*W(6.55,8.85,10.46,12.95)+.37*W(12.12,13.9,15.15,17.7)
 const u=ground?t-j*.19:t-(j?.19:0)-(j?1:-.66)*delay,F=(a,b)=>ease(a,b,u),L=(a,b,c,d)=>F(a,b)-F(c,d)
 const nod=a=>.25*sin(PI*F(a,a+.68))+.125*sin(PI*F(a+.67,a+1.22))
 const head=p.r.head,body=p.r.body
 if(ground){
  let sway=.066*sin(2.75*t+j*.48)*s
  body.rotation.z=sway;body.position.x=.26*sin(sway)
  head.rotation.y=d*.84*(L(13.52,14.12,15.05,15.56)+L(22.21,22.79,23.61,24.28)+L(25,25.76,26.75,27.31)+L(31.59,32.24,33.22,33.79))
  const follow=W(33.65,35.4,41.46,42.25)
  head.rotation.y+=follow*((j?.09:.42)-.86*(1-E(33.78,35.4))+.76*E(39.4,41.48))
  head.rotation.x+=follow*(.34*W(34.21,35.53,39.4,41.36)-.12)
  if(!j){let laugh=W(38.28,38.59,39.51,39.94)
    head.rotation.z+=.12*laugh;head.rotation.x-=.37*laugh;head.rotation.y-=.26*laugh
    body.position.y+=.015*laugh*(1-cos(12*(t-38.28)))}
  if(t>5&&t<15.52)eat(p,j,u-6.68,cookies[j])
  else cookies[j].scale.setScalar(0)
  let food=sandwiches[j],pick=F(15.92,16.86),lift=L(17,17.82,18.27,18.94)+L(19.1,19.85,20.25,20.88)+L(20.97,21.58,21.94,22.52)
  const lean=L(15.34,15.99,16.11,16.83)
  body.rotation.x=.38*lean
  head.rotation.x+=.21*lean+.16*lift+nod(22.52)
  if(u>15.31&&u<23.64)hand(p,j,d*(.148-.087*lift),.348-.066*lean+.144*lift,.157+.035*lift,L(15.32,15.96,22.18,23.48))
  food.position.copy(food.userData.home)
  if(pick>0&&u<22.3)food.position.lerp(dish.worldToLocal(palm(p,j).add(V(.013*d,.004+.018*lift,.01))),pick)
  food.rotation.set(-.63*lift,-d*.52*(1-pick),.17*d*(1-pick))
  food.scale.setScalar(1-.18*pick-.19*F(18,18.24)-.23*F(20,20.26)-.4*F(21.72,21.96))
 }
 let cup=ground?cups[j]:benchCups[j],grip=ground?L(24.25,25.26,30.48,31.59):L(2.25,3.24,16.33,17.48)
 let sip=ground?L(27.13,28.02,29.68,30.48):L(3.38,4.1,4.81,5.42)+L(7.58,8.3,9.01,9.62)+L(11.78,12.5,13.21,13.82)
 const toast=ground?L(25.23,25.98,26.62,27.18):0
 if(!ground){
   const sway=L(2.1,3.48,16.7,17.7)*((j?.054:.042)*sin((j?2.17:1.83)*t+j*1.9)+.016*sin(3.26*t+j))*(1-.6*sip)
   body.rotation.z=sway
   body.position.x=.26*sin(sway)
   head.rotation.z=-.32*sway
   const cookie=benchBiscuits[j],bite=L(5.48,6.18,6.65,7.36)+L(9.68,10.38,10.85,11.56)+L(13.88,14.58,15.05,15.76)
   const chew=L(6.5,6.72,7.25,7.52)+L(10.7,10.92,11.45,11.72)+L(14.9,15.12,15.75,16.05)
   head.rotation.y=d*.81*L(15.81,16.38,17.1,17.69)
   head.rotation.x+=.24*bite+.035*sin(15*u)*chew
   hand(p,j,d*(.152-.111*bite),.363+.166*bite,.142+.046*bite,L(2.25,3.24,15.26,16.03))
   const lip=head.localToWorld(V(.014*d,j?-.067:-.094,.243))
   cookie.position.copy(palm(p,j)).add(V(-d*.011,.021,.009)).lerp(lip,.38*bite)
   cookie.rotation.z=-d*1.32
   cookie.scale.setScalar((j?.84:1)*F(2.36,3.08))
   cookie.children.forEach((o,n)=>o.visible=u<6.44+Math.floor(n/3)*4.2)
 }
 head.rotation.x+=.132*sip+nod(ground?32:16.36)
 let reach=ground?L(23.84,24.45,30.97,31.97):grip
 if(reach>0){
   hand(p,1-j,-d*(.15-.061*sip-.123*toast),.323+.078*sip+.146*toast,.153+.031*sip,reach)
   let target=palm(p,1-j).add(V(d*.026,-.042,.018))
   if(ground)cup.position.copy(cup.userData.home).lerp(mat.worldToLocal(target),grip)
   else cup.position.copy(target)
 }else if(ground)cup.position.copy(cup.userData.home)
 cup.rotation.set(-.19*sip,PI,d*.08*toast,"YXZ")
 cup.scale.setScalar((j?.69:.81)*(ground?1:grip))
 if(sip>0){
   const mouth=head.localToWorld(V(0,j?-.067:-.094,.228))
   const tipOffset=V(-d*.038,.187,0).multiplyScalar(cup.scale.x).applyQuaternion(cup.quaternion)
   const atLip=mouth.sub(tipOffset)
   const hold=atLip.clone().add(V(-d*.027,.049,-.018))
   p.holdHand(-d,hold,sip)
   cup.position.lerp(ground?mat.worldToLocal(atLip):atLip,sip)
 }
 }
 }
}
for(let p of [M,A])p.sh.position.set(p.obj.position.x,.002,p.obj.position.z)
range.value=t/SPD[mode];$('time').textContent=(t/SPD[mode]).toFixed(1)+' / '+(+(D/SPD[mode]).toFixed(1))+' s';ctl.update();clearView();gl.render(scene,cam)}
function resize(){let w=main.clientWidth,h=main.clientHeight,v=Math.max(mode===6?.46:mode===5?.62:.46,(mode===6?.63:mode===5?.76:mode===2?.59:.52)*h/w)/(view===2?1.18:1);Object.assign(cam,{left:-v*w/h,right:v*w/h,top:v,bottom:-v});cam.updateProjectionMatrix();gl.setSize(w,h);gl.render(scene,cam)}
ctl.addEventListener('change',()=>{if(paused)gl.render(scene,cam)})
function camera(i){view=i;cam.zoom=1;ctl.target.set(0,.26,0);cam.position.set(mode===5&&i!==1?.84:0,i===1?2.6:mode===5?2.25:1.12,3);resize();ctl.update();clearView();gl.render(scene,cam)}
function pause(v){paused=v;$('#play').textContent=v?'繼續':'暫停'}
function select(i){mode=i;t=0;range.max=dur[i]/SPD[i];props.forEach((g,j)=>g.visible=j===i);document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('on',i===j));camera(view);pause(false)}
names.forEach((s,i)=>{if(i!==2)return;let b=document.createElement('button');if(i===6)b.style.gridColumn='1/-1';b.textContent=s;b.onclick=()=>select(i);document.querySelectorAll('nav')[i<3?0:1].append(b)})
;['front','topview','near'].forEach((s,i)=>$('#'+s).onclick=()=>camera(i))
$('#play').onclick=()=>t>=dur[mode]?select(mode):pause(!paused);$('#again').onclick=()=>select(mode);$('#slow').onclick=e=>e.target.classList.toggle('on',slow=!slow)
range.oninput=()=>{pause(true);t=+range.value*SPD[mode];frame(0)}
new ResizeObserver(resize).observe(main);select(2);if(location.hash==='#bird')t=32.8;if(location.hash==='#admire')t=18.4
let last=performance.now();function tick(now){let dt=Math.min(.06,(now-last)/1000);last=now;if(!paused){t=Math.min(dur[mode],t+dt*(slow?.43:1)*SPD[mode]);frame(dt);if(t>=dur[mode])pause(true)}else if(ctl.update())gl.render(scene,cam);requestAnimationFrame(tick)}requestAnimationFrame(tick)

