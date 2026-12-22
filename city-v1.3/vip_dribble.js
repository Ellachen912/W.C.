/* 市長運球（12-22 家長確認分鏡；市長單人，一般動作）
   跳一下換足球衣 → 雙手把球放到腳前 → 腳底踩球 → 繞一小圈運球 → 挑起來，膝蓋頂到頭、頭頂到胸口、再回到膝蓋 → 踩停 → 得意 → 撿球 → 跳一下換回來。
   換裝時間點和草裙舞同一組（跳起來 .53～1.17 秒、.85 秒換）。
   座標：地面座標＝市長自己的比例（inner 的 .56 倍以內），原點是開始站的位置、+z 是一開始面向的方向。
   腳用固定長度的 IK：大腿 .12、小腿 .083，只轉關節。球被腳碰到才會加速，之後等減速滾動。 */
import * as THREE from 'three';
const {sin,cos,PI,min,max,abs,sqrt,hypot}=Math, V=(...p)=>new THREE.Vector3(...p);
const ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp;
const S=.56, HIP=.26, A=.12, B=.083, ANK=HIP-A-B;   // ANK：站著時腳踝離地高度
const BR=.07;                                         // 球半徑
const HOLD_Z=.176;                                     // 放球、踩球、撿球時，球在身體前面多遠

/* ---------- 時間表 ---------- */
const DOWN0=2.15, DOWN1=2.95, UP1=3.6, SOLE0=3.28, SOLE1=3.78, SOLE2=4.12, SOLE3=4.62, GO=4.62;
const R=.42, LOOP=2*PI*R, TOTAL=LOOP, N=14, L=TOTAL/N, SPEED=.60, RA=.5, RB=.6;   // 輕快小跑（12-22 家長：要輕盈）；遊戲座標每秒 .34，比已確認的小跑步 .50 慢
const LAND=.30, PUSH=.42;   // 腳落在身體前面一點點就著地，留到身體後面才推離地面；兩段加起來小於 1 步，所以每一步都有短短的騰空
const MOVE=TOTAL/SPEED+(RA+RB)/2, STOP=GO+MOVE;
/* 膝蓋 → 頭 → 胸口 → 膝蓋：球在空中一律是拋物線（G＝照市長身高換算的重力），時間由高度算出來，不另外調快慢 */
const G=8, BX=-.045;
const keys=(t,k)=>{ if(t<=k[0][0]) return k[0][1]; for(let i=1;i<k.length;i++) if(t<k[i][0]) return lerp(k[i-1][1],k[i][1],ease(k[i-1][0],k[i][0],t)); return k.at(-1)[1]; };
const fly=(y0,y1,top)=>sqrt(2*(top-y0)/G)+sqrt(2*(top-y1)/G);
const FLICK=STOP+.38, K1=FLICK+fly(BR,.365,.47), HD=K1+fly(.365,1.065,1.19), CH=HD+fly(1.065,.49,1.21), C2=CH+.22, K2=C2+fly(.46,.365,.50), GR=K2+fly(.365,BR,.40), B2=GR+2*sqrt(2*.055/G), B3=B2+2*sqrt(2*.012/G);
const LEAN=[[STOP,0],[FLICK,.03],[K1,-.24],[K1+.17,-.48],[K1+.32,-.44],[HD-.02,.0],[HD+.10,.03],[HD+.44,-.47],[CH+.10,-.47],[C2,-.34],[K2,-.10],[GR,.04]];      // 上半身往後仰（負）／往前
const DIP=[[STOP,.010],[FLICK,.012],[K1,.006],[HD-.17,.034],[HD,.004],[HD+.3,.012],[CH,.014],[C2-.04,.040],[K2,.010],[GR,.010]];                      // 膝蓋彎多少
const FACE=[[STOP,.20],[FLICK,.26],[K1-.12,.10],[K1+.15,-.86],[K1+.32,-.80],[HD-.02,-.10],[HD+.08,.0],[HD+.42,-.80],[CH,-.46],[C2,-.12],[K2,.20],[GR,.30]];                 // 臉朝上（負）／朝下，整體角度
const KNEE=t=>max(ease(K1-.26,K1,t)-ease(K1+.06,K1+.36,t),ease(K2-.26,K2-.01,t)-ease(K2+.04,K2+.30,t));
const STAND=.024;                                       // 重心移到左腳
function spot(kind,t){ const P=keys(t,LEAN), d=keys(t,DIP), rot=(y,z,a)=>[y*cos(a)-z*sin(a),y*sin(a)+z*cos(a)];
  if(kind==='knee') return V(STAND-.064,HIP-d+.016+.094,.1186+.058);
  if(kind==='chest'){ const [y,z]=rot(.43-HIP,.1855,P); return V(STAND,HIP-d+y,z); }
  const a=1.09, [hy,hz]=rot(.76-HIP,0,P), [cy,cz]=rot(.022+.304*sin(a),-.008+.304*cos(a),keys(t,FACE)); return V(STAND,HIP-d+hy+cy,hz+cz); }
