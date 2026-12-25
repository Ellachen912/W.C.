/* 12-22 市民廣場的聖誕動作：堆小雪人、丟雪球、市長扮聖誕老公公。引擎在 vip_xmas_acts.js。m＝市長、a＝Avery，手 0＝左手、1＝右手。 */
import { createMayorChristmasHeadwear } from './vip_mayor_headwear.js?v=3';
import { makeLop, drawLop } from './vip_xmas_toy.js?v=xm1223';
import { starBurst, BODY, SMALL } from './vip_star_fx.js?v=xm1223';   // 變身星光（共用）
import { softPeople } from './people_light.js?v=xm1223';
const PI=Math.PI, {sin,cos,min,max}=Math;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); };
const KNEE=[[.105,.300,.105],[-.105,.300,.105]];
const LITE=[[.05,.36,.165],[-.05,.36,.165]];   // 兩手在胸前捧東西

/* ===== 1 堆雪人（12-23 家長第三輪大修，約 50 秒）=====
   雪人和 Avery 差不多高。地上的雪是聖誕期間固定在廣場的（festival_xmas.js 的「堆雪人雪地」）。所有走路都照平常走路的速度。
   0～5 蹲下捏雪球 → 5～15 推著雪球慢慢走一圈，越滾越大 → 15～19 Avery 抱起小雪球走過來，兩人一起放到大雪球上（雪人站好了才開始裝臉，不躺著裝）
   → 20～28 旁邊跳出兩個小籃子：各拿一顆煤炭當眼睛，市長再裝紅蘿蔔鼻子 → 29～33 各拿一根樹枝裝手，籃子跳一下不見 → 34～39 市長圍圍巾、Avery 裝釦子
   → 39～41 兩人一起輕點雪人臉頰，雪人笑了 → 42～46 雪人搖一搖，兩人在雪人旁邊互看、超開心加拍拍手（16:39 家長）→ 46～48 兩人跳一下，雪人不見，互看微笑結束 */
