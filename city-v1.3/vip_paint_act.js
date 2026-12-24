/* 畫市民廣場（油畫）、畫八大行星（水彩）的動作。家長 12-23 同意的分鏡（專案文件「平常動作新分鏡 29 個」7、8）。
   vip_pair.js 的 pose() 在 mode 11、15 呼叫；座標是舞台座標：畫布在中間、朝鏡頭（+z），市長左、Avery 右。
   調色盤放在 Avery 右前方的小桌子，畫筆和毛巾放在畫架的木條上。 */
import * as THREE from 'three';
import { WP } from './paint_styles.js?v=nb1224d';
const V=(...p)=>new THREE.Vector3(...p), {sin,cos,PI,min,max,abs,floor}=Math, cl=(x,a=0,b=1)=>max(a,min(b,x)), sm=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const keys=(t,K)=>{ let v=K[0][1]; for(let i=1;i<K.length;i++){ const [a,,b=a]=K[i-1], c=K[i]; if(t>=b) v=K[i-1][1]+(c[1]-K[i-1][1])*sm(b,c[0],t); } return v; };   // [到達秒, 值, 離開秒]
const at=(t,L)=>{ let v=L[0][1]; for(const [s,x] of L) if(t>=s) v=x; return v; };
/* 12-24 03:30 家長：速度不正常 → 畫的那幾段放慢（同樣的內容，時間拉長 1.5 倍、來回少幾趟）；其他動作照原速。下面整段分鏡的秒數寫 PS（原速），real 是真的秒數 */
const PS=43.4, SLOW=[[1.4,4.2,1.6],[17.4,20.6,1.5],[7.7,9.7],[10.7,12.3],[13.2,15.0],[15.9,17.9],[20.9,22.7],[23.1,24.9],[35.4,38]], KS=1.55, EASE=.30;
const warpOf=(PS,SLOW)=>{ const N=2000, S=[0], rate=t=>{ let k=0; for(const [a,b,q=KS] of SLOW) k=Math.max(k,(q-1)*THREE.MathUtils.smoothstep(t,a-EASE,a+.1)*(1-THREE.MathUtils.smoothstep(t,b-.1,b+EASE))); return 1+k; }; for(let i=1;i<=N;i++) S.push(S[i-1]+PS/N*rate((i-.5)*PS/N)); return S; };
const WARP=warpOf(PS,SLOW);
const slowT=(real,WARP_=WARP,PS_=PS)=>{ const WARP=WARP_, PS=PS_; let lo=0,hi=WARP.length-1; if(real>=WARP[hi]) return PS; while(hi-lo>1){ const m=lo+hi>>1; WARP[m]<=real?lo=m:hi=m; } return (lo+(real-WARP[lo])/(WARP[hi]-WARP[lo]))*PS/(WARP.length-1); };
/* 12-24 14:23 家長：該慢的還是要慢，總長可以調整 → 畫八大行星轉身的那幾段放慢 [開始,結束,幾倍時間]；分鏡的秒數不變（原速 PP 秒） */
const PP=45.6, WARP8=warpOf(PP,[[1.4,3.9,1.5],[21.4,23.6,1.5],[26.0,27.5,1.4],[39.2,42.0,1.45]]);
export const PLAZA_SEC=WARP.at(-1), PLANET_SEC=WARP8.at(-1);
/* ---------- 小桌子＋調色盤（兩個動作共用） ---------- */
const mats=new Map(), mat=c=>{ if(!mats.has(c)) mats.set(c,new THREE.MeshStandardMaterial({color:c,roughness:.75})); return mats.get(c); };
const mesh=(p,geo,c,x,y,z)=>{ const o=new THREE.Mesh(geo,mat(c)); o.position.set(x,y,z); o.castShadow=true; p.add(o); return o; };
export function paintTable(parent,colors){ const g=new THREE.Group(); parent.add(g); const C=(r,h,c,x,y,z,r2=r)=>mesh(g,new THREE.CylinderGeometry(r,r2,h,24),c,x,y,z);
  C(.062,.012,0xc98a55,0,.146,0); C(.054,.004,0xe0a970,0,.153,0); C(.009,.13,0xa9683c,0,.075,0,.013); C(.036,.012,0xa9683c,0,.006,0,.042);
  const pal=new THREE.Group(); parent.add(pal); const s=new THREE.Shape(); s.absellipse(0,0,.062,.046,0,2*PI); const h=new THREE.Path(); h.absellipse(.034,-.020,.010,.008,0,2*PI); s.holes.push(h);
  const b=mesh(pal,new THREE.ExtrudeGeometry(s,{depth:.006,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:2,curveSegments:28}),0xf3ead8,0,0,0); b.rotation.x=-PI/2;
  pal.blobs=colors.map((c,i)=>{ const a=.75+i*(4.7/max(1,colors.length-1)), o=mesh(pal,new THREE.SphereGeometry(1,14,10),c,.040*cos(a),.011,-.029*sin(a)); o.scale.set(.0095,.0055,.0085); return o; });
  for(const o of [g,pal]) o.traverse(q=>{ q.userData.noMerge=1; q.userData.keep=1; }); return {g,pal,top:.156}; }
