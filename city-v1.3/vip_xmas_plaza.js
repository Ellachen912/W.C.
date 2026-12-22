/* 12-22 市民廣場的聖誕動作：堆小雪人、丟雪球、市長扮聖誕老公公。引擎在 vip_xmas_acts.js。m＝市長、a＝Avery，手 0＝左手、1＝右手。 */
import { createMayorChristmasHeadwear } from './vip_mayor_headwear.js?v=3';
import { makeBunny } from './vip_bunny.js?v=x1';
const PI=Math.PI, {sin,cos,min,max}=Math;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); };
const KNEE=[[.105,.300,.105],[-.105,.300,.105]];
const LITE=[[.05,.36,.165],[-.05,.36,.165]];   // 兩手在胸前捧東西

/* ===== 1 堆小雪人 ===== */
const RB=.085, RT=.064, N=[0,.16], HM=.045, NM=.022, HY=NM+RB*1.76+RT*.80;   // HM：滾雪球的小雪堆高度；NM：雪人底下的雪
const snow1={
  /* 12-22 家長：要有鏡頭意識。主鏡頭在正前方（舞台 +z）→ 雪人放在兩個人前面、臉朝鏡頭，兩個人站在雪人後面兩側，臉一直看得到，不背對鏡頭 */
  /* 兩個人的頭加起來寬 .23 → 中心距離至少 .31（和測試頁一樣），一個人靠近雪人時另一個先讓開 */
  move:{m:[[-.33,-.01,.42],[9.0,10.4,-.146,.062,.62],[12.4,13.5,-.300,.020,.55],[14.7,15.5,-.205,.100,.70],[16.9,17.8,-.310,.030,.60],[20.7,21.6,-.146,.062,.62],[24.8,25.8,-.265,.020,.55],[28.4,29.1,-.200,.070,.62],[31.9,32.8,-.225,.02,.50],[33.4,34.4,-.165,-.01,.55],[36.7,37.6,-.215,.0,.25]],
        a:[[.31,-.01,-.42],[12.4,13.6,.158,.066,-.76],[15.3,16.1,.260,.060,-.55],[16.8,17.7,.140,.205,-1.05],[18.9,19.6,.172,.100,-.75],[21.0,21.8,.285,.03,-.50],[28.4,29.1,.146,.078,-.68],[31.9,32.8,.215,.02,-.50],[33.4,34.4,.155,-.01,-.55],[36.7,37.6,.195,.0,-.25]]},
  mateCam:.80, cam:1.0,
  /* 12-22 家長：雪人在地上，要蹲下來堆，不是站著彎腰。Avery 放頭的時候稍微站高一點 */
  squat:{m:[[.2,1.2,30.9,32.0]],a:[[.4,1.4,30.9,32.0],[13.2,13.9,15.2,15.8,-.45],[17.1,17.7,18.8,19.4,-.35]]},
  lean:{m:[[4.0,4.7,8.4,9.2,.12],[10.4,11.0,12.0,12.6,.13],[15.6,16.0,16.7,17.1,.10],[21.4,22,24.4,24.9,.12]],a:[[4.2,4.9,11.0,11.8,.12],[13.6,14.2,15.2,15.8,.14],[17.8,18.2,18.8,19.3,.12],[29.0,29.4,30.4,30.9,.10]]},
  headTilt:{m:[[31.8,32.2,33.0,33.4,.12],[37.8,38.2,39.2,39.7,-.07]],a:[[31.9,32.3,33.0,33.4,-.13],[24.0,24.5,25.2,25.7,.12],[37.8,38.2,39.2,39.7,.08]]},
  nod:{m:[[15.2,15.5,15.6,15.9,.14]],a:[[25.3,25.6,25.7,26.0,.14]]},
  face:{m:[[0,'normal'],[1.6,'smile'],[3.4,'normal'],[5.6,'talk'],[6.8,'smile'],[8.6,'normal'],[12.0,'smile'],[14.9,'talk'],[16.2,'smile'],[17.4,'normal'],[18.5,'smile'],[22,'normal'],[24.2,'smile'],[26.8,'normal'],[30.4,'smile'],[32.2,'talk'],[33.4,'smile'],[35.4,'laugh'],[37.4,'smile'],[38.4,'talk'],[39.2,'smile']],
        a:[[0,'normal'],[2.0,'smile'],[3.4,'normal'],[6.9,'talk'],[8.0,'smile'],[11.4,'normal'],[15.0,'smile'],[17.4,'normal'],[18.7,'smile'],[20.2,'normal'],[21.2,'smile'],[23.0,'talk'],[24.0,'smile'],[26.8,'normal'],[30.5,'smile'],[35.4,'laugh'],[37.4,'smile']]},
  fx:{m:[[2.8,'flower',null,3],[6.9,'laugh'],[11.9,'flower',null,3],[15.0,'flower',null,3],[18.65,'flower',null,3],[24.4,'star'],[26.75,'startle',[]],[30.5,'laugh'],[35.15,'laugh'],[38.0,'flower',null,3]],a:[[2.92,'flower',null,3],[7.02,'laugh'],[12.02,'flower',null,3],[15.12,'flower',null,3],[18.77,'flower',null,3],[24.52,'star'],[26.87,'startle',[]],[30.62,'laugh'],[35.27,'laugh'],[38.12,'flower',null,3]]},
  build(S,H,K){ const {group,oval,put,cyl,THREE}=K, P={}; H.lot.getObjectByName('聖誕動作雪人')?.removeFromParent();   // 上一次堆的
    /* 雪：乾淨圓滑的圓球（細的面數），表面只有很細的雪粒，邊緣微微發亮，不會髒髒的 */
    const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); g.fillStyle='#808080'; g.fillRect(0,0,128,128); let q=7; const rnd=()=>(q=(q*16807)%2147483647)/2147483647; for(let i=0;i<1500;i++){ const v=Math.floor(112+rnd()*36); g.fillStyle=`rgb(${v},${v},${v})`; g.beginPath(); g.arc(rnd()*128,rnd()*128,.6+rnd()*1.1,0,7); g.fill(); } const bt=new THREE.CanvasTexture(c); bt.wrapS=bt.wrapT=THREE.RepeatWrapping; bt.repeat.set(3,2);
    const snow=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xdfeaf7,emissiveIntensity:.20,roughness:.92,bumpMap:bt,bumpScale:.5}), ink=new THREE.MeshStandardMaterial({color:0x1d1f27,roughness:.22}), shine=new THREE.MeshBasicMaterial({color:0xffffff}), blush=new THREE.MeshStandardMaterial({color:0xffa9ab,emissive:0xff9a9c,emissiveIntensity:.25,roughness:.9}), sph=new THREE.SphereGeometry(1,48,36);
    P.big=group(S); P.top=group(S); for(const [G,r,sq] of [[P.big,RB,.94],[P.top,RT,.96]]){ G.r=r; G.b=put(G,sph,snow); G.b.scale.set(r,r*sq,r); }
    /* 臉：兩顆大大亮亮的眼睛、腮紅、一條彎彎的笑 */
    const f=P.top.face=group(P.top), on=(ax,ay,d=0)=>{ const v=H.V(sin(ax)*cos(ay),sin(ay)*.96,cos(ax)*cos(ay)).multiplyScalar(RT+d); return v; };
    for(const s of [-1,1]){ const e=on(s*.40,.17,-.0012), o=oval(f,ink,e.x,e.y,e.z,.0086,.0108,.0050); o.rotation.set(-.17,s*.40,0,'YXZ'); const h=on(s*.40-.055,.235,.0032); oval(f,shine,h.x,h.y,h.z,.0028,.0028,.0014); const h2=on(s*.40+.05,.115,.0030); oval(f,shine,h2.x,h2.y,h2.z,.0013,.0013,.0008);
      const b=on(s*.70,-.13,-.0018), k=oval(f,blush,b.x,b.y,b.z,.0098,.0066,.0032); k.rotation.y=s*.70; }
    const mp=[-3,-2,-1,0,1,2,3].map(i=>on(i*.085,-.335+.0135*i*i,.0004)); const m=put(f,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mp),28,.0019,8),ink); for(const e of [mp[0],mp[6]]) oval(f,ink,e.x,e.y,e.z,.0019);
    P.btn=[.30,-.02].map(a=>{ const o=oval(P.big,ink,0,sin(a)*RB*.94,cos(a)*RB,.0072,.0072,.0036); o.rotation.x=-a; return o; });
    P.carrot=group(S); const cr=cyl(P.carrot,new THREE.MeshStandardMaterial({color:0xff8b2c,roughness:.6}),0,0,.017,.0017,.044,.0092); cr.rotation.x=PI/2; oval(P.carrot,new THREE.MeshStandardMaterial({color:0xff8b2c,roughness:.6}),0,0,-.005,.0092,.0092,.004); oval(P.carrot,new THREE.MeshStandardMaterial({color:0xff8b2c,roughness:.6}),0,0,.039,.0018);
    /* 樹枝手 */
    const bark=new THREE.MeshStandardMaterial({color:0x7a4d2e,roughness:.9}); P.twig=[-1,1].map(s=>{ const G=group(S), seg=(a,b,r)=>{ const d=b.clone().sub(a), o=put(G,new THREE.CylinderGeometry(r*.72,r,d.length(),10),bark); o.position.copy(a).addScaledVector(d,.5); o.quaternion.setFromUnitVectors(H.V(0,1,0),d.normalize()); }; const V=H.V; seg(V(0,0,0),V(s*.052,.026,0),.0038); seg(V(s*.052,.026,0),V(s*.076,.046,.002),.0030); seg(V(s*.052,.026,0),V(s*.080,.027,.004),.0026); return G; });
    /* 圍巾：一整條有厚度的針織布，紅底白條紋、兩端有流蘇 */
    const NS=54, NC=10, pos=new Float32Array((NS+1)*NC*3), col=new Float32Array((NS+1)*NC*3), idx=[]; const red=new THREE.Color(0xd8353a), wh=new THREE.Color(0xfff6e6); for(let i=0;i<=NS;i++) for(let j=0;j<NC;j++){ const w=(i%9)>=6?wh:red; w.toArray(col,(i*NC+j)*3); if(i<NS){ const a=i*NC+j,b=i*NC+(j+1)%NC; idx.push(a,b,a+NC,b,b+NC,a+NC); } }
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.setIndex(idx); const kn=bt.clone(); P.scarf=put(S,geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,side:THREE.DoubleSide})); P.scarf.frustumCulled=false; P.fr=[0,1].map(()=>{ const G=group(S); for(let i=-2;i<=2;i++){ const o=put(G,new THREE.CapsuleGeometry(.0017,.010,4,8),i%2?0xfff6e6:0xd8353a,i*.0042,-.006,0); } return G; });
    P.setScarf=(pts,wide,thick)=>{ /* pts：[位置, 布面往外的方向] */ for(let i=0;i<=NS;i++){ const p=pts[i][0], n=pts[i][1], a=pts[Math.max(0,i-1)][0], b=pts[Math.min(NS,i+1)][0], tg=b.clone().sub(a).normalize(), nn=n.clone().addScaledVector(tg,-n.dot(tg)).normalize(), side=tg.clone().cross(nn); for(let j=0;j<NC;j++){ const t=j/NC*2*PI, x=cos(t), y=sin(t), v=p.clone().addScaledVector(side,Math.sign(x)*Math.pow(Math.abs(x),.6)*wide).addScaledVector(nn,Math.sign(y)*Math.pow(Math.abs(y),.8)*thick); v.toArray(pos,(i*NC+j)*3); } } geo.attributes.position.needsUpdate=true; geo.computeVertexNormals(); };
    P.NS=NS;
    P.heap=[['m',.080],['a',.066]].map(([k,r])=>{ const s0=snow1.move[k][0], d=k==='m'?.15:.115, G=group(S,s0[0]+sin(s0[2])*d,0,s0[1]+cos(s0[2])*d), o=put(G,sph,snow); o.scale.set(r,HM,r*.92); return G; }); P.base=put(S,sph,snow,N[0],0,N[1]); P.base.scale.set(.118,NM,.108);
    P.puff=K.puff(S,12,(G,i)=>oval(G,snow,0,0,0,.005+.002*(i%3))); P.puff2=K.puff(S,10,(G,i)=>oval(G,snow,0,0,0,.005)); return P; },
  /* 做完：雪人留在廣場上，不會忽然不見（下次再堆才換新的） */
  end(H,K){ const P=H.props; if(H.t<24.5) return; const g=new K.THREE.Group(); g.name='聖誕動作雪人'; H.S.parent.add(g); g.position.copy(H.S.position); g.rotation.copy(H.S.rotation); g.updateMatrixWorld(true); for(const o of [P.big,P.top,P.carrot,P.scarf,P.fr[1],...P.twig,P.base]) g.add(o); H.lot.attach(g); g.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; o.userData.noRay=true; }); },
  /* 雪球在哪裡（舞台座標） */
  ball(H,k,t){ const m=k==='m', L=H.def, r=L.rad(k,t), V3=(x,y,z)=>H.V(x,y,z), s0=L.move[k][0], g=[s0[0]+sin(s0[2])*(m?.15:.115),s0[1]+cos(s0[2])*(m?.15:.115)], roll=.022*sin((t-3.1)*2.6+(m?0:1))*E(4.8,5.3,t)*(1-E(m?7.7:10.4,m?8.2:10.9,t));
    const hand=()=>H.palms(k), low=()=>V3(g[0]+sin(s0[2])*roll,HM+r*.9,g[1]+cos(s0[2])*roll), carry=()=>H.front(k,0,m?.34:.36,m?.258:.250);
    if(m) return H.track([[0,0,hand],[4.1,4.8,low],[8.5,9.4,carry],[10.7,11.9,()=>V3(N[0],NM+RB*.88,N[1])]],t).p;
    return H.track([[0,0,hand],[4.1,4.8,low],[11.1,12.1,carry],[13.3,14.1,()=>V3(N[0]+.022,HY+.034,N[1]+.012),.05],[14.2,14.9,()=>V3(N[0],HY,N[1])]],t).p; },
  rad:(k,t)=>k==='m'?.022+.036*E(.8,4.0,t)+(RB-.058)*E(4.8,8.0,t):.018+.028*E(1.0,4.1,t)+(RT-.046)*E(4.8,10.4,t),
  get hands(){ if(this._h) return this._h; const L=this, H=()=>globalThis.__xshow().show;
    const on=(k,i,dn=.35)=>t=>{ const h=H(), c=L.ball(h,k,t), r=L.rad(k,t), q=h.pos(k), s=i?-1:1, b=E(4.1,4.8,t)*(1-E(k==='m'?8.5:11.1,k==='m'?9.4:12.1,t)); const side=.86*r, back=r*(.42-.12*b), up=r*(.05+dn*b); return c.clone().add(h.V(s*side*cos(q.yaw)-back*sin(q.yaw),up,-s*side*sin(q.yaw)-back*cos(q.yaw))); };
    const pack=(s,k)=>t=>{ const h=H(), r=L.rad(k,t); return h.front(k,s*(r*.8+.012*Math.abs(sin(t*7)))/(k==='m'?.56:.448),(k==='m'?.31:.33)+s*.012*sin(t*7),k==='m'?.17:.16); };
    /* 雪人頭上的一點（跟著頭歪） */
    const top=(x,y,z)=>t=>{ const h=H(); return L.head(h,t).add(h.V(x,y,z)); }, arm=(s,k)=>t=>{ const h=H(), p=L.twigAt(h,s); return h.track([[0,0,()=>h.front(k,s<0?-.10:.10,k==='m'?.36:.40,.17)],[s<0?15.7:20.0,s<0?16.5:20.7,()=>p.add(h.V(s*.060,.030,0))]],t).p; };
    return this._h={
      m:[0,1].map(i=>[[.4,1.2,pack(i?-1:1,'m')],[4.0,4.2,on('m',i)],[12.0,12.7,null],
        ...(i?[[14.7,15.2,[-.06,.30,.12]],[15.5,15.8,arm(-1,'m')],[16.8,17.4,null]]:[]),
        [21.0,21.6,t=>L.scarfEnd(H(),t,i)],[24.4,25.2,null],...(i?[]:[[28.9,29.4,()=>H().V(N[0]-RB*.92,NM+RB*1.15,N[1]-.02)],[30.4,31.0,null]]),
        ...(i?[]:[[33.9,34.6,[.12,.50,.13]],[34.95,35.2,()=>H().V(-.004,.250,.000)],[35.6,36.1,null]]),
        ...(i?[[37.8,38.2,[-.17,.55,.10]],[39.3,39.7,null]]:[])].sort((a,b)=>a[0]-b[0])),
      a:[0,1].map(i=>[[.6,1.4,pack(i?-1:1,'a')],[4.0,4.2,on('a',i)],[15.0,15.4,null],
        ...(i?[]:[[16.2,16.7,[.115,.30,.06]],[16.9,17.4,[.05,.42,.165]],[17.9,18.5,()=>H().V(.012,HY,N[1]+RT+.030)],[18.9,19.3,null]]),
        ...(i?[]:[[19.4,19.6,[.115,.30,.06]],[19.8,20.1,arm(1,'a')],[21.2,21.7,null]]),
        [28.9,29.4,top(i?.020:.052,-.006,i?-.050:.012)],[30.4,31.0,null],
        ...(i?[[33.9,34.6,[-.11,.54,.12]],[34.95,35.2,()=>H().V(.004,.250,.000)],[35.6,36.1,null]]:[[37.8,38.2,[.17,.56,.10]],[39.3,39.7,null]])].sort((a,b)=>a[0]-b[0]))}; },
  /* 雪人的頭：26 秒慢慢歪掉，29.4 秒扶正 */
  wob:t=>E(26.0,27.0,t)*(1-E(29.4,30.2,t)),
  head(H,t){ const w=this.wob(t); return H.V(N[0]+.026*w,HY-.006*w,N[1]+.004*w); },
  twigAt:(H,s)=>H.V(N[0]+s*RB*.90,NM+RB*1.12,N[1]+.012),
  /* 圍巾的路：先拉在兩手中間，再從後面繞到前面，一端垂在胸前 */
  scarfEnd(H,t,i){ const u=E(22.2,24.0,t), hold=H.front('m',i?-.10:.10,.40,.17), wrap=H.V(N[0]+(i?-.066:-.040),HY-RT*.80,N[1]+(i?.030:-.050)); return hold.lerp(wrap,u); },
  look:{m:[[0,'mate'],[1.2,t=>L1('m',t)],[3.0,'mate'],[4.2,t=>L1('m',t)],[5.6,'mate'],[7.0,t=>L1('m',t)],[7.8,'mate'],[10.8,t=>L1('m',t)],[12.4,'mate'],[14.2,t=>L1('a',t)],[15.0,'mate'],[17.2,t=>L1('a',t)],[18.4,'mate'],[22.4,t=>L1('a',t)],[24.0,'mate'],[26.7,t=>L1('a',t)],[27.4,'mate'],[29.0,t=>L1('a',t)],[30.4,'mate'],[37.6,'cam'],[38.6,'mate']],
        a:[[0,'mate'],[1.5,t=>L1('a',t)],[3.2,'mate'],[4.4,t=>L1('a',t)],[5.8,'mate'],[8.2,t=>L1('a',t)],[9.2,'mate'],[13.6,t=>L1('a',t)],[15.0,'mate'],[17.8,t=>L1('a',t)],[18.8,'mate'],[20.4,t=>L1('a',t)],[21.2,'mate'],[26.6,t=>L1('a',t)],[27.6,'mate'],[29.0,t=>L1('a',t)],[30.4,'mate'],[37.6,'cam'],[38.6,'mate']]},
  props(t,H,K,P){ const L=this, V=H.V; for(const k of ['m','a']){ const g=k==='m'?P.big:P.top, r=L.rad(k,t), c=k==='a'&&t>15?L.head(H,t):L.ball(H,k,t); if(!c) continue; g.position.copy(c); g.scale.setScalar(r/g.r); g.b.rotation.x=(t>4.8&&t<(k==='m'?8.2:10.9))?(t-4.8)*1.7:0; }
    P.heap.forEach((g,i)=>g.scale.setScalar(E(0,.6,t)*(1-(i?E(10.6,11.8,t):E(8.2,9.2,t)))+1e-4)); const z=E(9.4,10.6,t); P.base.scale.set(.118*z+1e-4,NM*z+1e-4,.108*z+1e-4);
    P.top.rotation.z=-.36*L.wob(t); const f=E(15.0,15.8,t); P.top.face.visible=f>.01; P.top.face.scale.set(1,1,1).multiplyScalar(f<1?.9+.1*f:1); P.btn.forEach(o=>{ o.visible=t>15.3; });
    const c=L.head(H,t), nose=c.clone().add(V(0,.002,RT*.965)); P.carrot.visible=t>16.75; if(P.carrot.visible){ const u=E(18.2,18.55,t), h=H.palm('a',0).add(V(0,.010,0)); P.carrot.position.copy(h).lerp(nose,u); P.carrot.rotation.set(0,(1-E(17.6,18.2,t))*-.9,0); P.carrot.scale.setScalar(E(16.75,17.0,t)+1e-4); }
    [-1,1].forEach((s,i)=>{ const g=P.twig[i], k=i?'a':'m', t0=i?19.7:15.3, d=i?20.75:16.55, at=L.twigAt(H,s); g.visible=t>t0; if(!g.visible) return; const u=E(d-.35,d,t); g.position.copy(H.palm(k,i?0:1).add(V(-s*.045,-.022,0))).lerp(at,u); g.scale.setScalar(E(t0,t0+.25,t)+1e-4); g.rotation.z=s*.12*Math.sin((t-d)*9)*Math.exp(-max(0,t-d)*3)*(t>d?1:0); });
    /* 圍巾 */
    P.scarf.visible=t>21.25; P.fr.forEach(g=>g.visible=P.scarf.visible); if(P.scarf.visible){ const u=E(22.2,24.2,t), g=E(21.25,21.7,t), h0=H.palm('m',0), h1=H.palm('m',1), fwd=V(sin(H.pos('m').yaw),0,cos(H.pos('m').yaw)), wb=L.wob(t), ny=NM+RB*1.74, pts=[], NS=P.NS;
      const loop=q=>{ if(q<.70){ const a=-.55+q/.70*2*PI, r=.0555; return [V(N[0]+r*sin(a)+.004*wb,ny+.004*cos(a*2),N[1]+r*cos(a)),V(sin(a),0,cos(a))]; } const v=(q-.70)/.30, a=-.55, r=.0555+.012*Math.min(1,v*3); return [V(N[0]+r*sin(a)-.006*v,ny+.004-.074*v,N[1]+r*cos(a)+.020*sin(PI*Math.min(1,v*1.0))+.012*v),V(sin(a)*.6,.12,cos(a))]; };
      for(let i=0;i<=NS;i++){ const q=i/NS, A=loop(q), hp=h1.clone().lerp(h0,q).add(V(0,-.050*sin(PI*q)*1.0+.004,0)).addScaledVector(fwd,.012), w=E(q*.45,.55+q*.45,u); pts.push([hp.lerp(A[0],w),fwd.clone().lerp(A[1],w).normalize()]); }
      P.setScarf(pts,.0125*g,.0052*g); [[0,1],[NS,NS-1]].forEach(([a,b],i)=>{ const G=P.fr[i], p=pts[a][0], d=p.clone().sub(pts[b][0]).normalize(); G.position.copy(p); G.quaternion.setFromUnitVectors(V(0,-1,0),d); G.scale.setScalar(g+1e-4); }); P.fr[0].visible=u<.6; }
    P.puff.at(t-11.9,V(N[0],.01,N[1]),{v:.16,g:.3,life:.8}); P.puff2.at(t-14.9,V(N[0],.19,N[1]),{v:.14,g:.4,life:.7}); }
};
const L1=(k,t)=>{ const H=globalThis.__xshow().show; return k==='a'&&t>15?snow1.head(H,t):(snow1.ball(H,k,t)||H.V(0,.15,0)); };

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
  move:{m:[[-.50,0,.20],[8.75,9.5,-.50,0,.70],[18.3,18.95,-.50,.13,1.05],[19.7,20.3,-.50,0,.70],[29.4,30.0,-.46,.03,.55],[31.0,33.6,-.165,.05,.25],[37.4,38.2,-.175,.06,.30]],
        a:[[.50,0,-.10],[.3,.9,.50,0,-.25],[6.2,6.9,.50,0,-.80],[13.9,14.5,.50,.14,-1.15],[15.2,15.8,.50,0,-.80],[29.4,30.0,.46,.03,-.60],[31.0,33.6,.150,.05,-.25],[37.4,38.2,.160,.06,-.30]]},
  squat:{m:[[11.0,11.7,12.7,13.3],[19.9,20.5,21.4,22.0],[23.9,24.5,26.4,27.1]],a:[[.9,1.6,5.4,6.1],[15.6,16.2,17.4,18.0],[23.9,24.5,26.4,27.1]]},
  lean:{m:[[13.95,14.15,14.5,14.9,.16],[22.15,22.35,22.7,23.1,.16],[27.95,28.15,28.5,28.9,.16],[18.7,18.95,19.4,19.8,-.12],[9.9,10.2,10.5,10.8,.08],[34.9,35.3,36.3,36.8,.05]],a:[[7.75,7.95,8.3,8.7,.16],[18.35,18.55,18.9,19.3,.16],[27.95,28.15,28.5,28.9,.16],[14.25,14.5,15.0,15.4,-.12],[22.82,22.98,23.15,23.6,-.12],[9.3,9.7,10.5,10.9,.10],[34.3,34.8,36.3,36.8,.05]]},
  tilt:{m:[[18.6,18.95,19.5,19.9,-.16]],a:[[14.2,14.55,15.1,15.5,.16]]},
  face:{m:[[0,'normal'],[2.2,'smile'],[4.4,'normal'],[8.5,'singOpen'],[9.15,'laugh'],[10.4,'smile'],[11.6,'smile'],[13.9,'normal'],[14.6,'smile'],[18.9,'smile'],[20.0,'laugh'],[21.2,'smile'],[22.2,'normal'],[23.2,'laugh'],[24.6,'smile'],[25.4,'talk'],[26.4,'smile'],[28.0,'normal'],[28.75,'singOpen'],[30.0,'smile'],[34.6,'talk'],[35.6,'smile'],[37.8,'laugh'],[39.1,'smile']],
        a:[[0,'normal'],[1.2,'smile'],[3.0,'normal'],[4.6,'smile'],[7.6,'normal'],[8.9,'laugh'],[10.8,'smile'],[14.0,'normal'],[15.1,'laugh'],[16.2,'smile'],[18.3,'normal'],[19.3,'laugh'],[21,'smile'],[22.9,'singOpen'],[23.4,'laugh'],[24.6,'smile'],[28.0,'normal'],[28.75,'singOpen'],[30.0,'smile'],[35.8,'talk'],[36.8,'smile'],[37.8,'laugh'],[39.1,'smile']]},
  fx:{m:[[9.2,'laugh'],[14.95,'laugh'],[19.35,'laugh'],[23.4,'laugh'],[26.4,'star'],[28.75,'flower',null,3],[33.4,'flower',null,3],[38.0,'laugh']],a:[[9.32,'laugh'],[15.07,'laugh'],[19.47,'laugh'],[23.52,'laugh'],[26.52,'star'],[28.87,'flower',null,3],[33.52,'flower',null,3],[38.12,'laugh']]},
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
const HOLD0=[.110,.385,.155], HOLD1=[-.020,.365,.165];   // Avery 抱兔子：左手托著、右手扶著
/* 12-22 家長：Avery 許願想要小兔子 → 收到小兔子 → 回送市長禮物（木星）。講話那段縮短，用想像泡泡讓人看懂在說什麼；以動作自然為主，約 47 秒。
   0～3 靈光、轉圈變身 → 3～6 亮相 → 7～10 Avery 說想要小兔子（泡泡），市長手放耳邊聽、點頭 → 10～15 蹲下翻袋子 → 15～20 走過去送禮物
   → 21～29 打開、小兔子跳出來、抱著轉圈 → 29～34 Avery 從背後拿出禮物回送 → 35～39 市長打開是木星 → 39～43 牽手輕輕跳 → 44～47 變回來，木星回到市長身邊 */