const RB=.125, RT=.090, N=[0,.03], NM=.008, HY=NM+RB*1.80+RT*.80, HB=[RB+RT+.016,.05], BYE=46.6, GAP=.064;   // HB：小雪球滾到大雪球旁邊的位置
const MR=[-.225,.085], AR=[.225,.090], MI=[-.176,.190], AI=[.170,.195];   // R：平常站的位置、I：靠近裝臉的位置
const BK={m:[-.245,.325],a:[.250,.325]}, MP=[-.265,.165], AP=[.268,.165], S1=()=>globalThis.__xshow().show;   // 籃子：離滾雪球的路遠一點；兩人開始時跳一下就出現，最後跳一下和雪人一起不見。P：蹲下拿東西的位置
/* 12-23 14:39 家長：裝五官的角度要和後面放圍巾、釦子一樣 → 站到雪人的斜前方、面對雪人的臉裝，不站在旁邊貼著它的側臉 */
const snow1={ mateCam:.80, cam:1.0, camF:1.2, seconds:48.4, rate:1, slow:[[9.7,11.9,.72],[19.6,20.4,.72],[23.0,24.0,.72],[25.4,26.2,.80],[28.7,29.5,.62],[32.0,32.8,.68],[33.95,34.7,.46],[36.05,36.9,.46]], pre:1.45, hopEnd:BYE-.6,
  move:{m:[[-.25,-.13,.45],{t0:5.5,t1:14.9,curve:[[-.25,-.13],[-.36,-.01],[-.49,-.01],[-.585,-.08],[-.585,-.18],[-.50,-.235],[-.40,-.18],[-.30,-.04],[-(RB+GAP+.012),N[1]]],yaw:1.45},[19.5,20.4,...MP,.15,1],
          [23.0,24.1,-.285,.125,1.35,1],[25.3,26.3,-.166,.205,2.10,1],[28.7,29.6,...MP,.15,1],[32,32.9,...MR,1.60,1],[33.95,34.7,...MP,.15,1],[36.05,36.9,...MR,1.60,1],[39.4,40.4,-.245,.105,1.45,1]],
        a:[[.25,-.13,-.45],{t0:5.5,t1:14.4,curve:[[.25,-.13],[.36,-.17],[.50,-.14],[.585,-.05],[.575,.065],[.49,.095],[HB[0]+RT+GAP,HB[1]]],yaw:-1.5},[16.7,18.3,AR[0]+.012,.055,-1.40,1],[19.5,20.4,...AP,-.15,1],
          [23.0,24.0,.140,.206,-2.30,1],[25.3,26.4,.280,.125,-1.35,1],[28.7,29.6,...AP,-.15,1],[32,32.9,...AR,-1.60,1],[33.95,34.7,...AP,-.15,1],[36.05,36.9,.158,.225,-1.92,1],[39.6,40.8,.222,.190,-1.85,1]]},
  squat:{m:[[.2,1.2,6.4,12.4],[20.5,21.2,22.1,22.9],[25.9,26.5,28.3,28.8,.10],[29.8,30.4,31.2,31.9],[34.78,35.3,35.5,36],[36.95,37.4,38.6,39.2,.30]],a:[[.4,1.4,6.6,13.2],[14.7,15.4,15.9,17.0],[20.5,21.2,22.1,22.9],[29.8,30.4,31.2,31.9],[34.78,35.3,35.5,36],[36.95,37.4,38.9,39.4]]},
  lean:{m:[[4.2,5.0,14.2,14.9,.14],[17.2,17.8,19.0,19.5,.10],[26.3,26.8,28.3,28.7,.05],[33,33.4,34,34.5,.13],[36.8,37.3,38.4,38.9,.13]],
        a:[[4.2,5.0,13.8,14.5,.14],[14.9,15.4,15.9,16.6,.12],[24.1,24.6,25.1,25.5,.15],[33,33.4,34,34.5,.13],[37.1,37.4,38.8,39.2,.13]]},
  toe:(k,t)=>k==="a"?.040*E(24.1,24.6,t)*(1-E(25.2,25.5,t))+.026*E(17.0,17.8,t)*(1-E(18.9,19.3,t)):0,
  nod:{m:[[15.1,15.35,15.45,15.7,.12]],a:[[28.3,28.55,28.65,28.95,.12]]},
  face:{m:[[0,'normal'],[1.6,'smile'],[4.0,'normal'],[5.4,'smile'],[11.0,'laugh'],[12.3,'smile'],[15.0,'laugh'],[16.0,'smile'],[17.4,'normal'],[19.1,'laugh'],[20.2,'smile'],[23.8,'smile'],[26.3,'normal'],[28.3,'smile'],[33.2,'normal'],[34,'smile'],[36.8,'normal'],[38.6,'smile'],[41.1,'singOpen'],[42.3,'smile'],[43.0,'laugh'],[45.7,'smile']],
        a:[[0,'normal'],[2.0,'smile'],[4.0,'normal'],[5.4,'smile'],[11.1,'laugh'],[12.3,'smile'],[15.0,'laugh'],[16.0,'normal'],[19.1,'laugh'],[20.2,'smile'],[24.1,'normal'],[25.2,'smile'],[33.2,'normal'],[34,'smile'],[37.2,'normal'],[39,'smile'],[41.1,'singOpen'],[42.3,'smile'],[43.0,'laugh'],[45.7,'smile']]},
  /* 同一件事兩個人同一種符號，對準那一刻：雪球滾好、頭放上去、臉裝好、手裝好、雪人笑了、一起開心 */
  fx:{m:[[11.1,'laugh'],[14.95,'snow',null,3],[19.05,'star'],[28.4,'flower',null,3],[33.95,'laugh'],[41.1,'snow',null,3],[43.0,'joystar',[]]],a:[[11.18,'laugh'],[14.95,'snow',null,3],[19.05,'star'],[28.4,'flower',null,3],[34,'laugh'],[41.1,'snow',null,3],[43.0,'joystar',[]]]},
  /* 雪球大小、位置 */
  rad:(k,t)=>k==='m'?.018+.028*E(.8,4.2,t)+(RB-.046)*E(5.5,14.4,t):.016+.024*E(1.0,4.2,t)+(RT-.040)*E(5.5,13.8,t),
  bodyC:()=>S1().V(N[0],NM+RB*.92,N[1]),
  head(H,t){ return H.V(N[0],HY,N[1]); },
  ball(H,k,t){ const L=snow1, r=L.rad(k,t), hand=()=>H.palms(k), push=(tt)=>{ const q=H.pos(k,tt); return H.V(q.x+sin(q.yaw)*(r+GAP),NM+r*.92,q.z+cos(q.yaw)*(r+GAP)); };
    const mine=H.track([[0,0,hand],[4.3,5.1,()=>push(t)]],t).p; if(k==='m') return t<14.9?mine:mine.lerp(L.bodyC(),E(14.9,15.3,t)); if(t<14.4) return mine;
    /* 小雪球：在旁邊停好 → 兩手從下面抱起來 → 走過去 → 市長扶著，一起放上去 */
    return H.track([[0,0,()=>mine],[14.4,14.8,()=>H.V(HB[0],NM+RT*.94,HB[1])],[15.8,17.1,()=>H.V(HB[0]-.004,HY+.034,HB[1])],[17.1,18.4,()=>H.V(N[0],HY+.036,N[1])],[18.55,19.0,()=>L.head(H,t)]],t).p; },
  /* 手扶在球靠自己這一側：dn＝扶高一點或托低一點 */
  on:(k,i,dn,w='')=>t=>{ const H=S1(), b=w||k, c=snow1.ball(H,b,t), r=snow1.rad(b,t), q=H.pos(k), d=H.V(q.x-c.x,0,q.z-c.z).normalize(), s=i?-1:1; return c.clone().addScaledVector(d,.70*r).add(H.V(s*.60*r*cos(q.yaw),dn*r,-s*.60*r*sin(q.yaw))); },
  /* 籃子裡的東西 */
  inB:(k,x,z,y=.050)=>()=>S1().V(BK[k][0]+x,NM+y,BK[k][1]+z),
  faceP:(ax,ay,d=0)=>S1().V(sin(ax)*cos(ay)*(RT+d),sin(ay)*.96*(RT+d),cos(ax)*cos(ay)*(RT+d)),
  item(t,list){ return S1().track(list,t).p; },
  twigAt:(H,s)=>H.V(N[0]+s*RB*.86,NM+RB*1.32,N[1]+.004),
  btnAt:n=>S1().V(0,NM+RB*.92+sin(n?.02:.36)*RB*.94,N[1]+cos(n?.02:.36)*RB),
  /* 12-23 12:41 家長：站在左前、右前，但身體朝著對方、頭沒有低 → 裝東西的時候身體和頭都轉向雪人、低頭看，不受「臉留給鏡頭」的限制；一次一個人裝，另一個退到旁邊看 */
  gaze:(k,t)=>Math.max(E(23.6,24.1,t)*(1-E(28.3,28.8,t)),E(32.6,33.0,t)*(1-E(33.8,34.1,t)),E(35.2,35.7,t)*(1-E(39.2,39.8,t)),E(6.6,7.4,t)*(1-E(10.1,10.7,t)),E(39.0,39.4,t)*(1-E(42.0,42.4,t))),
  gazeMate:(k,t)=>E(39.0,40.0,t),
  look:{m:[[0,'mate'],[1.2,t=>L1('m',t)],[2.8,'mate'],[3.8,t=>L1('m',t)],[10.8,'mate'],[12.0,t=>L1('m',t)],[14.8,'mate'],[16.0,t=>L1('a',t)],[19.2,'mate'],[20.7,()=>S1().V(BK.m[0],.05,BK.m[1])],[22.6,()=>S1().palm('m',0)],[23.8,()=>FF()],[28.6,'mate'],[29.9,()=>S1().V(BK.m[0],.05,BK.m[1])],[31.8,'mate'],[33,()=>snow1.twigAt(S1(),-1)],[33.9,'mate'],[34.5,()=>S1().V(BK.m[0],.05,BK.m[1])],[35.8,()=>S1().palms('m')],[36.8,()=>S1().V(0,HY-.06,N[1])],[39.2,()=>FF()],[42.2,'mate'],[42.7,()=>FF()],[43.2,'mate'],[45.2,()=>FC()],[BYE+1.3,'mate'],[49.0,'cam']],
        a:[[0,'mate'],[1.5,t=>L1('a',t)],[3.0,'mate'],[4.0,t=>L1('a',t)],[10.9,'mate'],[12.1,t=>L1('a',t)],[14.6,'mate'],[15.4,t=>L1('a',t)],[19.2,'mate'],[20.7,()=>S1().V(BK.a[0],.05,BK.a[1])],[22.6,()=>S1().palm('a',1)],[23.8,()=>FF()],[28.6,'mate'],[29.9,()=>S1().V(BK.a[0],.05,BK.a[1])],[31.8,'mate'],[33,()=>snow1.twigAt(S1(),1)],[33.9,'mate'],[34.5,()=>S1().V(BK.a[0],.05,BK.a[1])],[35.35,()=>S1().front('a',0,.34,.5)],[36.75,()=>snow1.btnAt(0)],[38,()=>snow1.btnAt(1)],[39.2,()=>FF()],[42.2,'mate'],[42.7,()=>FF()],[43.2,'mate'],[45.2,()=>FC()],[BYE+1.3,'mate'],[49.0,'cam']]},
  get hands(){ if(this._h) return this._h; const L=this, on=L.on;
    const pack=(s,k)=>t=>{ const h=S1(), r=L.rad(k,t); return h.front(k,s*(r*.8+.012*Math.abs(sin(t*7)))/(k==='m'?.56:.448),(k==='m'?.31:.33)+s*.012*sin(t*7),k==='m'?.17:.16); };
    const at=(f,x=0,y=0,z=0)=>t=>f(t).clone().add(S1().V(x,y,z)), eye=s=>()=>FC().add(L.faceP(s*.40,.17,.022)), nose=()=>FC().add(L.faceP(-.10,.02,.052)), scarf=i=>t=>L.scarfEnd(S1(),t,i), tw=s=>()=>L.twigAt(S1(),s).add(S1().V(s*.040,.016,.006));
    return this._h={
      m:[[[.4,1.2,pack(1,'m')],[4.2,4.8,on('m',0,.40)],[14.7,15.3,null],[17.4,17.9,on('m',0,.10,'a')],[19.05,19.5,null],[21.2,21.7,L.inB('m',.012,.010,.058)],[22.3,22.8,[.07,.37,.165]],[26.3,26.85,eye(-1)],[27.2,27.55,[.03,.385,.170]],[27.75,28.2,nose],[28.6,29.0,null],[30.4,30.8,L.inB('m',.012,-.012,.062)],[31.5,32,[.09,.36,.17]],[33,33.5,tw(-1)],[33.9,34.2,null],[35,35.4,L.inB('m',.022,.0,.060)],[35.8,36.3,scarf(0)],[38.7,39.2,null],[42.7,43.1,L.clapS('m',1)],[44.9,45.3,null]],
         [[.4,1.2,pack(-1,'m')],[4.2,4.8,on('m',1,.40)],[14.7,15.3,null],[17.4,17.9,on('m',1,.10,'a')],[19.05,19.5,null],[21.2,21.7,L.inB('m',-.012,.006,.058)],[22.3,22.8,[-.07,.37,.165]],[27.2,27.55,[-.015,.375,.170]],[27.8,28.2,null],[35,35.4,L.inB('m',-.022,.0,.060)],[35.8,36.3,scarf(1)],[38.7,39.2,null],[42.7,43.1,L.clapS('m',-1)],[44.9,45.3,null]]],
      a:[[[.6,1.4,pack(1,'a')],[4.2,4.8,on('a',0,.40)],[14.3,14.6,null],[15.2,15.7,on('a',0,-.40)],[19.05,19.5,null],[35,35.4,L.inB('a',.016,.0,.060)],[35.8,36.3,[.035,.36,.165]],[38.9,39.3,null],[42.7,43.1,L.clapS('a',1)],[44.9,45.3,null]],
         [[.6,1.4,pack(-1,'a')],[4.2,4.8,on('a',1,.40)],[14.3,14.6,null],[15.2,15.7,on('a',1,-.40)],[19.05,19.5,null],[21.2,21.7,L.inB('a',-.010,.004,.056)],[22.3,22.8,[-.07,.38,.160]],[24.3,24.95,eye(1)],[25.3,25.7,null],[30.4,30.8,L.inB('a',-.010,-.012,.062)],[31.5,32,[-.09,.36,.17]],[33,33.5,tw(1)],[33.9,34.2,null],[35,35.4,L.inB('a',-.016,.0,.060)],[35.8,36.3,[-.035,.37,.165]],[37,37.4,at(()=>L.btnAt(0),.016,.004,.020)],[37.7,38,[-.030,.36,.170]],[38.2,38.6,at(()=>L.btnAt(1),.016,.004,.020)],[38.9,39.3,null],[42.7,43.1,L.clapS('a',-1)],[44.9,45.3,null]]] }; },
  /* 16:31 家長：雪人笑了以後，兩人留在雪人旁邊、互看拍拍手（三下），不要轉到正面 */
  clapS:(k,q)=>t=>S1().front(k,q*(.020+.075*Math.abs(Math.cos((t-43.1)*PI*1.7))),.385,.165),
  scarfEnd(H,t,i){ const u=E(36.8,38.4,t), hold=H.front('m',i?-.10:.10,.39,.17), wrap=H.V(N[0]+(i?-.092:-.052),HY-RT*.78,N[1]+(i?.040:-.062)); return hold.lerp(wrap,u); },
  build(S,H,K){ const {group,oval,put,cyl,THREE}=K, P={}; H.lot.getObjectByName('聖誕動作雪人')?.removeFromParent();
    const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); g.fillStyle='#808080'; g.fillRect(0,0,128,128); let q=7; const rnd=()=>(q=(q*16807)%2147483647)/2147483647; for(let i=0;i<1500;i++){ const v=Math.floor(112+rnd()*36); g.fillStyle=`rgb(${v},${v},${v})`; g.beginPath(); g.arc(rnd()*128,rnd()*128,.6+rnd()*1.1,0,7); g.fill(); } const bt=new THREE.CanvasTexture(c); bt.wrapS=bt.wrapT=THREE.RepeatWrapping; bt.repeat.set(3,2);
    const snow=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xdfeaf7,emissiveIntensity:.20,roughness:.92,bumpMap:bt,bumpScale:.5}), ink=new THREE.MeshStandardMaterial({color:0x1d1f27,roughness:.22}), shine=new THREE.MeshBasicMaterial({color:0xffffff}), sph=new THREE.SphereGeometry(1,56,40), k=RT/.064;
    const A=P.all=group(S); P.big=group(A); P.top=group(A); for(const [G,r,sq] of [[P.big,RB,.92],[P.top,RT,.94]]){ G.r=r; G.b=put(G,sph,snow); G.b.scale.set(r,r*sq,r); }
    /* 煤炭眼睛、釦子：圓圓亮亮的，兩顆小白點 */
    P.eye=[1,-1].map(s=>{ const G=group(A); oval(G,ink,0,0,0,.0086*k,.0108*k,.0055*k); oval(G,shine,-.0030*k,.0042*k,.0046*k,.0026*k,.0026*k,.0014*k); oval(G,shine,.0030*k,-.0028*k,.0050*k,.0013*k,.0013*k,.0008*k); G.s=s; return G; });
    P.btn=[0,1].map(()=>{ const G=group(A); oval(G,ink,0,0,0,.0095,.0095,.0052); oval(G,shine,-.003,.003,.0046,.0018,.0018,.0010); return G; });
    const mp=[-4,-3,-2,-1,0,1,2,3,4].map(i=>{ const v=snow1.faceP(i*.085,-.345+.0082*i*i,.0006); return H.V(v.x,v.y,v.z); }); P.mouth=[mp.slice(0,5),mp.slice(4).reverse()].map(q=>{ const o=put(P.top,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q),24,.0030,8),ink); o.castShadow=false; return o; }); for(const e of [mp[0],mp[8]]){ const d=oval(P.top,ink,e.x,e.y,e.z,.0030); P.mouth.push(d); }
    const or=new THREE.MeshStandardMaterial({color:0xff8b2c,roughness:.6}); P.carrot=group(A); const cr=cyl(P.carrot,or,0,0,.024,.0024,.062,.0130); cr.rotation.x=PI/2; oval(P.carrot,or,0,0,-.007,.0130,.0130,.006); oval(P.carrot,or,0,0,.055,.0025); for(const i of [0,1,2]) oval(P.carrot,0x5fa24a,.004*cos(i*2.1),.004*sin(i*2.1),-.016,.003,.003,.009).visible=true;
    const bark=new THREE.MeshStandardMaterial({color:0x7a4d2e,roughness:.9}); P.twig=[-1,1].map(s=>{ const G=group(A), I=group(G), seg=(a,b,r)=>{ const d=b.clone().sub(a), o=put(I,new THREE.CylinderGeometry(r*.72,r,d.length(),10),bark); o.position.copy(a).addScaledVector(d,.5); o.quaternion.setFromUnitVectors(H.V(0,1,0),d.normalize()); }; const V=H.V; seg(V(0,0,0),V(s*.066,.034,0),.0052); seg(V(s*.066,.034,0),V(s*.098,.064,.002),.0040); seg(V(s*.066,.034,0),V(s*.106,.034,.004),.0034); return G; });
    const NS=54, NC=10, pos=new Float32Array((NS+1)*NC*3), col=new Float32Array((NS+1)*NC*3), idx=[]; const red=new THREE.Color(0xd8353a), wh=new THREE.Color(0xfff6e6); for(let i=0;i<=NS;i++) for(let j=0;j<NC;j++){ const w=(i%9)>=6?wh:red; w.toArray(col,(i*NC+j)*3); if(i<NS){ const a=i*NC+j,b=i*NC+(j+1)%NC; idx.push(a,b,a+NC,b,b+NC,a+NC); } }
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.setIndex(idx); P.scarf=put(A,geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,side:THREE.DoubleSide})); P.scarf.frustumCulled=false; P.fr=[0,1].map(()=>{ const G=group(A); for(let i=-2;i<=2;i++){ const o=put(G,new THREE.CapsuleGeometry(.0022,.013,4,8),i%2?0xfff6e6:0xd8353a,i*.0056,-.008,0); } return G; });
    let sc=null; P.setScarf=(pts,wide,thick)=>{ if(globalThis.__vipHide&&sc) return; const now=[wide,thick]; for(const [a,b] of pts) now.push(a.x,a.y,a.z,b.x,b.y,b.z); if(sc&&sc.length===now.length&&now.every((x,i)=>Math.abs(x-sc[i])<1e-5)) return; sc=now;   /* 12-26 優化：圍巾沒有動就不用重算 */
      for(let i=0;i<=NS;i++){ const p=pts[i][0], n=pts[i][1], a=pts[Math.max(0,i-1)][0], b=pts[Math.min(NS,i+1)][0], tg=b.clone().sub(a).normalize(), nn=n.clone().addScaledVector(tg,-n.dot(tg)).normalize(), side=tg.clone().cross(nn); for(let j=0;j<NC;j++){ const t=j/NC*2*PI, x=cos(t), y=sin(t), v=p.clone().addScaledVector(side,Math.sign(x)*Math.pow(Math.abs(x),.6)*wide).addScaledVector(nn,Math.sign(y)*Math.pow(Math.abs(y),.8)*thick); v.toArray(pos,(i*NC+j)*3); } } geo.attributes.position.needsUpdate=true; geo.computeVertexNormals(); };
    P.NS=NS;
    /* 兩個小藤籃：東西一開始就在裡面，看得到 */
    P.bk=['m','a'].map(k=>{ const G=group(S,BK[k][0],NM*.6,BK[k][1]), mat=new THREE.MeshStandardMaterial({color:0xc08a52,roughness:.9,side:THREE.DoubleSide}); const w=put(G,new THREE.LatheGeometry([[0,.002],[.036,.002],[.042,.014],[.046,.030],[.050,.042]].map(p=>new THREE.Vector2(...p)),28),mat); for(const [y,r,c2] of [[.012,.0415,0xa8743f],[.026,.0450,0xa8743f],[.042,.0500,0xd9a566]]){ const o=put(G,new THREE.TorusGeometry(r,.0038,8,30),c2,0,y,0); o.rotation.x=PI/2; } cyl(G,0xf3e3c8,0,.024,0,.041,.004); return G; });
    P.puff=K.puff(S,12,(G,i)=>oval(G,snow,0,0,0,.006+.002*(i%3))); P.cheek=[-1,1].map(q=>{ const v=snow1.faceP(q*.60,-.17,.0002), o=oval(P.top,new THREE.MeshStandardMaterial({color:0xffb3c0,roughness:.9}),v.x,v.y,v.z,.0145,.0095,.0030); o.rotation.y=q*.60; o.s0=o.scale.clone(); o.castShadow=false; return o; }); P.fl=K.puff(S,10,(G,i)=>K.flake(G,.034+.014*((i*.37)%1))); return P; },
  props(t,H,K,P){ const L=this, V=H.V, hc=L.ball(H,'a',t);
    for(const k of ['m','a']){ const g=k==='m'?P.big:P.top, r=L.rad(k,t), c=k==='a'?hc:L.ball(H,k,t); if(!c) continue; const rolling=t>5.1&&t<(k==='m'?14.9:14.4), flat=k==='m'?.95-.03*E(14.9,15.3,t):.95-.01*E(14.4,14.8,t); g.position.copy(c); const q=H.pos(k); if(rolling){ g.b.rotation.order='YXZ'; g.b.rotation.y=q.yaw; g.b.rotation.x=q.len/Math.max(.05,r); g.b.scale.set(r,r*.97,r); } else { if(t>=14.4) g.b.rotation.set(0,0,0); g.b.scale.set(r,r*flat,r); } }
    /* 籃子和裡面的東西：兩人跳一下時出現、消失（道具自己不跳） */
    const bk=K.show(t,L)+1e-4; P.bk.forEach(g=>{ g.visible=bk>.01; g.scale.setScalar(bk); }); const inBk=o=>{ o.visible=bk>.01; o.scale.setScalar(t<9?bk:1); }; { const g=E(1.0,1.6,t); P.big.visible=P.top.visible=g>.01; P.big.scale.setScalar(g+1e-4); P.top.scale.setScalar(g+1e-4); }   // 雪球：手碰到雪才開始有
    /* 眼睛（兩人同時）、鼻子：雪人站好了才裝 */
    P.eye.forEach((o,i)=>{ const s=o.s, k=i?'m':'a'; o.position.copy(L.item(t,[[0,0,L.inB(k,i?.010:-.010,.004,.046)],[21.62,21.78,()=>H.palm(k,i?0:1).add(V(0,-.004,.004))],[i?26.85:24.95,i?27.0:25.1,()=>hc.clone().add(L.faceP(s*.40,.17,-.0017))]])); { const on=t>(i?26.9:25.0); o.rotation.set(on?-.17:-1.1,on?s*.40:0,0,'YXZ'); }; inBk(o); });
    P.carrot.position.copy(L.item(t,[[0,0,L.inB('m',-.012,.0,.052)],[21.62,21.78,()=>H.palm('m',1).add(V(.0,.006,.006))],[27.3,27.5,()=>H.palm('m',0).add(V(.010,.004,.006))],[28.15,28.35,()=>hc.clone().add(L.faceP(0,.02,-.002))]])); { const u=E(27.5,28.1,t); P.carrot.rotation.set(-1.0*(1-u),.5*(1-u),0); inBk(P.carrot); }
    /* 樹枝手 */
    P.twig.forEach((g,i)=>{ const s=i?1:-1, k=i?'a':'m', h=i?1:0, at=L.twigAt(H,s), u=E(33.45,33.75,t), up=E(30.9,31.6,t); g.position.copy(L.item(t,[[0,0,L.inB(k,i?-.010:.012,-.018,.022)],[30.75,30.9,()=>H.palm(k,h).add(V(-s*.012,-.008,0))],[33.45,33.75,()=>at]])); g.rotation.z=(s*.95*(1-up)+s*.35*up)*(1-u)+s*.10*Math.sin((t-32.75)*9)*Math.exp(-max(0,t-32.75)*3)*(t>33.75?1:0); inBk(g); });
    /* 釦子：放在 Avery 的籃子裡，一手一顆拿出來，一顆一顆按上去 */
    P.btn.forEach((o,i)=>{ const list=i?[[0,0,L.inB('a',.014,.012,.048)],[35.42,35.58,()=>H.palm('a',0).add(V(0,.006,0))],[37.9,38.05,()=>H.palm('a',1).add(V(-.006,.002,0))],[38.55,38.72,()=>L.btnAt(1)]]:[[0,0,L.inB('a',-.012,.014,.048)],[35.42,35.58,()=>H.palm('a',1).add(V(0,.006,0))],[37.35,37.52,()=>L.btnAt(0)]], d=i?38.55:37.35; o.position.copy(L.item(t,list)); inBk(o); o.rotation.x=t>d?-(i?.02:.36):-1.1; });
    /* 圍巾：捲好放在市長的籃子裡 → 兩手拉出來 → 繞一圈 */
    { const u=E(36.8,38.6,t), up=E(35.45,36.15,t), pz={s:1,y:0}, h0=H.palm('m',0), h1=H.palm('m',1), md=h0.clone().lerp(h1,.5), fwd=V(sin(H.pos('m').yaw),0,cos(H.pos('m').yaw)), ny=HY-RT*.735, R=.080, pts=[], NS=P.NS; P.scarf.visible=bk>.01; P.fr.forEach(g=>g.visible=false);
      if(bk>.01){ const coil=q=>{ const a=q*5*PI, rr=.034-.017*q; return [V(BK.m[0]+.004+rr*sin(a),NM*.6+(.046+.014*q)*bk,BK.m[1]-.004+rr*cos(a)),V(0,1,0)]; }, loop=q=>{ if(q<.70){ const a=-.55+q/.70*2*PI; return [V(N[0]+R*sin(a),ny+.005*cos(a*2),N[1]+R*cos(a)),V(sin(a),0,cos(a))]; } const v=(q-.70)/.30, a=-.55, r=R+.030*Math.min(1,v*2.2)+.012*v; return [V(N[0]+R*sin(a)-.010*v,ny+.005-.108*v,N[1]+r*cos(a)+.016*Math.sin(PI*Math.min(1,v))),V(sin(a)*.4,.18,cos(a))]; };
      for(let i=0;i<=NS;i++){ const q=i/NS, A=loop(q), hp=h1.clone().lerp(h0,q).add(V(0,-.070*sin(PI*q)+.004+pz.y*.6,0)).addScaledVector(fwd,.014), w=E(q*.45,.55+q*.45,u), C0=coil(q), p=C0[0].lerp(hp,up), n=C0[1].lerp(fwd,up); if(n.lengthSq()<1e-4) n.set(0,1,0); pts.push([p.lerp(A[0],w),n.lerp(A[1],w).normalize()]); }
      P.setScarf(pts,(.0095+.0070*up)*min(1,bk*(t<9?1:9)),.0055+.0007*up); if(up>.9){ [[0,1],[NS,NS-1]].forEach(([a,b],i)=>{ const G=P.fr[i], p=pts[a][0], d=p.clone().sub(pts[b][0]).normalize(); G.position.copy(p); G.quaternion.setFromUnitVectors(V(0,-1,0),d); G.visible=true; }); P.fr[0].visible=u<.6; } } }
    /* 12-23 12:43 家長：靠近點臉頰看不懂，拿掉 → 裝好以後兩人直接站到最後的位置，雪人自己笑起來、臉紅紅的 */
    { const u=E(40.95,41.4,t), c=K.pop(t,41.0,999); P.mouth.forEach((o,i)=>{ o.visible=u>.01; if(i<2) o.geometry.setDrawRange(0,Math.ceil(u*24)*48); }); P.cheek.forEach(o=>{ o.visible=c.on; o.scale.copy(o.s0).multiplyScalar(c.s); }); }
    /* 最後：市長和 Avery 跳一下，人在空中時雪人就不見（雪人自己不跳） */
    const z=t<9?1:K.show(t,L), wig=.05*sin((t-43)*6.6)*E(43,43.3,t)*(1-E(44.6,45.0,t))+.03*Math.sin((t-41.1)*9)*E(41.0,41.2,t)*(1-E(41.9,42.4,t)); P.all.visible=z>.01; P.all.scale.setScalar(z+1e-4); P.all.rotation.z=wig*.6; P.all.position.set(N[0]*(1-z),.12*(1-z),N[1]*(1-z));
    P.puff.at(t-19.0,V(N[0],HY-RT*.7,N[1]),{v:.20,g:.5,life:.8}); P.fl.at(t-BYE-.0,V(N[0],.34,N[1]),{v:.42,g:.05,life:1.7,up:.22,drag:2.3,sway:.015}); }
};
const FC=()=>snow1.head(S1()), FF=()=>FC().add(snow1.faceP(0,0,0));   // FF：雪人的臉
const L1=(k,t)=>snow1.ball(S1(),k,t)||S1().V(0,.15,0);

