/* 12-22 市政廳的聖誕動作：裝飾聖誕樹（用左邊那棵真的樹）、報佳音。引擎在 vip_xmas_acts.js。
   裝飾聖誕樹的舞台原點＝樹的正中央；info＝{R 小火車軌道半徑, h 樹高}（各級不同，寫在 visits/hall.js）。樹和人之間有小火車，所以吊飾是輕輕往樹上一拋，自己掛上去。 */
import { activeFestival } from './festival.js?v=1ef';
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); };
const AM=-.35, AA=.79, AB=.21;

/* ===== 裝飾聖誕樹（12-22 家長大改）=====
   用樹上原本的聖誕球和枴杖糖（同一個模型檔）。裝飾像魔法一樣從手上慢慢飄起來、繞著亮光飛到樹上（家長 23:00：不要用手掛，會破圖）。沒有星星，結尾不聊天。
   0～5 蹲下挑裝飾、站起來給對方看 → 6～12 市長的球、Avery 的球先後飄上樹 → 13～17 再蹲下拿枴杖糖 → 17～25 兩根枴杖糖一起飄起來、互相繞一圈再掛上去
   → 26～30 蹲下一起按開關 → 30～40 燈一圈一圈亮上去，牽手看樹 */
let GL=null; const ornaments=(K,cb)=>{ GL??=import('three/addons/loaders/GLTFLoader.js').then(m=>new m.GLTFLoader().loadAsync(new URL('./models/civic/hall-christmas-tree.glb',import.meta.url).href)); GL.then(g=>cb(g.scene)).catch(e=>console.warn('聖誕吊飾',e)); };
if(activeFestival()==='xmas') setTimeout(()=>ornaments(null,()=>{}),5000);   // 12-23 自檢：手機慢的時候，走到樹旁邊吊飾還沒載好、箱子是空的 → 聖誕期間先載好
function tree({R,h,lv}){
  const AB=lv===4?.62:.21, O=lv===4?.10:AB; let hy=0;   // Lv4 正前方是花叢和石柱，改站到空的那一側；hy＝樹的地面比人站的地方高多少
  const Q=(a,r)=>[r*sin(a),r*cos(a)], tx=cos(O), tz=-sin(O), nx=sin(O), nz=cos(O), C0=lv===4?[1.10,.66]:[nx*(R+.43),nz*(R+.43)], at=(u,r)=>[C0[0]+nx*(r-R-.43)+tx*u,C0[1]+nz*(r-R-.43)+tz*u];   // at：沿著樹前面，u 往右、r 離樹中心多遠
  const rb=R+.43, b=at(0,rb-.045), r0=R+.26, mS=at(-.215,rb+.005), aS=at(.192,rb+.005), mW=at(-.235,r0), aW=at(.215,r0);
  /* 誰的、什麼、幾秒拿起來、幾秒離手、幾秒到樹上、掛在哪裡 */
  const T0=[{k:'m',c:0,t0:1.9,t1:7.0,t2:9.4,a:AB-.42,y:h*.33},{k:'a',c:0,t0:2.0,t1:8.6,t2:11.0,a:AB+.40,y:h*.30},{k:'m',c:1,t0:14.7,t1:19.0,t2:23.6,a:AB-.10,y:h*.47},{k:'a',c:1,t0:14.8,t1:19.0,t2:23.6,a:AB+.22,y:h*.40}], RING=9, ringY=i=>hy+h*(.86-.73*(RING-1-i)/(RING-1)), ringT=i=>30.2+i*.44;   // 由下往上亮
  T0.forEach(f=>f.y0=f.y);
  const SW=at(.0,rb+.058), gy=[0,0]; ornaments(null,()=>{});   // 開關
  const box=(k,i)=>()=>HH().V(b[0]+(k==='m'?-.060:.060)*tx+(i?-1:1)*.022*nx*(k==='m'?-1:1),.110+gy[0],b[1]+(k==='m'?-.060:.060)*tz+(i?-1:1)*.022*nz*(k==='m'?-1:1));
  const spot=i=>{ const f=T0[i], H=HH(); if(f.p) return f.p.clone(); const q=Q(f.a,R*.7); return H.V(q[0],f.y,q[1]); };
  /* 12-23 12:34 家長：枴杖糖穿過市長的臉 → 枴杖糖比球長，拿低一點、離身體遠一點（量過：頂端在下巴下面） */
  const inHand=(k,c)=>c?HH().front(k,0,k==='m'?.325:.325,.235).add(HH().V(0,.012,0)):HH().front(k,0,k==='m'?.40:.41,.205);
  /* 飄起來：先從手上浮到鏡頭這側、頭的前面外側（不碰到臉），再彎彎地飛到樹上 */
  const orn=(i,t)=>{ const f=T0[i], H=HH(); if(t<f.t0-.05) return null; const A=inHand(f.k,f.c); if(t<=f.t1) return H.palms(f.k).add(H.V(0,f.c?-.028:.012,0)).lerp(A,E(f.t0+.6,f.t0+1.2,t)); if(t>=f.t2) return spot(i);
    const u=E(f.t1,f.t2,t), sd=f.k==='m'?-1:1, B=spot(i), mid=f.c?at(sd*.01,r0+.18):at(sd*.02,r0+.12), P1=H.V(mid[0],f.c?.30:.36,mid[1]), P2=f.c&&lv===4?H.V(at(.06,r0+.16)[0],.95,at(.06,r0+.16)[1]):B.clone().add(H.V(nx*.16,.10,nz*.16)), v=1-u;
    const p=A.multiplyScalar(v*v*v).addScaledVector(P1,3*v*v*u).addScaledVector(P2,3*v*u*u).addScaledVector(B,u*u*u);
    if(f.c){ const w=sin(PI*u)*.085*E(.38,.62,u), q=u*4*PI+(sd>0?PI:0); p.x+=tx*w*cos(q); p.z+=tz*w*cos(q); p.y+=w*.6*sin(q); } return p; };
  const HOLD=(k,i,cn=0)=>t=>{ const c=inHand(k,cn), q=HH().pos(k), s=i?-1:1; return c.add(HH().V(s*.032*cos(q.yaw)-.012*sin(q.yaw),-.020,-s*.032*sin(q.yaw)-.012*cos(q.yaw))); };
  const magic=(k,i)=>[[.150,.455,.150],[-.150,.455,.150]][i];   // 手掌打開往上送
  const press=k=>t=>HH().V(SW[0]+(k==='m'?-.014:.014)*tx,.062+gy[1]-.010*E(29.5,29.7,t)*(1-E(29.8,30.0,t))+.03*(1-E(29.0,29.4,t)),SW[1]+(k==='m'?-.014:.014)*tz);
  const hug=t=>HH().V(at(.004,r0+.02)[0],.205+hopY(t),at(-.008,r0+.02)[1]), hopY=t=>.022*abs(sin((t-37)*6.6))*E(37,37.2,t)*(1-E(38.1,38.4,t));
  return { cam:1.15, mateCam:.85, rate:.88, pre:1.45, hopEnd:39.1, seconds:41,
    move:{m:[[...mS,O+.95],[5.0,6.2,...mW,O+.75,1],[13.0,14.1,...mS,O+.95,1],[16.6,17.8,...mW,O+.70,1],[25.6,26.8,...at(-.212,rb+.05),O+.80,1],[31.3,32.6,...at(-.170,r0+.03),O+1.15,1],[38.2,39.0,...at(-.170,r0+.03),O+.25]],
          a:[[...aS,O-.95],[5.1,6.3,...aW,O-.75,1],[13.1,14.2,...aS,O-.95,1],[16.7,17.9,...aW,O-.70,1],[25.7,26.9,...at(.186,rb+.05),O-.80,1],[31.4,32.7,...at(.155,r0+.03),O-1.15,1],[38.2,39.0,...at(.155,r0+.03),O-.25]]},
    squat:{m:[[.4,1.3,2.7,3.6],[14.0,14.7,15.6,16.4],[27.0,27.7,30.3,31.1]],a:[[.6,1.5,2.6,3.5],[14.1,14.8,15.5,16.3],[26.9,27.6,30.4,31.2]]},
    lean:{m:[[1.0,1.6,2.5,3.1,.05],[14.3,14.7,15.4,16.0,.05],[28.6,29.1,30.1,30.6,.07]],a:[[1.2,1.8,2.5,3.1,.05],[14.4,14.8,15.4,16.0,.05],[28.6,29.1,30.1,30.6,.07]]},
    hop:(k,t)=>hopY(t),
    nod:{m:[[4.4,4.65,4.75,5.0,.12],[28.0,28.25,28.3,28.55,.10],[28.6,28.85,28.9,29.15,.10]],a:[[4.5,4.75,4.85,5.1,.12],[28.0,28.25,28.3,28.55,.10],[28.6,28.85,28.9,29.15,.10]]},
    face:{m:[[0,'normal'],[2.8,'smile'],[6.8,'normal'],[7.6,'singOpen'],[9.0,'smile'],[14.0,'normal'],[15.6,'smile'],[18.8,'normal'],[19.8,'singOpen'],[21.6,'smile'],[23.7,'laugh'],[25.2,'smile'],[28.4,'normal'],[30.2,'smile'],[33.6,'singOpen'],[35.2,'smile'],[37.1,'laugh'],[38.4,'smile']],
          a:[[0,'normal'],[3.0,'smile'],[7.4,'singOpen'],[8.3,'normal'],[9.2,'singOpen'],[10.6,'smile'],[14.0,'normal'],[15.6,'smile'],[18.8,'normal'],[19.8,'singOpen'],[21.6,'smile'],[23.7,'laugh'],[25.2,'smile'],[28.4,'normal'],[30.2,'smile'],[33.6,'singOpen'],[35.2,'smile'],[37.1,'laugh'],[38.4,'smile']]},
    fx:{m:[[4.0,'flower',null,3],[9.45,'star'],[16.3,'flower',null,3],[23.75,'laugh'],[34.1,'exclaim',[]],[37.1,'flower',null,3]],a:[[4.08,'flower',null,3],[11.05,'star'],[16.38,'flower',null,3],[23.82,'laugh'],[34.18,'exclaim',[]],[37.18,'flower',null,3]]},
    look:{m:[[0,'mate'],[1.2,()=>HH().V(b[0],.05,b[1])],[3.0,'mate'],[6.6,t=>orn(0,t)],[9.8,t=>orn(1,t)],[11.3,'mate'],[14.0,()=>HH().V(b[0],.05,b[1])],[15.4,'mate'],[18.7,t=>orn(3,t)],[23.8,'mate'],[29.0,()=>HH().V(SW[0],.05,SW[1])],[30.4,t=>HH().V(0,ringY(min(8,max(0,(t-30.2)/.44))),R*.5)],[35.0,'mate'],[36.0,()=>HH().V(0,hy+h*.7,0)],[37.0,'mate'],[38.4,'cam']],
          a:[[0,'mate'],[1.4,()=>HH().V(b[0],.05,b[1])],[3.2,()=>HH().palms('a')],[4.0,'mate'],[7.0,t=>orn(0,t)],[8.3,t=>orn(1,t)],[11.3,'mate'],[14.0,()=>HH().V(b[0],.05,b[1])],[15.4,'mate'],[18.7,t=>orn(2,t)],[23.8,'mate'],[29.0,()=>HH().V(SW[0],.05,SW[1])],[30.4,t=>HH().V(0,ringY(min(8,max(0,(t-30.2)/.44))),R*.5)],[35.1,'mate'],[36.1,()=>HH().V(0,hy+h*.7,0)],[37.0,'mate'],[38.4,'cam']]},
    hands:{m:[0,1].map(i=>[[1.2,1.8,box('m',i)],[2.3,3.0,HOLD('m',i)],[6.9,7.5,magic('m',i)],[9.2,9.8,null],[14.0,14.6,box('m',i)],[15.1,15.8,HOLD('m',i,1)],[18.9,19.5,magic('m',i)],[23.4,24.0,null],...(i?[]:[[28.5,29.0,press('m')],[30.1,30.6,null],[35.9,36.5,hug],[38.4,39.0,null]])]),
           a:[0,1].map(i=>[[1.3,1.9,box('a',i)],[2.3,3.0,HOLD('a',i)],[8.5,9.1,magic('a',i)],[10.8,11.4,null],[14.1,14.7,box('a',i)],[15.1,15.8,HOLD('a',i,1)],[18.9,19.5,magic('a',i)],[23.4,24.0,null],...(i?[[28.5,29.0,press('a')],[30.1,30.6,null],[35.9,36.5,hug],[38.4,39.0,null]]:[])])},
    build(S,H,K){ const {group,oval,box:bx,cyl,put,THREE}=K, P={R:[]};
      { const rc=new THREE.Raycaster(); [b,SW].forEach((q,i)=>{ rc.set(S.localToWorld(H.V(q[0],.25,q[1])),H.V(0,-1,0)); rc.far=.3; const c=[]; H.lot.traverse(o=>{ if(o.name==='市政廳積雪') c.push(o); }); const g=rc.intersectObjects(c,false)[0]; gy[i]=g?max(0,.25-g.distance):0; }); }   // 有積雪的地方，箱子和開關放在雪上面
      P.box=group(S,b[0],gy[0],b[1]); P.box.rotation.y=O; bx(P.box,0xb52b33,0,.006,0,.17,.012,.115); for(const z of [-1,1]) bx(P.box,0xc8353c,0,.034,z*.0545,.17,.056,.007); for(const x of [-1,1]) bx(P.box,0xc8353c,x*.0815,.034,0,.007,.056,.109); for(const z of [-1,1]) bx(P.box,0xf4c24f,0,.034,z*.0585,.022,.057,.002);
      /* 開關：小木座＋紅按鈕，有電線接到樹下 */
      P.sw=group(S,SW[0],gy[1],SW[1]); P.sw.rotation.y=O; bx(P.sw,0x8a5a36,0,.013,0,.074,.026,.056); bx(P.sw,0xf3e3c8,0,.0275,0,.062,.004,.046); P.btn=cyl(P.sw,0xe03a3a,0,.036,0,.0185,.016); { const c=[[SW[0]+.037*tx,.010,SW[1]+.037*tz],[...at(.085,rb+.07)],[...at(.11,rb-.02)],[...at(.12,R+.10)],[...at(.10,R-.06)],[...at(.0,R*.55)]].map(q=>q.length===3?H.V(...q):H.V(q[0],.006,q[1])); const o=put(S,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c),70,.0032,6),0x2f6b4a); o.castShadow=false; P.wire=o; }
      H.lot.getObjectByName('聖誕動作吊飾')?.removeFromParent(); P.keep=group(H.lot); P.keep.name='聖誕動作吊飾'; P.keep.position.copy(S.position); H.lot.worldToLocal(P.keep.position); P.keep.rotation.y=0;
      P.orn=T0.map(()=>{ const g=group(P.keep); g.visible=false; return g; }); P.fill=[];
      /* 樹上原本的吊飾，同一個模型、同一種箔 */
      ornaments(K,sc=>{ if(!P.box.parent) return; sc.updateMatrixWorld(true); const find=re=>{ const L=[]; sc.traverse(o=>{ if(re.test(o.name)&&(o.isMesh||o.children.some(c=>c.isMesh))) L.push(o); }); return L; };
        const make=(src,size,p)=>{ const g=group(p), c=src.clone(true); c.position.set(0,0,0); g.add(c); g.updateMatrixWorld(true); const inv=g.matrixWorld.clone().invert(), bb=new THREE.Box3().setFromObject(c).applyMatrix4(inv), sz=bb.getSize(new THREE.Vector3()), k=size/max(sz.x,sz.y,sz.z), m=bb.getCenter(new THREE.Vector3()); c.scale.multiplyScalar(k); c.position.copy(m).multiplyScalar(-k); g.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; o.userData.noRay=true; }); return g; };
        const balls=find(/^聖誕球/), cane=find(/拐杖糖/); if(!balls.length||!cane.length) return; const red=balls.find(o=>/037/.test(o.name))||balls[0];
        const blue=balls.find(o=>/038|040/.test(o.name))||balls[1]; make(blue,.066,P.orn[0]); make(red,.062,P.orn[1]); make(cane[0],.105,P.orn[2]); make(cane[0],.098,P.orn[3]); for(const [g,y] of [[P.orn[0],.036],[P.orn[1],.034]]){ cyl(g,0xe9b949,0,y,0,.0065,.009); put(g,new THREE.TorusGeometry(.0058,.0015,6,14),0xe9b949,0,y+.009,0); }
        for(let i=0;i<8;i++){ const g=make(balls[(i*2+1)%balls.length],.046,P.box); g.position.set(-.056+.0375*(i%4),.040+.006*(i%2),-.025+.050*Math.floor(i/4)); P.fill.push(g); } for(const [x,r] of [[.02,.5],[-.03,-.7]]){ const g=make(cane[1],.085,P.box); g.position.set(x,.066,-.004); g.rotation.set(-1.2,r,0); P.fill.push(g); } });
      P.tw=T0.map(()=>K.puff(S,9,(g,i)=>K.star(g,[0xffe27a,0xffffff][i%2],.0075))); P.tr=T0.map(()=>Array.from({length:12},(_,i)=>K.star(S,[0xffe27a,0xffffff,0xffc56b][i%3],.0062))); P.topS=K.puff(S,22,(g,i)=>K.star(g,[0xffe27a,0xffffff,0xffc56b][i%3],.014));
      /* 樹上一圈一圈亮起來的燈：一個 InstancedMesh */
      const n=[]; for(let i=0;i<RING;i++){ const c=5+Math.round((RING-1-i)*1.5); for(let j=0;j<c;j++) n.push([i,j/c*2*PI+i*.7]); } P.lamps=n; P.im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffffff}),n.length); const lc=[0xffe08a,0xffa1a1,0xfff3cf,0x9fe0c0,0xffc46b].map(q=>new THREE.Color(q)); n.forEach((q,i)=>P.im.setColorAt(i,lc[i%5])); P.im.frustumCulled=false; P.im.visible=false; S.add(P.im); P.halo=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.28,depthWrite:false}),n.length); P.halo.frustumCulled=false; P.halo.visible=false; S.add(P.halo);
      P.tree=H.lot.getObjectByName('市政廳聖誕樹'); if(P.tree){ const q=H.S.worldToLocal(P.tree.getWorldPosition(H.V())); hy=q.y-.01; if(Math.abs(hy)<.06) hy=0; for(const f of T0) f.y=f.y0+hy; } const ray=new THREE.Raycaster(); P.hit=(y,a)=>{ const o=S.localToWorld(H.V(1.6*sin(a),y,1.6*cos(a))), e=S.localToWorld(H.V(0,y,0)); ray.set(o,e.sub(o).normalize()); ray.far=1.6; const g=P.tree?ray.intersectObject(P.tree,true)[0]:null; return g?1.6-g.distance:R*.72*(1-(y-hy)/h); }; for(const f of T0){ const r=P.hit(f.y,f.a)+(f.c?.016:.030); f.p=H.V(r*sin(f.a),f.y,r*cos(f.a)); } P.todo=n.map((q,i)=>()=>{ P.R[i]=P.hit(ringY(q[0]),q[1])+.006; });
      return P; },
    props(t,H,K,P){ for(let c=0;c<2&&P.todo.length;c++) P.todo.shift()();
      T0.forEach((f,i)=>{ const o=P.orn[i], c=orn(i,t); o.visible=!!c; if(!c) return; o.position.copy(c); const fly=E(f.t1,f.t1+.4,t)*(1-E(f.t2-.4,f.t2,t)); o.rotation.y=fly*sin((t-f.t1)*2.2)*.6; o.rotation.z=t>f.t2?.26*sin((t-f.t2)*7)*Math.exp(-(t-f.t2)*1.5):.10*fly*sin(t*4); P.tw[i].at(t-f.t2,c,{v:.18,g:.05,life:1.0});
        /* 後面拖著一小串亮光 */ P.tr[i].forEach((q,n)=>{ const d=.06+n*.075, tt=t-d, on2=tt>f.t1&&tt<f.t2+.05; q.visible=on2&&t<f.t2+.7; if(!q.visible) return; const p=orn(i,tt); q.position.set(p.x+.012*sin(n*2.4+t*3),p.y-.012-.006*n*.4+.010*cos(n*1.9),p.z+.012*cos(n*2.4)); q.scale.setScalar(.0070*(1-n/13)*(.75+.25*sin(t*14+n))); q.scale.y*=1.35; }); });
      P.btn.position.y=.036-.008*E(29.55,29.7,t)*(1-E(29.85,30.05,t));
      { const z=K.show(t,this); for(const o of [P.box,P.sw]){ o.visible=z>.01; o.scale.setScalar(z+1e-4); } P.wire.visible=z>.6; }   /* 12-23 06:15 家長：開始、結束兩個人各跳一下，道具就出現、不見（道具自己不跳） */
      P.topS.at(t-34.1,H.V(0,hy+h*.99,0),{v:.45,g:.16,life:1.7,drag:1.2});
      const on=t>30.1&&!P.todo.length; P.im.visible=P.halo.visible=on; if(on){ const m=new K.THREE.Matrix4(), q=new K.THREE.Quaternion(), fade=1-E(39.55,39.95,t); P.lamps.forEach(([i,a],j)=>{ const r=P.R[j], u=E(ringT(i),ringT(i)+.3,t), pop=1+.7*sin(PI*min(1,max(0,(t-ringT(i))/.5))), tw=.86+.14*sin(t*4+j*1.7), s=.0125*u*pop*tw*fade*(.8+.12*h)+1e-5, p=H.V(r*sin(a),ringY(i),r*cos(a)); P.im.setMatrixAt(j,m.compose(p,q,H.V(s,s,s))); const z=s*2.1; P.halo.setMatrixAt(j,m.compose(p,q,H.V(z,z,z))); }); P.im.instanceMatrix.needsUpdate=P.halo.instanceMatrix.needsUpdate=true; } }
  };
}