const PK1=spot('knee',K1), PH=spot('head',HD), PC=spot('chest',CH), PC2=spot('chest',C2), PK2=spot('knee',K2), GND=V(BX,BR,HOLD_Z);
/* 兩點之間照重力飛 */
function arc(a,b,t0,t1,t){ const T=t1-t0,u=t-t0, v=(b.y-a.y)/T+G*T/2; return V(lerp(a.x,b.x,u/T),a.y+v*u-G*u*u/2,lerp(a.z,b.z,u/T)); }
function ballAir(t){ if(t<K1) return arc(GND,PK1,FLICK,K1,t); if(t<HD) return arc(PK1,PH,K1,HD,t); if(t<CH) return arc(PH,PC,HD,CH,t); if(t<C2) return spot('chest',t); if(t<K2) return arc(PC2,PK2,C2,K2,t); if(t<GR) return arc(PK2,GND,K2,GR,t); if(t<B2) return arc(GND,GND,GR,B2,t); if(t<B3) return arc(GND,GND,B2,B3,t); return GND.clone(); }
const TRAP0=B3-.05, TRAP1=TRAP0+.50, PROUD=TRAP1-.1;
export const DRIBBLE_PROUD=[PROUD,PROUD+3];
const OFF0=PROUD+2.55, PICK0=OFF0+.42, PICK1=PICK0+.75, RISE1=PICK1+.7, GONE=RISE1+.45, JUMP2=GONE+.05;
export const DRIBBLE_SECONDS=+(JUMP2+1.6).toFixed(2);

/* 走了多遠：慢慢起步、等速、慢慢停 */
function dist(t){ const u=t-GO; if(u<=0) return 0; if(u>=MOVE) return TOTAL;
  if(u<RA) return SPEED*u*u/(2*RA); if(u<MOVE-RB) return SPEED*(u-RA/2); const w=MOVE-u; return TOTAL-SPEED*w*w/(2*RB); }
function whenAt(s){ let a=GO,b=STOP; for(let i=0;i<40;i++){ const m=(a+b)/2; dist(m)<s?a=m:b=m; } return (a+b)/2; }
/* 路線：往市長的右手邊繞一圈，再往前一小段。lat＝往左手邊偏多少 */
function path(s,lat=0){ if(s>=LOOP) return {x:lat,z:s-LOOP,yaw:0}; const a=s/R; return {x:-R+(R+lat)*cos(a),z:(R+lat)*sin(a),yaw:-a}; }