/* ===== 2 丟雪球 ===== */
const THROW=[ // 誰丟、出手、到達、打到哪裡（舞台座標；null＝躲開，落在後面）
  {k:'a',t0:8.0,t1:8.55,hit:'m'},{k:'m',t0:14.2,t1:14.85,miss:[.80,.02,-.16]},{k:'a',t0:18.6,t1:19.25,miss:[-.82,.02,-.14]},{k:'m',t0:22.4,t1:22.95,hit:'a'},{k:'m',t0:28.2,t1:28.55,mid:1},{k:'a',t0:28.2,t1:28.55,mid:1}];
const MID=[0,.36,.02];
const packs={a:[[1.4,6.6],[15.9,17.6],[24.2,26.6]],m:[[11.4,13.0],[20.2,21.6],[24.2,26.6]]};
const holds={a:[[1.8,8.0],[16.2,18.6],[24.6,28.2]],m:[[11.7,14.2],[20.5,22.4],[24.6,28.2]]};
const bothP=(k)=>i=>{ const y=k==='m'?.33:.35, s=i?-1:1; return t=>globalThis.__xshow().show.front(k,s*(.035+.012*Math.abs(sin(t*7))),y+s*.02*sin(t*7),.17); };
const armOf=(k,i)=>{ const L=[]; for(const [n,[a,b]] of packs[k].entries()){ const t0=holds[k][n][1]; L.push([a,a+.5,bothP(k)(i)]); if(i) L.push([b,b+.5,[-.075,.40,.165]],[t0-.75,t0-.25,[-.20,.545,-.03]],[t0-.17,t0+.05,[-.07,.52,.19]],[t0+.35,t0+.9,null]); else L.push([b,b+.4,null]); } return L; };
const snow2={
  /* 雪球打到的那一刻（8.55、22.95 秒）身體馬上縮一下，不等表情 */
  hop:(k,t)=>{ const u=t-(k==='m'?8.52:22.92); return u>0&&u<.3?.022*sin(PI*u/.3):0; },
  mateCam:.72, cam:1.0,
  move:{m:[[-.50,0,.20],[8.75,9.5,-.50,0,.70],[18.05,19.15,-.50,.13,1.05],[19.6,20.8,-.50,0,.70],[29.4,30.0,-.46,.03,.55],[31.0,33.6,-.165,.05,.25],[37.4,38.2,-.175,.06,.30]],
        a:[[.50,0,-.10],[.3,.9,.50,0,-.25],[6.2,6.9,.50,0,-.80],[13.55,14.75,.50,.14,-1.15],[15.1,16.3,.50,0,-.80],[29.4,30.0,.46,.03,-.60],[31.0,33.6,.150,.05,-.25],[37.4,38.2,.160,.06,-.30]]},
  squat:{m:[[11.0,11.7,12.7,13.3],[19.9,20.5,21.4,22.0],[23.9,24.5,26.4,27.1]],a:[[.9,1.6,5.4,6.1],[15.6,16.2,17.4,18.0],[23.9,24.5,26.4,27.1]]},
  lean:{m:[[13.95,14.15,14.5,14.9,.16],[22.15,22.35,22.7,23.1,.16],[27.95,28.15,28.5,28.9,.16],[18.7,18.95,19.4,19.8,-.12],[9.9,10.2,10.5,10.8,.08],[34.9,35.3,36.3,36.8,.05]],a:[[7.75,7.95,8.3,8.7,.16],[18.35,18.55,18.9,19.3,.16],[27.95,28.15,28.5,28.9,.16],[14.25,14.5,15.0,15.4,-.12],[22.82,22.98,23.15,23.6,-.12],[9.3,9.7,10.5,10.9,.10],[34.3,34.8,36.3,36.8,.05]]},
  tilt:{m:[[18.6,18.95,19.5,19.9,-.16]],a:[[14.2,14.55,15.1,15.5,.16]]},
  face:{m:[[0,'normal'],[2.2,'smile'],[4.4,'normal'],[8.5,'normal'],[9.75,'laugh'],[10.9,'smile'],[13.9,'normal'],[14.6,'smile'],[18.9,'smile'],[20.0,'laugh'],[21.2,'smile'],[22.2,'normal'],[23.2,'laugh'],[24.6,'smile'],[25.4,'talk'],[26.4,'smile'],[28.0,'normal'],[28.75,'singOpen'],[30.0,'smile'],[34.6,'smile'],[35.6,'smile'],[37.8,'laugh'],[39.1,'smile']],
        a:[[0,'normal'],[1.2,'smile'],[3.0,'normal'],[4.6,'smile'],[7.6,'normal'],[8.9,'laugh'],[10.8,'smile'],[14.0,'normal'],[15.1,'laugh'],[16.2,'smile'],[18.3,'normal'],[19.3,'laugh'],[21,'smile'],[22.9,'normal'],[24.15,'laugh'],[24.6,'smile'],[28.0,'normal'],[28.75,'singOpen'],[30.0,'smile'],[35.8,'smile'],[36.8,'smile'],[37.8,'laugh'],[39.1,'smile']]},
  fx:{m:[[8.49,'startle',[]],[9.85,'laugh'],[14.95,'laugh'],[19.35,'laugh'],[24.25,'laugh'],[6.8,'snow',null,3],[12.9,'snow',null,3],[26.4,'star'],[28.75,'snow',null,3],[33.4,'snow',null,3],[38.0,'laugh']],a:[[9.91,'laugh'],[15.07,'laugh'],[19.47,'laugh'],[22.89,'startle',[]],[24.31,'laugh'],[6.86,'snow',null,3],[12.96,'snow',null,3],[26.46,'star'],[28.81,'snow',null,3],[33.46,'snow',null,3],[38.12,'laugh']]},
  look:{m:[[0,[-.2,.7,1.6]],[3.2,[.1,.5,1.6]],[5.6,[-.6,.8,1.5]],[8.75,'mate'],[11.6,t=>H2('m')],[12.8,'mate'],[20.4,t=>H2('m')],[21.4,'mate'],[24.4,t=>H2('m')],[25.4,'mate'],[28.6,[0,.42,.02]],[30.2,t=>H2f(t)],[33.6,'mate'],[37.9,'cam']],
        a:[[0,'mate'],[2.0,t=>H2('a')],[3.0,'mate'],[16.1,t=>H2('a')],[17.4,'mate'],[24.4,t=>H2('a')],[25.8,'mate'],[28.6,[0,.42,.02]],[30.2,t=>H2f(t)],[33.6,'mate'],[37.9,'cam']]},
  hands:{ m:[[...armOf('m',0),[30.2,30.9,[.17,.45,.16]],[32.0,32.5,null],[34.0,34.6,t=>HAND2(t)],[37.5,38.0,null]],
             [...armOf('m',1),[9.0,9.3,[.06,.44,.13]],[10.0,10.4,null]].sort((a,b)=>a[0]-b[0])],
          a:[[...armOf('a',0),[8.9,9.3,[.02,.51,.155]],[10.4,10.9,null]].sort((a,b)=>a[0]-b[0]),
             [...armOf('a',1),[30.2,30.9,[-.17,.46,.15]],[32.0,32.5,null],[34.0,34.6,t=>HAND2(t)],[37.5,38.0,null]]]},
  build(S,H,K){ const {oval,M}=K, snow=M(0xf4f8ff,.95), P={}; P.balls=THROW.map(()=>{ const o=oval(S,snow,0,0,0,.026,.025,.026); o.visible=false; return o; });
    const mk=(g,i)=>oval(g,snow,0,0,0,.007+.004*(i%3)); P.puffs=THROW.slice(0,4).map(()=>K.puff(S,14,mk)); P.boom=K.puff(S,22,mk); P.fl=K.puff(S,30,(g,i)=>K.flake(g,.035+.02*((i*.37)%1))); return P; },
  props(t,H,K,P){ THROW.forEach((f,i)=>{ const o=P.balls[i], h=holds[f.k][[0,0,1,1,2,2][i]]; const s=f.k==='m'?1:.88; o.visible=t>h[0]&&t<f.t1; if(!o.visible) return; o.scale.setScalar(.026*s*E(h[0],h[0]+1.2,t)); const two=t<packs[f.k][[0,0,1,1,2,2][i]][1]+.2;
      const pw=E(packs[f.k][[0,0,1,1,2,2][i]][1],packs[f.k][[0,0,1,1,2,2][i]][1]+.4,t), c=H.palms(f.k).lerp(H.palm(f.k,1).add(H.V(0,.020,0)),pw); if(t<f.t0){ o.position.copy(c); f.from=c.clone(); return; } const u=(t-f.t0)/(f.t1-f.t0), a=f.from||c, b=this.aim(f,H); o.position.copy(a).lerp(b,u).add(H.V(0,.10*4*u*(1-u)*(f.mid?.4:1),0)); });
    [0,1,2,3].forEach(i=>{ const f=THROW[i]; P.puffs[i].at(t-f.t1,this.aim(f,H),{v:f.hit?.34:.24,g:1.1,life:.95,up:f.hit?.05:.16}); });
    P.boom.at(t-28.55,H.V(...MID),{v:.42,g:.7,life:1.3}); P.fl.at(t-28.6,H.V(MID[0],MID[1]+.12,MID[2]),{v:1.05,g:.043,life:8.6,up:.55,drag:2.1,sway:.02,size:1}); },   // 12-22 家長：衣服上不要黏白白的東西，打到只有雪粉散開
  aim(f,H){ if(f.mid) return H.V(...MID); if(f.miss) return H.V(...f.miss); const m=f.hit==='m', A=globalThis.__xshow().PP[f.hit]; return H.S.worldToLocal(A.body.localToWorld(H.V(m?.115:-.095,m?.49:.485,.07))); }
};
const H2=k=>globalThis.__xshow().show.palms(k), H2f=t=>[0,.55-.03*(t-30),.1].reduce((v,x,i)=>v.setComponent(i,x),globalThis.__xshow().show.V());
/* 最後牽著手看雪 */
const HAND2=t=>globalThis.__xshow().show.V(-.010+.004*sin(t*2),.205,.055);

