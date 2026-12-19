/* 畫市民廣場：畫架、畫布、彩色鉛筆和畫的內容（家長 12-18）。
   程式和原本動作庫的 plaza-paint/actions.js 一樣（動作庫 12-19 已刪，以這份為準）（畫架打直、彩色鉛筆畫廣場尖塔），只把建立物件的小工具換成遊戲用的。 */
import * as THREE from 'three';
const {sin,cos,PI}=Math, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const sphere=new THREE.SphereGeometry(1,16,12), mats=new Map();
function mat(c){ if(!mats.has(c)) mats.set(c,new THREE.MeshStandardMaterial({color:c})); return mats.get(c); }
function group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; }
function mesh(p,c,geo,x,y,z){ const o=new THREE.Mesh(geo,mat(c)); o.position.set(x,y,z); p.add(o); return o; }
const box=(p,c,x,y,z,w,h,d)=>mesh(p,c,new THREE.BoxGeometry(w,h,d),x,y,z);
const cyl=(p,c,x,y,z,r,h)=>mesh(p,c,new THREE.CylinderGeometry(r,r,h,16),x,y,z);
const oval=(p,c,x,y,z,a,b=a,d=a)=>{ const o=mesh(p,c,sphere,x,y,z); o.scale.set(a,b,d); return o; };
const bar=(g,c,a,b,r)=>{ const d=b.clone().sub(a),o=cyl(g,c,0,0,0,r,d.length()); o.position.copy(a).lerp(b,.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); return o; };
const V=(...p)=>new THREE.Vector3(...p), wood=0xad653b, gold=0xffc24a;
function canvas(w,h){ const el=document.createElement('canvas'); el.width=w; el.height=h; return el.getContext('2d'); }
function printOn(o,c){ const map=new THREE.CanvasTexture(c.canvas); map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=4; o.material=o.material.clone(); o.material.map=map; return map; }

