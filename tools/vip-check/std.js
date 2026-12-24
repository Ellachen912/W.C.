/* 動作自檢標準的量測（12-24）。說明和合格線見 docs/動作自檢標準.md。
   從兩人都到位開始，每 1/30 秒量一次，做完再多看 2 秒（檢查接回走路有沒有跳）。回傳 JSON。 */
const T=__T,life=__life(),RV=__review,C=__wc;RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const V=()=>new T.Vector3(),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),D=57.2958,PP=__xshow().PP;
const J=[],near=[],face={m:[],a:[]},turn={m:[],a:[]},pit={m:[],a:[]},roll={m:[],a:[]},neck={m:[],a:[]},spd={m:[],a:[]},slide=[],sym={m:{},a:{}},P0={},mate=[],mouth={m:0,a:0};
let minD=9,minT=0,tt=0,seen=0,after=0,maxArm=0,nan='';
const add=(L,t,v,gap=.5)=>{const e=L.at(-1);if(e&&t-e[1]<gap){e[1]=t;if(v>e[2])e[2]=v}else L.push([t,t,v])};
const arm0=new Map(),jumps={};const jump=(n,t,v)=>add(jumps[n]??=[],t,v);
for(let i=0;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();
 const stay=s.mv&&s.av&&s.mv.phase==='stay'&&s.av.phase==='stay';if(!stay&&!seen){if(i>2500)break;continue}if(stay&&!after)seen=1;else if(++after>60)break;tt+=1/30;
 const W={};for(const k of ['m','a']){const w=s[k],o=PP[k];if(!w||!o||!w.P.obj.visible)continue;w.P.obj.updateMatrixWorld(true);
  const q=o.head.getWorldQuaternion(new T.Quaternion()),f=new T.Vector3(0,0,1).applyQuaternion(q),r=new T.Vector3(1,0,0).applyQuaternion(q),bq=o.body.getWorldQuaternion(new T.Quaternion()),bf=new T.Vector3(0,0,1).applyQuaternion(bq);
  const x=W[k]={h:o.head.getWorldPosition(V()),b:o.body.getWorldPosition(V()),pm:o.rigs.map(r=>r.palm.getWorldPosition(V())),yaw:Math.atan2(f.x,f.z),by:Math.atan2(bf.x,bf.z),o:w.P.obj.getWorldPosition(V())};
  if(!isFinite(x.h.x+x.b.x+x.pm[0].x+x.pm[1].x))nan=k+tt.toFixed(1);
  const c=P0[k];if(c&&tt>.2){const bd=x.b.distanceTo(c.b),hd=x.h.distanceTo(c.h);if(bd>.05)jump(k+'身體',tt,bd);if(hd>.045)jump(k+'頭',tt,hd);x.pm.forEach((p,j)=>{const d=p.distanceTo(c.pm[j])-bd;if(d>.055)jump(k+'手'+j,tt,d)});
   const dy=Math.abs(wrap(x.yaw-c.yaw))*D;if(dy>18)jump(k+'轉頭',tt,dy);const db=Math.abs(wrap(x.by-c.by))*D;if(db>15)jump(k+'轉身',tt,db);}
  if(stay){face[k].push(Math.abs(wrap(x.yaw))*D);pit[k].push(-Math.asin(f.y)*D);roll[k].push(Math.abs(Math.asin(r.y))*D);turn[k].push(x.by);neck[k].push(Math.abs(wrap(x.yaw-x.by))*D);spd[k].push([x.b.x,x.b.z]);
   for(const g of o.rigs)for(const m of [g.arm,g.forearm])if(m?.visible){const e=arm0.get(m);if(e===undefined)arm0.set(m,m.scale.y);else maxArm=Math.max(maxArm,Math.abs(m.scale.y/e-1))}}
  P0[k]=x}
 if(!stay||!W.m||!W.a)continue;const d=W.m.h.distanceTo(W.a.h);if(d<minD){minD=d;minT=tt}if(d<.31)near.push([tt,d]);
 const dx=W.a.h.x-W.m.h.x,dz=W.a.h.z-W.m.h.z,L=Math.hypot(dx,dz),ma=Math.atan2(dx,dz);mate.push(Math.max(Math.abs(wrap(ma-W.m.yaw)),Math.abs(wrap(ma+Math.PI-W.a.yaw)))*D);
 for(const k of ['m','a']){const vis={};PP[k].head.traverse(q=>{if(q.isSprite&&q.visible&&q.material.opacity>.3&&q.material.map){let p=q;while(p){if(!p.visible)return;p=p.parent}(vis[q.material.map.uuid]??=[]).push(q.getWorldPosition(V()))}});
  for(const u in vis){const S=sym[k][u]??=[];if(!S.length||tt-S.at(-1)[1]>.4)S.push([tt,tt]);else S.at(-1)[1]=tt;}}}
/* 連續超過門檻的段落：[開始,結束,最大] */
const runs=(A,ok,min)=>{const o=[];let s=-1,m=0;A.forEach((v,i)=>{if(ok(v)){if(s<0){s=i;m=0}m=Math.max(m,v)}else if(s>=0){if((i-s)/30>=min)o.push([s/30,i/30,m]);s=-1}});if(s>=0&&(A.length-s)/30>=min)o.push([s/30,A.length/30,m]);return o};
const sm=A=>A.map((p,i)=>{const a=A[Math.max(0,i-6)],b=A[Math.min(A.length-1,i+6)],n=(Math.min(A.length-1,i+6)-Math.max(0,i-6))/30;return n?Math.hypot(b[0]-a[0],b[1]-a[1])/n:0});
/* 大轉身：身體停下來的方向和上一次停下來的方向差 45 度以上算一次 */
const turns=A=>{let c=0,ref=A[0],L=[];for(let i=15;i<A.length;i++){if(Math.abs(wrap(A[i]-A[i-15]))<.05&&Math.abs(wrap(A[i]-ref))*D>45){c++;L.push(+(i/30).toFixed(1));ref=A[i]}}return L};
const all=k=>Object.values(sym[k]).flat().map(x=>x[0]).sort((a,b)=>a-b);const pct=(A,f)=>A.length?Math.round(A.filter(f).length/A.length*100):0;
const R={sec:+(tt-after/30).toFixed(1),nan,jumps,minHead:[+minD.toFixed(3),+minT.toFixed(1)],nearSec:+(near.length/30).toFixed(1),arm:+maxArm.toFixed(3),lookEach:pct(mate,v=>v<55)};
for(const k of ['m','a'])R[k]={hide:runs(face[k],v=>v>105,.8),hidePct:pct(face[k],v=>v>105),down:runs(pit[k],v=>v>25,.3),downLong:runs(pit[k],v=>v>15,6),roll:runs(roll[k],v=>v>14,.3),fast:runs(sm(spd[k]),v=>v>.25,.4),turns:turns(turn[k]),neck:runs(neck[k],v=>v>35,1),neckTop:[30,35,40,50].map(q=>+(neck[k].filter(v=>v>q).length/30).toFixed(1)).concat(Math.round(neck[k].reduce((a,b)=>Math.max(a,b),0))),sym:all(k).map(x=>+x.toFixed(1))};
return JSON.stringify(R);
