/* 12-22 市政廳的聖誕動作：裝飾聖誕樹（用左邊那棵真的樹）、報佳音。引擎在 vip_xmas_acts.js。
   裝飾聖誕樹的舞台原點＝樹的正中央；info＝{R 小火車軌道半徑, h 樹高}（各級不同，寫在 visits/hall.js）。樹和人之間有小火車，所以吊飾是輕輕往樹上一拋，自己掛上去。 */
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); };
const AM=-.35, AA=.79, AB=.21;

function tree({R,h}){
  const Q=(a,r)=>[r*sin(a),r*cos(a)], r0=R+.20, rb=R+.40, tx=cos(AB), tz=-sin(AB), b=Q(AB,rb), mS=[b[0]-.232*tx-.03*sin(AB),b[1]-.232*tz-.03*cos(AB)], aS=[b[0]+.208*tx-.03*sin(AB),b[1]+.208*tz-.03*cos(AB)];
  const face=(p,q)=>Math.atan2(q[0]-p[0],q[1]-p[1]), ym=a=>a+PI-1.18, ya=a=>a+PI+1.18;   // 身體側著、臉看得到，用靠樹那隻手去掛
  const c0=Q(AB,R+.185), aT=[c0[0]+.165*tx,c0[1]+.165*tz], mT=[c0[0]-.190*tx,c0[1]-.190*tz], c1=Q(AB,R+.32), aE=[c1[0]+.155*tx,c1[1]+.155*tz], mE=[c1[0]-.165*tx,c1[1]-.165*tz];
  /* 四個吊飾：誰、哪隻手、出手、掛在哪裡（角度、高度） */
  const H1=[{k:'m',i:0,t:9.6,a:AM+.02,y:min(.50,h*.30),c:0xf2b93b},{k:'a',i:1,t:10.0,a:AA-.02,y:.27,c:0xd7343a},{k:'m',i:0,t:14.0,a:AM-.30,y:min(.60,h*.36),c:0x3f9fd0},{k:'a',i:1,t:14.5,a:AA-.32,y:.34,c:0xf39ab2}];
  const m2=AM-.26, a2=AA-.30;
  const tip=[0,h*.985,0], RING=9, ringY=i=>h*(.86-.73*i/(RING-1)), ringT=i=>28.6+i*.52;
  const st=t=>{ const H=HH(); return H.track([[0,0,()=>H.V(b[0]+.075,.108,b[1])],[19.0,20.2,()=>H.front('a',-.01,.37,.195)],[21.6,22.6,()=>H.front('a',.0,.575,.185).add(H.V(0,.012*abs(sin((t-22.4)*5))*E(22.5,22.8,t)*(1-E(24.2,24.4,t)),0))],[24.3,24.9,()=>H.V(c0[0]+.012*tx,.262+.018*(1-cos((t-25)*2*PI/.62))/2*E(25,25.1,t)*(1-E(26.8,26.86,t)),c0[1]+.012*tz+.005)]],t).p; };
  const star=t=>{ const H=HH(), p=st(min(t,26.86)); if(t<=26.86) return p; const u=E(26.86,28.3,t), a=AB+2*PI*1.25*u, r=(R*.75+.05)*(1-u); return H.V(p.x*(1-E(0,.25,u))+r*sin(a)*E(0,.25,u),p.y+(tip[1]-p.y)*u,p.z*(1-E(0,.25,u))+r*cos(a)*E(0,.25,u)); };
  const sH=(k,s)=>t=>{ const H=HH(), q=H.pos(k); return st(min(t,26.8)).add(H.V(s*.024*cos(q.yaw)-.012*sin(q.yaw),-.006,-s*.024*sin(q.yaw)-.012*cos(q.yaw))); };
  const near1=k=>t=>{ const H=HH(), p=st(min(t,26.8)), q=H.pos(k), d=H.V(q.x-p.x,0,q.z-p.z).normalize(); return p.add(d.multiplyScalar(.026)).add(H.V(0,-.006,0)); };
  const box=(k,i)=>t=>HH().V(b[0]+(k==='m'?-.078:.078)*tx,.108,b[1]+(i===(k==='m'?1:0)?.022:-.022));
  const out=(k,n)=>t=>{ const f=H1[n], H=HH(), q=H.pos(k), p=H.V(f.p?f.p.x:Q(f.a,R*.8)[0],0,f.p?f.p.z:Q(f.a,R*.8)[1]), d=H.V(p.x-q.x,0,p.z-q.z).normalize(), s=k==='m'?.56:.448; const sh=H.front(k,f.i?-.13:.13,0,0); return H.V(sh.x+d.x*.185*s,(k==='m'?.52:.545)*s,sh.z+d.z*.185*s); };
  const lift=[.10,.44,.15], CH=[[.05,.40,.165],[-.05,.40,.165]], hold=(k)=>t=>{ const H=HH(), a=H.front('m',.138,0,.02), c=H.front('a',-.118,0,.02), p=a.lerp(c,.47); p.y=.200; return p; };
  return { cam:1.25, mateCam:.85,
    move:{m:[[...mS,AB+1.05],[5.4,7.6,...Q(AM,r0),ym(AM),1],[10.9,12.2,...Q(m2,r0),ym(m2),1],[15.0,16.6,...Q(AM,r0+.10),.95],[21.6,24.1,...mT,AB+.95],[29.0,30.4,...mE,AB+1.05,1],[36.2,37.0,...mE,AB+.30]],
          a:[[...aS,AB-1.05],[5.6,7.8,...Q(AA,r0),ya(AA),1],[11.3,12.6,...Q(a2,r0),ya(a2),1],[15.3,18.2,...aS,AB-1.05],[20.3,21.7,...aT,AB-.95],[29.0,30.4,...aE,AB-1.05,1],[36.2,37.0,...aE,AB-.30]]},
    squat:{m:[[.4,1.3,2.6,3.4]],a:[[.6,1.5,2.8,3.6],[18.2,18.8,19.3,20.0]]},
    lean:{m:[[1.0,1.6,2.3,2.9,.40],[8.8,9.3,9.8,10.3,.14],[13.2,13.7,14.2,14.7,.14],[24.0,24.5,27.0,27.6,.12]],a:[[1.2,1.8,2.5,3.1,.40],[9.2,9.7,10.2,10.7,.14],[13.7,14.2,14.7,15.2,.14],[18.4,18.8,19.2,19.8,.60]]},
    toe:(k,t)=>k==='a'?.030*(E(9.1,9.5,t)-E(10.2,10.6,t)+E(13.6,14,t)-E(14.7,15.1,t))+.036*(E(22.2,22.6,t)-E(24.4,24.8,t))*(.55+.45*abs(sin((t-22.4)*5))):0,
    tilt:{m:[[36.4,37,37.6,38.2,.05]],a:[[36.4,37,37.6,38.2,-.05]]},
    nod:{m:[25.0,25.62,26.24].map(a=>[a,a+.2,a+.3,a+.52,.13]),a:[25.0,25.62,26.24].map(a=>[a,a+.2,a+.3,a+.52,.13])},
    face:{m:[[0,'normal'],[2.8,'smile'],[4.0,'talk'],[5.2,'smile'],[8.6,'normal'],[10.2,'smile'],[13.0,'normal'],[14.6,'smile'],[16.8,'talk'],[17.8,'smile'],[22.0,'normal'],[24.0,'smile'],[25.0,'talk'],[26.7,'singOpen'],[27.6,'smile'],[33.3,'singOpen'],[35.0,'smile'],[37.2,'talk'],[38.2,'smile']],
          a:[[0,'normal'],[3.0,'smile'],[8.8,'normal'],[10.6,'smile'],[13.2,'normal'],[15.1,'smile'],[18.4,'normal'],[19.6,'smile'],[22.2,'normal'],[24.6,'smile'],[25.0,'talk'],[26.7,'singOpen'],[27.8,'smile'],[33.0,'singOpen'],[34.6,'smile'],[38.3,'laugh'],[39.5,'smile']]},
    fx:{m:[[3.4,'flower',null,3],[7.0,'laugh'],[10.7,'star'],[15.1,'star'],[17.5,'laugh'],[20.4,'flower',null,3],[27.0,'laugh'],[33.1,'exclaim',[]],[36.0,'flower',null,3],[38.3,'laugh']],a:[[3.52,'flower',null,3],[7.12,'laugh'],[10.82,'star'],[15.22,'star'],[17.62,'laugh'],[20.52,'flower',null,3],[23.2,'startle',[]],[27.12,'laugh'],[33.22,'exclaim',[]],[36.12,'flower',null,3],[38.42,'laugh']]},
    look:{m:[[0,'mate'],[1.4,()=>HH().V(b[0],.05,b[1])],[2.6,'mate'],[3.2,()=>HH().palm('m',0)],[3.9,'mate'],[7.9,()=>hook(0)],[10.3,()=>hook(1)],[11.6,()=>hook(2)],[14.8,'mate'],[18.6,()=>HH().front('a',0,.5,.1)],[22.4,t=>star(t)],[24.9,'mate'],[26.7,t=>star(t)],[28.6,t=>HH().V(0,ringY(min(8,max(0,(t-28.6)/.52))),R*.5)],[33.2,()=>HH().V(0,h*.8,0)],[36.3,'cam'],[37.2,'mate'],[38.3,'cam']],
          a:[[0,'mate'],[1.6,()=>HH().V(b[0],.05,b[1])],[2.8,'mate'],[3.4,()=>HH().palm('a',1)],[4.2,'mate'],[8.1,()=>hook(1)],[11.9,()=>hook(3)],[15.6,()=>HH().V(b[0],.05,b[1])],[16.8,'mate'],[17.8,()=>HH().V(b[0],.05,b[1])],[19.3,t=>star(t)],[22.3,()=>HH().V(0,h,0)],[24.2,'mate'],[26.7,t=>star(t)],[28.6,t=>HH().V(0,ringY(min(8,max(0,(t-28.6)/.52))),R*.5)],[33.0,()=>HH().V(0,h*.8,0)],[36.3,'cam'],[37.9,'mate'],[39,'cam']]},
    hands:{m:[[[1.2,1.8,box('m',0)],[2.4,3.1,CH[0]],[5.6,6.2,lift],[8.7,9.35,out('m',0)],[9.8,10.3,CH[0]],[13.1,13.75,out('m',2)],[14.3,14.9,null],[23.9,24.5,near1('m')],[27.1,27.8,null],[36.7,37.3,hold('m')]],
              [[1.2,1.8,box('m',1)],[2.4,3.1,CH[1]],[10.9,11.4,null],[27.1,27.1,null]]],
           a:[[[1.4,2.0,box('a',0)],[2.6,3.3,CH[0]],[11.2,11.7,null],[18.3,18.8,()=>HH().V(b[0]+.075,.108,b[1]-.02)],[19.0,20.0,sH('a',1)],[23.8,24.3,null],[32.6,32.7,null]],
              [[1.4,2.0,box('a',1)],[2.6,3.3,CH[1]],[5.8,6.4,[-.10,.44,.15]],[9.1,9.75,out('a',1)],[10.2,10.7,CH[1]],[13.6,14.2,out('a',3)],[14.8,15.4,null],[18.3,18.8,()=>HH().V(b[0]+.075,.108,b[1]+.02)],[19.0,20.0,sH('a',-1)],[24.0,24.5,near1('a')],[27.1,27.8,null],[36.7,37.3,hold('a')]]]},
    build(S,H,K){ const {group,oval,box:bx,cyl,put,M,THREE}=K, P={H1,star,R:[]};
      P.box=group(S,b[0],0,b[1]); P.box.rotation.y=AB; bx(P.box,0xb52b33,0,.006,0,.17,.012,.115); for(const z of [-1,1]) bx(P.box,0xc8353c,0,.034,z*.0545,.17,.056,.007); for(const x of [-1,1]) bx(P.box,0xc8353c,x*.0815,.034,0,.007,.056,.109); for(const z of [-1,1]) bx(P.box,0xf4c24f,0,.034,z*.0585,.022,.057,.002);
      const cols=[0xf2b93b,0xd7343a,0x3f9fd0,0xf39ab2,0x58a86a,0xffffff]; P.fill=[]; for(let i=0;i<15;i++){ const o=oval(P.box,new THREE.MeshStandardMaterial({color:cols[i%6],roughness:.25,metalness:.3}),-.062+.031*(i%5),.040+.008*((i*3)%2),-.032+.032*Math.floor(i/5),.0165); P.fill.push(o); }
      const old=H.lot.getObjectByName('聖誕動作吊飾'); old?.removeFromParent(); P.keep=group(H.lot); P.keep.name='聖誕動作吊飾'; P.keep.position.copy(S.position); H.lot.worldToLocal(P.keep.position); P.keep.rotation.y=0;
      P.ball=H1.map(f=>{ const g=group(P.keep); oval(g,new THREE.MeshStandardMaterial({color:f.c,roughness:.2,metalness:.35}),0,0,0,.024); cyl(g,0xe9b949,0,.026,0,.0065,.008); const l=put(g,new THREE.TorusGeometry(.005,.0013,6,14),0xe9b949,0,.034,0); const band=put(g,new THREE.TorusGeometry(.0238,.0022,6,30),0xfffaf0,0,0,0); band.rotation.x=PI/2; g.traverse(o=>{o.userData.noMerge=1;o.userData.keep=1;o.userData.noRay=true;}); g.visible=false; return g; });
      P.tw=H1.map(()=>K.puff(S,9,(g,i)=>K.star(g,[0xffe27a,0xffffff][i%2],.0065)));
      P.star=group(S); const sh=new THREE.Shape(); for(let i=0;i<10;i++){ const a=i*PI/5, r=i%2?.0165:.037; sh[i?'lineTo':'moveTo'](r*sin(a),r*cos(a)); } sh.closePath(); const g2=new THREE.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:true,bevelThickness:.005,bevelSize:.004,bevelSegments:3}); g2.translate(0,0,-.004); put(P.star,g2,new THREE.MeshStandardMaterial({color:0xffcf3e,emissive:0xffb420,emissiveIntensity:.45,roughness:.3,metalness:.2}));
      P.trail=K.puff(S,18,(g,i)=>K.star(g,[0xffe27a,0xffffff,0xffc56b][i%3],.012)); P.topS=K.puff(S,22,(g,i)=>K.star(g,[0xffe27a,0xffffff,0xffc56b][i%3],.016));
      /* 樹上一圈一圈亮起來的燈：一個 InstancedMesh */
      const n=[]; for(let i=0;i<RING;i++){ const c=5+Math.round(i*1.5); for(let j=0;j<c;j++) n.push([i,j/c*2*PI+i*.7]); } P.lamps=n; P.im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffffff}),n.length); const lc=[0xffe08a,0xffa1a1,0xfff3cf,0x9fe0c0,0xffc46b].map(q=>new THREE.Color(q)); n.forEach((q,i)=>P.im.setColorAt(i,lc[i%5])); P.im.frustumCulled=false; P.im.visible=false; S.add(P.im); P.halo=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:.28,depthWrite:false}),n.length); P.halo.frustumCulled=false; P.halo.visible=false; S.add(P.halo);
      /* 量真正的樹：每個高度、角度的樹葉表面在多遠（分很多格量，不會卡） */
      P.tree=H.lot.getObjectByName('市政廳聖誕樹'); const ray=new THREE.Raycaster(); P.hit=(y,a)=>{ const o=S.localToWorld(H.V(1.6*sin(a),y,1.6*cos(a))), e=S.localToWorld(H.V(0,y,0)); ray.set(o,e.sub(o).normalize()); ray.far=1.6; const g=P.tree?ray.intersectObject(P.tree,true)[0]:null; return g?1.6-g.distance:R*.72*(1-y/h); }; P.todo=[...H1.map(f=>()=>{ const r=P.hit(f.y,f.a)+.012; f.p=H.V(r*sin(f.a),f.y,r*cos(f.a)); }),...n.map((q,i)=>()=>{ P.R[i]=P.hit(ringY(q[0]),q[1])+.006; })];
      return P; },
    props(t,H,K,P){ for(let c=0;c<2&&P.todo.length;c++) P.todo.shift()();
      H1.forEach((f,i)=>{ const g=P.ball[i], from=i<2?(f.k==='m'?1.8:2.0):(f.k==='m'?1.8:2.0), other=i<2?f.i:1-f.i, sw=f.k==='m'?10.35:10.75; g.visible=t>from; if(!g.visible) return; let c; const pal=j=>H.palm(f.k,j).add(H.V(0,.004,0)); if(t<f.t) c=i<2?pal(f.i):pal(other).lerp(pal(f.i),E(sw,sw+.35,t)); else { const u=E(f.t,f.t+.62,t); f.from??=pal(f.i); c=f.from.clone().lerp(f.p||f.from,u); c.y+=.09*sin(PI*u); } if(t<f.t) f.from=undefined; g.position.copy(c); g.rotation.z=t>f.t?.35*sin((t-f.t-.6)*7)*Math.exp(-(t-f.t)*1.4):0; P.tw[i].at(t-f.t-.62,f.p||c,{v:.16,g:.05,life:.9}); });
      const shown=t>18.85; P.star.visible=shown; if(shown){ P.star.position.copy(star(t)); const u=E(26.86,28.3,t); P.star.rotation.y=(AB+PI*0)+u*4*PI; P.star.scale.setScalar(1+(max(1,h*.75)-1)*u); }
      P.trail.at(t-26.9,star(min(t,28.2)),{v:.10,g:.12,life:1.6}); P.topS.at(t-28.3,H.V(...tip),{v:.5,g:.16,life:1.7,drag:1.2});
      const on=t>28.5&&!P.todo.length; P.im.visible=P.halo.visible=on; if(on){ const m=new K.THREE.Matrix4(), q=new K.THREE.Quaternion(), fade=1-E(38.4,39.9,t); P.lamps.forEach(([i,a],j)=>{ const r=P.R[j], u=E(ringT(i),ringT(i)+.3,t), pop=1+.7*sin(PI*min(1,max(0,(t-ringT(i))/.5))), tw=.86+.14*sin(t*4+j*1.7), s=.0125*u*pop*tw*fade*(.8+.12*h)+1e-5, p=H.V(r*sin(a),ringY(i),r*cos(a)); P.im.setMatrixAt(j,m.compose(p,q,H.V(s,s,s))); const z=s*2.1; P.halo.setMatrixAt(j,m.compose(p,q,H.V(z,z,z))); }); P.im.instanceMatrix.needsUpdate=P.halo.instanceMatrix.needsUpdate=true; } }
  };
  function hook(i){ const f=H1[i], q=Q(f.a,R*.8); return f.p?f.p.clone():HH().V(q[0],f.y,q[1]); }
}