/* ===== 3 市長扮聖誕老公公 ===== */
const GIFT=t=>{ const H=globalThis.__xshow().show; return snow3.gift(H,t); };
const on=(g,k,i)=>t=>{ const H=globalThis.__xshow().show, c=g(t), q=H.pos(k), s=i?-1:1; return c.clone().add(H.V(s*.040*cos(q.yaw)-.010*sin(q.yaw),-.012,-s*.040*sin(q.yaw)-.010*cos(q.yaw))); };
const gHand=(k,i)=>on(GIFT,k,i), GIFT2=t=>{ const H=globalThis.__xshow().show; return snow3.gift2(H,t); }, g2=(k,i)=>on(GIFT2,k,i), off=(g,x,y,z)=>t=>g(t).clone().add(globalThis.__xshow().show.V(x,y,z));
const CH=44.2;   // 變回來的那一刻
const HOLD0=[.096,.322,.170], HOLD1=[-.010,.322,.180];   // Avery 抱兔子：左手托著、右手扶著
/* 12-22 家長：Avery 許願想要小兔子 → 收到小兔子 → 回送市長禮物（木星）。講話那段縮短，用想像泡泡讓人看懂在說什麼；以動作自然為主，約 47 秒。
   0～3 靈光、轉圈變身 → 3～6 亮相 → 7～10 Avery 說想要小兔子（泡泡），市長手放耳邊聽、點頭 → 10～15 蹲下翻袋子 → 15～20 走過去送禮物
   → 21～29 打開、小兔子跳出來、抱著轉圈 → 29～34 Avery 從背後拿出禮物回送 → 35～39 市長打開是木星 → 39～43 牽手輕輕跳 → 44～47 變回來，木星回到市長身邊 */