const PLAZA_COL=[0x5fa6dc,0x74b765,0xd8b98a,0xf7f3e6,0xef8fb0,0xffcf57], PLANET_COL=[0xa99fa6,0xf0c069,0x5f9fdc,0xe58259,0xeebd88,0x8ed3cf,0x5b83d6];
/* ---------- 共用：手拿筆畫在某一點、走路踏步 ---------- */
const TRAY_Z=-.054, BR=.112;
function kit(T,ez){ const {t,world,palm,hand}=T;
  const arm=p=>p.a??=[.133,.1055][p.isA?1:0];
  /* 手拿筆：手停在肩膀到筆尖的線上，筆尖剛好碰到 tip */
  const brushTo=(p,side,tip,w)=>{ const i=side>0?0:1, sh=world(p.r.rigs[i].arm), ax=tip.clone().sub(sh), L=arm(p), d=min(ax.length(),L+BR-.004); ax.normalize(); const off=V(0,-1,0).addScaledVector(ax,ax.y).normalize(), u=cl((d*d+L*L-BR*BR)/(2*d),0,L); p.holdHand(side,sh.addScaledVector(ax,u).addScaledVector(off,Math.sqrt(max(0,L*L-u*u))),w); };
  /* 筆：放在木條上 ↔ 拿在手上 */
  const brush=(b,p,side,tip,held,x0)=>{ const rest=V(x0,ez.trayY,TRAY_Z), rq=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),V(1,0,0)); if(held<=.001){ b.position.copy(rest); b.quaternion.copy(rq); return; }
    const h=palm(p,side>0?0:1), q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),tip.clone().sub(h).normalize()); b.position.copy(rest).lerp(h,held); b.quaternion.copy(rq).slerp(q,held); };
  const step=(p,x,z)=>{ const e=.06, vx=(x(t+e)-x(t-e))/(2*e), vz=(z(t+e)-z(t-e))/(2*e), v=Math.hypot(vx,vz), k=cl(v/.10), yaw=p.obj.rotation.y, f=(vx*sin(yaw)+vz*cos(yaw))/(v+1e-6);
    p.obj.position.set(x(t),0,z(t)); if(k<.02) return; const ph=sin(t*PI*3.1), a=.30*k*ph*(f>=0?1:-1)*max(.45,abs(f)); p.r.legs[0].rotation.x+=a; p.r.legs[1].rotation.x-=a; p.r.knees[0].rotation.x+=.35*k*max(0,-ph); p.r.knees[1].rotation.x+=.35*k*max(0,ph); p.r.body.position.y+=.006*k*abs(ph); };
  const table=(tb,A,hold,pos,ext)=>{ /* hold 0 在桌上 → 1 兩手捧著；ext 0～1 往市長伸過去 */ tb.g.position.copy(pos); const rest=pos.clone().setY(tb.top);
    if(hold>.001){ for(const i of [0,1]) hand(A,i,(i?-1:1)*(.088-.012*ext),.345+.020*ext,.178+.040*ext,hold); const m=palm(A,0).lerp(palm(A,1),.5).add(V(0,.010,.030).applyAxisAngle(V(0,1,0),A.obj.rotation.y)); tb.pal.position.copy(rest).lerp(m,hold); } else tb.pal.position.copy(rest);
    tb.pal.rotation.set(0,.4*(1-hold)+A.obj.rotation.y*hold,0); };
  return {brushTo,brush,step,table}; }
/* ---------- 7 畫市民廣場 ---------- */
const PX=px=>(px-330)*.354/900, PY=py=>.347+(.5-py/900)*.354;
/* [開始, 結束, 第幾部分, 左, 右, 上, 下, 來回趟數, 顏色] */
const PZ=[[7.7,9.7,0,120,540,110,420,3,0],[10.7,12.3,1,140,540,450,570,2,1],[13.2,15.0,2,140,540,660,830,2,2],[15.9,17.9,3,322,338,230,620,0,3],[20.9,22.7,4,95,210,695,720,2.5,4],[23.1,24.9,5,450,565,695,720,2.5,4],[35.4,38.0,6,270,400,140,240,1.5,5]];
const DIP=[7.0,10.0,12.55,15.25];
function plazaTip(t){ let p=null; for(const [a,b,,x0,x1,y0,y1,n] of PZ){ const u=cl((t-a)/(b-a)), k=.5+.5*cos(2*PI*n*u);   // 來回用圓滑的弧線，兩端慢下來，不會硬折返
  const flower=n===2.5, x=n?x0+(x1-x0)*(1-k):x0+(x1-x0)*(.5+.5*sin(u*PI*6)), y=n?y0+(y1-y0)*(flower?.5+.5*sin(u*PI*8):u):y1+(y0-y1)*(.5-.5*cos(u*PI*3)); if(!p||t>a-.45){ const q=V(PX(x),PY(y),-.069); p=p&&t<a?p.lerp(q,sm(a-.45,a,t)):q; } } return p; }