/* ---------- 每一步：{t0,t1,x,z,yaw,y,lift} ---------- */
const steps=[[],[]];   // 0 左腳、1 右腳
const contacts=[];     // 腳碰球：{t,s,lat}
{
  const rest=i=>({x:i?-.064:.064,z:0,yaw:i?-.10:.10,y:0});
  for(const i of [0,1]) steps[i].push({t0:-1,t1:-1,...rest(i),lift:0});
  steps[1].push({t0:SOLE0,t1:SOLE1,x:-.040,z:HOLD_Z-.035,yaw:0,y:2*BR,lift:.03,sole:1},{t0:SOLE2,t1:SOLE3,...rest(1),lift:.02});
  contacts.push({t:0,s:HOLD_Z,lat:0});
  for(let k=1;k<=N+1;k++){ const i=k%2?1:0, last=k>=N, at=min(k,N)*L, lat=(i?-1:1)*(last?.064:.056);
    const a=k===N+1?(N-.27)*L:(k-2+PUSH)*L, b=k===N+1?N*L:(k-LAND)*L, q=path(at,lat);
    let t0=k===1?GO+.02:whenAt(max(.002,a)), t1=k===N+1?STOP+.10:whenAt(min(TOTAL-.001,b)); if(t1-t0<.24) t1=t0+.24;
    steps[i].push({t0,t1,...q,yaw:q.yaw+(last?(i?-.10:.10):(i?-.04:.04)),y:0,lift:last?.045:.088,run:1,s0:max(0,k-2)*L,s1:at,l0:(i?-1:1)*(k<=2?.064:.056),l1:lat,turn:last?(i?-.10:.10):(i?-.04:.04),out:last,close:k===N+1});
    if(i&&k<N){ const u=k===1?.04:.90, t=t0+(t1-t0)*u, w=u*u*(3-2*u); contacts.push({t,s:lerp(max(0,k-2)*L,at,w)+.107+.069+(k===1?0:.028),lat:-.045}); }
  }
  contacts[0].s=contacts[1].s=HOLD_Z; contacts[1].lat=0;
  steps[1].push({t0:TRAP0,t1:TRAP1,x:BX,z:HOLD_Z-.035,yaw:0,y:2*BR,lift:.035,sole:1},{t0:OFF0,t1:OFF0+.50,...rest(1),lift:.02});
}
function foot(i,t){
  const l=steps[i]; let k=l.length-1; while(k>0&&t<l[k].t0) k--; const c=l[k], p=l[max(0,k-1)]; let o;
  if(t>=c.t1||k===0) o={x:c.x,z:c.z,yaw:c.yaw,y:c.y,air:0};
  else { const u=(t-c.t0)/(c.t1-c.t0), w=u*u*(3-2*u), air=sin(PI*u);
    if(c.s1!==undefined&&c.s0!==undefined){ const lw=c.close?ease(0,.6,u):c.out?1-(1-u)**2.6:w, q=path(lerp(c.s0,c.s1,c.close?ease(.38,1,u):w),lerp(c.l0,c.l1,lw)); o={x:q.x,z:q.z,yaw:q.yaw+c.turn,y:c.lift*sin(PI*Math.pow(u,.70)),air,u,run:c.close?.4:1}; }
    else { const hop=c.sole?ease(0,.55,u):p.sole?ease(.56,1,u):w, wz=c.sole?ease(.32,1,u):p.sole?ease(.02,.66,u):c.side?ease(0,.72,u):w, wx=c.side?ease(.45,1,u):wz; o={x:lerp(p.x,c.x,wx),z:lerp(p.z,c.z,wz),yaw:lerp(p.yaw>PI||p.yaw<-PI?p.yaw+2*PI:p.yaw,c.yaw,w),y:lerp(p.y,c.y,hop)+c.lift*air,air}; } }
  if(i===1&&t>STOP&&t<TRAP0){ const f=ease(FLICK-.03,FLICK+.12,t)-ease(FLICK+.10,FLICK+.34,t), b=ease(FLICK-.30,FLICK-.12,t)-ease(FLICK-.12,FLICK,t), k=KNEE(t);   // 腳尖挑球；抬膝蓋
    o.z+=.004*f-.018*b+.100*k; o.y+=.055*f+.004*b+.128*k; o.knee=k; o.flick=f-.5*b; }
  return o; }
/* 球在地上時的位置（弧長或直線），碰到一次就重新加速、再等減速 */
const roll=(u,c=.55)=>u*(1+c)-c*u*u;
function ballGround(t){
  let k=contacts.length-1; while(k>0&&t<contacts[k].t) k--; const a=contacts[k], b=contacts[k+1];
  if(b){ const u=k===0?0:roll((t-a.t)/(b.t-a.t)), q=path(lerp(a.s,b.s,u),lerp(a.lat,b.lat,u)); return V(q.x,BR,q.z); }
  if(t>=FLICK) return ballAir(t);
  const e=min(FLICK-.1,a.t+.75), u=1-(1-clamp((t-a.t)/(e-a.t),0,1))**2, q=path(lerp(a.s,LOOP+HOLD_Z,u),lerp(a.lat,BX,u)); return V(q.x,BR,q.z); }

/* ---------- 足球：白球＋深藍五邊形，用圓滑的球面片，不用貼圖 ---------- */
function makeBall(){
  const g=new THREE.Group(), white=new THREE.MeshStandardMaterial({color:'#fbfaf5',roughness:.55}), navy=new THREE.MeshStandardMaterial({color:'#24365f',roughness:.6}), seam=new THREE.MeshStandardMaterial({color:'#a9b3bd',roughness:.8});
  const m=new THREE.Mesh(new THREE.SphereGeometry(BR,40,28),white); m.castShadow=true; g.add(m);
  const ico=new THREE.IcosahedronGeometry(1,0).attributes.position, vs=[]; for(let i=0;i<ico.count;i++){ const v=V().fromBufferAttribute(ico,i).normalize(); if(!vs.some(w=>w.distanceTo(v)<.01)) vs.push(v); }
  const near=v=>vs.filter(w=>w!==v&&w.distanceTo(v)<1.2);
  const pos=[],idx=[], line=[],li=[];
  for(const v of vs){ const nb=near(v), e1=nb[0].clone().addScaledVector(v,-nb[0].dot(v)).normalize(), e2=v.clone().cross(e1);
    nb.sort((p,q)=>Math.atan2(p.dot(e2),p.dot(e1))-Math.atan2(q.dot(e2),q.dot(e1)));
    const c=nb.map(w=>v.clone().lerp(w,1/3)), K=5, base=pos.length/3; let row=[];
    for(let s=0;s<5;s++){ const a=c[s],b=c[(s+1)%5]; for(let r=0;r<=K;r++)for(let q=0;q<=K;q++){ const p=v.clone().lerp(a.clone().lerp(b,q/K),r/K).normalize().multiplyScalar(BR*1.006); pos.push(p.x,p.y,p.z); }
      const o=base+s*(K+1)*(K+1); for(let r=0;r<K;r++)for(let q=0;q<K;q++){ const i0=o+r*(K+1)+q; idx.push(i0,i0+K+1,i0+1,i0+1,i0+K+1,i0+K+2); } }
    for(const w of nb) if(vs.indexOf(w)>vs.indexOf(v)){ const a=v.clone().lerp(w,1/3),b=v.clone().lerp(w,2/3), side=a.clone().cross(b).normalize().multiplyScalar(.0014), o=line.length/3;
      for(let q=0;q<=8;q++)for(const d of [-1,1]){ const p=a.clone().lerp(b,q/8).normalize().multiplyScalar(BR*1.004).addScaledVector(side,d); line.push(p.x,p.y,p.z); }
      for(let q=0;q<8;q++) li.push(o+q*2,o+q*2+1,o+q*2+2,o+q*2+1,o+q*2+3,o+q*2+2); } }
  for(const [p,i,mat] of [[pos,idx,navy],[line,li,seam]]){ const q=new THREE.BufferGeometry(); q.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); q.setAttribute('normal',new THREE.Float32BufferAttribute(p.map(v=>v/BR),3)); q.setIndex(i); mat.side=THREE.DoubleSide; g.add(new THREE.Mesh(q,mat)); }
  return g; }