/* ===== 報佳音 ===== */
const sing=(a,b)=>{ const L=[]; for(let t=a,i=0;t<b-.2;i++){ L.push([t,['sayB','singOpen','sayC','singOpen','sayA','sayB','singOpen','sayC'][i%8]]); t+=[.42,.62,.36,.78,.30,.46,.88,.40][i%8]; if(i%8===7){ L.push([t,'smile']); t+=.42; } } L.push([b,'smile']); return L; };
const BEAT=.62, bell=t=>(E(4.6,5.0,t)*(1-E(17.8,18.3,t))+E(29.8,30.2,t)*(1-E(35.0,35.4,t)))*sin((t-5)*2*PI/(BEAT*2));
const carol={ mateCam:.70, cam:.8, pre:1.45, hopEnd:39.1, seconds:41, bow:t=>t>35.6&&t<37.5,
  move:{m:[[-.19,0,.16],[17.6,18.4,-.19,0,.62],[29.4,30.2,-.19,0,.2],[38.0,38.7,-.19,0,.75]],a:[[.19,0,-.16],[5.0,5.8,.19,0,-.45],[17.2,18.0,.19,0,-.12],[29.4,30.2,.19,0,-.2],[38.0,38.7,.19,0,-.75]]},
  lean:{m:[[35.6,36.3,36.8,37.5,.46]],a:[[35.6,36.3,36.8,37.5,.44]]},
  tilt:{m:swayW(5,35,.05),a:swayW(5,35,-.055)},
  nod:{m:[[2.4,2.7,2.8,3.1,.12]],a:[[2.9,3.2,3.3,3.6,.12]]},
  face:{m:[[0,'normal'],[1.2,'smile'],[2.4,'talk'],[3.3,'smile'],...sing(5.0,17.6),[24,'smile'],...sing(30.0,35.2),[36,'normal'],[37.4,'smile'],[38.6,'laugh'],[39.6,'smile']],
        a:[[0,'normal'],[1.4,'smile'],[3.0,'talk'],[3.8,'smile'],[9.0,'normal'],[10.2,'smile'],[15.4,'laugh'],[16.6,'smile'],...sing(18.2,29.4),...sing(30.0,35.2),[36,'normal'],[37.4,'smile'],[38.4,'laugh'],[39.5,'smile']]},
  fx:{m:[[2.6,'flower',null,3],[9.4,'flower',null,3],[14.6,'flower',null,3],[18.2,'laugh'],[23.6,'flower',null,3],[28.2,'flower',null,3],[32.6,'flower',null,3],[38.5,'laugh']],a:[[2.72,'flower',null,3],[7.4,'laugh'],[9.52,'flower',null,3],[14.72,'flower',null,3],[18.32,'laugh'],[23.72,'flower',null,3],[28.32,'flower',null,3],[32.72,'flower',null,3],[38.62,'laugh']]},
  look:{m:[[0,'mate'],[1.4,()=>BOOK()],[2.2,'mate'],[4.4,()=>BOOK()],[5.6,'cam'],[7.6,'mate'],[10.4,()=>BOOK()],[11.4,'cam'],[13.4,'mate'],[21.8,'cam'],[23.0,'mate'],[30.4,'cam'],[31.8,'mate'],[35.6,null],[37.4,'mate']],
        a:[[0,()=>HH().palm('a',1)],[1.0,'mate'],[4.4,()=>HH().palm('a',1)],[5.4,'mate'],[11.4,'cam'],[13.0,'mate'],[18.4,'cam'],[21.0,'mate'],[26.4,'cam'],[28.0,'mate'],[31.6,'cam'],[33.0,'mate'],[35.6,null],[37.4,'mate']]},
  hands:{m:[[[.1,.6,[.064,.300,.170]],[17.6,18.2,[.085,.345,.145]],[29.6,30.2,[.064,.300,.170]],[35.2,35.7,[.075,.335,.14]],[39.95,40.4,null]],
            [[.1,.6,[-.064,.300,.170]],[17.6,18.2,t=>{ const a=(t-18)*2*PI/(BEAT*2); return HH().front('m',-.14-.045*sin(a),.44+.045*abs(cos(a)),.165); }],[29.6,30.2,[-.064,.300,.170]],[35.2,35.7,[-.10,.30,.09]],[37.5,38.0,null]]],
         a:[[[17.6,18.2,[.045,.38,.15]],[29.6,30.1,[.045,.38,.15]],[35.2,35.7,null]],
            [[.1,.5,[-.09,.42,.15]],[4.4,4.9,t=>{ const b=bell(t); return HH().front('a',-.135,.455+.02*abs(b),.15+.018*b); }],[17.6,18.2,[-.045,.385,.155]],[29.6,30.1,t=>{ const b=bell(t); return HH().front('a',-.135,.455+.02*abs(b),.15+.018*b); }],[35.2,35.7,[-.12,.33,.09]],[39.95,40.4,null]]]},
  build(S,H,K){ const {group,oval,box,cyl,put,M,THREE}=K, P={};
    /* 歌本：兩片可以打開、合起來 */
    P.book=group(S); P.lf=[1,-1].map(s=>{ const g=group(P.book); box(g,0xb52b33,s*.033,0,0,.066,.092,.004); box(g,0xfffaf0,s*.031,.0,.0035,.058,.082,.004); for(let i=0;i<4;i++) box(g,0x8f8a84,s*.031,.026-i*.017,.0058,.044,.0016,.0006); for(let i=0;i<5;i++) oval(g,0x3a3a42,s*.031-.018+.009*i,.022-.017*(i%4)+.003,.006,.0024,.0019,.0008); const h=put(g,new THREE.TorusGeometry(.012,.0022,6,22),0xf4c24f,s*.033,0,-.003); h.scale.z=.4; return g; });
    P.bell=group(S); const pr=[[0,.030],[.010,.030],[.0135,.022],[.016,.008],[.024,-.006],[.0245,-.009],[.021,-.009]].map(p=>new THREE.Vector2(...p)); const gm=new THREE.MeshStandardMaterial({color:0xf2bc46,roughness:.28,metalness:.5,side:THREE.DoubleSide}); const cup=group(P.bell,0,.030,0); put(cup,new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(24),28),gm); P.clap=oval(cup,0xb97c22,0,-.010,0,.006); cyl(P.bell,0x8a4a2b,0,.0,0,.0065,.036); cup.position.y=-.052; cup.rotation.x=0; for(const s of [-1,1]) oval(P.bell,0xd7343a,s*.009,-.017,.006,.009,.006,.004);
    const cols=[0xf2b93b,0xd7343a,0x2f8f6a,0x3f9fd0]; P.notes=Array.from({length:12},(_,i)=>{ const g=group(S), c=cols[i%4]; oval(g,c,0,0,0,.0115,.008,.006).rotation.z=.36; box(g,c,.0088,.0185,0,.0042,.040,.004); if(i%2){ const f=box(g,c,.0155,.0355,0,.016,.0065,.004); f.rotation.z=-.4; } else { oval(g,c,.028,.004,0,.0115,.008,.006).rotation.z=.36; box(g,c,.0368,.0225,0,.0042,.040,.004); box(g,c,.0228,.0405,0,.032,.0075,.004).rotation.z=.10; } g.visible=false; return g; });
    P.fl=Array.from({length:12},(_,i)=>K.flake(S,.026+.012*(i%3))); return P; },
  props(t,H,K,P){ const A=PP().m, a=PP().a, S=H.S, V=H.V;
    const q=H.pos('m'), op=E(.4,1.0,t)*(1-E(17.4,17.9,t))+E(29.9,30.5,t)*(1-E(34.9,35.5,t)), two=H.palms('m'), one=H.palm('m',0);   /* 手掌托在書的下緣，不會穿過書 */ P.book.position.copy(one).lerp(two,op); P.book.position.y+=.050; const back=A.on?H.front('m',0,0,1).sub(H.front('m',0,0,0)).normalize():V(); P.book.position.addScaledVector(back,.012*op); P.book.rotation.set(-.34*op,q.yaw+PI+(1-op)*1.25,0,'YXZ'); P.lf.forEach((g,i)=>{ g.rotation.y=(i?1:-1)*(1.56*(1-op)+.20*op); g.position.x=(i?-1:1)*.0075*(1-op); });   /* 合起來時有樂譜的那一面往內折，外面是封面 */
    { P.book.scale.setScalar(.82*K.show(t,this)+1e-4); }   /* 書拿低一點、小一點，不會遮住市長的臉 */
    const b=bell(t); P.bell.position.copy(H.palm('a',1)); P.bell.rotation.set(0,H.pos('a').yaw,0); P.bell.rotateX(-.55*b); P.clap.position.x=.010*sin((t-5)*2*PI/(BEAT*2)+1); P.bell.scale.setScalar(K.show(t,this)+1e-4);
    /* 音符從唱歌的人嘴邊飄出來 */
    P.notes.forEach((g,i)=>{ const T0=5.6+i*2.45, u=(t-T0)/3.4; g.visible=u>0&&u<1; if(!g.visible) return; const k=T0<17.6?'m':T0<29.4?'a':i%2?'m':'a', s=k==='m'?-1:1; g.position.copy(H.front(k,0,.74,.16,T0)).add(V(s*(.17+.10*u)+.018*sin(u*7+i),.27*u,.04+.05*u)); g.scale.setScalar(E(0,.12,u)*(1-E(.78,1,u))*(1+.15*sin(t*5+i))+1e-4); g.rotation.z=.25*sin(t*2.4+i); });
    P.fl.forEach((o,i)=>{ const T0=29.6+(i%6)*.55, u=((t-T0)/5.2); o.visible=u>0&&u<1; o.position.set(-.42+.077*i+.03*sin(t*1.3+i),.72-.60*u,(i%2?.30:-.26)+.03*sin(i*2.1)); o.material.opacity=min(E(0,.12,u),1-E(.82,1,u)); o.material.rotation=t*.4+i; }); }
};
function swayW(a,b,amt){ const L=[]; for(let t=a,i=0;t<b-1.2;t+=BEAT*2,i++) L.push([t,t+BEAT*.95,t+BEAT*1.0,t+BEAT*1.98,(i%2?-1:1)*amt]); return L; }
const BOOK=()=>HH().palms('m').add(HH().V(0,.02,0));

export const HALL={xTree:tree,xCarol:carol};