export function posePlaza(T0,ez,M,A){ const real=T0.t, t=slowT(real), E=(a,b)=>sm(a,b,t), W=(a,b,c,d)=>sm(a,b,t)-sm(c,d,t), T={...T0,t,E,W}, {hand,palm,world,look,jump}=T; M.isA=0; A.isA=1; ez.trayY=.170;
  const K=kit(T,ez), tb=ez.table??=paintTable(ez.art,PLAZA_COL), show=W(.50,.80,PS-.90,PS-.62);
  for(const o of [ez.stand,tb.g]) o.scale.setScalar(max(.001,show)); for(const o of [tb.pal,ez.brush,ez.brush2,ez.towel]) o.visible=show>.5;
  let q=0; for(const [a,b,i] of PZ) if(t>=a) q=i+cl((t-a)/(b-a)); ez.paint(q);
  ez.shine(W(38.0,38.8,40.2,41.2));   // 行星自己慢慢變亮、慢慢暗
  /* 走位：畫的時候幾乎不動，換 Avery 畫時市長往左讓開 */
  const mx=t=>keys(t,[[0,-.30],[1.5,-.30,5.4],[6.1,-.165,18.6],[20.3,-.335,29.0],[29.9,-.190,30.4],[30.8,-.155,33.4],[34.4,-.165,39.5],[40.3,-.215]]), mz=t=>.084+.05*sm(18.6,20.0,t)-.05*sm(33.4,34.3,t)+.070*sm(39.5,40.3,t);
  const ax=t=>keys(t,[[0,.32],[1.5,.32,4.6],[5.2,.27,6.5],[7.0,.225,20.1],[20.8,.130,22.7],[23.2,.205,26.4],[27.2,.160,30.3],[30.7,.130,33.3],[34.5,.225,39.5],[40.3,.215]]), az=t=>.10+.03*sm(4.6,5.2,t)-.03*sm(20.1,20.8,t)+.054*sm(39.5,40.3,t);
  const toSpire=W(1.6,2.2,3.7,4.3), pick=W(4.5,5.0,5.6,6.2), put=W(17.7,18.2,18.75,19.2), dipA=W(19.8,20.1,20.4,20.7)*1, face=E(39.6,40.4)-E(PS-2.1,PS-1.4);
  const spire=ez.spire?T.stage.worldToLocal(ez.spire.clone()).setY(.95):V(0,.95,-1.3), to=(p,y)=>{ let d=Math.atan2(spire.x-p.obj.position.x,spire.z-p.obj.position.z)-y; while(d>PI) d-=2*PI; while(d<-PI) d+=2*PI; return d*.85*toSpire; };
  /* 12-24 家長：畫的時候身體再面向畫一點 */
  const pm=W(5.8,6.5,17.9,18.6)+W(34.2,34.9,39.2,39.9), pa=W(6.3,7.0,17.3,18.5)+W(20.4,21.3,24.6,25.9)+W(34.2,35,39.2,39.9);
  M.obj.rotation.y=1.02+.85*pm+to(M,1.02)-.22*W(4.0,4.4,5.4,5.9)-.12*face+.72*W(20.2,21.1,25.4,26.2); A.obj.rotation.y=-.92-.82*pa+to(A,-.92)+1.05*pick+1.05*put+.80*dipA-.10*W(20.7,21.1,24.8,25.2)+.10*face;
  K.step(M,mx,mz); K.step(A,ax,az);
  const tp=V(.395,0,.235), hold=E(5.0,5.35)-E(18.45,18.85); let ext=0; for(const d of DIP) ext=max(ext,W(d-.45,d-.1,d+.35,d+.75)); K.table(tb,A,hold,tp,ext);
  /* 比方框看尖塔 */
  const fr=W(2.0,2.6,3.5,4.1); if(fr>.001) for(const p of [M,A]) for(const i of [0,1]) hand(p,i,(i?-1:1)*(.115+.012*sin(t*3)),.560+(i?.020:-.020)*sin(t*2.2),.165,fr);
  for(const p of [M,A]) look(p,spire,toSpire*.8);
  if(t>=4.2&&t<6.26) M.out.playReaction('idea',t-4.2,[0,1]);
  /* 市長畫 */
  const tip=plazaTip(t), grabM=E(6.52,6.70)-E(18.95,19.15), heldA=E(19.15,19.40)-E(27.25,27.5), tray=V(-.075,ez.trayY,TRAY_Z);
  let mt=tip.clone(); for(const d of DIP){ const w=W(d-.45,d,d+.2,d+.80); if(w>0) mt.lerp(tb.pal.position.clone().add(V(-.020,.020,.004)),w); }
  const giveP=V(.018,.300,.175), give=W(18.1,18.7,19.35,19.75); mt.lerp(V(.030,.38,.13),E(17.95,18.5));
  const mw=W(6.27,6.6,19.35,19.8), reachT=W(6.27,6.55,6.65,6.95)   /* 12-24 等「靈光乍現」的手放下才去拿筆 */;
  const dl=DIP.reduce((s,d)=>s+W(d-.45,d,d+.2,d+.80),0); M.r.body.rotation.x+=.10*dl;
  if(mw>.001){ if(give>.02) M.holdHand(1,giveP,give); if(reachT>.001) M.holdHand(1,tray.clone().add(V(.01,.012,.012)),reachT); if(1-give>.02&&t>6.5) K.brushTo(M,1,mt,min(E(6.5,6.95),mw)*(1-give)); }
  /* Avery 畫花台：先在桌上的調色盤沾粉紅色 */
  let atip=tip.clone(); const dw=1-E(20.35,20.80); { const pl=tb.pal.position.clone().add(V(-.02,.018,0)), mid=A.obj.position.clone().add(V(-.10,.34,.24)), u=1-dw; atip=pl.lerp(mid,u).lerp(mid.clone().lerp(tip,u),u); }   /* 12-24 筆從調色盤繞過身體前面再到畫布，不從身體中間穿過去 */ const aw=E(19.45,19.9)-E(25.0,25.25), take=W(18.75,19.15,19.40,19.75), rub=W(25.05,25.5,26.1,26.5), back=W(26.6,27.2,27.5,28.0);
  if(take>.001) A.holdHand(-1,giveP.clone().add(V(.012,-.002,0)),take); if(aw*(1-take)>.001) K.brushTo(A,-1,atip,aw*(1-take));
  if(rub>.001) { hand(A,1,-.015+.022*sin((t-25.5)*11)*W(25.45,25.6,26.0,26.1),.515,.212,rub); A.r.head.rotation.y-=.50*rub; A.r.head.rotation.x+=.24*rub; }   // 臉癢，用拿筆的手抹一下，筆上的顏料沾到臉頰
  if(back>.001) A.holdHand(-1,V(.030,ez.trayY+.012,TRAY_Z+.022),back);
  const bt=t<19.15?mt:t<25?atip:palm(A,1).add(V(-.03,.10,.02)).lerp(ez.dot?world(ez.dot):atip,rub); if(heldA>.001&&t>19.0) K.brush(ez.brush,A,-1,bt,t<20?1:heldA,-.075); else K.brush(ez.brush,M,1,mt,grabM,-.075);
  if(t>=19.15&&t<19.40) ez.brush.position.lerpVectors(palm(M,0),palm(A,1),E(19.15,19.40));
  ez.brush.tip.material.color.set(t<7.2?0xe9d9bd:t<10.2?0x5fa6dc:t<12.75?0x74b765:t<15.45?0xd8b98a:t<20.3?0xf7f3e6:0xef8fb0);
  /* 市長在旁邊品評：一手抱胸、一手摸下巴 */
  const crit=W(20.4,21.1,25.7,26.3); if(crit>.001){ critic(M,crit,t); M.r.body.rotation.z+=.030*sin((t-20.4)*1.7)*crit; }
  /* 12-24 14:48 家長選 C：保留這個故事，但鼻頭那一點遠鏡頭看不到 → 改成臉頰上一大片粉紅色（在鏡頭看得到的那一邊），這一段鏡頭拉近 */
  if(!ez.dot){ const g=ez.dot=new THREE.Group(), m=new THREE.MeshStandardMaterial({color:0xf0689a,roughness:.45}), n=V(.52,-.20,.83).normalize(), geo=new THREE.SphereGeometry(1,20,14); g.position.copy(n).multiplyScalar(.236); g.quaternion.setFromUnitVectors(V(0,0,1),n);
    for(const [x,y,a,b,q] of [[0,0,.060,.044,.25],[-.046,.020,.030,.023,.5],[.040,-.022,.032,.024,-.3],[.020,.040,.022,.016,0],[-.020,-.044,.020,.015,0],[-.082,.030,.010,.009,0],[.070,.022,.010,.009,0]]){ const o=new THREE.Mesh(geo,m); o.position.set(x,y,-.5*(x*x+y*y)/.236); o.scale.set(a,b,.011); o.rotation.z=q; g.add(o); } g.traverse(o=>{ o.userData.keep=1; o.userData.noMerge=1; }); A.r.head.add(g); }
  const dot=E(25.65,26.0)*(1-E(31.35,32.0)); ez.dot.visible=dot>.01; ez.dot.scale.setScalar(max(.01,dot));
  /* 市長看到，指自己的臉頰給她看 → Avery 摸臉、看手，兩人大笑 → 市長遞毛巾，Avery 自己擦乾淨 → 毛巾還給市長放回去 */
  if(t>=26.6&&t<28.1) M.out.playReaction('ask',t-26.6,[]); const show1=W(27.5,28.0,28.8,29.2); if(show1>.001) hand(M,1,-.135,.520+.012*sin(t*9),.165,show1);
  const feel=W(28.4,28.8,29.1,29.4), see=W(29.1,29.4,30.0,30.4), dry=W(31.05,31.4,32.0,32.4); if(see>.001) hand(A,0,.070,.420,.200,see);
  const hp=V(.012,.262,.190), tw0=V(-.115,ez.trayY-.020,-.040), rt=W(29.95,30.25,30.35,30.6)+W(33.25,33.6,33.7,34.0), gm=W(30.4,30.75,31.0,31.3)+W(32.4,32.7,33.1,33.4), ga=W(30.5,30.85,31.05,31.3)+W(32.2,32.5,32.8,33.1);
  if(rt>.001) M.holdHand(1,tw0.clone().add(V(.004,.020,.012)),cl(rt)); if(gm>.001) M.holdHand(1,hp,gm); if(ga>.001) A.holdHand(1,hp.clone().add(V(.022,0,.004)),ga);
  { const c=globalThis.__actClose??={k:0,at:V()}; const g=W(37.6,38.5,40.6,41.4); c.k=W(24.9,25.8,33.2,34.3)+.9*g; if(c.k>0){ c.at.copy(M.obj.position).lerp(A.obj.position,.42).setY(.30); if(t>36) c.at.set(0,.36,0); T.stage.localToWorld(c.at); } }   // 鏡頭拉近（act_view.js）
  /* 最細的筆畫行星雕塑 */
  const g2=E(34.8,35)-E(38.35,38.55), r2=W(34.4,34.8,35,35.3)+W(38.05,38.35,38.55,38.9), t2=V(-.045,ez.trayY,TRAY_Z); if(r2>.001) M.holdHand(1,t2.clone().add(V(.01,.010,.014)),cl(r2)); const pw=E(35,35.4)-E(38,38.3); if(pw>.001) K.brushTo(M,1,tip,pw); K.brush(ez.brush2,M,1,tip,g2,-.045); ez.brush2.position.z+=.014*(1-g2);
  A.r.body.rotation.x+=.10*W(35.6,36.4,37.6,38.1);
  /* 看哪裡 */
  const paper=V(tip.x*.7,tip.y,-.07), mateM=world(A.r.head), mateA=world(M.r.head);
  const each=W(6.7,6.95,7.05,7.3)+W(18.95,19.3,19.5,19.9)+W(39.8,40.3,PS-2,PS-1.4);
  const mp=(E(5.9,6.4)-E(18.4,18.8))+(E(20.3,20.8)-E(26.0,26.4))+(E(34.4,34.8)-E(39.6,40)); look(M,paper,cl(mp)*(1-cl(each)),.24); look(M,mateM,max(cl(each),W(26.0,26.4,33.1,33.6)),.34);
  const ap=(E(6.5,7.0)-E(17.2,17.8))+(E(20.7,21.0)-E(25.0,25.3))+(E(34.4,35)-E(39.6,40)); look(A,paper,cl(ap)*(1-cl(each)),.34); look(A,mateA,max(cl(each),W(26.5,27.0,28.9,29.2),W(30.2,30.6,33.1,33.6)),.30); if(see>.001) look(A,palm(A,0),see*.9,.40);
  /* 摸臉、擦臉：頭低一點、往左手歪過去，手才真的碰到臉頰 */
  { const tc=max(feel,dry); if(tc>.001){ const h=A.r.head.rotation; h.x+=.24*tc; h.z-=.24*tc; const c=world(ez.dot), rb=.010*(dry>.5?1:.6); A.holdHand(1,c.add(V(rb*sin(t*12)-.004,-.022+rb*cos(t*12),.012)),tc); } }
  { const mh=palm(M,0), ah=palm(A,0).add(V(0,.016,.010)), a=E(30.95,31.1)-E(32.7,32.85), h=E(30.25,30.4)-E(33.6,33.75); ez.towel.position.copy(tw0).lerp(mh.lerp(ah,cl(a)),h); ez.towel.rotation.set(0,1.1*h,0); }
  const nod=W(22.2,22.4,24.6,24.9)*sin((t-22.2)*PI*1.9); M.r.head.rotation.x+=.07*nod;
  if(t>=29.7&&t<30.92) for(const p of [M,A]) p.out.reaction('laugh',t-29.7);
  if(t>=38.6&&t<39.9) for(const p of [M,A]) p.out.playReaction('exclaim',t-36.8,[0,1]);
  if(t>=40.5&&t<42.4) for(const p of [M,A]) p.out.reaction('star',t-38.7);   // 12-24 擊掌取消：兩人互看微笑
  if(t<1.4||t>=PS-1.4) for(const p of [M,A]) jump(p,t<1.4?0:PLAZA_SEC-1.4); }