/* ---------- 足球衣：整件包在原本衣服外面，不改原本的衣服 ---------- */
const OR='#ee8434', NV='#24365f', WH='#fffaf0';
function canvasTex(w,h,draw){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t; }
/* 透氣排汗布：一格 32px 裡兩顆交錯的小透氣孔（孔裡暗、孔緣下面一點亮邊），加上極細的針織紋。
   color＝顏色貼圖用的淡淡明暗；bump＝凹凸貼圖，孔真的凹下去，轉動時會有光影 */
function meshTile(kind){ return canvasTex(64,64,(g,w,h)=>{ const bump=kind==='bump';
  g.fillStyle=bump?'#b4b4b4':'#ffffff'; g.fillRect(0,0,w,h);
  for(let y=0;y<h;y+=4){ g.fillStyle=bump?'rgba(255,255,255,.20)':'rgba(70,40,20,.05)'; g.fillRect(0,y,w,2); }
  for(const [x,y] of [[16,16],[48,48],[-16,48],[80,16],[16,80],[48,-16]]){ const a=g.createRadialGradient(x,y,1,x,y,11.5);
    if(bump){ a.addColorStop(0,'rgba(0,0,0,1)'); a.addColorStop(.62,'rgba(0,0,0,.92)'); a.addColorStop(1,'rgba(0,0,0,0)'); }
    else{ a.addColorStop(0,'rgba(74,34,12,.50)'); a.addColorStop(.62,'rgba(74,34,12,.40)'); a.addColorStop(1,'rgba(74,34,12,0)'); g.fillStyle='rgba(255,255,255,.55)'; g.beginPath(); g.arc(x,y+3,10.5,0,7); g.fill(); }
    g.fillStyle=a; g.beginPath(); g.arc(x,y,11.5,0,7); g.fill(); } }); }
/* 長襪：直的羅紋 */
function ribTile(bump){ return canvasTex(32,32,(g,w,h)=>{ const a=g.createLinearGradient(0,0,w,0); for(const [o,k] of [[0,0],[.5,1],[1,0]]) a.addColorStop(o,bump?(k?'#ffffff':'#303030'):(k?'#ffffff':'#d9d3c8')); g.fillStyle=a; g.fillRect(0,0,w,h);
  for(let y=0;y<h;y+=8){ g.fillStyle='rgba(60,50,40,.07)'; g.fillRect(0,y,w,3); } }); }