/* ===== 報佳音 ===== */
const sing=(a,b)=>{ const L=[]; for(let t=a,i=0;t<b-.2;i++){ L.push([t,['sayB','singOpen','sayC','singOpen','sayA','sayB','singOpen','sayC'][i%8]]); t+=[.42,.62,.36,.78,.30,.46,.88,.40][i%8]; if(i%8===7){ L.push([t,'smile']); t+=.42; } } L.push([b,'smile']); return L; };
const BEAT=.62, bell=t=>(E(4.6,5.0,t)*(1-E(17.8,18.3,t))+E(29.8,30.2,t)*(1-E(35.0,35.4,t)))*sin((t-5)*2*PI/(BEAT*2));
const carol={ mateCam:.70, cam:.8, bow:t=>t>35.6&&t<37.5,
  move:{m:[[-.19,0,.16],[17.6,18.4,-.19,0,.62],[29.4,30.2,-.19,0,.2],[38.0,38.7,-.19,0,.75]],a:[[.19,0,-.16],[5.0,5.8,.19,0,-.45],[17.2,18.0,.19,0,-.12],[29.4,30.2,.19,0,-.2],[38.0,38.7,.19,0,-.75]]},
  lean:{m:[[35.6,36.3,36.8,37.5,.46]],a:[[35.6,36.3,36.8,37.5,.44]]},
  tilt:{m:swayW(5,35,.05),a:swayW(5,35,-.055)},
  nod:{m:[[2.4,2.7,2.8,3.1,.12]],a:[[2.9,3.2,3.3,3.6,.12]]},
  face:{m:[[0,'normal'],[1.2,'smile'],[2.4,'talk'],[3.3,'smile'],...sing(5.0,17.6),[24,'smile'],...sing(30.0,35.2),[36,'normal'],[37.4,'smile'],[38.6,'laugh'],[39.6,'smile']],
        a:[[0,'normal'],[1.4,'smile'],[3.0,'talk'],[3.8,'smile'],[9.0,'normal'],[10.2,'smile'],[15.4,'laugh'],[16.6,'smile'],...sing(18.2,29.4),...sing(30.0,35.2),[36,'normal'],[37.4,'smile'],[38.4,'laugh'],[39.5,'smile']]},
  fx:{m:[[2.6,'flower',null,3],[9.4,'flower',null,3],[14.6,'flower',null,3],[18.2,'laugh'],[23.6,'flower',null,3],[28.2,'flower',null,3],[32.6,'flower',null,3],[38.5,'laugh']],a:[[2.72,'flower',null,3],[7.4,'laugh'],[9.52,'flower',null,3],[14.72,'flower',null,3],[18.32,'laugh'],[23.72,'flower',null,3],[28.32,'flower',null,3],[32.72,'flower',null,3],[38.62,'laugh']]},
  look:{m:[[0,'mate'],[1.4,()=>BOOK()],[2.2,'mate'],[4.4,()=>BOOK()],[5.6,'cam'],[7.6,'mate'],[10.4,()=>BOOK()],[11.4,'cam'],[13.4,'mate'],[21.8,'cam'],[23.0,'mate'],[30.4,'cam'],[31.8,'mate'],[35.6,null],[37.4,'mate']],
        a:[[0,()=>HH().palm('a',1)],[1.0,'mate'],[4.4,()=>HH().palm('a',1)],[5.4,'mate'],[11.4,'cam'],[13.0,'mate'],[18.4,'cam'],[21.0,'mate'],[26.4,'cam'],[28.0,'mate'],[31.6,'cam'],[33.0,'mate'],[35.6,null],[37.4,'mate']]},
  hands:{m:[[[.1,.6,[.064,.300,.170]],[17.6,18.2,[.085,.345,.145]],[29.6,30.2,[.064,.300,.170]],[35.2,35.7,[.075,.335,.14]]],
            [[.1,.6,[-.064,.300,.170]],[17.6,18.2,t=>{ const a=(t-18)*2*PI/(BEAT*2); return HH().front('m',-.14-.045*sin(a),.44+.045*abs(cos(a)),.165); }],[29.6,30.2,[-.064,.300,.170]],[35.2,35.7,[-.10,.30,.09]],[37.5,38.0,null]]],
         a:[[[17.6,18.2,[.045,.38,.15]],[29.6,30.1,[.045,.38,.15]],[35.2,35.7,null]],
            [[.1,.5,[-.09,.42,.15]],[4.4,4.9,t=>{ const b=bell(t); return HH().front('a',-.135,.455+.02*abs(b),.15+.018*b); }],[17.6,18.2,[-.045,.385,.155]],[29.6,30.1,t=>{ const b=bell(t); return HH().front('a',-.135,.455+.02*abs(b),.15+.018*b); }],[35.2,35.7,[-.12,.33,.09]]]]},
  build(S,H,K){ const {group,oval,box,cyl,put,M,THREE}=K, P={};
    /* 歌本：兩片可以打開、合起來 */
    P.book=group(S); P.lf=[1,-1].map(s=>{ const g=group(P.book); box(g,0xb52b33,s*.033,0,0,.066,.092,.004); box(g,0xfffaf0,s*.031,.0,.0035,.058,.082,.004); for(let i=0;i<4;i++) box(g,0x8f8a84,s*.031,.026-i*.017,.0058,.044,.0016,.0006); for(let i=0;i<5;i++) oval(g,0x3a3a42,s*.031-.018+.009*i,.022-.017*(i%4)+.003,.006,.0024,.0019,.0008); const h=put(g,new THREE.TorusGeometry(.012,.0022,6,22),0xf4c24f,s*.033,0,-.003); h.scale.z=.4; return g; });
    P.bell=group(S); const pr=[[0,.030],[.010,.030],[.0135,.022],[.016,.008],[.024,-.006],[.0245,-.009],[.021,-.009]].map(p=>new THREE.Vector2(...p)); const gm=new THREE.MeshStandardMaterial({color:0xf2bc46,roughness:.28,metalness:.5,side:THREE.DoubleSide}); const cup=group(P.bell,0,.030,0); put(cup,new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(24),28),gm); P.clap=oval(cup,0xb97c22,0,-.010,0,.006); cyl(P.bell,0x8a4a2b,0,.0,0,.0065,.036); cup.position.y=-.052; cup.rotation.x=0; for(const s of [-1,1]) oval(P.bell,0xd7343a,s*.009,-.017,.006,.009,.006,.004);
    const cols=[0xf2b93b,0xd7343a,0x2f8f6a,0x3f9fd0]; P.notes=Array.from({length:12},(_,i)=>{ const g=group(S), c=cols[i%4]; oval(g,c,0,0,0,.0115,.008,.006).rotation.z=.36; box(g,c,.0088,.0185,0,.0042,.040,.004); if(i%2){ const f=box(g,c,.0155,.0355,0,.016,.0065,.004); f.rotation.z=-.4; } else { oval(g,c,.028,.004,0,.0115,.008,.006).rotation.z=.36; box(g,c,.0368,.0225,0,.0042,.040,.004); box(g,c,.0228,.0405,0,.032,.0075,.004).rotation.z=.10; } g.visible=false; return g; });
    P.fl=Array.from({length:12},(_,i)=>K.flake(S,.026+.012*(i%3))); return P; },
  props(t,H,K,P){ const A=PP().m, a=PP().a, S=H.S, V=H.V;
    const q=H.pos('m'), op=E(.4,1.0,t)*(1-E(17.4,17.9,t))+E(29.9,30.5,t)*(1-E(34.9,35.5,t)), two=H.palms('m'), one=H.palm('m',0);   /* 手掌托在書的下緣，不會穿過書 */ P.book.position.copy(one).lerp(two,op); P.book.position.y+=.050; const back=A.on?H.front('m',0,0,1).sub(H.front('m',0,0,0)).normalize():V(); P.book.position.addScaledVector(back,.012*op); P.book.rotation.set(-.34*op,q.yaw+PI+(1-op)*1.25,0,'YXZ'); P.lf.forEach((g,i)=>{ g.rotation.y=(i?1:-1)*(1.56*(1-op)+.20*op); g.position.x=(i?-1:1)*.0075*(1-op); });   /* 合起來時有樂譜的那一面往內折，外面是封面 */
    P.book.scale.setScalar(.82*E(0,.35,t)+1e-4);   /* 書拿低一點、小一點，不會遮住市長的臉 */
    const b=bell(t); P.bell.position.copy(H.palm('a',1)); P.bell.rotation.set(0,H.pos('a').yaw,0); P.bell.rotateX(-.55*b); P.clap.position.x=.010*sin((t-5)*2*PI/(BEAT*2)+1); P.bell.scale.setScalar(E(0,.35,t)+1e-4);
    /* 音符從唱歌的人嘴邊飄出來 */
    P.notes.forEach((g,i)=>{ const T0=5.6+i*2.45, u=(t-T0)/3.4; g.visible=u>0&&u<1; if(!g.visible) return; const k=T0<17.6?'m':T0<29.4?'a':i%2?'m':'a', s=k==='m'?-1:1; g.position.copy(H.front(k,0,.74,.16,T0)).add(V(s*(.02+.13*u)+.018*sin(u*7+i),.27*u,.04+.05*u)); g.scale.setScalar(E(0,.12,u)*(1-E(.78,1,u))*(1+.15*sin(t*5+i))+1e-4); g.rotation.z=.25*sin(t*2.4+i); });
    P.fl.forEach((o,i)=>{ const T0=29.6+(i%6)*.55, u=((t-T0)/5.2); o.visible=u>0&&u<1; o.position.set(-.42+.077*i+.03*sin(t*1.3+i),.72-.60*u,.10*sin(i*2.1)+.05); o.material.opacity=min(E(0,.12,u),1-E(.82,1,u)); o.material.rotation=t*.4+i; }); }
};
function swayW(a,b,amt){ const L=[]; for(let t=a,i=0;t<b-1.2;t+=BEAT*2,i++) L.push([t,t+BEAT*.95,t+BEAT*1.0,t+BEAT*1.98,(i%2?-1:1)*amt]); return L; }
const BOOK=()=>HH().palms('m').add(HH().V(0,.02,0));

export const HALL={xTree:tree,xCarol:carol};