/* 市長品評時的抱胸（12-24 家長：會破圖、不到位 → 三種重做給她選）。量過身體：胸口前面到 z .11、肩膀在 (±.138,.482)，手長 .217；
   肩膀往前收一點，前臂才繞得過胸口，不會插進身體。 */
export const CRITIC={pick:5};
/* 12-24 07:48 家長：三種抱胸都不行（手短、手掌大，擠在胸前像握著東西）→ 不抱胸，換成 4～6 */
function critic(p,w,t){ const R=p.r.rigs, k=CRITIC.pick, put=(i,x,y,z,px,py,pz)=>p.r.poseHand(R[i],V(x,y,z),w,true,V(px,py,pz)), b=sin((t-20.4)*1.7), hip=i=>put(i,(i?-1:1)*.138,.318,.058,(i?-1:1)*1.6,.05,-.55);
  if(k===4){ for(const i of [0,1]) put(i,(i?-1:1)*.070,.330,-.150,(i?-1:1)*1,-.35,-.55); p.r.body.rotation.x+=.13*w; }            // 兩手背在後面，身體往前看畫
  else if(k===5){ hip(0); hip(1); }                                                                                              // 兩手叉腰
  else if(k===6){ hip(1); put(0,.235,.440+.022*b,.150+.02*b,.9,-.8,-.2); }                                                       // 一手叉腰，一手攤開比向畫
}
/* 擊掌：兩人都朝鏡頭側站，內側的手往中間伸平、拍一下（面對面站的話頭會先碰到，手反而碰不到） */
function highFive(T,M,A,s){ const {t,W}=T, up=W(s-1.0,s-.25,s+.5,s+1.3); if(up<=.001) return; const mid=M.obj.position.clone().lerp(A.obj.position,.5).add(V(.012,.235,.050)), open=.060*(1-W(s-.22,s,s+.12,s+.34));
  M.holdHand(1,mid.clone().add(V(.016-open,.4*open,0)),up); A.holdHand(-1,mid.clone().add(V(-.002+open,.4*open,0)),up); }