const snow3={ mateCam:.80, cam:1.0, seconds:47, jupBack:45.0,
  move:{m:[[-.27,.0,.55],[6.3,7.1,-.27,0,.95],[10.5,11.1,-.27,0,.35],[15.2,16.0,-.170,0,.85],[19.6,20.3,-.27,.02,1.0],[31.5,32.3,-.180,.0,.85],[34.6,35.3,-.26,.02,.55],[39.0,39.8,-.165,.02,.45],[43.1,43.9,-.25,.02,.50]],
        a:[[.27,.0,-.3],[6.5,7.2,.27,0,-.70],[15.3,16.2,.145,0,-.85],[19.6,20.3,.24,.02,-.55],[31.4,32.2,.150,0,-.80],[34.6,35.3,.23,.02,-.75],[39.0,39.8,.145,.02,-.45],[43.1,43.9,.22,.02,-.60]]},
  jump:{m:[[2.5,2.8,2.85,3.2],[CH-.32,CH-.02,CH+.03,CH+.38]]},
  squat:{m:[[2.2,2.45,2.5,2.7,.35],[10.4,11.2,14.2,15.0],[CH-.62,CH-.37,CH-.32,CH-.12,.35]]},
  lean:{m:[[7.4,7.9,9.6,10.1,.09],[10.6,11.3,13.9,14.7,.14],[16.6,17.2,18.4,19.0,.12],[39.8,40.3,42.2,42.8,.03]],a:[[17.4,17.9,18.6,19.2,.08],[32.2,32.7,33.6,34.2,.10],[39.8,40.3,42.2,42.8,.03]]},
  tilt:{m:[[7.4,7.9,9.6,10.1,.05]],a:[[23.9,24.3,25.0,25.4,.05],[25.2,25.6,26.0,26.4,-.05]]},
  hop:(k,t)=>.026*Math.abs(sin((t-40.2)*7))*E(40.2,40.6,t)*(1-E(42.1,42.5,t))+(k==='a'?.022*Math.abs(sin((t-22.5)*6.5))*E(22.6,22.8,t)*(1-E(23.4,23.7,t)):0),
  spin:(k,t)=>k==='a'?2*PI*E(26.4,28.6,t):0,
  toe:(k,t)=>k==='a'?.012*E(26.3,26.6,t)*(1-E(28.4,28.7,t)):0,
  face:{m:[[0,'normal'],[.9,'smile'],[3.4,'laugh'],[5.0,'smile'],[9.7,'talk'],[10.4,'smile'],[11.8,'normal'],[14.3,'smile'],[16.9,'talk'],[17.9,'smile'],[26.8,'laugh'],[28.2,'smile'],[30.7,'singOpen'],[31.9,'smile'],[33.6,'talk'],[34.5,'smile'],[37.0,'singOpen'],[38.4,'smile'],[40.4,'laugh'],[42.2,'smile'],[CH+.6,'laugh'],[46.0,'smile']],
        a:[[0,'normal'],[1.5,'smile'],[2.9,'normal'],[3.5,'singOpen'],[4.8,'smile'],[7.7,'talk'],[9.2,'smile'],[11.8,'normal'],[14.6,'smile'],[18.8,'talk'],[19.6,'smile'],[22.5,'singOpen'],[23.8,'smile'],[24.4,'calm'],[25.9,'smile'],[26.6,'laugh'],[28.6,'smile'],[32.4,'talk'],[33.3,'smile'],[37.2,'laugh'],[38.6,'smile'],[40.4,'laugh'],[42.2,'smile'],[CH+.6,'laugh'],[46.0,'smile']]},
  /* 同一件事兩個人同一種符號，都對準動作的那一刻 */
  fx:{m:[[1.0,'idea',[0,1]],[3.3,'star'],[9.9,'flower',null,3],[14.8,'star'],[18.8,'flower',null,3],[22.6,'exclaim',[]],[27.0,'laugh'],[34.0,'flower',null,3],[37.0,'exclaim',[]],[40.7,'laugh'],[CH+.6,'flower',null,3]],
      a:[[3.36,'star'],[9.96,'flower',null,3],[14.9,'star'],[18.86,'flower',null,3],[22.5,'exclaim',[]],[27.06,'laugh'],[29.1,'idea',[0,1]],[34.06,'flower',null,3],[37.1,'exclaim',[]],[40.76,'laugh'],[CH+.66,'flower',null,3]]},
  nod:{m:[[9.3,9.55,9.65,9.9,.12],[9.9,10.1,10.2,10.4,.10],[33.7,33.95,34.05,34.35,.12]],a:[[18.9,19.15,19.25,19.55,.12]]},
  look:{m:[[0,'cam'],[1.8,'mate'],[3.0,'cam'],[4.8,'mate'],[11.0,t=>SK(t)],[12.4,'mate'],[13.1,t=>SK(t)],[14.4,'mate'],[22.4,t=>BN(t)],[23.6,'mate'],[31.0,t=>GIFT2(t)],[32.2,'mate'],[33.0,t=>GIFT2(t)],[33.7,'mate'],[35.4,t=>GIFT2(t)],[36.9,t=>JP(t)],[38.6,'mate'],[CH-.2,'cam'],[45.0,'mate']],
        a:[[0,'mate'],[17.6,t=>GIFT(t)],[18.6,'mate'],[20.6,t=>GIFT(t)],[22.2,t=>BN(t)],[24.0,'mate'],[29.0,'cam'],[30.0,'mate'],[35.8,t=>GIFT2(t)],[36.9,t=>JP(t)],[38.6,'mate'],[CH+.3,'cam'],[45.2,'mate']]},
  hands:{m:[[[3.2,3.7,[.115,.33,.125]],[5.6,6.1,null],[7.3,7.9,[.262,.560,.085]],[9.6,10.1,null],[14.9,15.5,gHand('m',0)],[17.0,17.4,off(GIFT,-.030,-.020,-.012)],[18.4,19.0,null],[32.5,33.1,g2('m',0)],[37.0,37.5,[.15,.42,.15]],[38.7,39.2,null],[39.8,40.3,t=>HUG('m',0,t)],[42.4,43.0,null]],
           [[3.2,3.9,[-.165,.445,.135]],[10.4,11.1,t=>off(SK,0,.105,.02)(t)],[11.5,12.0,t=>RUM(t)],[14.3,14.8,gHand('m',1)],[16.9,17.4,null],[26.6,27.0,[-.05,.42,.15]],[28.2,28.7,null],[32.9,33.4,g2('m',1)],[35.7,36.1,off(GIFT2,0,.045,0)],[37.0,37.5,[-.15,.42,.15]],[38.7,39.2,null],[CH+.6,CH+1.0,[-.17,.55,.10]],[46.1,46.6,null]]],
         a:[[[7.3,7.8,[.075,.42,.150]],[9.5,10.0,[.03,.43,.145]],[10.6,11.1,null],[18.5,19.1,gHand('a',0)],[21.9,22.4,[.13,.40,.15]],[23.2,23.8,HOLD0],[45.9,46.5,null]],
            [[7.3,7.8,[-.075,.42,.150]],[9.5,10.0,[-.03,.43,.145]],[10.6,11.1,null],[17.1,17.7,off(GIFT,.028,-.022,-.008)],[18.5,19.1,gHand('a',1)],[21.0,21.5,off(GIFT,0,.045,0)],[21.9,22.4,[-.13,.40,.15]],[23.2,23.8,HOLD1],[29.4,29.9,[-.135,.35,-.115]],[30.3,31.0,off(GIFT2,.030,-.020,-.006)],[33.4,33.9,null],[37.3,37.8,HOLD1],[39.2,39.6,null],[39.8,40.3,t=>HUG('a',1,t)],[42.4,43.0,null],[CH+.6,CH+1.0,[-.17,.55,.10]],[46.1,46.6,null]]]},
  /* 第一份：袋子裡 → 市長拿出來 → 遞給 Avery → 打開。第二份：Avery 從背後拿出來 → 遞給市長 → 打開 */
  gift(H,t){ return H.track([[0,0,()=>RUM(t)],[14.3,15.4,()=>H.front('m',0,.38,.175)],[16.9,17.8,()=>H.V(.004,.228,.002)],[18.3,19.3,()=>H.front('a',0,.39,.215)],[23.2,24.3,()=>H.V(.36,0,.21)]],t).p; },
  gift2(H,t){ return H.track([[0,0,()=>H.front('a',-.135,.35,-.150)],[30.2,31.2,()=>H.front('a',-.150,.40,.200)],[31.9,32.7,()=>H.V(.010,.232,.03)],[33.4,34.3,()=>H.front('m',0,.39,.195)],[37.0,38.0,()=>H.V(-.30,0,.29)]],t).p; },
  build(S,H,K){ const {group,oval,cyl,box,put,M,THREE}=K, P={};
    P.sack=group(S); const prof=[[0,.0],[.050,.002],[.072,.025],[.078,.055],[.066,.092],[.036,.122],[.022,.132],[.030,.150],[.034,.156]].map(p=>new THREE.Vector2(...p)); const sm=new THREE.MeshStandardMaterial({color:0xa9783f,roughness:.95,side:THREE.DoubleSide}); put(P.sack,new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(30),28),sm); const rope=put(P.sack,new THREE.TorusGeometry(.0245,.0045,8,24),0xf0c04e,0,.132,0); rope.rotation.x=PI/2; oval(P.sack,0xc3262b,.02,.06,.071,.014,.014,.006); oval(P.sack,0xc3262b,.0,.066,.072,.012,.012,.006);
    P.strap=put(S,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.165,.43,.150],[-.150,.500,.110],[-.118,.548,.015],[-.085,.500,-.115],[-.055,.440,-.170]].map(q=>H.V(...q))),24,.0075,8),0xe9c27a);
    const present=(c1,c2,rb,bow)=>{ const g=group(S); box(g,c1,0,0,0,.066,.050,.066); box(g,rb,0,.0006,0,.013,.052,.068); box(g,rb,0,.0006,0,.068,.052,.013); const lid=group(g,0,.029,0); box(lid,c2,0,0,0,.071,.014,.071); box(lid,rb,0,.0005,0,.014,.0155,.073); box(lid,rb,0,.0005,0,.073,.0155,.014); for(const s of [-1,1]){ const b=put(lid,new THREE.TorusGeometry(.0115,.0042,8,18),bow,s*.0115,.015,0); b.rotation.set(0,0,s*.5); b.scale.y=.72; } oval(lid,bow,0,.013,0,.006); g.lid=lid; return g; };
    P.gift=present(0x2f7d5a,0x3a9169,0xf4c24f,0xe2483f); P.gift2=present(0xb79ae6,0xc9b2f0,0xfff2cf,0xf39ab2);
    P.bunny=makeBunny(); S.add(P.bunny.g); P.bunny.g.rotation.order='YXZ';
    /* 想像泡泡：Avery 想要的小兔子 */
    { const c=document.createElement('canvas'); c.width=c.height=320; const g=c.getContext('2d'), E2=(x,y,a,b,f,r=0)=>{ g.fillStyle=f; g.beginPath(); g.ellipse(x,y,a,b,r,0,7); g.fill(); };
      for(const [col,k] of [['#e3cfe9',7],['#ffffff',0]]) for(const [x,y,q] of [[160,130,92],[92,142,62],[228,142,62],[118,82,56],[202,82,56],[160,196,58],[256,262,17],[282,296,9]]) E2(x,y,q+k,q*(q>20?.93:1)+k,col);
      for(const s of [-1,1]){ E2(160+s*24,82,15,40,'#ead9d2',s*.16); E2(160+s*24,83,12,37,'#fffaf4',s*.16); E2(160+s*24,86,6.5,27,'#f7b7c6',s*.16); }
      E2(160,150,53,46,'#ead9d2'); E2(160,150,50,43,'#fffaf4'); for(const s of [-1,1]){ E2(160+s*21,146,5.5,7,'#3a2f3c'); E2(160+s*22.5,143.5,2,2.4,'#fff'); E2(160+s*35,163,8,5,'#f9c4d0'); E2(160+s*17,206,18,11,'#b79ae6',s*.3); } E2(160,159,5.5,4,'#ef8ea6'); E2(160,206,8,8,'#a384d8'); g.strokeStyle='#8a6f78'; g.lineWidth=3; g.lineCap='round'; g.beginPath(); g.arc(153,164,7,.1,2.6); g.moveTo(174,165); g.arc(167,164,7,.5,3.0); g.stroke();
      const tx=new THREE.CanvasTexture(c); tx.colorSpace=THREE.SRGBColorSpace; P.think=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false})); P.think.center.set(.85,.05); S.add(P.think); }
    P.jup=group(S); const c=document.createElement('canvas'); c.width=256; c.height=128; const g=c.getContext('2d'); ['#f7dcb0','#e9a567','#fbe9c8','#d98a4e','#f9dfb4','#e7b27a','#fff0d2','#dd9558','#f4cf9d'].forEach((q,i)=>{ g.fillStyle=q; g.fillRect(0,i*14.3,256,15); }); g.fillStyle='#d2603c'; g.beginPath(); g.ellipse(80,82,19,10,0,0,7); g.fill(); g.fillStyle='#eb8a5e'; g.beginPath(); g.ellipse(80,82,11,5,0,0,7); g.fill(); const tx=new THREE.CanvasTexture(c); tx.colorSpace=THREE.SRGBColorSpace;
    P.ball=put(P.jup,new THREE.SphereGeometry(.036,28,20),new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:.55,roughness:.6})); const halo=new THREE.Mesh(new THREE.SphereGeometry(.049,20,14),new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:.24,depthWrite:false})); P.jup.add(halo); P.or=Array.from({length:5},(_,i)=>K.star(P.jup,[0xffe27a,0xffffff,0xffc56b][i%3],.0062));
    const st=(g,i)=>K.star(g,[0xffe27a,0xffffff,0xff9f6b,0xaee3ff][i%4],.009); P.s1=K.puff(S,20,st); P.s2=K.puff(S,20,st); P.s3=K.puff(S,16,st); P.s4=K.puff(S,16,st); return P; },
  /* 換裝：紅外套、白毛邊、皮帶、聖誕帽、白鬍子 */
  dress(A,H,K){ const {put,oval,M,THREE}=K, {out,rigs,body}=A, kit=[], swaps=[], red=new THREE.MeshStandardMaterial({color:0xc3262b,roughness:.92,side:THREE.DoubleSide}), cream=M(0xfffaf0,.96), black=M(0x25252b,.5), gold=M(0xf2be4c,.35);
    const add=(p,geo,mat,x=0,y=0,z=0)=>{ const m=put(p,geo,mat,x,y,z); m.userData.noMerge=1; m.userData.keep=1; kit.push(m); return m; }, lathe=(p,mat,pts)=>add(p,new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(q=>new THREE.Vector2(...q))).getPoints(36),56),mat);
    lathe(body,red,[[.158,.228],[.156,.26],[.150,.32],[.147,.38],[.143,.44],[.134,.478],[.118,.505],[.095,.523],[.068,.534]]).scale.z=.86;
    const hem=add(body,new THREE.TorusGeometry(.157,.0165,12,48),cream,0,.229,0); hem.rotation.x=PI/2; hem.scale.y=.86; const col=add(body,new THREE.TorusGeometry(.070,.0165,12,36),cream,0,.527,0); col.rotation.x=PI/2; col.scale.y=.88;
    const belt=add(body,new THREE.TorusGeometry(.1515,.011,10,48),black,0,.318,0); belt.rotation.x=PI/2; belt.scale.set(1,.86,1.7); add(body,new THREE.BoxGeometry(.046,.040,.010),gold,0,.318,.139); add(body,new THREE.BoxGeometry(.026,.021,.012),black,0,.318,.140);
    const fr=add(body,new THREE.CapsuleGeometry(.0125,.15,6,12),cream,0,.420,.1235); fr.rotation.x=-.07; fr.scale.z=.6;
    for(const r of rigs){ add(r.arm,new THREE.SphereGeometry(.0545,24,16),red); add(r.arm,new THREE.CylinderGeometry(.0525,.047,.10,24,4,true),red,0,-.048,0); swaps.push([r.forearm,r.forearm.material,red]); if(r.upper) swaps.push([r.upper,r.upper.material,red]); const cf=add(r.palm,new THREE.TorusGeometry(.034,.0125,10,28),cream,0,.030,0); cf.rotation.x=PI/2; }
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
    for(const s of [-1,1]){ const g=new THREE.SphereGeometry(1,32,20), p=g.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i), k=1-.45*max(0,x); p.setXYZ(i,x*.052,(p.getY(i)*.019*k)-.012*x*x,p.getZ(i)*.022*k); } g.computeVertexNormals(); const m=new THREE.Mesh(g,cream); m.position.set(s*.040,-.047,.213); m.scale.x=s; m.rotation.set(0,s*.30,s*-.16); m.material=m.material.clone(); m.material.side=THREE.DoubleSide; b.add(m); }
    if(old){ const hat=createMayorChristmasHeadwear('santa'); face.add(hat); hat.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; }); kit.push(hat); }
    const wear=v=>{ if(wear.on===v) return; wear.on=v; kit.forEach(m=>m.visible=v); swaps.forEach(([o,a,c])=>o.material=v?c:a); if(old) old.visible=!v; }; kit.forEach(m=>m.visible=false); wear.on=false; return wear; },
  actor(k,t,A,H,K){ if(k!=='m') return; A.santa??=this.dress(A,H,K); A.santa(t>2.82&&t<CH); },
  actorEnd(k,A){ if(k==='m') A.santa?.(false); },
  props(t,H,K,P){ const PPm=globalThis.__xshow().PP.m, q=H.pos('m');
    /* 袋子：變身時出現在背後 → 放到旁邊地上 */
    const V=H.V, gone=1-E(CH-.32,CH,t);
    P.sack.visible=t>2.85&&t<CH; const back=H.S.worldToLocal(PPm.body.localToWorld(V(-.045,.235,-.185))), g=E(10.5,11.4,t); P.sack.position.copy(back).lerp(SK(t),g); P.sack.position.y+=.05*sin(PI*g); P.sack.rotation.set(0,q.yaw,.10*(1-g)); const z=E(2.85,3.1,t)*gone+1e-4; P.sack.scale.set(z*(1+.03*sin(t*9)*E(11.9,12.3,t)*(1-E(13.8,14.2,t))),z,z);
    P.strap.visible=t>3.4&&t<10.6; if(P.strap.visible){ PPm.body.updateMatrixWorld(true); const m=H.S.matrixWorld.clone().invert().multiply(PPm.body.matrixWorld); m.decompose(P.strap.position,P.strap.quaternion,P.strap.scale); }   // 揹袋子的帶子：手抓著、繞過肩膀
    const box=(b,f,t0,tl,td)=>{ b.visible=t>t0&&t<CH; b.position.copy(f(H,t)); b.position.y+=.025*E(td,td+1.1,t); b.rotation.y=.4; b.scale.setScalar(E(t0,t0+.6,t)*gone+1e-4); const o=E(tl,tl+.6,t); b.lid.position.set(-.052*o,.029+.055*sin(PI*o)-.045*E(.6,1,o),0); b.lid.rotation.z=1.9*o; };
    box(P.gift,this.gift,14.2,21.4,23.2); box(P.gift2,this.gift2,29.5,36.0,37.0);
    /* 想像泡泡 */
    { const w=E(7.7,8.1,t)*(1-E(10.0,10.35,t)), p=H.front('a',-.02,.95,0); P.think.visible=w>.01; P.think.position.set(p.x-.05,.475+.006*sin(t*2.2),p.z-.02); P.think.scale.setScalar(.235*w*(1+.10*sin(PI*E(7.7,8.35,t)))+1e-4); }
    /* 小兔子：從盒子裡跳出來 → Avery 抱著（跟著她的身體） */
    { const B=P.bunny, a=globalThis.__xshow().PP.a, u=E(21.7,22.4,t); B.g.visible=t>21.7&&t<46.6; if(B.g.visible){ const p=BN(t); B.g.position.copy(p); const bq=a.body.getWorldQuaternion(new H.S.quaternion.constructor()).premultiply(H.S.quaternion.clone().invert()), e=E(23.0,23.8,t); B.g.quaternion.setFromAxisAngle(V(0,1,0),H.pos('a').yaw+.25).slerp(bq,e); B.g.scale.setScalar(.56*u*(1-E(46.1,46.6,t))+1e-4);
      const w=Math.abs(sin((t-22.5)*6.5))*E(22.4,22.7,t)*(1-E(23.4,23.8,t)), n=.5+.5*sin(t*2.3), hopE=E(40.3,40.6,t)*(1-E(42.2,42.6,t))*sin(t*14); for(const {e:ea,tip,s} of B.ears){ ea.rotation.set(.14+.10*n-.35*w+.16*hopE,0,-s*(.20+.05*n)); tip.rotation.set(.22+.14*n-.4*w+.22*hopE,0,-s*.10); } B.head.rotation.set(-.12,0,.10*sin(t*1.7)); B.arms.forEach((o,i)=>{ const s=i?-1:1; o.rotation.z=s*(.3+1.3*E(22.3,22.6,t)*(1-E(23.6,24.0,t))); }); } }
    P.jup.visible=t>36.2&&t<45.6; P.jup.position.copy(JP(t)); P.jup.scale.setScalar(E(36.2,37.2,t)*(1+.05*sin(t*3))*(1-E(45.0,45.6,t))+1e-4); P.ball.rotation.y=t*1.1; P.ball.rotation.z=.12; P.or.forEach((s,i)=>{ const a=t*2.4+i*1.2566; s.position.set(.064*cos(a),.016*sin(a*2+i),.064*sin(a)); s.rotation.y=t*3; });
    const mid=H.front('m',0,.38,.0); P.s1.at(t-2.8,mid,{v:.42,g:.35,life:1.1}); P.s3.at(t-21.7,this.gift(H,min(t,23)).add(V(0,.03,0)),{v:.24,g:.1,life:1.1,up:.1}); P.s4.at(t-36.3,this.gift2(H,min(t,37)).add(V(0,.03,0)),{v:.24,g:.1,life:1.1,up:.1}); P.s2.at(t-CH+.02,mid,{v:.42,g:.35,life:1.1}); }
};
const SK=()=>globalThis.__xshow().show.V(-.355,0,.115), RUM=t=>SK().add(globalThis.__xshow().show.V(.012*sin(t*6),.135+.010*sin(t*9),.006*cos(t*7)));
/* 小兔子的位置（腳底）：盒子裡 → 跳出來 → 抱在 Avery 胸前偏左手那邊 */
const BN=t=>{ const {show:H,PP}=globalThis.__xshow(); const out=snow3.gift(H,min(t,23.0)).add(H.V(0,.012+.050*E(21.8,22.4,t)+.018*Math.abs(sin((t-22.5)*6.5))*E(22.4,22.6,t)*(1-E(23.0,23.3,t)),0)); const e=E(23.0,23.8,t); if(e<=0) return out; const hug=H.S.worldToLocal(PP.a.body.localToWorld(H.V(.040,.352,.152))); return out.lerp(hug,e); };
/* 小木星：從市長的盒子裡升起來，停在兩人中間上面；變回來時飛回市長胸前，變成他平常身邊那顆小木星 */
const JP=t=>{ const H=globalThis.__xshow().show; return H.track([[0,0,()=>snow3.gift2(H,min(t,36.9)).add(H.V(0,.02,0))],[36.3,37.8,()=>H.V(-.045,.555+.010*sin(t*2),.05)],[44.5,45.6,()=>H.front('m',0,.42,.19)]],t).p; };
const HUG=(k,i,t)=>{ const H=globalThis.__xshow().show, w=E(40.2,40.6,t)*(1-E(42.1,42.5,t)); return H.V(-.020+.014*sin((t-40.2)*7)*w,.208+H.def.hop(k,t),.0+.012*w); };

export const PLAZA={xSnowman:snow1,xSnowball:snow2,xSanta:snow3};