const TILE={}; function tile(kind,u,v){ TILE[kind]??=kind==='rib'?ribTile(false):kind==='ribBump'?ribTile(true):meshTile(kind); const t=TILE[kind].clone(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(u,v); if(kind==='bump'||kind==='ribBump') t.colorSpace=THREE.NoColorSpace; t.needsUpdate=true; return t; }
const MU=64, MV=20;   // 上衣一圈 64 格、上下 20 格（顏色和凹凸對齊）
function jerseyTex(){ return canvasTex(2048,640,(g,w,h)=>{
  g.fillStyle=OR; g.fillRect(0,0,w,h);
  for(const c of [.25,.75]){ g.fillStyle=NV; g.fillRect(c*w-46,0,92,h); g.fillStyle=WH; g.fillRect(c*w-56,0,10,h); g.fillRect(c*w+46,0,10,h); }   // 兩側深藍邊條
  const num=(x,y,s)=>{ g.font='900 '+s+'px "Arial Black",Arial,sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round'; g.lineWidth=s*.13; g.strokeStyle=NV; g.strokeText('7',x,y); g.fillStyle=WH; g.fillText('7',x,y); };
  num(w*.5,h*.50,340); num(0,h*.50,420); num(w,h*.50,420);
  const bx=w*.5+190, by=h*.30, r=36; g.fillStyle=WH; g.beginPath(); g.arc(bx,by,r+7,0,7); g.fill(); g.save(); g.beginPath(); g.arc(bx,by,r,0,7); g.clip();   // 左胸木星隊徽
  g.fillStyle='#ecc28a'; g.fillRect(bx-r,by-r,2*r,2*r); g.fillStyle='#b8743d'; for(const d of [-26,-4,18]) g.fillRect(bx-r,by+d,2*r,9); g.fillStyle='#c9503a'; g.beginPath(); g.ellipse(bx+12,by+9,11,6,0,0,7); g.fill(); g.restore();
  g.fillStyle=WH; g.fillRect(0,h-18,w,18);
  const m=meshTile('color').image; g.globalCompositeOperation='multiply'; for(let y=0;y<MV;y++)for(let x=0;x<MU;x++) g.drawImage(m,x*32,y*32,32,32); }); }
export function installDribble(ctx){
  const {out,body,head,legs,knees,ankles,rigs,poseHand,inner}=ctx;
  let kit=null, swaps=null, on=false, ballRoot=null, ball=null, last=null;
  const restLegs=legs.map(l=>l.position.clone()), DOWN=V(0,-1,0), Y=V(0,1,0);
  const add=(p,geo,mat,x=0,y=0,z=0)=>{ const m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); m.castShadow=true; m.userData.noMerge=1; m.userData.keep=1; m.visible=false; p.add(m); kit.push(m); return m; };
  function build(){
    kit=[]; swaps=[];
    const M=(c,r=.8)=>new THREE.MeshStandardMaterial({color:c,roughness:r,side:THREE.DoubleSide}), fab=(c,u,v)=>new THREE.MeshStandardMaterial({color:c,map:tile('color',u,v),bumpMap:tile('bump',u,v),bumpScale:1.6,roughness:.86,side:THREE.DoubleSide}), jersey=new THREE.MeshStandardMaterial({map:jerseyTex(),bumpMap:tile('bump',MU,MV),bumpScale:1.6,roughness:.86,side:THREE.DoubleSide}), orange=M(OR)  , white=M(WH), boot=M('#26324f',.5), sole=M('#fff3dc',.6), sock=new THREE.MeshStandardMaterial({color:WH,map:tile('rib',30,3),bumpMap:tile('ribBump',30,3),bumpScale:1.8,roughness:.95,side:THREE.DoubleSide}), skin=M('#f6c9ab',.82);
    // 上衣：比原本的上衣大一點點，下襬微微張開
    const prof=[[.142,.272],[.1425,.284],[.1415,.32],[.139,.38],[.1355,.44],[.127,.475],[.113,.502],[.092,.519],[.066,.531]], ys=prof.map(p=>p[1]);
    const jg=new THREE.LatheGeometry(new THREE.SplineCurve(prof.map(p=>new THREE.Vector2(...p))).getPoints(40),64,PI,2*PI); { const p=jg.attributes.position,u=jg.attributes.uv; for(let i=0;i<p.count;i++){ const y=(p.getY(i)-ys[0])/(ys.at(-1)-ys[0]), a=Math.atan2(p.getX(i),p.getZ(i)); u.setY(i,y);
      const k=1+(1-ease(.05,.75,y))*(.011*sin(7*a+.6)+.007*sin(12*a+2))+.004*sin(5*a+9*y)*ease(.1,.4,y)*(1-ease(.6,.95,y)); p.setX(i,p.getX(i)*k); p.setZ(i,p.getZ(i)*k); } jg.computeVertexNormals();   // 下襬自然垂墜的皺褶
      { const n=jg.attributes.normal, row=p.count/65;   // 接縫兩邊法線一樣，不會有一條線
        for(let q=0;q<row;q++){ const a=q, b=64*row+q; const v=V().fromBufferAttribute(n,a).add(V().fromBufferAttribute(n,b)).normalize(); n.setXYZ(a,v.x,v.y,v.z); n.setXYZ(b,v.x,v.y,v.z); } } }
    add(body,jg,jersey).scale.z=.83;
    const collar=add(body,new THREE.TorusGeometry(.0615,.0105,12,40),white,0,.529,0); collar.rotation.x=PI/2; collar.scale.y=.86;
    for(const r of rigs){ add(r.arm,new THREE.SphereGeometry(.0525,28,18),fab(OR,25,12)); add(r.arm,new THREE.CylinderGeometry(.0525,.057,.088,32,6,true),fab(OR,25,6),0,-.041,0); add(r.arm,new THREE.TorusGeometry(.0545,.0065,10,32),white,0,-.084,0).rotation.x=PI/2; }
    // 短褲：腰一圈在身體，褲管跟著大腿
    const waist=add(body,new THREE.LatheGeometry([[.05,.205],[.100,.206],[.126,.220],[.138,.245],[.1395,.29]].map(p=>new THREE.Vector2(...p)),48),fab(NV,62,6)); waist.scale.z=.82;
    legs.forEach((leg,i)=>{ const s=i?-1:1;
      add(leg,new THREE.LatheGeometry([[.030,.022],[.058,.018],[.067,0],[.070,-.04],[.0735,-.082],[.0745,-.094],[.0715,-.096],[.055,-.088]].map(p=>new THREE.Vector2(...p)),36),fab(NV,33,11)).scale.z=.94;
      const hem=add(leg,new THREE.TorusGeometry(.0735,.0028,8,36),white,0,-.091,0); hem.rotation.x=PI/2; hem.scale.y=.94;
      add(knees[i],new THREE.SphereGeometry(.0515,24,16),skin).scale.set(1,.72,.92);   // 膝蓋：彎起來也是圓的
      add(knees[i],new THREE.LatheGeometry([[.0495,-.012],[.0535,-.016],[.0525,-.030],[.0515,-.050],[.048,-.072],[.046,-.088]].map(p=>new THREE.Vector2(...p)),32),sock).scale.z=.95;
      for(const y of [-.022,-.034]){ const b=add(knees[i],new THREE.TorusGeometry(.0528,.0028,8,32),orange,0,y,0); b.rotation.x=PI/2; b.scale.y=.95; }
      // 球鞋側邊兩條斜線
      for(const d of [0,.026]){ const st=add(ankles[i],new THREE.BoxGeometry(.003,.034,.010),orange,s*.0525,.030,.018+d); st.rotation.x=.42; }
    });
    // 原本的褲子（膝蓋會彎的那一層）換成膚色腿；靴子換成球鞋、襪子顏色；胸前圖案收起來
    out.obj.traverse(o=>{ if(!o.isMesh||kit.includes(o)) return; const tag=o.material?.map?.userData?.vipTag;
      if(tag==='legs'){ const m=o.material.clone(); m.map=null; m.bumpMap=null; m.color.set('#f6c9ab'); swaps.push([o,o.material,m]); }
      else if(tag==='waist'){ const m=o.material.clone(); m.map=null; m.bumpMap=null; m.color.set(NV); swaps.push([o,o.material,m]); }
      else if(tag==='print'){ const m=o.material.clone(); m.visible=false; swaps.push([o,o.material,m]); } });
    ankles.forEach((a,i)=>{ for(const o of a.children) if(o.isMesh&&!kit.includes(o)) swaps.push([o,o.material,o.geometry.parameters?.height===.025?sole:boot]); for(const o of knees[i].children) if(o.isMesh&&!kit.includes(o)) swaps.push([o,o.material,sock]); });
    ballRoot=new THREE.Group(); ballRoot.scale.setScalar(S); out.obj.add(ballRoot); ball=makeBall(); ballRoot.add(ball); ballRoot.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; }); ballRoot.visible=false; }
  function wear(v){ if(v===on) return; on=v; for(const m of kit) m.visible=v; for(const [o,a,b] of swaps) o.material=v?b:a; }

  const q1=new THREE.Quaternion(), q2=new THREE.Quaternion(), qb=new THREE.Quaternion();
  function pose(t){
    if(!kit) build();
    wear(t>=.85&&t<JUMP2+.85);
    /* 跳起來換裝：和草裙舞同一條曲線 */
    const j=t<JUMP2-.2?t:t-JUMP2, air=j>.53&&j<1.17?sin(PI*(j-.53)/.64):0, bend=.46*(ease(.09,.41,j)-ease(.41,.57,j))+.32*(ease(1.1,1.23,j)-ease(1.23,1.46,j));
    /* 身體在地面上的位置、方向 */
    const s=dist(t), run=ease(GO-.1,GO+.6,t)-ease(STOP-.5,STOP+.05,t), tap=ease(STOP-.2,STOP+.2,t)-ease(TRAP0-.1,TRAP0+.3,t);   // tap＝頂球這一段
    const pr=path(min(s,TOTAL)), crouch=(ease(DOWN0,DOWN1,t)-ease(DOWN1+.1,UP1,t))+(ease(PICK0,PICK1,t)-ease(PICK1+.12,RISE1,t));
    let rx=pr.x, rz=pr.z; const yaw=pr.yaw;
    const stepU=s/L, ph=PI*(stepU-1);   // 每走一步 ph 加 π
    const trap=(ease(SOLE0,SOLE1,t)-ease(SOLE2,SOLE3,t))+(ease(TRAP0,TRAP1,t)-ease(OFF0,OFF0+.50,t));
    const chestK=ease(CH-.32,CH-.02,t)-ease(C2,C2+.3,t);
    const lx=-.0+max(trap*.030,tap*STAND)+run*.010*cos(ph);             // 重心移到站著的那隻腳
    rx+=lx*cos(yaw); rz+=-lx*sin(yaw)-.035*crouch;
    const drop=.203*(1-cos(bend))+run*(.022+.016*cos(2*PI*(stepU-.06)))+keys(t,DIP)*tap+.010*trap*(1-tap)+.108*crouch;
    const RF=cos(PI*(stepU-.65));   // 1＝右腳在前、-1＝左腳在前
    const pitch=.15*run+keys(t,LEAN)*tap+.05*trap*(1-tap)+1.0*crouch+.03*(ease(1.3,1.7,t)-ease(DOWN0,DOWN1,t)), roll_=.065*run*ease(GO+.2,GO+.8,t);
    inner.position.set(rx*S,.085*air,rz*S); inner.rotation.set(0,yaw,0);
    body.rotation.set(pitch,-run*.17*RF,roll_,'YXZ');
    const c=V(0,HIP,0); body.position.copy(c).sub(c.clone().applyQuaternion(body.quaternion)).add(V(0,-drop,0));
    /* 腿 */
    const toLocal=p=>{ const x=p.x-rx,z=p.z-rz; return V(x*cos(yaw)-z*sin(yaw),p.y,x*sin(yaw)+z*cos(yaw)); };
    const inv=qb.copy(body.quaternion).invert().clone();
    const feet=[];
    legs.forEach((leg,i)=>{
      const f=foot(i,t); let fy=wrapA(f.yaw-yaw), ty=ANK+f.y, tip=0; const loc=toLocal({x:f.x,y:0,z:f.z});
      if(air||bend) { ty=ANK; }
      if(f.knee) tip=.55*f.knee; if(f.flick) tip-=.42*f.flick;      // 抬膝時腳尖自然下垂；挑球時腳尖勾起
      if(!f.air&&run>0&&loc.z<-.04&&f.y===0){ const h=ease(.025,.095,-loc.z); tip=.62*h; ty+=.050*h; loc.z+=.016*h; }    // 後腳跟先離地
      if(f.run&&f.air){ const u=f.u; tip=f.run*(.62+.45*ease(0,.25,u)-1.22*ease(.25,.80,u)+.15*ease(.86,1,u)); }   // 離地後腳尖朝下，收到前面時勾起來，再放平落地
      else if(f.air&&f.y<.09) tip=.06*f.air;
      leg.position.copy(restLegs[i]); const hipP=restLegs[i].clone().applyQuaternion(body.quaternion).add(body.position);
      const d0=V(loc.x,ty,loc.z).sub(hipP), len=clamp(d0.length(),.05,.2029), ax=d0.normalize(), fwd=V(sin(fy)+(crouch*(i?-.35:.35)),0,cos(fy)); fwd.addScaledVector(ax,-ax.dot(fwd)).normalize();
      const a=clamp((len*len+A*A-B*B)/(2*len),-A,A), th=ax.clone().multiplyScalar(a).addScaledVector(fwd,sqrt(max(0,A*A-a*a))), sh=ax.clone().multiplyScalar(len).sub(th);
      // 以「大腿前方＝腳尖方向」決定扭轉，褲管不會打轉
      const frame=(dir,f2)=>{ const y=dir.clone().normalize().negate(), x=y.clone().cross(f2).normalize(), z=x.clone().cross(y); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z)); };
      const tq=frame(th,fwd), sq=frame(sh,fwd);
      leg.quaternion.copy(inv).multiply(tq); knees[i].quaternion.copy(tq).invert().multiply(sq);
      const fq=new THREE.Quaternion().setFromEuler(new THREE.Euler(tip-(f.y>.1&&!f.knee?.10:0),fy,0,'YXZ')); ankles[i].quaternion.copy(sq).invert().multiply(fq);
      feet.push({loc,ty,want:d0.length()});
    });
    /* 頭：多半看球，偶爾抬頭看前面 */
    const up=(ease(GO+.9,GO+1.25,t)-ease(GO+1.9,GO+2.25,t))+(ease(GO+3,GO+3.35,t)-ease(GO+4.1,GO+4.4,t)), proud=ease(PROUD,PROUD+.4,t)-ease(PROUD+2.6,PROUD+2.95,t);
    const seeBall=ease(1.4,1.8,t)-ease(PROUD-.1,PROUD+.3,t)+ease(PROUD+2.7,PICK0+.1,t)-ease(RISE1,GONE,t);
    if(proud<.5){ head.rotation.set(-pitch*.55+seeBall*(.27-.07*run-.22*up*run)*(1-crouch*.9),-.08*run*seeBall-body.rotation.y,-roll_*.7); head.rotation.x=lerp(head.rotation.x,keys(t,FACE)-pitch,tap); } else head.rotation.x-=pitch*.6;
    /* 球 */
    const carry=t<DOWN1+.08?1:t>PICK1+.05?1:0, show=(ease(1.42,1.8,t))*(1-ease(GONE-.38,GONE,t));
    ballRoot.visible=show>.001; ball.scale.setScalar(max(.001,show));
    const hold1=ease(1.3,1.85,t)-ease(DOWN1+.05,DOWN1+.5,t), hold2=ease(PICK0+.1,PICK1,t)-ease(GONE-.2,GONE+.25,t), hold=max(hold1,hold2);
    const belly=V(0,.385,.182).applyQuaternion(body.quaternion).add(body.position), ground=V(0,BR,HOLD_Z);
    let bp;
    if(t<DOWN1+.02){ const k=ease(DOWN0+.1,DOWN1,t); bp=belly.clone(); bp.x+=rx; bp.z+=rz; bp.lerp(ground,k); }
    else if(t>PICK1+.06){ const k=1-ease(PICK1+.06,RISE1-.05,t); bp=belly.clone(); bp.x+=rx; bp.z+=rz; bp.lerp(GND,k); }
    else bp=ballGround(t);
    ball.position.copy(bp);
    if(last&&!carry){ const d=bp.clone().sub(last).setY(0), l=d.length(); if(l>1e-6&&l<.2) ball.quaternion.premultiply(q1.setFromAxisAngle(q2V.copy(Y).cross(d).normalize(),l/BR)); }
    last=bp.clone();
    /* 手 */
    const bl=toLocal(bp).sub(body.position).applyQuaternion(inv);
    rigs.forEach((r,i)=>{ const g=i?-1:1, sw=g*sin(ph)*run;
      if(air>0){ poseHand(r,V(g*.286,.42,.085),air*air,true); return; }
      if(hold>.001){ const p=V(g*.098,bl.y,bl.z-.012); p.x+=bl.x; poseHand(r,p,hold,true); return; }
      const w=max(run,tap,trap*.75)*(1-ease(PROUD-.1,PROUD+.4,t)*(1-ease(PROUD+2.6,PROUD+3,t)));
      if(run>.001){ const f=.5+.5*g*RF, far=V(g*(.222+.030*chestK),.345+.055*tap+.030*chestK,.045-.05*chestK);   // 手肘彎著，手在胸前和腰側之間前後擺，和腳相反
        const p=V(g*lerp(.188,.092,f),lerp(.378,.446,f)-.018*sin(PI*f),lerp(-.012,.138,f)); poseHand(r,p.lerp(far,tap*(1-run)),w,true,V(g*.55,-.30,-1)); return; }
      if(w>.001) poseHand(r,V(g*(.222+.018*trap*(1-tap)+.030*chestK),.345+.018*abs(sw)+.055*tap+.030*chestK,.045-.070*sw-.05*chestK),w,true,V(g*.9,-.25,-.75)); });
    return {feet};
  }
  const q2V=V(), wrapA=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
  function end(){ if(!kit) return; wear(false); ballRoot.visible=false; ball.quaternion.identity(); last=null; inner.position.set(0,0,0); inner.rotation.set(0,0,0); body.rotation.set(0,0,0); body.position.set(0,0,0);
    legs.forEach((l,i)=>{ l.position.copy(restLegs[i]); l.rotation.set(0,0,0); }); }
  return {pose,end,start(){ last=null; ball?.quaternion.identity(); },debug:{foot,ballGround,dist,contacts,steps,BR,S,get ball(){return ball},times:{GO,STOP,FLICK,K1,HD,CH,C2,K2,GR,TRAP0,TRAP1,PROUD,PICK0,PICK1,RISE1,GONE,JUMP2,DOWN0,DOWN1,SOLE1,SOLE2}}}; }
/* 表情：放球、碰球時微笑，運球專心，換裝時開心 */
export function dribbleFace(t){ if(t<.5) return 'normal'; if(t<3.4) return 'smile'; if(t<7.4&&t>5.9) return 'smile'; if(t<HD+.25) return 'normal'; if(t<PROUD) return 'smile'; if(t<PROUD+3) return undefined; return 'smile'; }