export const plazaFaces=(real,a)=>at(slowT(real),a?[[0,'smile'],[1.4,'smile'],[2.4,'normal'],[3.8,'smile'],[7.6,'normal'],[9.8,'smile'],[11.2,'normal'],[14,'smile'],[18.4,'smile'],[21,'normal'],[25,'smile'],[28.8,'normal'],[29.6,'laugh'],[31.0,'smile'],[35.6,'normal'],[38.5,'singOpen'],[40,'smile'],[40.6,'laugh'],[42.2,'smile']]
  :[[0,'smile'],[2.0,'normal'],[3.9,'smile'],[7.0,'normal'],[18.2,'smile'],[21.0,'normal'],[22.3,'smile'],[26.1,'normal'],[28.0,'smile'],[29.6,'laugh'],[30.9,'smile'],[35.2,'normal'],[38.5,'singOpen'],[40,'smile'],[40.6,'laugh'],[42.2,'smile']]);
/* ---------- 8 畫八大行星 ---------- */
const QX=px=>(px-450)*.354/900, QY=py=>.347+(.5-py/660)*.26;
const PT=[[4.75,6.25],[6.5,8.2],[8.5,10.2],[10.5,12.0],[13.1,15.0],[15.3,17.4],[18.6,20.2],[20.5,22.1]], QD=[3.9,12.5,17.95];
const N={wob:[24.6,26.4],pop:26.5,loop:[27.6,32.0],pop2:32.1,two:[33.4,38.4],back:39.6,back2:40.4,glow:41.0,five:42.5};
function planetTip(t){ let p=null; WP.forEach(([x,y,r],i)=>{ const [a,b]=PT[i], u=cl((t-a)/(b-a)), k=r*.72*sm(.12,.9,u); if(!p||t>a-.45){ const s=i===5&&u>.72?1.6:1, q=V(QX(x+k*s*cos(u*15)),QY(y+k*(s>1?.35:1)*sin(u*15)),-.069); p=p&&t<a?p.lerp(q,sm(a-.45,a,t)):q; } }); return p; }
export function posePlanets(T0,ez,M,A){ const t=slowT(T0.t,WARP8,PP), E=(a,b)=>sm(a,b,t), W=(a,b,c,d)=>sm(a,b,t)-sm(c,d,t), T={...T0,t,E,W}, {hand,palm,world,look,jump}=T; M.isA=0; A.isA=1; ez.trayY=.226;
  const K=kit(T,ez), tb=ez.table??=paintTable(ez.art,PLANET_COL), S=PP, show=W(.50,.80,S-.90,S-.62); for(const o of [ez.stand,tb.g]) o.scale.setScalar(max(.001,show)); for(const o of [tb.pal,ez.brush]) o.visible=show>.5;
  if(ez.other==null||t<.2) ez.other=[0,1,2,3,5,6,7][floor(Math.random()*7)%7]; const O=ez.other;   /* 每次隨機一顆 */
  let q=0; PT.forEach(([a,b],i)=>{ if(t>=a) q=i+cl((t-a)/(b-a)); });
  const gone={4:E(N.pop,N.pop+.35)-E(N.back,N.back+.7),[O]:E(N.pop2,N.pop2+.35)-E(N.back2,N.back2+.7)}; ez.paint(q,gone,W(N.glow,N.glow+.35,N.glow+1.0,N.glow+1.7));
  /* 走位：市長跟著畫的地方慢慢往右，Avery 往旁邊讓 */
  const MX=[[0,-.33],[1.4,-.33,1.5],[2.4,-.18,2.6],[3.2,-.115,3.9],[5.1,-.295,6.1],[6.8,-.262,8.1],[8.7,-.218,10.1],[10.7,-.182,11.9],[12.4,-.118,14.9],[15.6,-.090,17.6],[18.8,-.045,20.1],[20.9,-.012,22.3],[24.2,-.225,41.2],[42.0,-.142]], mx=t=>keys(t,MX);
  const ax=t=>keys(t,[[0,.36],[1.4,.36,2.6],[3.1,.240,15.0],[15.7,.275,17.6],[18.6,.318,20.1],[20.8,.355,22.2],[23.0,.345,23.4],[24.4,.235,41.2],[42.0,.142]]), z=t=>.084+.10*sm(22.6,24.3,t)-.03*sm(41.2,42.0,t), azz=t=>.10+.03*sm(2.6,3.1,t)-.03*sm(15,15.7,t)+.084*sm(23.2,24.4,t)-.03*sm(41.2,42.0,t);
  const pick=W(1.5,1.9,2.4,2.9), put=W(22.1,22.5,22.9,23.4), sky=W(26.6,27.4,39.2,40.1), five=W(41.2,41.9,S-1.9,S-1.4);   // 12-24 家長：行星飛回去時兩人直接轉回畫布，不再跟著行星轉
  /* 12-24 家長：頭轉、身體也要跟著轉（頭最多比身體多轉 45 度）→ 畫的時候、看畫的時候身體面向畫布 */
  const see=W(24.1,24.9,26.1,27.0)+W(39.3,40.3,41.1,42.0);
  M.obj.rotation.y=1.06+.85*W(2.9,3.8,22.0,23.2)+.55*see-.70*sky*(1-.4*W(39.3,40.1,41,42))-.40*five; A.obj.rotation.y=-.92+1.10*pick+1.10*W(21.7,22.7,22.9,23.8)-.82*W(2.9,3.8,21.3,22.5)-.55*see+.56*sky*(1-.4*W(39.3,40.1,41,42))+.06*five;
  /* 小行星的位置：從畫裡 → 頭上方繞圈 → 跳回畫裡 */
  const home=i=>V(QX(WP[i][0]),QY(WP[i][1]),-.060), ang=(t,o)=>-PI/2+o+2*PI*sm(N.loop[0]-.4,N.loop[1]+.2,t)+2*PI*sm(N.two[0]-.4,N.two[1]+.1,t), orb=(t,o)=>V(.030+.058*cos(ang(t,o)),.500+.018*sin(t*2.2+o),.540+.075*sin(ang(t,o)));   // 12-24 家長：原本在頭上方，要仰頭歪頭看 → 移到兩人中間前面、眼睛的高度
  const fly=(i,s,b,o)=>{ const g=ez.balls[i], u=E(s,s+1.1), v=E(b-.9,b+.1), on=t>s&&t<b+.25; g.visible=on; if(!on) return null; const p=home(i), mid=V(p.x*.4,.56,.24), h=orb(t,o); p.lerp(mid,sm(0,.45,u)).lerp(h,sm(.35,1,u)); if(v>0){ const e=home(i), m2=V(e.x*.5,.57,.22); p.lerp(m2,sm(0,.6,v)).lerp(e,sm(.5,1,v)); }
    const R=(i===5?.031:i===4?.040:.034)*(.55+.45*E(s,s+.6))*(1-.45*sm(.5,1,v))*(1-E(b+.08,b+.25)); g.position.copy(p); g.scale.setScalar(max(.001,R)); g.rotation.set(i===5?.42:.12,t*1.5,i===5?.30:.16,'ZXY'); return p; };
  const jp=fly(4,N.pop,N.back,0), op=fly(O,N.pop2,N.back2,PI);
  /* 畫裡的木星先晃兩下 */
  const wob=W(N.wob[0],N.wob[0]+.2,N.pop-.15,N.pop); if(wob>.001){ const g=ez.balls[4], h=home(4); g.visible=true; g.position.copy(h).add(V(.010*sin(t*15)*wob,0,.004)); g.scale.setScalar(.0245*(1+.08*wob*sin(t*15))); g.rotation.set(.12,0,.16+.30*sin(t*15)*wob); }
  K.step(M,mx,z); K.step(A,ax,azz);
  const hold=E(1.95,2.3)-E(22.5,22.9); let ext=0; for(const d of QD) ext=max(ext,W(d-.45,d-.1,d+.35,d+.75)); K.table(tb,A,hold,V(.415,0,.235),ext);
  const tip=planetTip(t); let mt=tip.clone(); for(const d of QD){ const w=d===QD[0]?1-E(d+.15,d+.85):W(d-.55,d,d+.15,d+.85); if(w>0) mt.lerp(tb.pal.position.clone().add(V(-.020,.020,.004)),w); }
  const grab=E(2.35,2.55)-E(22.95,23.15), tray=V(-.075,ez.trayY,TRAY_Z), rt=W(1.85,2.35,2.55,3.2)+W(22.55,22.95,23.15,23.6), pw=E(2.5,3.2)-E(22.2,22.6); M.r.body.rotation.x+=.11*QD.reduce((s,d)=>s+W(d-.55,d,d+.15,d+.85),0);
  if(rt>.001) M.holdHand(1,tray.clone().add(V(.01,.012,.014)),cl(rt)); if(pw>.001) K.brushTo(M,1,mt,pw*(1-cl(rt))); K.brush(ez.brush,M,1,mt,grab,-.075);
  const ci=PT.findIndex(([a,b])=>t<b), col=[0xa99fa6,0xf0c069,0x5f9fdc,0xe58259,0xeebd88,0xf0d38c,0x8ed3cf,0x5b83d6]; ez.brush.tip.material.color.set(t<3.7?0xe9d9bd:col[ci<0?7:ci]);
  /* 看哪裡 */
  const paper=tip.clone(), hm=world(M.r.head), ha=world(A.r.head), each=cl(W(2.9,3.15,3.35,3.6)+W(23.2,23.6,24.0,24.4)+W(41.6,42.1,S-1.9,S-1.4)), P=V(.02,.33,-.07);
  look(M,tb.pal.position.clone(),W(3.5,3.8,4.3,5.0),.30); look(M,paper,(E(4.5,5.2)-E(22.2,22.7))*(1-each),.34);   /* 12-24 沾顏料時看顏料，沾好才看畫布 */ look(A,paper,(E(3.5,3.9)-E(21.3,22.0))*(1-each),.32);
  for(const [p,o] of [[M,ha],[A,hm]]){ look(p,o,each,.32); look(p,P,(E(24.1,24.6)-E(N.pop+.1,N.pop+.5)+W(N.back-.35,N.back+.35,41.4,41.9))*.9,.34); if(jp) look(p,jp,(E(N.pop+.1,N.pop+.6)-E(N.back-.45,N.back+.15))*.8,.30); if(op) look(p,op,W(N.pop2+.75,N.pop2+1.15,N.two[0]+.3,N.two[0]+1.0)*.8,.30); }
  if(t>=12.9+.4&&t<13.3+1.22) M.out.reaction('jupiter',t-13.3);
  if(t>=17.1&&t<18.56) A.out.reaction('flower',t-17.1,3); A.r.body.position.y+=.016*W(16.9,17.1,17.4,17.7); A.r.ankles.forEach(o=>o.rotation.x+=.35*W(16.9,17.1,17.4,17.7));
  for(const p of [M,A]){ if(t>=24.8&&t<26.3) p.out.playReaction('ask',t-24.8,[]); if(t>=26.7&&t<28.0) p.out.playReaction('exclaim',t-26.7,[0,1]); if(t>=32.3&&t<33.6) p.out.playReaction('exclaim',t-32.3,[0,1]); if(t>=N.five+.1&&t<N.five+1.56) p.out.reaction('flower',t-N.five-.1,3);
    const c=W(33.8,34.5,38.0,38.8), b=sin((t-34)*PI*1.1); if(c>.001){ for(const i of [0,1]) hand(p,i,(i?-1:1)*.245+.030*b,.575+.022*b*(i?-1:1),.105,c); p.r.body.rotation.z+=.045*b*c; } }   // 12-24 家長：摀嘴笑取消 → 兩手舉在旁邊，跟著行星左右搖
  highFive(T,M,A,N.five); if(t<1.4||t>=S-1.4) for(const p of [M,A]) jump(p,t<1.4?0:PLANET_SEC-1.4); }
export const planetFaces=(real,a)=>at(slowT(real,WARP8,PP),a?[[0,'smile'],[4.2,'normal'],[6.0,'smile'],[8.5,'normal'],[11.6,'smile'],[13.4,'normal'],[16.8,'laugh'],[18.6,'smile'],[24.6,'normal'],[26.6,'singOpen'],[28.1,'smile'],[32.2,'singOpen'],[33.7,'smile'],[34.6,'singOpen'],[37.6,'smile'],[42.4,'laugh'],[43.6,'smile']]
  :[[0,'smile'],[3.9,'normal'],[12.0,'smile'],[13.0,'normal'],[17.4,'smile'],[18.5,'normal'],[22.1,'smile'],[24.6,'normal'],[26.6,'singOpen'],[28.1,'smile'],[32.2,'singOpen'],[33.7,'smile'],[34.6,'singOpen'],[37.6,'smile'],[42.4,'laugh'],[43.6,'smile']]);