export function makePlazaEasel(parent){
const art=group(parent);
const stand=group(art,0,0,-.09),brush=group(art)
for(let d of [-1,1])bar(stand,wood,V(d*.12,0,0),V(d*.03,.6,0),.011)
bar(stand,wood,V(0,0,-.18),V(0,.53,0),.012)
box(stand,wood,0,.347,0,.283,.38,.026)
const surface=box(stand,0xffffff,0,.347,.016,.26,.354,.009)
box(stand,0xe59e51,0,.152,.018,.31,.022,.05)
box(stand,gold,0,.532,.026,.066,.025,.012)
cyl(brush,0x3a8fd6,0,.03,0,.0075,.11);cyl(brush,0xf3d3a2,0,.093,0,.0045,.018);oval(brush,0x2f6fb0,0,.105,0,.0025,.008,.0025);cyl(brush,0xf2c14e,0,-.026,0,.0076,.004)
let sky=canvas(660,900),skyMap=printOn(surface,sky),lastQ=-1
const planets=[[330,200,120],[150,520,70],[330,770,110],[330,430,46],[350,330,40],[150,690,58],[510,690,58],[400,175,70]]   // 12-19 最後一步畫筆往尖塔頂的星星靠
const labels=['天空','山丘','地磚','尖塔','尖塔的光影','左邊的花台','右邊的花台','天上的軌道和尖塔上的行星雕塑']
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
  for(const [rx,ry,col,sd] of [[250,62,'#e3eaf3',71],[175,44,'#d3dce8',72]])wobble(c,Array.from({length:41},(_,k)=>[330+rx*cos(k*PI/20),200+ry*sin(k*PI/20)]),f,col,2.6,sd,true)   // 12-19 軌道線照真的廣場：細細的銀白色
  const r=rng(77);for(let k=0;k<14*f;k++){c.fillStyle=['#ffd15c','#ffffff','#f6a6c8'][k%3];const x=40+r()*580,y=30+r()*300;c.beginPath();c.arc(x,y,3+r()*3,0,2*PI);c.fill()}
  /* 12-19 16:55 家長：要照真正的市民廣場畫——尖塔頂上是「行星軌道雕塑」：乳白色木星（有條紋、大紅斑）外面三圈金色原子環和深色小珠，
     旁邊藍色、赭紅、淺棕三顆有環的行星和一顆遠的藍綠小行星（s2_plaza.js），帶一點銀色，最後是畫面的亮點 */
  if(f>.2){const g=Math.min(1,(f-.2)*1.6),cx=330,cy=172
   const ball=(x,y,r,col,dark,bands)=>{c.globalAlpha=g;const gr=c.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.28,col);gr.addColorStop(1,dark);c.fillStyle=gr;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()
    if(bands){c.save();c.beginPath();c.arc(x,y,r,0,2*PI);c.clip();for(let n=-3;n<=3;n++){c.fillStyle=n%2?'rgba(196,140,90,.5)':'rgba(255,244,222,.5)';c.fillRect(x-r,y+n*r/3.5-r*.07,2*r,r*.14)}c.fillStyle='#b4563e';c.beginPath();c.ellipse(x-r*.3,y+r*.38,r*.27,r*.12,0,0,2*PI);c.fill();c.restore()}
    c.globalAlpha=1;wobble(c,Array.from({length:25},(_,k)=>[x+r*cos(k*PI/12),y+r*sin(k*PI/12)]),g,'#5d5a63',2,Math.round(x+y),true)}
   const ring=(x,y,rx,ry,rot,col,w,a0=0,a1=2*PI)=>{c.save();c.globalAlpha=g;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.ellipse(x,y,rx,ry,rot,a0,a1);c.stroke();c.restore()}
   {const hl=c.createRadialGradient(cx,cy,10,cx,cy,95);hl.addColorStop(0,'rgba(255,255,255,0.9)');hl.addColorStop(.55,'rgba(236,242,252,0.45)');hl.addColorStop(1,'rgba(255,255,255,0)');c.globalAlpha=g;c.fillStyle=hl;c.beginPath();c.arc(cx,cy,95,0,2*PI);c.fill();c.globalAlpha=1}
   ball(418,112,19,'#d8b07a','#8f6a3e');ring(418,112,29,8,-.3,'#3b3430',3)            // 淺棕色有環的行星（後面）
   ball(532,146,9,'#6fb3bf','#2f6470')                                                   // 遠的藍綠小行星
   ball(cx,cy,24,'#f6ead6','#c9a77c',true)                                               // 中間乳白色木星（條紋、大紅斑）。12-19 17:22 家長：行星彼此不要重疊——三顆有環的行星都放在金環外面
   const rings=[[.35,18],[-.6,22],[1.3,16]]
   for(const [rot,ry] of rings){ring(cx,cy,46,ry,rot,'#b88a3a',4);ring(cx,cy,46,ry,rot,'rgba(236,241,248,.8)',1.3)}   // 金色原子環（帶一點銀光）
   rings.forEach(([rot,ry],n)=>{const a=[0,PI,PI][n],x=cx+46*cos(a)*cos(rot)-ry*sin(a)*sin(rot),y=cy+46*cos(a)*sin(rot)+ry*sin(a)*cos(rot);ball(x,y,5,'#66707c','#2b2f36')})   // 深色小珠
   ball(240,214,21,'#3f86c4','#1f4f7d');ring(240,214,30,7,.15,'#2a3340',2.6)            // 藍色有環的行星（前面）
   ball(422,268,25,'#d0703f','#8a3a1c');ring(422,268,34,9,-.25,'#2b2422',3)             // 赭紅色有環的行星（前面）
   if(f>.75){const s2=Math.min(1,(f-.75)*4);c.globalAlpha=s2;c.fillStyle='#ffffff'
    for(const [x,y,r] of [[cx-9,cy-10,5],[232,206,4],[414,258,4.5],[412,105,3.5],[529,143,2]]){c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
    c.strokeStyle='#ffffff';c.lineWidth=2.4;c.lineCap='round'
    for(const [dx,dy,l] of [[0,-1,24],[0,1,24],[-1,0,24],[1,0,24]]){c.beginPath();c.moveTo(cx-9+dx*7,cy-10+dy*7);c.lineTo(cx-9+dx*(7+l*s2),cy-10+dy*(7+l*s2));c.stroke()}
    c.globalAlpha=1}}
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
art.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; });
return {art,stand,brush,paint,planets,labels,reset(){ lastQ=-1; doneN=-1; }};
}