const snow3={ mateCam:.80, cam:1.0, seconds:48, rate:.86, jupBack:46.0,
  move:{m:[[-.27,.0,.55],[6.3,7.1,-.27,0,.95],[10.5,11.1,-.27,0,.35],[15.2,16.0,-.170,0,.85],[19.6,20.3,-.27,.02,1.0],[31.5,32.3,-.180,.0,.85],[34.6,35.3,-.26,.02,.55],[39.0,39.8,-.165,.02,.45],[43.1,43.9,-.25,.02,.50]],
        a:[[.27,.0,-.3],[6.5,7.2,.27,0,-.70],[15.3,16.2,.145,0,-.85],[19.6,20.3,.24,.02,-.55],[31.4,32.2,.150,0,-.80],[34.6,35.3,.23,.02,-.75],[39.0,39.8,.145,.02,-.45],[43.1,43.9,.22,.02,-.60]]},
  jump:{m:[[2.5,2.8,2.85,3.2],[CH-.32,CH-.02,CH+.03,CH+.38]]},
  squat:{m:[[2.2,2.45,2.5,2.7,.35],[10.4,11.2,14.2,15.0],[CH-.62,CH-.37,CH-.32,CH-.12,.35]]},
  lean:{m:[[7.4,7.9,9.6,10.1,.09],[10.6,11.3,13.9,14.7,.14],[16.6,17.2,18.4,19.0,.12],[39.8,40.3,42.2,42.8,.03]],a:[[17.4,17.9,18.6,19.2,.08],[32.2,32.7,33.6,34.2,.10],[39.8,40.3,42.2,42.8,.03]]},
  tilt:{m:[[7.4,7.9,9.6,10.1,.05]],a:[[23.9,24.3,25.0,25.4,.05],[25.2,25.6,26.0,26.4,-.05]]},
  hop:(k,t)=>.026*Math.abs(sin((t-40.2)*7))*E(40.2,40.6,t)*(1-E(42.1,42.5,t))+(k==='a'?.022*Math.abs(sin((t-22.5)*6.5))*E(22.6,22.8,t)*(1-E(23.4,23.7,t)):0),
  spin:(k,t)=>k==='a'?2*PI*E(26.4,28.6,t):0,
  toe:(k,t)=>k==='a'?.012*E(26.3,26.6,t)*(1-E(28.4,28.7,t)):0,
  face:{m:[[0,'normal'],[.9,'smile'],[3.4,'laugh'],[5.0,'smile'],[9.7,'talk'],[10.4,'smile'],[11.8,'normal'],[14.3,'smile'],[16.9,'talk'],[17.9,'smile'],[26.8,'laugh'],[28.2,'smile'],[30.7,'singOpen'],[31.9,'smile'],[33.6,'talk'],[34.5,'smile'],[37.0,'singOpen'],[38.1,'smile'],[38.75,'singOpen'],[39.9,'smile'],[40.4,'laugh'],[42.2,'smile'],[CH+.6,'laugh'],[46.0,'smile']],
        a:[[0,'normal'],[1.5,'smile'],[2.9,'normal'],[3.5,'singOpen'],[4.8,'smile'],[7.7,'talk'],[9.2,'smile'],[11.8,'normal'],[14.6,'smile'],[18.8,'talk'],[19.6,'smile'],[22.5,'singOpen'],[23.8,'smile'],[24.4,'calm'],[25.9,'smile'],[26.6,'laugh'],[28.6,'smile'],[32.4,'talk'],[33.3,'smile'],[37.2,'laugh'],[38.2,'smile'],[38.8,'singOpen'],[39.9,'smile'],[40.4,'laugh'],[42.2,'smile'],[CH+.6,'laugh'],[46.0,'smile']]},
  /* 同一件事兩個人同一種符號，都對準動作的那一刻 */
  fx:{m:[[1.0,'idea',[0,1]],[3.3,'star'],[9.9,'flower',null,3],[14.8,'star'],[18.8,'flower',null,3],[22.6,'exclaim',[]],[27.0,'laugh'],[34.0,'flower',null,3],[36.95,'flower',null,3],[38.75,'exclaim',[]],[40.7,'laugh'],[CH+.6,'flower',null,3]],
      a:[[3.36,'star'],[9.96,'flower',null,3],[14.9,'star'],[18.86,'flower',null,3],[22.5,'exclaim',[]],[27.06,'laugh'],[29.1,'idea',[0,1]],[34.06,'flower',null,3],[37.0,'flower',null,3],[38.8,'exclaim',[]],[40.76,'laugh'],[CH+.66,'flower',null,3]]},
  nod:{m:[[9.3,9.55,9.65,9.9,.12],[9.9,10.1,10.2,10.4,.10],[33.7,33.95,34.05,34.35,.12]],a:[[18.9,19.15,19.25,19.55,.12]]},
  look:{m:[[0,'cam'],[1.8,'mate'],[3.0,'cam'],[4.8,'mate'],[11.0,t=>SK(t)],[12.4,'mate'],[13.1,t=>SK(t)],[14.4,'mate'],[22.4,t=>BN(t)],[23.6,'mate'],[31.0,t=>GIFT2(t)],[32.2,'mate'],[33.0,t=>GIFT2(t)],[33.7,'mate'],[35.4,t=>GIFT2(t)],[36.9,t=>JP(t)],[38.6,()=>S1().props.sur.position.clone()],[40.0,'mate'],[CH-.2,'cam'],[45.0,'mate']],
        a:[[0,'mate'],[17.6,t=>GIFT(t)],[18.6,'mate'],[20.6,t=>GIFT(t)],[22.2,t=>BN(t)],[24.0,'mate'],[29.0,'cam'],[30.0,'mate'],[35.8,t=>GIFT2(t)],[36.9,t=>JP(t)],[38.6,()=>S1().props.sur.position.clone()],[40.1,'mate'],[CH+.3,'cam'],[45.2,'mate']]},
  hands:{m:[[[3.2,3.7,[.115,.33,.125]],[5.6,6.1,null],[14.9,15.5,gHand('m',0)],[17.0,17.4,off(GIFT,-.030,-.020,-.012)],[18.4,19.0,null],[32.5,33.1,g2('m',0)],[37.0,37.5,[.15,.42,.15]],[38.7,39.2,null],[39.8,40.3,t=>HUG('m',0,t)],[42.4,43.0,null]],
           [[3.2,3.9,[-.165,.445,.135]],[10.4,11.1,t=>off(SK,0,.105,.02)(t)],[11.5,12.0,t=>RUM(t)],[14.3,14.8,gHand('m',1)],[16.9,17.4,null],[26.6,27.0,[-.05,.42,.15]],[28.2,28.7,null],[32.9,33.4,g2('m',1)],[35.7,36.1,off(GIFT2,0,.045,0)],[37.0,37.5,[-.15,.42,.15]],[38.7,39.2,null],[CH+.6,CH+1.0,[-.17,.55,.10]],[46.1,46.6,null]]],
         a:[[[7.3,7.8,[.075,.42,.150]],[9.5,10.0,[.03,.43,.145]],[10.6,11.1,null],[18.5,19.1,gHand('a',0)],[21.9,22.4,[.13,.40,.15]],[23.2,23.8,HOLD0],[47.2,47.7,null]],
            [[7.3,7.8,[-.075,.42,.150]],[9.5,10.0,[-.03,.43,.145]],[10.6,11.1,null],[17.1,17.7,off(GIFT,.028,-.022,-.008)],[18.5,19.1,gHand('a',1)],[21.0,21.5,off(GIFT,0,.045,0)],[21.9,22.4,[-.13,.40,.15]],[23.2,23.8,HOLD1],[29.4,29.9,[-.135,.35,-.115]],[30.3,31.0,off(GIFT2,.030,-.020,-.006)],[33.4,33.9,null],[37.3,37.8,HOLD1],[39.2,39.6,null],[39.8,40.3,t=>HUG('a',1,t)],[42.4,43.0,null],[CH+.6,CH+1.0,[-.17,.55,.10]],[46.1,46.6,null]]]},
  /* 第一份：袋子裡 → 市長拿出來 → 遞給 Avery → 打開。第二份：Avery 從背後拿出來 → 遞給市長 → 打開 */
  gift(H,t){ return H.track([[0,0,()=>RUM(t)],[14.3,15.4,()=>H.front('m',0,.38,.175)],[16.9,17.8,()=>H.V(.004,.228,.002)],[18.3,19.3,()=>H.front('a',0,.39,.215)],[20.9,21.5,()=>H.front('a',0,.315,.235)],[23.2,24.3,()=>H.V(.36,0,.21)]],t).p; },
  gift2(H,t){ return H.track([[0,0,()=>H.front('a',-.135,.35,-.150)],[30.2,31.2,()=>H.front('a',-.150,.40,.200)],[31.9,32.7,()=>H.V(.010,.232,.03)],[33.4,34.3,()=>H.front('m',0,.39,.195)],[37.0,38.0,()=>H.V(-.30,0,.29)]],t).p; },
  build(S,H,K){ const {group,oval,cyl,box,put,M,THREE}=K, P={};
    P.sack=group(S); const prof=[[0,.0],[.050,.002],[.072,.025],[.078,.055],[.066,.092],[.036,.122],[.022,.132],[.030,.150],[.034,.156]].map(p=>new THREE.Vector2(...p)); const sm=new THREE.MeshStandardMaterial({color:0xa9783f,roughness:.95,side:THREE.DoubleSide}); put(P.sack,new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(30),28),sm); const rope=put(P.sack,new THREE.TorusGeometry(.0245,.0045,8,24),0xf0c04e,0,.132,0); rope.rotation.x=PI/2; oval(P.sack,0xc3262b,.02,.06,.071,.014,.014,.006); oval(P.sack,0xc3262b,.0,.066,.072,.012,.012,.006);
    P.strap=put(S,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.165,.43,.150],[-.150,.500,.110],[-.118,.548,.015],[-.085,.500,-.115],[-.055,.440,-.170]].map(q=>H.V(...q))),24,.0075,8),0xe9c27a);
    const present=(c1,c2,rb,bow)=>{ const g=group(S); box(g,c1,0,0,0,.066,.050,.066); box(g,rb,0,.0006,0,.013,.052,.068); box(g,rb,0,.0006,0,.068,.052,.013); const lid=group(g,0,.029,0); box(lid,c2,0,0,0,.071,.014,.071); box(lid,rb,0,.0005,0,.014,.0155,.073); box(lid,rb,0,.0005,0,.073,.0155,.014); for(const s of [-1,1]){ const b=put(lid,new THREE.TorusGeometry(.0115,.0042,8,18),bow,s*.0115,.015,0); b.rotation.set(0,0,s*.5); b.scale.y=.72; } oval(lid,bow,0,.013,0,.006); g.lid=lid; return g; };
    P.gift=present(0x2f7d5a,0x3a9169,0xf4c24f,0xe2483f); P.gift2=present(0xb79ae6,0xc9b2f0,0xfff2cf,0xf39ab2);
    P.bunny=makeLop(); S.add(P.bunny.g); P.bunny.g.rotation.order='YXZ';
    /* 想像泡泡：Avery 想要的小兔子 */
    { const c=document.createElement('canvas'); c.width=c.height=320; const g=c.getContext('2d'), E2=(x,y,a,b,f,r=0)=>{ g.fillStyle=f; g.beginPath(); g.ellipse(x,y,a,b,r,0,7); g.fill(); };
      for(const [col,k] of [['#e3cfe9',7],['#ffffff',0]]) for(const [x,y,q] of [[160,130,92],[92,142,62],[228,142,62],[118,82,56],[202,82,56],[160,196,58],[256,262,17],[282,296,9]]) E2(x,y,q+k,q*(q>20?.93:1)+k,col);
      drawLop(g,E2);
      const tx=new THREE.CanvasTexture(c); tx.colorSpace=THREE.SRGBColorSpace; P.think=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false})); P.think.center.set(.85,.05); S.add(P.think); }
    P.jup=group(S); const c=document.createElement('canvas'); c.width=256; c.height=128; const g=c.getContext('2d'); ['#f7dcb0','#e9a567','#fbe9c8','#d98a4e','#f9dfb4','#e7b27a','#fff0d2','#dd9558','#f4cf9d'].forEach((q,i)=>{ g.fillStyle=q; g.fillRect(0,i*14.3,256,15); }); g.fillStyle='#d2603c'; g.beginPath(); g.ellipse(80,82,19,10,0,0,7); g.fill(); g.fillStyle='#eb8a5e'; g.beginPath(); g.ellipse(80,82,11,5,0,0,7); g.fill(); const tx=new THREE.CanvasTexture(c); tx.colorSpace=THREE.SRGBColorSpace;
    P.ball=put(P.jup,new THREE.SphereGeometry(.036,28,20),new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:.55,roughness:.6})); const halo=new THREE.Mesh(new THREE.SphereGeometry(.049,20,14),new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:.24,depthWrite:false})); P.jup.add(halo); P.or=Array.from({length:5},(_,i)=>K.star(P.jup,[0xffe27a,0xffffff,0xffc56b][i%3],.0062));
    P.s1=starBurst(S,20); P.s2=starBurst(S,20); P.s3=starBurst(S,16); P.s4=starBurst(S,16); P.s5=starBurst(S,18);
    P.sur=group(S); { const sat=Math.random()<.5, c=document.createElement('canvas'); c.width=256; c.height=128; const g=c.getContext('2d'), L=sat?['#e9c98d','#f7e3b4','#dcb273','#f3d9a2','#fbeecb','#e0ba7c','#f3dba6','#d9ae70']:['#a9e6ea','#b9eef0','#9fdfe6','#c6f4f3','#aee8ec','#bdf0f1','#a2e1e8','#b4ebee']; L.forEach((q,i)=>{ g.fillStyle=q; g.fillRect(0,i*16,256,17); }); const tx=new THREE.CanvasTexture(c); tx.colorSpace=THREE.SRGBColorSpace;
      P.surBall=put(P.sur,new THREE.SphereGeometry(.031,28,20),new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:.50,roughness:.6})); const ringM=(col,o)=>new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.35,side:THREE.DoubleSide,transparent:o<1,opacity:o}), R=group(P.sur);
      if(sat){ put(R,new THREE.RingGeometry(.040,.052,56),ringM(0xf2d39a,1)); put(R,new THREE.RingGeometry(.0545,.062,56),ringM(0xd9ab6c,1)); R.rotation.set(-1.18,.22,0); } else { put(R,new THREE.TorusGeometry(.046,.0014,8,60),ringM(0xe8ffff,.95)); put(R,new THREE.TorusGeometry(.051,.0009,8,60),ringM(0xbdeff5,.85)); R.rotation.set(.15,1.05,.20); }
      R.traverse(o=>o.castShadow=false); P.sur.name=sat?'驚喜土星':'驚喜天王星'; P.sur.visible=false; const halo=new THREE.Mesh(new THREE.SphereGeometry(.041,18,12),new THREE.MeshBasicMaterial({color:sat?0xffe2a8:0xb6f5f8,transparent:true,opacity:.22,depthWrite:false})); P.sur.add(halo); }
    return P; },
  /* 換裝：紅外套、白毛邊、皮帶、聖誕帽、白鬍子 */
  dress(A,H,K){ const {put,oval,M,THREE}=K, {out,rigs,body}=A, kit=[], swaps=[], red=new THREE.MeshStandardMaterial({color:0xc3262b,roughness:.92,side:THREE.DoubleSide}), cream=M(0xfffaf0,.96), black=M(0x25252b,.5), gold=M(0xf2be4c,.35);
    const add=(p,geo,mat,x=0,y=0,z=0)=>{ const m=put(p,geo,mat,x,y,z); m.userData.noMerge=1; m.userData.keep=1; kit.push(m); return m; }, lathe=(p,mat,pts)=>add(p,new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(q=>new THREE.Vector2(...q))).getPoints(36),56),mat);
    lathe(body,red,[[.158,.228],[.156,.26],[.150,.32],[.147,.38],[.143,.44],[.134,.478],[.118,.505],[.095,.523],[.068,.534]]).scale.z=.86;
    const hem=add(body,new THREE.TorusGeometry(.157,.0165,12,48),cream,0,.229,0); hem.rotation.x=PI/2; hem.scale.y=.86; const col=add(body,new THREE.TorusGeometry(.070,.0165,12,36),cream,0,.527,0); col.rotation.x=PI/2; col.scale.y=.88;
    const belt=add(body,new THREE.TorusGeometry(.1515,.011,10,48),black,0,.318,0); belt.rotation.x=PI/2; belt.scale.set(1,.86,1.7); add(body,new THREE.BoxGeometry(.046,.040,.010),gold,0,.318,.139); add(body,new THREE.BoxGeometry(.026,.021,.012),black,0,.318,.140);
    const fr=add(body,new THREE.CapsuleGeometry(.0125,.15,6,12),cream,0,.420,.1235); fr.rotation.x=-.07; fr.scale.z=.6;
    out.fitTorso?.(kit.filter(m=>m.parent===body));   // 12-24 新底模：胸口、肩膀收窄
    for(const r of rigs){ add(r.arm,new THREE.SphereGeometry(.0545,24,16),red); add(r.arm,new THREE.CylinderGeometry(.0525,.047,.10,24,4,true),red,0,-.048,0); swaps.push([r.forearm,r.forearm.material,red]); if(r.upper) swaps.push([r.upper,r.upper.material,red]); }
    let face=null, old=null; out.obj.traverse(o=>{ if(o.name==='Mayor baseball lips') face=o.parent; if(o.name==='聖誕麋鹿髮箍') old=o; const tag=o.material?.map?.userData?.vipTag; if(o.isMesh&&!kit.includes(o)&&tag==='print'){ const m=o.material.clone(); m.visible=false; swaps.push([o,o.material,m]); }
      if(o.isMesh&&!kit.includes(o)&&(tag==='legs'||tag==='waist')) swaps.push([o,o.material,red]); });   // 紅長褲
    /* 原本毛衣的袖口、下襬、領子收起來，才不會穿出紅外套 */
    const hide=o=>{ if(o.isMesh&&!kit.includes(o)&&o.material&&!swaps.some(q=>q[0]===o)){ const m=o.material.clone(); m.visible=false; swaps.push([o,o.material,m]); } };
    rigs.forEach(r=>r.arm.children.forEach(o=>{ if(o!==r.palm&&o!==r.forearm&&o!==r.upper) hide(o); })); body.children.forEach(o=>{ if(o.isMesh&&!kit.includes(o)&&/Lathe|Torus/.test(o.geometry?.type||'')&&!o.material?.map) hide(o); });
    A.ankles.forEach(q=>q.children.forEach(o=>{ if(o.isMesh) swaps.push([o,o.material,black]); }));
    A.knees.forEach(q=>q.traverse(o=>{ if(o.isMesh&&!kit.includes(o)&&!swaps.some(w=>w[0]===o)) swaps.push([o,o.material,black]); }));   // 靴筒也是黑的
    const b=new THREE.Group(); face.add(b); kit.push(b); const f=(x,y,z,a,c=a,d=a)=>oval(b,cream,x,y,z,a,c,d); /* 臉半徑 .23：鬍子沿著下巴貼一圈，嘴巴露出來 */
    /* 一整片圓滑的大鬍子（不是一顆一顆的球）：從兩邊耳朵下面包住下巴，中間最長，上緣讓出嘴巴 */
    { const g=new THREE.SphereGeometry(1,112,72), p=g.attributes.position; for(let i=0;i<p.count;i++){ let x=p.getX(i), y=p.getY(i), z=p.getZ(i); const a=Math.atan2(x,z), w=1+.030*sin(a*11)*max(0,-y)+.018*sin(a*19+1)*max(0,-y); let X=x*.196*w, Z=.018+z*.212*w, Y=-.118+y*(y<0?.150+.045*Math.exp(-x*x*5)*max(0,z):.090); const top=-.094+1.15*X*X-.052*Math.exp(-((X/.060)**2)); if(Y>top) Y=top-(Y-top)*.10; /* 鬍子邊緣貼著臉長出來，不會翹起來擋嘴巴 */ if(Z>0){ const L=Math.hypot(X,Y,Z), k=Math.exp(-max(0,top-Y)/.026)*Math.exp(-((X/.11)**2)), n=L+(.2315-L)*k; X*=n/L; Y*=n/L; Z*=n/L; } p.setXYZ(i,X,Y,Z); } g.computeVertexNormals(); const m=new THREE.Mesh(g,cream); m.castShadow=true; b.add(m); }
    /* 12-22 家長：鼻子下面的小鬍子不要，只留下巴的大鬍子；白袖圈也不要（會跑掉） */
    if(old){ const hat=createMayorChristmasHeadwear('santa'); face.add(hat); hat.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; }); kit.push(hat); }
    const wear=v=>{ if(wear.on===v) return; wear.on=v; kit.forEach(m=>m.visible=v); swaps.forEach(([o,a,c])=>o.material=v?c:a); if(old) old.visible=!v; }; kit.forEach(m=>m.visible=false); wear.on=false; softPeople(out.obj,THREE); swaps.forEach(q=>{ if(q[2]?.isMaterial) softPeople({traverse:f=>f({isMesh:true,material:q[2]})},THREE); }); return wear; },
  actor(k,t,A,H,K){ if(k!=='m') return; A.santa??=this.dress(A,H,K); A.santa(t>2.82&&t<CH); },
  actorEnd(k,A){ if(k==='m') A.santa?.(false); },
  props(t,H,K,P){ const PPm=globalThis.__xshow().PP.m, q=H.pos('m');
    /* 袋子：變身時出現在背後 → 放到旁邊地上 */
    const V=H.V, gone=1-E(CH-.32,CH,t);
    P.sack.visible=t>2.85&&t<CH; const back=H.S.worldToLocal(PPm.body.localToWorld(V(-.045,.235,-.185))), g=E(10.5,11.4,t); P.sack.position.copy(back).lerp(SK(t),g); P.sack.position.y+=.05*sin(PI*g); P.sack.rotation.set(0,q.yaw,.10*(1-g)); const z=E(2.85,3.1,t)*gone+1e-4; P.sack.scale.set(z*(1+.03*sin(t*9)*E(11.9,12.3,t)*(1-E(13.8,14.2,t))),z,z);
    P.strap.visible=t>3.4&&t<10.6; if(P.strap.visible){ PPm.body.updateMatrixWorld(true); const m=H.S.matrixWorld.clone().invert().multiply(PPm.body.matrixWorld); m.decompose(P.strap.position,P.strap.quaternion,P.strap.scale); }   // 揹袋子的帶子：手抓著、繞過肩膀
    const box=(b,f,t0,tl,td)=>{ b.visible=t>t0&&t<CH; b.position.copy(f(H,t)); b.position.y+=.025*E(td,td+1.1,t); b.rotation.y=.4; b.scale.setScalar(E(t0,t0+.6,t)*gone+1e-4); const o=E(tl,tl+.6,t); b.lid.position.set(-.052*o,.029+.055*sin(PI*o)-.045*E(.6,1,o),0); b.lid.rotation.z=1.9*o; };
    box(P.gift,this.gift,14.2,21.4,23.2); box(P.gift2,this.gift2,29.5,36.0,37.0); P.gift2.rotation.z=.16*sin(t*32)*E(37.9,38.05,t)*(1-E(38.45,38.6,t));
    /* 想像泡泡 */
    { const w=E(7.6,8.0,t)*(1-E(10.6,10.95,t)), p=H.front('a',-.02,.95,0); P.think.visible=w>.01; P.think.position.set(p.x-.05,.475+.006*sin(t*2.2),p.z-.02); P.think.scale.setScalar(.30*w*(1+.10*sin(PI*E(7.7,8.35,t)))+1e-4); }
    /* 小兔子：從盒子裡跳出來 → Avery 抱著（跟著她的身體） */
    { const B=P.bunny, a=globalThis.__xshow().PP.a, u=E(21.7,22.4,t); B.g.visible=t>21.7&&t<47.6; if(B.g.visible){ const p=BN(t); B.g.position.copy(p); const bq=a.body.getWorldQuaternion(new H.S.quaternion.constructor()).premultiply(H.S.quaternion.clone().invert()), e=E(23.0,23.8,t); B.g.quaternion.setFromAxisAngle(V(0,1,0),H.pos('a').yaw+.25).slerp(bq,e); B.g.scale.setScalar(.54*u*(1-E(47.0,47.5,t))+1e-4);
      const w=Math.abs(sin((t-22.5)*6.5))*E(22.4,22.7,t)*(1-E(23.4,23.8,t)), n=.5+.5*sin(t*2.3), hopE=E(40.3,40.6,t)*(1-E(42.2,42.6,t))*sin(t*14); B.ears.forEach(({e:ea,s})=>{ ea.rotation.set(.05*n+.25*hopE,0,s*(.10+.9*w+.10*n+.35*Math.abs(hopE))); }); B.head.rotation.set(-.10,0,.08*sin(t*1.7)); B.arms.forEach((o,i)=>{ const s=i?-1:1; o.rotation.z=s*(.2+1.1*E(22.3,22.6,t)*(1-E(23.6,24.0,t))); }); } }
    P.jup.visible=t>36.2&&t<46.6; P.jup.position.copy(JP(t)); P.jup.scale.setScalar(E(36.2,37.2,t)*(1+.05*sin(t*3))*(1-E(46.1,46.6,t))+1e-4); P.ball.rotation.y=t*1.1; P.ball.rotation.z=.12; /* 12-23 家長：木星之外，再隨機跑出天王星或土星當驚喜：盒子抖兩下 → 跳出來 → 和木星一起在兩人頭上繞圈 → 變回來時跳一下不見 */
      { const T1=38.55, o=P.sur, u=E(T1,T1+1.5,t), pz=K.pop(t,T1,46.2); o.visible=pz.on; if(pz.on){ const c=t*.95, A0=this.gift2(H,min(t,38.6)).add(V(0,.03,0)), home=V(.105*cos(c),.625+.022*sin(c*2),.13+.075*sin(c)); o.position.copy(A0).lerp(home,u).add(V(0,.13*sin(PI*u)+(t>46?pz.y:0),0)); o.scale.setScalar(pz.s); P.surBall.rotation.y=t*.9; } P.s5.at(t-T1,this.gift2(H,38.6).add(V(0,.04,0)),{v:.30,g:.1,life:1.2,up:.12}); }
    P.or.forEach((s,i)=>{ const a=t*2.4+i*1.2566; s.position.set(.064*cos(a),.016*sin(a*2+i),.064*sin(a)); s.rotation.y=t*3; });
    const mid=H.front('m',0,.38,.0); P.s1.at(t-2.8,mid,BODY); P.s3.at(t-21.7,this.gift(H,min(t,23)).add(V(0,.03,0)),SMALL); P.s4.at(t-36.3,this.gift2(H,min(t,37)).add(V(0,.03,0)),SMALL); P.s2.at(t-CH+.02,mid,BODY); }
};
const SK=()=>globalThis.__xshow().show.V(-.355,0,.115), RUM=t=>SK().add(globalThis.__xshow().show.V(.012*sin(t*6),.135+.010*sin(t*9),.006*cos(t*7)));
/* 小兔子的位置（腳底）：盒子裡 → 跳出來 → 抱在 Avery 胸前偏左手那邊 */
const BN=t=>{ const {show:H,PP}=globalThis.__xshow(); const out=snow3.gift(H,min(t,23.0)).add(H.V(0,.002+.016*E(21.8,22.4,t)+.010*Math.abs(sin((t-22.5)*6.5))*E(22.4,22.6,t)*(1-E(23.0,23.3,t)),0)); const e=E(23.0,23.8,t); if(e<=0) return out; const hug=H.S.worldToLocal(PP.a.body.localToWorld(H.V(.044+.030*E(29.0,29.6,t),.288,.158))); return out.lerp(hug,e); };
/* 小木星：從市長的盒子裡升起來，停在兩人中間上面；變回來時飛回市長胸前，變成他平常身邊那顆小木星 */
const JP=t=>{ const H=globalThis.__xshow().show; return H.track([[0,0,()=>snow3.gift2(H,min(t,36.9)).add(H.V(0,.02,0))],[36.3,37.3,()=>H.V(-.075,.30,.27)],[37.35,38.9,()=>{ const c=t*.95, w=E(39.2,40.2,t); return H.V(-.105*cos(c)*w,.590+.010*sin(t*2)*(1-w)+.035*w-.022*sin(c*2)*w,.13-.075*sin(c)*w); }],[44.7,45.7,()=>H.V(-.05,.36,.30)],[45.75,46.5,()=>H.front('m',0,.42,.24)]],t).p; };
const HUG=(k,i,t)=>{ const H=globalThis.__xshow().show, w=E(40.2,40.6,t)*(1-E(42.1,42.5,t)); return H.V(-.020+.014*sin((t-40.2)*7)*w,.208+H.def.hop(k,t),.0+.012*w); };

export const PLAZA={xSnowman:snow1,xSnowball:snow2,xSanta:snow3};
