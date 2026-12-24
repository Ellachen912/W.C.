/* 12-24 元旦動作（家長 07:03 同意的分鏡；12/26～1/1，和 2027 頭帶同一天開始）：
   倒數放煙火 xCount（市民廣場，聖誕老公公前面）、升市旗 xFlag（市政廳 Lv3、4，用現有右邊的旗桿和市旗）、新年大合照 xPhoto（市政廳 Lv1～5）。
   引擎在 vip_xmas_acts.js。m＝市長、a＝Avery，手 0＝左手、1＝右手；舞台 +z 朝正門（小朋友這邊）。
   家長選的樣子：數字燈＝水晶雪球、木星煙火＝放射木星（加大紅斑）、相機＝復古木頭相機。 */
const PI=Math.PI, {sin,cos,min,max,abs,hypot}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, IN=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);
const paint=(THREE,w,h,f)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d')); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; };
/* 揮手：手舉在頭的外側，左右擺 */
const waveAt=(k,side)=>t=>HH().front(k,side*(.255+.045*sin(t*8.5)),.60+.012*cos(t*8.5),.09);

/* ===== A 倒數放煙火 ===== */
const NUM=['5','4','3','2','1','2027'], T5=[0,7.2,8.4,9.6,10.8,12.45], JUMP=12.12, DUR=.74;
/* 小煙火：[幾秒升空, x, y, z, 顏色, 大小]；升 .8 秒後打開 */
const SHOT=[[13.9,-.56,1.42,.16,[0xffb01f,0xffdf6b],.29],[15.0,.56,1.50,.16,[0xf04a62,0xffa0b4],.31],[16.2,-.64,1.70,.14,[0x2f86f0,0x8fd0ff],.31],[17.2,.62,1.34,.16,[0xf26aae,0xffc2dc],.28],[18.1,.52,1.72,.16,[0xffb01f,0xf04a62],.30]], RISE=.8, FIN={t:19.4,x:-.52,y:1.62,z:.18,R:.44};
const seen=t=>{ const H=HH(); if(t>=FIN.t-.2) return H.V(FIN.x,FIN.y,FIN.z); let s=SHOT[0]; for(const q of SHOT) if(t>=q[0]) s=q; return H.V(s[1],.25+(s[2]-.25)*E(s[0],s[0]+RISE,t),s[3]); };
const jumpY=t=>{ const u=min(1,max(0,(t-JUMP)/DUR)); return .17*4*u*(1-u); };
const count={ cam:1.2, mateCam:1.0, camF:1.1, pre:1.45, hopEnd:30.6, seconds:32.5, bow:t=>t>28.0&&t<30.2,
  move:{m:[[-.35,.02,.55],[3.2,4.0,-.35,.02,.85],[18.6,19.6,-.35,.02,-.20],[24.0,26.4,-.165,.235,1.25],[27.3,28.0,-.165,.235,.10]],
        a:[[.35,.02,-.55],[3.3,4.1,.35,.02,-.85],[24.0,26.4,.165,.235,-1.25],[27.3,28.0,.165,.235,-.10]]},
  hop:(k,t)=>jumpY(t),
  squat:{m:[7.2,8.4,9.6,10.8].map(a=>[a,a+.45,11.95,12.2,.17]),a:[7.2,8.4,9.6,10.8].map(a=>[a+.03,a+.48,11.95,12.2,.17])},
  lean:{m:[[28.0,28.7,29.3,30.0,.44]],a:[[28.0,28.7,29.3,30.0,.42]]},
  nod:{m:[6,7.2,8.4,9.6,10.8].map(a=>[a,a+.15,a+.2,a+.42,.09]),a:[6,7.2,8.4,9.6,10.8].map(a=>[a,a+.15,a+.2,a+.42,.09])},
  face:{m:[[0,'smile'],[1.0,'singOpen'],[2.2,'smile'],[6.0,'sayA'],[6.5,'smile'],[7.2,'sayB'],[7.7,'smile'],[8.4,'sayC'],[8.9,'smile'],[9.6,'sayA'],[10.1,'smile'],[10.8,'sayB'],[11.3,'smile'],[12.1,'laugh'],[14.2,'smile'],[16.0,'singOpen'],[17.4,'smile'],[21.0,'laugh'],[23.6,'smile'],[26.6,'laugh'],[27.6,'smile']],
        a:[[0,'smile'],[1.1,'singOpen'],[2.3,'smile'],[6.0,'sayA'],[6.5,'smile'],[7.2,'sayB'],[7.7,'smile'],[8.4,'sayC'],[8.9,'smile'],[9.6,'sayA'],[10.1,'smile'],[10.8,'sayB'],[11.3,'smile'],[12.1,'laugh'],[14.2,'smile'],[16.0,'singOpen'],[17.4,'smile'],[21.0,'laugh'],[23.6,'smile'],[26.6,'laugh'],[27.6,'smile']]},
  fx:{m:[[12.05,'cheer'],[16.05,'exclaim',[0,1]],[21.0,'joystar',[0,1]],[26.75,'star']],a:[[12.05,'cheer'],[16.05,'exclaim',[0,1]],[21.0,'joystar',[0,1]],[26.75,'star']]},
  look:{m:[[0,'cam'],[3.2,'mate'],[4.9,()=>HH().V(0,.27,0)],[7.0,'mate'],[13.6,seen],[23.4,'mate'],[27.4,'cam'],[28.0,null],[30.0,'cam']],
        a:[[0,'cam'],[3.3,'mate'],[4.9,()=>HH().V(0,.27,0)],[7.0,'mate'],[13.6,seen],[23.4,'mate'],[27.4,'cam'],[28.0,null],[30.0,'cam']]},
  
  hands:{m:[[[5.6,6.1,[.10,.36,.13]],[11.95,12.3,[.25,.63,.05]],[13.2,13.8,null]],
            [[.3,.8,waveAt('m',-1)],[2.9,3.4,null],[5.6,6.1,[-.10,.36,.13]],[11.95,12.3,[-.25,.63,.05]],[13.2,13.8,null],[26.15,26.75,()=>HH().V(-.012,.285,.285)],[27.2,27.7,null]]],
         a:[[[.3,.8,waveAt('a',1)],[2.9,3.4,null],[5.6,6.1,[.10,.36,.13]],[11.95,12.3,[.25,.63,.05]],[13.2,13.8,null],[26.15,26.75,()=>HH().V(.012,.285,.285)],[27.2,27.7,null]],
            [[5.6,6.1,[-.10,.36,.13]],[11.95,12.3,[-.25,.63,.05]],[13.2,13.8,null]]]},
  build(S,H,K){ const {group,oval,cyl,put,THREE,M}=K, P={};
    /* 水晶雪球：綠色底座、金邊、玻璃球；裡面是雪地、數字、飄雪 */
    const G=P.g=group(S); cyl(G,0x2f7d63,0,.034,0,.118,.068,.140); cyl(G,0x256650,0,.006,0,.146,.012); const gold=new THREE.MeshStandardMaterial({color:0xeebb45,roughness:.3,metalness:.45}); for(const [y,r] of [[.030,.134],[.066,.120]]) { const o=put(G,new THREE.TorusGeometry(r,.005,8,40),gold,0,y,0); o.rotation.x=PI/2; }
    const R=.158, cy=.215; P.cy=cy; const snow=put(G,new THREE.SphereGeometry(R*.95,32,16,0,2*PI,PI*.66,PI*.34),M(0xf8fbfd,.95),0,cy,0); snow.castShadow=false; const top=put(G,new THREE.SphereGeometry(R*.82,28,10,0,2*PI,0,PI/2),M(0xf8fbfd,.95),0,cy+R*.95*cos(PI*.66),0); top.scale.y=.13;
    P.tex=NUM.map(s=>paint(THREE,512,320,g=>{ g.font=`900 ${s.length>1?196:300}px Huninn,"PingFang TC","Arial Rounded MT Bold",Arial,sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round'; g.lineWidth=30; g.strokeStyle='#fffaf0'; g.strokeText(s,256,170); g.fillStyle='#d2303c'; g.fillText(s,256,170); }));
    P.num=new THREE.Mesh(new THREE.PlaneGeometry(.272,.170),new THREE.MeshBasicMaterial({map:P.tex[0],transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide})); P.num.position.set(0,cy+.012,.02); P.num.renderOrder=6; G.add(P.num);
    const glass=put(G,new THREE.SphereGeometry(R,40,28),new THREE.MeshStandardMaterial({color:0xc9ecf6,roughness:.08,transparent:true,opacity:.24,depthWrite:false}),0,cy,0); glass.renderOrder=4; glass.castShadow=false;
    const shine=put(G,new THREE.TorusGeometry(R*.80,.0055,6,20,.9),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75,depthWrite:false}),0,cy,.055); shine.rotation.z=1.95; shine.renderOrder=5; shine.castShadow=false;
    P.N=30; P.fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.0036,6,5),new THREE.MeshBasicMaterial({color:0xffffff}),P.N); P.fl.frustumCulled=false; G.add(P.fl); P.R=R;
    /* 煙火：每一朵是往外射的光條（一朵一個 InstancedMesh），顏色照平面圖 */
    const ray=new THREE.CapsuleGeometry(.0066,.032,3,6), edge=new THREE.CapsuleGeometry(.0108,.034,3,6), inst=(g,c,n,z)=>{ const o=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:c,toneMapped:false,transparent:true,depthWrite:false}),n); o.frustumCulled=false; o.visible=false; o.renderOrder=z; S.add(o); return o; }, fire=n=>{ const o=inst(ray,0xffffff,n,9); o.edge=inst(edge,0x5a2140,n,8); return o; }   /* edge：深色細邊，白天在淡色背景前面才看得清楚 */, h=(i,n)=>{ const x=sin(i*127.1+n*311.7)*43758.5453; return x-Math.floor(x); };
    P.shot=SHOT.map(s=>{ const n=64, o=fire(n); o.dir=[]; for(let i=0;i<n;i++){ const y=1-2*(i+.5)/n, a=i*2.39996, r=Math.sqrt(1-y*y); o.dir.push(H.V(r*cos(a),y,r*sin(a)).multiplyScalar(i%3?1:.62)); o.setColorAt(i,new THREE.Color(s[4][i%s[4].length])); } return o; });
    /* 放射木星：從中間往外射，一圈一圈換顏色；右下角一顆大紅斑 */
    const ring=[[.14,10,0xffe9b8],[.30,16,0xffcf6e],[.46,22,0xf7852f],[.62,28,0xffdf9c],[.78,32,0xea5a30],[.94,38,0xffbe55]]; P.jd=[]; for(const [r,n,c] of ring) for(let i=0;i<n;i++) P.jd.push([r,i/n*2*PI+r*3,c,0]); for(let i=0;i<26;i++){ const a=i*2.39996, q=Math.sqrt((i+.5)/26); P.jd.push([1,a,0xd8262f,1,.42+.175*q*cos(a),-.34+.115*q*sin(a)]); }
    P.jup=fire(P.jd.length); P.jd.forEach((d,i)=>P.jup.setColorAt(i,new THREE.Color(d[2])));
    P.tail=[...SHOT,[FIN.t]].map((s,i)=>Array.from({length:7},(_,n)=>{ const o=K.star(S,s[4]?.[0]||0xf58a3c,.010*(1-n/9)); o.visible=false; return o; }));
    return P; },
  props(t,H,K,P){ const {THREE}=K, z=K.show(t,this); P.g.scale.setScalar(z+1e-4); P.g.visible=z>.01;
    let n=0; for(let i=1;i<6;i++) if(t>=T5[i]) n=i; if(P.num.material.map!==P.tex[n]) P.num.material.map=P.tex[n]; const age=t-(n?T5[n]:6.0), pop=1+.26*sin(PI*min(1,max(0,age/.38))); P.num.scale.set(pop,pop,1); P.num.material.opacity=n===0&&t<6?.62+.38*E(5.6,6,t):1;
    const m=new THREE.Matrix4(), q=new THREE.Quaternion(), one=H.V(1,1,1), fast=1+2.2*IN(12.3,12.8,16,19,t); P.ft=(P.ft||0)+min(.05,max(0,t-(P.lt??t)))*fast; P.lt=t;
    for(let i=0;i<P.N;i++){ const a=i*2.4+P.ft*.5, r=P.R*.80*Math.sqrt(((i*7)%P.N)/P.N), u=((i*.37+P.ft*.13)%1+1)%1, y=P.R*(.72-1.12*u), lim=Math.sqrt(max(0,(P.R*.88)**2-y*y)), k=min(1,lim/(r+1e-6)); P.fl.setMatrixAt(i,m.compose(H.V(r*k*cos(a),P.cy+y,r*k*sin(a)),q,one)); } P.fl.instanceMatrix.needsUpdate=true;
    const up=H.V(0,1,0), put=(o,i,p,d,len,w)=>{ q.setFromUnitVectors(up,d); o.setMatrixAt(i,m.compose(p,q,H.V(w,len,w))); o.edge.setMatrixAt(i,m); }, sync=o=>{ o.edge.visible=o.visible; o.instanceMatrix.needsUpdate=o.edge.instanceMatrix.needsUpdate=true; };
    SHOT.forEach((s,j)=>{ const o=P.shot[j], a=t-s[0]-RISE, L=1.75; o.visible=a>0&&a<L; if(!o.visible){ o.edge.visible=false; return; } const r=s[5]*(1-Math.exp(-3.6*a))/(1-Math.exp(-3.6*L)), f=(1-E(L*.62,L,a)); o.dir.forEach((d,i)=>{ const p=d.clone().multiplyScalar(r).add(H.V(s[1],s[2]-.055*a*a,s[3])); put(o,i,p,d.clone().normalize(),(.5+1.1*Math.exp(-2.2*a))*f+1e-3,(.80+.20*sin(t*22+i))*f+1e-3); }); sync(o); });
    { const a=t-FIN.t-RISE, L=3.9, o=P.jup; o.visible=a>0&&a<L; if(o.visible){ const g=1-Math.exp(-3.2*a), f=1-E(L*.74,L,a), dy=-.012*a*a; P.jd.forEach((d,i)=>{ const x=d[3]?d[4]:d[0]*cos(d[1]), y=d[3]?d[5]:d[0]*sin(d[1]), dd=H.V(x,y,0).normalize(), lag=d[3]?E(.35,.8,a):1; put(o,i,H.V(FIN.x+x*FIN.R*g,FIN.y+y*FIN.R*g+dy,FIN.z+(d[3]?.03:0)),dd,((d[3]?.55:1.25)*(1+.08*sin(t*15+i)))*f*lag+1e-3,(d[3]?1.9:1.15)*f*lag+1e-3); }); sync(o); } else o.edge.visible=false; }
    [...SHOT,[FIN.t,FIN.x,FIN.y,FIN.z]].forEach((s,j)=>P.tail[j].forEach((o,n)=>{ const tt=t-n*.045, u=(tt-s[0])/RISE; o.visible=u>0&&u<1&&t<s[0]+RISE+.05; if(o.visible){ const e=1-(1-u)*(1-u); o.position.set(s[1]*(.55+.45*e),.42+(s[2]-.42)*e,s[3]-.10*(1-e)); } })); }
};

/* ===== B 升市旗 ===== 舞台原點＝右邊那支旗桿；info.h＝旗桿高。旗面是建築本來那一面（只移動高度，做完放回原位） */
function flagAct({h,r=0}){
  const Y1=h-.2, Y0=.42, YM=Y0+(Y1-Y0)*.52, AX=.095, TOP=h-.03;
  const heave=[[25.4,26.3],[26.6,27.5]];
  const FY=t=>{ let y=Y1+(Y0-Y1)*E(1.0,6.8,t)+(YM-Y0)*E(12.8,17.8,t)+(Y1-YM)*E(27.9,28.8,t); const st=IN(18.0,18.2,20.6,20.9,t); y+=.010*st*sin((t-18)*9); for(const [a,b] of heave) y+=.035*sin(PI*min(1,max(0,(t-a)/(b-a)))); y+=.020*sin(PI*min(1,max(0,(t-28.8)/.4))); return y; };
  /* 兩條繩子從旗桿頂斜斜拉到前面：市長拉左邊那條、一起拉的時候 Avery 拉右邊那條 */
  const cord=(s,y)=>{ const u=(TOP-y)/(TOP-.06); return HH().V(s*(.022+.016*u),y,.035+.085*u); };
  /* 左右手輪流往下拉；gate＝現在有沒有在拉 */
  const saw=p=>{ p=((p%1)+1)%1; return p<.62?1-E(0,.62,p):E(.62,1,p); };
  const grip=(s,i,P=1.25)=>t=>{ const pull=(t>.9&&t<6.9)||(t>12.7&&t<17.9)||(t>18.1&&t<20.7); let y; if(t>24.9){ const k=max(...heave.map(([a,b])=>sin(PI*min(1,max(0,(t-a)/(b-a))))),E(27.8,28.5,t)); y=.300-i*.050-.085*k; } else y=.225+(pull?.095*saw(t/P+i*.5):.05*(1-i)+.02); return cord(s,y); };
  /* 第 4 級右邊有樹籬：整組轉向左前方（r），市旗放低時也跟著旗桿轉過來（像風吹的），升到頂再轉回原本的方向 */
  const turn=t=>r*(E(1.2,4.6,t)-E(28.4,29.9,t)), onFlag=(x,y,z,t)=>{ const a=turn(t)-r; return HH().V(x*cos(a)+z*sin(a),y,-x*sin(a)+z*cos(a)); };
  const knot=(dx,dy,dz=.045)=>t=>onFlag(AX+dx,FY(t)-.150+dy,dz,t);
  const RB=t=>{ const H=HH(), hand=H.palms('a').add(H.V(0,.006,0)), k=E(10.0,10.7,t); return hand.lerp(onFlag(AX,FY(t)-.158,.018+fl(AX,t),t),k); };
  const fl=(x,t)=>sin(x*9-t*4)*.04*x/.55;
  const flagAtM=t=>HH().V(.08,FY(t),.36);   // 看旗子時臉留一點給鏡頭
  return { cam:1.25, mateCam:1.05, camF:1.5, leanMax:.17, pre:1.45, hopEnd:38.4, seconds:40.3, bow:t=>t>35.9&&t<38.0,
    move:{m:[[-.165,.135,1.30],[29.8,31.4,-.24,.36,.85,1],[33.6,34.4,-.24,.36,.95],[35.2,35.9,-.24,.36,.05]],
          a:[[.225,.30,-1.05],[6.6,8.0,.205,.135,-1.80,1],[12.0,13.4,.225,.30,-1.05,1],[23.4,24.9,.150,.150,-1.30,1],[29.8,31.4,.20,.36,-.85,1],[33.6,34.4,.20,.36,-.95],[35.2,35.9,.20,.36,-.05]]},
    squat:{m:[...heave.map(([a,b])=>[a,a+.35,b-.35,b,.22]),[27.6,28.2,28.9,29.5,.30]],a:[...heave.map(([a,b])=>[a,a+.35,b-.35,b,.22]),[27.6,28.2,28.9,29.5,.30]]},
    lean:{m:[[.6,1.1,6.6,7.1,.05],[12.4,12.9,20.6,21.1,.05],[24.6,25.1,28.8,29.4,.07],[35.9,36.6,37.2,37.9,.44]],a:[[8.0,8.5,11.7,12.2,.07],[24.6,25.1,28.8,29.4,.08],[35.9,36.6,37.2,37.9,.42]]},
    nod:{m:[[23.3,23.55,23.6,23.9,.12],[24.9,25.05,25.1,25.35,.10]],a:[[11.6,11.85,11.9,12.2,.11],[24.9,25.05,25.1,25.35,.10]]},
    face:{m:[[0,'smile'],[1.2,'normal'],[7.0,'smile'],[12.8,'normal'],[14.8,'smile'],[18.0,'normal'],[23.0,'smile'],[25.2,'normal'],[28.2,'smile'],[30.0,'smile'],[31.2,'laugh'],[33.0,'smile'],[34.9,'laugh'],[35.9,'normal'],[37.6,'smile']],
          a:[[0,'smile'],[8.2,'normal'],[11.4,'smile'],[18.2,'normal'],[21.2,'smile'],[25.2,'normal'],[28.2,'smile'],[31.2,'laugh'],[33.0,'smile'],[34.9,'laugh'],[35.9,'normal'],[37.6,'smile']]},
    fx:{m:[[19.0,'ask',[]],[28.95,'startle',[]],[31.3,'star'],[34.5,'cheer']],a:[[19.0,'ask',[0,1]],[21.4,'idea',[0,1]],[28.95,'startle',[]],[31.3,'star'],[34.5,'cheer']]},
    look:{m:[[0,'mate'],[.9,flagAtM],[7.0,knot(0,0)],[11.7,'mate'],[12.8,flagAtM],[20.6,'mate'],[25.2,flagAtM],[33.3,'mate'],[35.3,'cam'],[35.9,null],[37.7,'cam']],
          a:[[0,'mate'],[1.4,flagAtM],[7.4,knot(0,0)],[11.7,'mate'],[13.4,flagAtM],[21.0,'mate'],[25.2,flagAtM],[33.3,'mate'],[35.3,'cam'],[35.9,null],[37.7,'cam']]},
    gaze:(k,t)=>.55*IN(7.4,8.2,11.2,11.8,t),
    hands:{m:[0,1].map(i=>[[.4,.95,grip(-1,i)],[7.0,7.6,null],[12.1,12.7,grip(-1,i)],[20.8,21.4,null],[24.4,25.0,grip(-1,i)],[29.0,29.6,null],[31.4,31.9,clap('m',i)],[34.3,34.8,null]]),
           a:[0,1].map(i=>[[-1.0,-.6,t=>HH().front('a',(i?-1:1)*.055,.36,.17)],[8.2,8.8,knot((i?-1:1)*-.012,-.010+.012*i,.062)],[11.7,12.2,null],[24.4,25.0,grip(1,i)],[29.0,29.6,null],[31.4,31.9,clap('a',i)],[34.3,34.8,null]])},
    build(S,H,K){ const {group,put,oval,THREE}=K, P={}; let best=null, bd=.4; H.lot.updateMatrixWorld(true); H.lot.traverse(o=>{ const im=o.isMesh&&o.material?.map?.image; if(!im||im.width!==550||im.height!==340) return; const p=S.worldToLocal(o.getWorldPosition(H.V())), d=hypot(p.x,p.z); if(d<bd){ bd=d; best=o; } }); P.flag=best; if(best) P.y0=best.position.y;
      const gm=P.gm=new THREE.MeshStandardMaterial({color:0xf3b92f,roughness:.34,metalness:.30,side:THREE.DoubleSide,emissive:0x7a4a00,emissiveIntensity:.25}); const G=P.rb=group(S);
      for(const s of [-1,1]){ const o=put(G,new THREE.TorusGeometry(.021,.0085,8,20),gm,s*.024,.004,0); o.scale.set(1.15,.72,.55); o.rotation.z=s*.35; } oval(G,0xf3b92f,0,0,.002,.0115,.0115,.010).material=gm;
      P.tails=[-1,1].map(s=>{ const o=put(G,new THREE.PlaneGeometry(.026,.20,1,10),gm); o.geometry.translate(0,-.10,0); o.base=o.geometry.attributes.position.array.slice(); o.s=s; o.position.set(s*.009,-.004,.003); return o; });
      const cm=new THREE.MeshStandardMaterial({color:0x9a6b3c,roughness:.9}); P.cord=[-1,1].map(s=>{ const o=new THREE.Mesh(new THREE.CylinderGeometry(.0052,.0052,1,7),cm); S.add(o); const a=H.V(s*.022,TOP,.035), b=H.V(s*.038,.06,.120), d=b.clone().sub(a); o.position.copy(a).addScaledVector(d,.5); o.quaternion.setFromUnitVectors(H.V(0,1,0),d.clone().normalize()); o.L=d.length(); return o; }); return P; },
    props(t,H,K,P){ const z=K.show(t,this); if(P.flag){ P.flag.position.y=P.y0+(FY(t)-Y1); P.flag.rotation.y=turn(t); }
      P.cord.forEach(o=>{ o.visible=z>.02; o.scale.set(z+1e-4,o.L,z+1e-4); });
      const p=RB(t), on=E(10.0,10.7,t); P.rb.position.copy(p); P.rb.scale.setScalar(z+1e-4); P.rb.visible=z>.01; P.rb.rotation.set(0,-.35*(1-on)+(turn(t)-r)*on,0); const w=.35+.65*E(17,18,t)*(1-E(18.1,18.3,t))+.65*E(28.4,29.2,t);
      for(const o of P.tails){ const a=o.geometry.attributes.position; for(let i=0;i<a.count;i++){ const x=o.base[i*3], y=-o.base[i*3+1], u=y/.2; a.array[i*3]=x*(1-.25*u)+o.s*.028*u+w*u*(.045+.020*sin(t*4.2-u*4+o.s)); a.array[i*3+1]=-y*(1-.10*w*u); a.array[i*3+2]=w*.022*u*sin(t*5.2-u*5+o.s*1.4)+.004*u; } a.needsUpdate=true; o.geometry.computeVertexNormals(); } },
    end(H){ if(H.props.flag){ H.props.flag.position.y=H.props.y0; H.props.flag.rotation.y=0; } }
  };
}
function clap(k,i){ return t=>{ const g=abs(sin(t*8.4)); return HH().front(k,(i?-1:1)*(.012+.050*g),.385,.165); }; }

/* ===== 新年大合照 ===== 相機在前面偏左；大家背後是市政廳和聖誕樹 */
const CP=[-.375,.425], CL=hypot(.375,.425), CD=[CP[0]*-1/CL,CP[1]*-1/CL], CY=Math.atan2(CD[0],CD[1]), LENS=(H,d=.10)=>H.V(CP[0]+CD[0]*d,.330,CP[1]+CD[1]*d);
const FLASH=[9.15,23.4,31.2], BLINK=[[5.8,9.15],[16.25,23.4],[27.9,31.2]], M0=[-.545,.450], M1=[-.175,.205], MH=[-.190,0], WP=[-.440,.235], AP=[-.140,.330];
const btn=()=>HH().V(CP[0]-.042,.388,CP[1]+.030);
const PH=t=>{ const H=HH(), out=H.V(CP[0]+CD[0]*.050+.055,.255-.075*E(32.8,34.4,t),CP[1]+CD[1]*.050+.004); if(t<38.2) return out; const hold=H.palms('a').add(H.V(0,.016,0)); return out.lerp(hold,E(38.2,38.8,t)); };
const side=(s)=>t=>{ const H=HH(), p=PH(min(t,38.19)); return H.V(p.x+.030,p.y-.020+s*.016,p.z+.018*s); };
const JUP=t=>{ const H=HH(), q=H.pos('m'), home=H.V(q.x-.150,.315+.010*sin(t*2.2),q.z+.055), L=LENS(H,.150); const k=E(21.2,23.0,t)*(1-E(26.2,27.9,t)); const p=home.clone().lerp(L,k); p.y+=.060*sin(PI*k); if(k>.98) p.y+=.006*sin(t*5); return p; };
const photo={ cam:1.15, mateCam:1.0, camF:1.15, pre:1.45, hopEnd:47.0, seconds:48.9, bow:t=>t>44.6&&t<46.7, leanMax:.17,
  move:{m:[[...M0,.50],[3.1,3.9,...M0,1.95],{t0:5.95,t1:9.1,curve:[M0,WP,M1],yaw:1.45},[9.8,10.4,...M1,1.00],[11.8,12.5,...M1,-.55],{t0:12.5,t1:15.6,curve:[M1,WP,M0],yaw:1.95},{t0:16.6,t1:20.3,curve:[M0,WP,MH],yaw:.20},[42.1,42.9,...MH,.85],[43.9,44.5,...MH,.06]],
        a:[[.190,0,-.45],[3.2,4.0,.190,0,-.85],[19.0,20.0,.190,0,-.20],[34.4,38.0,...AP,-1.70],[39.1,42.7,.190,0,-.45],[43.9,44.5,.190,0,-.06]]},
  lean:{m:[[4.1,4.6,5.7,6.1,.08],[15.5,15.8,16.2,16.6,.08],[44.5,45.2,45.8,46.5,.42]],a:[[37.9,38.3,38.7,39.1,.08],[44.5,45.2,45.8,46.5,.36]]},
  nod:{m:[[4.7,4.95,5.0,5.25,.08],[43.3,43.5,43.55,43.8,.11]],a:[[43.35,43.55,43.6,43.85,.11]]},
  hop:(k,t)=>{ const u=min(1,max(0,(t-30.92)/.62)); return .095*4*u*(1-u); },
  face:{m:[[0,'smile'],[.8,'singOpen'],[2.0,'smile'],[4.0,'normal'],[6.0,'smile'],[9.2,'normal'],[11.0,'laugh'],[12.4,'smile'],[15.2,'normal'],[16.2,'smile'],[23.7,'normal'],[25.4,'smile'],[29.3,'laugh'],[34.3,'smile'],[42.6,'laugh'],[44.3,'normal'],[46.3,'smile']],
        a:[[0,'smile'],[.9,'singOpen'],[2.1,'smile'],[9.2,'normal'],[11.0,'laugh'],[12.4,'smile'],[23.7,'normal'],[25.6,'smile'],[29.3,'laugh'],[34.3,'smile'],[42.6,'laugh'],[44.3,'normal'],[46.3,'smile']]},
  fx:{m:[[9.25,'startle',[0,1]],[11.05,'laugh'],[23.8,'ask',[0,1]],[31.55,'joystar',[0,1]],[42.8,'star']],a:[[9.25,'startle',[0,1]],[11.05,'laugh'],[23.8,'ask',[0,1]],[31.55,'joystar',[0,1]],[42.8,'star']]},
  look:{m:[[0,'cam'],[3.2,'mate'],[3.9,()=>LENS(HH(),-.02)],[6.0,'mate'],[10.0,'mate'],[12.6,()=>LENS(HH(),-.02)],[16.6,'mate'],[19.9,'cam'],[21.6,JUP],[28.3,'cam'],[34.0,'mate'],[42.2,'mate'],[43.9,'cam'],[44.5,null],[46.4,'cam']],
        a:[[0,'cam'],[3.2,'mate'],[19.2,'cam'],[21.6,JUP],[28.3,'cam'],[33.4,t=>PH(t)],[39.1,'mate'],[43.9,'cam'],[44.5,null],[46.4,'cam']]},
  gaze:(k,t)=>.5*(IN(3.9,4.5,5.7,6.1,t)+IN(12.6,13.4,16.2,16.6,t)+(k==='a'?IN(36.6,37.4,38.8,39.2,t):0)),
  hands:{m:[[[29.0,29.6,[.24,.63,.05]],[32.2,32.8,null]],
            [[.3,.8,waveAt('m',-1)],[2.8,3.3,null],[4.8,5.4,btn],[5.9,6.4,null],[15.6,16.05,btn],[16.4,16.9,null],[25.2,25.7,t=>HH().front('m',-.135,.50+.040*sin(t*8),.175+.030*cos(t*8))],[27.2,27.7,null],[29.0,29.6,[-.24,.63,.05]],[32.2,32.8,null]]],
         a:[[[.3,.8,waveAt('a',1)],[2.8,3.3,null],[29.0,29.6,[.24,.63,.05]],[32.2,32.8,null],[37.6,38.2,side(1)],[38.7,39.2,[.070,.350,.165]],[47.45,47.8,null]],
            [[29.0,29.6,[-.24,.63,.05]],[32.2,32.8,null],[37.6,38.2,side(-1)],[38.7,39.2,[-.070,.350,.165]],[47.45,47.8,null]]]},
  build(S,H,K){ const {group,oval,cyl,box,put,THREE,M}=K, P={}, wood=0xa9713f, dark=0x7c4d2b, brass=new THREE.MeshStandardMaterial({color:0xe6b347,roughness:.3,metalness:.5});
    /* 復古木頭相機：木盒、伸縮皮、銅鏡頭、三支木腳架（+z＝鏡頭方向） */
    const G=P.cam=group(S,CP[0],0,CP[1]); G.rotation.y=CY; const C=group(G,0,.330,0); box(C,wood,0,0,-.028,.100,.096,.052); box(C,dark,0,.050,-.028,.108,.007,.060); box(C,dark,0,-.050,-.012,.108,.008,.110); for(const x of [-1,1]) box(C,dark,x*.0515,0,-.028,.004,.100,.056);
    for(let i=0;i<5;i++) box(C,i%2?0x6d2f2b:0x8c3c35,0,.0,.003+i*.0085,(i%2?.072:.082)-i*.002,(i%2?.070:.080)-i*.002,.0088); box(C,wood,0,0,.050,.076,.078,.010);
    const len=(r,h,z,m)=>{ const o=put(C,new THREE.CylinderGeometry(r,r,h,26),m,0,0,z); o.rotation.x=PI/2; return o; }; len(.025,.030,.068,brass); len(.020,.004,.084,new THREE.MeshStandardMaterial({color:0x24435a,roughness:.08})); len(.027,.006,.080,brass).scale.set(1,1,1);
    P.btn=cyl(C,0xd8323c,.030,.060,-.030,.0095,.014); P.lamp=put(C,new THREE.SphereGeometry(.0105,14,10),new THREE.MeshBasicMaterial({color:0x7a3a20}),-.030,.060,-.026);
    for(let i=0;i<3;i++){ const a=i/3*2*PI+PI/3, A=H.V(.018*sin(a),.278,.018*cos(a)-.012), B=H.V(.098*sin(a),.004,.098*cos(a)-.012), d=B.clone().sub(A), o=put(G,new THREE.CylinderGeometry(.0068,.0052,d.length(),8),M(wood)); o.position.copy(A).addScaledVector(d,.5); o.quaternion.setFromUnitVectors(H.V(0,-1,0),d.normalize()); } cyl(G,dark,0,.277,-.012,.026,.012);
    /* 閃光：柔柔亮一下 */
    const tx=paint(THREE,128,128,g=>{ const r=g.createRadialGradient(64,64,2,64,64,62); r.addColorStop(0,'rgba(255,252,238,1)'); r.addColorStop(.3,'rgba(255,246,214,.65)'); r.addColorStop(1,'rgba(255,240,200,0)'); g.fillStyle=r; g.fillRect(0,0,128,128); }); P.fl=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})); S.add(P.fl);
    /* 照片：市政廳、聖誕樹、市長、Avery、居民 */
    const pic=paint(THREE,512,420,g=>{ const R=(c,x,y,w,h)=>{ g.fillStyle=c; g.fillRect(x,y,w,h); }, O=(c,x,y,r,q=r)=>{ g.fillStyle=c; g.beginPath(); g.ellipse(x,y,r,q,0,0,7); g.fill(); }; R('#fffdf7',0,0,512,420); g.save(); g.beginPath(); g.rect(26,24,460,318); g.clip(); R('#a8dced',26,24,460,318); O('#8ccf74',130,300,220,120); O('#7cc268',420,310,210,120); R('#efe6d3',26,286,460,60); R('#ecdcb8',150,150,220,140); O('#3fa592',260,140,62,62); R('#ecdcb8',150,150,220,16); O('#e9b949',260,74,9); g.fillStyle='#3fa592'; g.beginPath(); g.moveTo(190,172); g.lineTo(260,138); g.lineTo(330,172); g.fill(); for(const x of [196,226,286,316]) R('#fffaf0',x,172,11,112); R('#2b7a6b',244,206,33,80);
      g.fillStyle='#2f7d4f'; for(const [y,w] of [[120,34],[160,50],[205,64]]){ g.beginPath(); g.moveTo(98,y-40); g.lineTo(98-w,y+42); g.lineTo(98+w,y+42); g.fill(); } O('#f4c242',98,76,12); for(const [x,y,c] of [[84,150,'#e0444f'],[112,170,'#f4c242'],[76,212,'#58a7e6'],[120,222,'#e0444f'],[96,192,'#fff']]) O(c,x,y,7);
      const man=(x,y,s,hair,sk,cl,arm)=>{ g.lineWidth=9*s; g.lineCap='round'; g.strokeStyle=sk; for(const d of [-1,1]){ g.beginPath(); g.moveTo(x+d*16*s,y+38*s); g.lineTo(x+d*(arm?38:26)*s,y+(arm?2:64)*s); g.stroke(); } O(cl,x,y+54*s,22*s,30*s); O(hair,x,y-3*s,29*s,29*s); O(sk,x,y+5*s,25*s,22*s); O('#3a2a2a',x-9*s,y+4*s,3*s,4.2*s); O('#3a2a2a',x+9*s,y+4*s,3*s,4.2*s); g.strokeStyle='#b5463c'; g.lineWidth=3*s; g.beginPath(); g.arc(x,y+9*s,7*s,.3,2.8); g.stroke(); };
      for(const [x,h,c] of [[150,'#6b4a34','#e79a3c'],[198,'#39302c','#58a7e6'],[368,'#8a5b35','#e0719a'],[418,'#4c4038','#7bb661']]) man(x,248,.72,h,'#f6cfae',c,1); man(258,236,1.02,'#2f2a2c','#f7cfae','#2f6b4a',1); man(318,246,.92,'#6a4030','#fbd8bd','#b79be0',1); g.restore(); g.fillStyle='#c2303a'; g.font='700 50px Huninn,"PingFang TC",Arial,sans-serif'; g.textAlign='center'; g.fillText('2027',256,398); });
    P.ph=group(S); const pm=new THREE.MeshStandardMaterial({map:pic,roughness:.7,emissive:0xffffff,emissiveMap:pic,emissiveIntensity:.18}); const face=put(P.ph,new THREE.PlaneGeometry(.186,.153),pm,0,0,.0024); face.castShadow=false; box(P.ph,0xfffdf7,0,0,0,.188,.155,.004);
    /* 市長的小木星：飄到鏡頭前面 */
    P.jup=group(S); const src=PP().m?.out?.jupiter?.jup; let mm=null; src?.traverse(o=>{ if(!mm&&o.isMesh&&o.material?.map) mm=o.material; }); P.ball=put(P.jup,new THREE.SphereGeometry(.038,28,20),mm||M(0xe0a56c,.6)); const halo=put(P.jup,new THREE.SphereGeometry(.049,20,14),new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:.22,depthWrite:false})); halo.castShadow=false; return P; },
  props(t,H,K,P){ const z=K.show(t,this); P.cam.scale.setScalar(z+1e-4); P.cam.visible=z>.01;
    P.btn.position.y=.060-.006*(IN(5.4,5.5,5.75,5.9,t)+IN(16.02,16.12,16.25,16.35,t));
    let on=0; for(const [a,b] of BLINK) if(t>a&&t<b){ const u=(t-a)/(b-a); on=sin((t-a)*2*PI*(b-t<1.2?4.5:1.8))>-.1?1:0; } P.lamp.material.color.setHex(on?0xffd23c:0x7a3a20); P.lamp.scale.setScalar(on?1.35:1);
    let f=0; for(const a of FLASH) f=max(f,IN(a,a+.06,a+.12,a+.55,t)); P.fl.visible=f>.01; P.fl.material.opacity=.72*f; P.fl.position.copy(LENS(H,.115)); P.fl.scale.setScalar(.30+.42*f);
    const s=E(32.7,34.4,t)*(1-E(this.hopEnd+.45,this.hopEnd+.85,t)), got=E(38.2,38.9,t); P.ph.visible=t>32.7&&s>.01; P.ph.position.copy(PH(t)); P.ph.scale.setScalar(.45+.55*E(32.7,34.4,t)); if(t>this.hopEnd) P.ph.scale.multiplyScalar(s+1e-4); { const q=H.pos('a'), turn=q.yaw*(1-.75*E(41.6,42.6,t)); P.ph.rotation.set(-.10-.16*got,.35*(1-got)+got*(turn),0,'YXZ'); }
    const j=E(20.2,21.1,t)*(1-E(28.2,29.0,t)); P.jup.visible=j>.01; if(P.jup.visible){ P.jup.position.copy(JUP(t)); P.jup.scale.setScalar(j+1e-4); P.ball.rotation.y=t*1.1; P.ball.rotation.z=.12; } }
};
export const NEWYEAR={xCount:count,xFlag:flagAct,xPhoto:photo};
