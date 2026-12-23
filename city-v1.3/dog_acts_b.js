/* 小狗一起玩 4～6（12-23 家長同意的分鏡）：dogBath 洗澡「泡泡小狗」、dogDig 挖寶「藏了什麼？」、dogHide 躲貓貓「Avery 在哪裡？」。引擎在 dog_play.js。
   座標＝市長家庭院（x 右、z 往大門）；m 市長、a Avery、d 小狗。 */
import * as THREE from 'three';
import { bark, happy, sym, blink, rub, T } from './dog_acts_a.js?v=1';
const {sin,cos,PI,min,max,abs,hypot}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t), bump=(a,l,t)=>t>a&&t<a+l?sin((t-a)/l*PI):0;
const FH=()=>globalThis.__dogShow(), hash=(i,n)=>{ const x=sin(i*127.1+n*311.7)*43758.5453; return x-Math.floor(x); };
/* 一大把小東西用一個 InstancedMesh（水珠、土、泡泡），iPad 才順 */
function swarm(S,n,geo,mat){ const m=new THREE.InstancedMesh(geo,mat,n); m.frustumCulled=false; m.castShadow=false; S.add(m); const M=new THREE.Matrix4(), Q=new THREE.Quaternion(), Z=V(), P=V(), up=V(0,1,0);
  m.each=f=>{ let any=false; for(let i=0;i<n;i++){ const s=f(i,P,Z,Q.identity()); if(s>1e-4){ any=true; Z.multiplyScalar(s); } else { Z.set(1e-5,1e-5,1e-5); P.set(0,-9,0); } M.compose(P,Q,Z); m.setMatrixAt(i,M); } m.visible=any; m.instanceMatrix.needsUpdate=true; }; return m; }
const dropGeo=new THREE.SphereGeometry(1,10,8), foamGeo=new THREE.SphereGeometry(1,16,12);
const waterMat=()=>new THREE.MeshStandardMaterial({color:0xa9def0,roughness:.12,transparent:true,opacity:.80});
/* 噴出去的小東西：每一顆在 [t0,t1] 之間各自飛一次或好幾次 */
const spray=(m,t,{t0,t1,life=.6,from,vel,g=1.4,size=.006,floor=.006})=>m.each((i,p,z)=>{ const span=t1-t0, n=max(1,Math.floor(span/life/1.15)), per=span/n, u=t-t0-hash(i,4)*(per-life*.98), k=Math.floor(u/per), e=u-k*per; if(u<0||k>=n||e<0||e>life||t>t1) return 0; const j=i+k*97, tt=t-e, o=from(j,tt), v=vel(j,tt); p.set(o.x+v.x*e,max(floor,o.y+v.y*e-.5*g*e*e),o.z+v.z*e); const s=size*(.55+.9*hash(j,5))*E(0,.05,e)*(1-E(life*.75,life,e)); z.set(1,1,1); return s; });

/* ===== 4 洗澡 ===== */
const TB=V(.70,0,2.92), RX=.108, RZ=.188, TH=.122, WL=.074;
const scrub=(side,z0,ph)=>T(t=>FH().body(side*(.205+.012*sin(t*5+ph)),.40+.055*cos(t*5+ph),z0+.055*sin(t*5+ph)));
const shield=(k,i,t)=>FH().front(k,i*.060,.575+.012*sin(t*13+i),k==='m'?.265:.262);
/* 12-23 家長：道具一開始就準備好（木盆、毛巾、水瓢）；出現和消失都靠市長、Avery 一起跳一下（跟野餐一樣）；小狗跳出來以後木盆還在，最後一起收 */
const UP0=.50, ON=.90, UP1=42.15, OFF=42.55, STM=V(.425,0,3.015), STA=V(.940,0,3.020), STH=.098;   // 起跳、落地出現、起跳、落地收走；市長旁邊的凳子（毛巾）、Avery 旁邊的凳子（水瓢）
const LADAT=V(-.004,STH+.024,-.020), up=i=>[i*.16,.52,.10];
const bathAct={ seconds:43.7, at:[.45,-.72], hop:(k,t)=>.085*(max(0,sin(PI*(t-UP0)/.42))*(t>UP0&&t<UP0+.42?1:0)+max(0,sin(PI*(t-UP1)/.42))*(t>UP1&&t<UP1+.42?1:0)), leanMax:.40, assist:{m:.06,a:.09},
  move:{m:[[.45,2.87,1.35],[4.6,5.4,.435,2.855,1.30,1],[7.5,8.1,.388,2.85,1.40,1],[9.8,10.8,.500,2.855,1.30,1],[25.0,25.8,.46,2.85,1.30,1],[31.0,31.6,.435,2.85,1.10,1],{t0:34.3,t1:36.0,curve:[[.435,2.85],[.325,2.94],[.330,3.15],[.491,3.262]],yaw:1.18,turn:.3},[40.9,41.8,.491,3.262,.5,1]],
        a:[[.955,2.87,-1.35],[1.0,1.8,.930,2.87,-1.45,1],[4.4,5.2,.950,2.86,-1.40,1],[9.8,10.8,.893,2.865,-1.28,1],[31.0,31.6,.955,2.84,-.9,1],{t0:34.5,t1:36.2,curve:[[.955,2.84],[1.075,2.93],[1.065,3.16],[.888,3.285]],yaw:-1.20,turn:.3},[40.9,41.8,.888,3.285,-.5,1]]},
  squat:{m:[[5.2,6.0,7.5,8.3,.62],[36.4,37.2,40.6,41.5,.45]],a:[[1.6,2.2,4.0,4.8,.35],[36.6,37.4,40.6,41.5,.40]]},
  lean:{m:[[10.6,11.4,19.6,20.4,.09],[31.2,31.5,33.0,33.5,-.10]],a:[[1.8,2.3,3.9,4.5,.12],[10.6,11.4,19.6,20.4,.07],[25.4,25.9,26.0,26.4,.16],[31.2,31.5,33.0,33.5,-.10]]},
  face:{m:[[0,'normal'],[2.8,'smile'],[4.0,'normal'],[5.6,'singOpen'],[7.4,'normal'],[9.0,'laugh'],[10.4,'normal'],[14.0,'smile'],[16.0,'normal'],[20.6,'singOpen'],[21.4,'laugh'],[24.2,'normal'],[28.0,'smile'],[29.6,'normal'],[31.3,'calm'],[33.2,'laugh'],[34.8,'normal'],[38.4,'laugh'],[40.0,'normal']],
        a:[[0,'normal'],[1.4,'singOpen'],[2.4,'normal'],[4.6,'laugh'],[6.0,'normal'],[9.05,'laugh'],[10.6,'normal'],[15.0,'smile'],[17.0,'normal'],[20.7,'singOpen'],[21.45,'laugh'],[24.4,'normal'],[29.4,'smile'],[30.4,'normal'],[31.35,'calm'],[33.3,'laugh'],[35.0,'normal'],[38.5,'laugh'],[40.2,'normal']]},
  fx:{m:[[21.6,'laugh'],[39.0,'flower',3]],a:[[21.68,'laugh'],[39.12,'flower',3]]},
  look:{m:[[0,t=>V(TB.x,.10,TB.z)],[2.0,'dog'],[9.4,'mate'],[10.2,t=>FH().head(0,.10,.42)],[21.8,'mate'],[23.2,'dog'],[33.4,'mate'],[34.6,t=>FH().head(0,.10,.42)],[41.0,'dog']],a:[[0,t=>V(TB.x,.10,TB.z)],[2.6,'dog'],[9.45,'mate'],[10.3,'dog'],[21.9,'mate'],[23.4,'dog'],[25.2,t=>V(TB.x+.03,.06,TB.z)],[26.2,'dog'],[33.5,'mate'],[34.6,'dog']]},
  hands:{m:[[[UP0-.05,UP0+.2,up(1)],[UP0+.35,UP0+.7,null],[5.8,6.4,[.115,.29,.14]],[8.2,8.9,null],[10.6,11.4,scrub(-1,-.13,0)],[19.6,20.3,[.09,.36,.17]],[24.6,25.2,null],[31.15,31.4,t=>shield('m',1,t)],[33.3,33.8,null],[33.9,34.4,[.085,.355,.19]],[36.0,36.8,T(t=>FH().body(-.175,.47+.02*sin(t*7),-.07+.04*sin(t*7)))],[40.3,40.9,null],[UP1-.05,UP1+.2,up(1)],[UP1+.35,UP1+.7,null]],
            [[UP0-.05,UP0+.2,up(-1)],[UP0+.35,UP0+.7,null],[5.6,6.1,t=>FH().front('m',-.07,.40+.03*sin(t*7),.22-.05*max(0,sin(t*7)))],[8.1,8.8,null],[10.6,11.4,scrub(-1,-.01,2.2)],[19.6,20.3,[-.09,.36,.17]],[24.6,25.2,null],[31.15,31.4,t=>shield('m',-1,t)],[33.2,33.65,T(t=>V(STM.x+.006,STH+.040,STM.z-.030))],[33.9,34.4,[-.085,.355,.19]],[36.0,36.8,T(t=>FH().body(-.185,.44-.02*sin(t*7),.05-.04*sin(t*7)))],[40.3,40.9,null],[UP1-.05,UP1+.2,up(-1)],[UP1+.35,UP1+.7,null]]],
         a:[[[UP0-.05,UP0+.2,up(1)],[UP0+.35,UP0+.7,null],[10.6,11.4,scrub(1,-.01,1.1)],[19.6,20.3,[.09,.36,.17]],[23.7,24.3,T(t=>STA.clone().add(LADAT).add(V(0,-.012,0)))],[24.7,25.25,t=>V(TB.x+RX+.030,TH+.070,TB.z+.055)],[25.5,25.9,t=>V(TB.x+RX+.022,TH+.030,TB.z+.055)],[26.1,26.6,t=>FH().front('a',.030,.590,.190)],[27.7,27.9,t=>V(TB.x+RX+.022,TH+.030,TB.z+.050)],[28.1,28.5,t=>FH().front('a',.030,.590,.190)],[29.75,30.35,T(t=>STA.clone().add(LADAT).add(V(0,-.012,0)))],[30.55,31.0,null],[31.2,31.45,t=>shield('a',1,t)],[33.3,33.8,null],[36.6,37.4,T(t=>rub(FH(),1,t,-.03,.45,.170))],[40.3,40.9,null],[UP1-.05,UP1+.2,up(1)],[UP1+.35,UP1+.7,null]],
            [[UP0-.05,UP0+.2,up(-1)],[UP0+.35,UP0+.7,null],[1.75,2.2,t=>V(TB.x+RX+.004,TH+.022+.022*abs(sin(t*7)),TB.z+.03)],[3.9,4.5,null],[10.6,11.4,scrub(1,-.13,3.3)],[19.6,20.3,[-.09,.36,.17]],[24.6,25.2,null],[31.2,31.45,t=>shield('a',-1,t)],[33.3,33.8,null],[UP1-.05,UP1+.2,up(-1)],[UP1+.35,UP1+.7,null]]]},
  dog:{ start:[.70,2.44,0], mayTouch:()=>true,
    move:[[.70,2.44,0],[.8,1.8,.70,2.475,0,1],[3.6,4.6,.70,2.405,0,1],[6.4,7.6,.70,2.475,0,1],[8.2,9.2,TB.x,TB.z-.005,0,1],[30.3,31.2,.79,3.42,.75,1],[34.0,35.6,.705,3.385,.05,1]],
    look:[[0,t=>V(TB.x,.10,TB.z)],[4.4,'m'],[10.2,null],[20.2,'a'],[21.8,'m'],[23.4,'a'],[25.2,null],[33.4,null],[39.6,'a'],[41.0,null]],
    pose(t,s,H){ const P=s.P, inT=t>9.2&&t<30.3, jump=(a,b,h)=>{ const u=min(1,max(0,(t-a)/(b-a))), k=sin(PI*u); s.y+=h*k; s.G.FL-=.75*k*(1-u*.5); s.G.FR-=.75*k*(1-u*.5); s.G.BL+=.75*k*(u<.55?1:.2); s.G.BR+=.75*k*(u<.55?1:.2); P.hp-=.10*k; return k; };
      P.hp+=.34*W(1.4,1.9,3.3,3.7,t)+.03*sin(t*15)*W(1.8,2.0,3.2,3.4,t); P.ht+=.12*W(4.8,5.2,6.2,6.6,t);
      P.bow+=.28*W(7.65,8.05,8.15,8.32,t)+.20*W(29.8,30.15,30.28,30.42,t); jump(8.2,9.2,.215); jump(30.3,31.2,.25); if(inT) s.y+=.012*W(9.15,9.25,30.2,30.35,t);
      if(inT){ s.G.FL*=.25; s.G.FR*=.25; s.G.BL*=.25; s.G.BR*=.25; }
      /* 舒服地閉眼 */ const c=W(11.4,12.2,19.0,19.6,t); s.F.sleep=max(s.F.sleep,W(12.0,12.05,19.0,19.05,t)>.5?1:0); P.ht+=.07*sin(t*1.9)*c; P.hp-=.12*c; happy(s,t,W(21.0,21.5,24.4,25.0,t));
      /* 沖水：低頭 */ P.bow+=.16*W(25.8,26.3,29.4,29.9,t); P.hp+=.20*W(25.8,26.3,29.4,29.9,t); { const q=W(26.75,26.95,27.75,28.0,t); P.ht+=.24*q*sin(t*17); P.hy+=.10*q*sin(t*17-.8); } s.F.sleep=max(s.F.sleep,W(26.3,26.35,29.5,29.55,t)>.5?1:0);
      /* 甩水 */ const k=W(31.45,31.75,33.0,33.4,t), w=sin(t*27); s.roll+=.20*k*w; P.ht-=.34*k*sin(t*27-1.1); P.hy+=.10*k*sin(t*27-.6); s.F.squeeze=max(s.F.squeeze,W(31.4,31.45,33.2,33.25,t)>.5?1:0); s.wag+=.24*k; s.wagF=max(s.wagF,7+14*k); P.bow+=.12*k; s.G.FL-=.12*k; s.G.FR-=.12*k; s.G.BL+=.12*k; s.G.BR+=.12*k;
      P.sit+=E(35.6,36.3,t); happy(s,t,W(33.5,33.9,35.0,35.4,t)+W(37.4,37.9,41.6,42.2,t)); P.ht+=.10*sin(t*7)*W(36.8,37.1,40.2,40.6,t); s.F.sleep=max(s.F.sleep,W(36.9,36.95,38.6,38.65,t)>.5?1:0); } },
  build(S,H,K){ const P={}; P.st=[STM,STA].map(q=>{ const s=K.group(S,q.x,0,q.z); K.cyl(s,0xd9a46c,0,STH-.007,0,.056,.014,.054,36); K.cyl(s,0xc08a52,0,STH-.018,0,.046,.010,.044,32); for(const a of [.5,2.6,4.7]){ const l=K.cyl(s,0xb77f48,.032*cos(a),(STH-.02)/2,.032*sin(a),.0075,STH-.02,.0065,12); l.rotation.set(.12*sin(a),0,-.12*cos(a)); } return s; });
      const tub=P.tub=K.group(S,TB.x,0,TB.z), N=26, wood=[0xc98f55,0xbd8148,0xd19a61], g=(rx,rz,h,y,c,open=true)=>{ const o=K.put(tub,new THREE.CylinderGeometry(1,1,h,48,1,open),new THREE.MeshStandardMaterial({color:c,roughness:.75,side:open?THREE.DoubleSide:THREE.FrontSide}),0,y,0); o.scale.set(rx,1,rz); return o; };
      for(let i=0;i<N;i++){ const a=(i+.5)/N*2*PI, x=cos(a), z=sin(a), w=2*PI/N*hypot(RX*z,RZ*x)*1.06, o=K.put(tub,new THREE.BoxGeometry(w,TH,.012),K.M(wood[i%3],.78),(RX+.006)*x,TH/2,(RZ+.006)*z); o.rotation.y=Math.atan2(x/RX,z/RZ); }
      const ring=(y,r,c)=>{ const pts=[]; for(let i=0;i<40;i++){ const a=i/40*2*PI; pts.push(V((RX+.013)*cos(a),y,(RZ+.013)*sin(a))); } K.put(tub,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),72,r,8,true),new THREE.MeshStandardMaterial({color:c,roughness:.4,metalness:.45})); }; ring(.030,.0042,0xc9b28a); ring(.094,.0042,0xc9b28a);
      const lip=[]; for(let i=0;i<40;i++){ const a=i/40*2*PI; lip.push(V((RX+.006)*cos(a),TH,(RZ+.006)*sin(a))); } K.put(tub,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lip,true),72,.0072,8,true),K.M(0xd9a46c,.7));
      const fl=K.put(tub,new THREE.CylinderGeometry(1,1,.010,40),K.M(0xb27a44,.8),0,.006,0); fl.scale.set(RX,1,RZ);
      const wg=new THREE.CircleGeometry(1,56,0,2*PI); wg.rotateX(-PI/2); P.water=K.put(tub,wg,new THREE.MeshStandardMaterial({color:0x8fd3ea,roughness:.08,transparent:true,opacity:.78}),0,WL,0); P.water.scale.set(RX-.001,1,RZ-.001); P.water.castShadow=false;
      const fm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.32,emissive:0xdfeaf5,emissiveIntensity:.22});
      /* 泡泡黏在小狗身上：背、兩側、脖子、頭頂一坨；位置寫小狗身體／頭的座標 */
      P.fb=[]; for(let i=0;i<74;i++){ const a=(hash(i,1)*2-1)*2.0, z=-.24+.40*hash(i,2), rr=z>.06?.172:.186; P.fb.push({h:0,p:V(sin(a)*rr,.345+cos(a)*rr*.86,z),r:.017+.013*hash(i,3),on:10.9+8.0*hash(i,6),off:z>.0?28.3+.7*(1-(.345+cos(a)*rr-.17)/.36):28.4+.9*(1-(.345+cos(a)*rr-.17)/.36)}); }
      for(let i=0;i<22;i++){ const l=i<11?0:i<18?1:2, n=[11,7,4][l], a=i*2.4, q=[.085,.050,.020][l]*(.7+.3*hash(i,8)); P.fb.push({h:1,p:V(cos(a)*q,.318+l*.046+.010*hash(i,9),.020+sin(a)*q*.8),r:[.0235,.0215,.0200][l],on:19.7+l*.45+.5*hash(i,7),off:26.95+.25*(2-l)+.30*hash(i,3)}); }
      P.foam=swarm(S,P.fb.length,foamGeo,fm); P.float=swarm(S,46,foamGeo,fm); P.splash=swarm(S,60,dropGeo,waterMat()); P.shake=swarm(S,110,dropGeo,waterMat()); P.drip=swarm(S,46,dropGeo,waterMat()); P.run=swarm(S,54,dropGeo,waterMat());
      /* 水瓢 */ const lad=P.lad=K.group(S); const cup=K.put(lad,new THREE.CylinderGeometry(.026,.021,.028,24,1,true),new THREE.MeshStandardMaterial({color:0x6fb7cf,roughness:.5,side:THREE.DoubleSide}),0,0,.052); K.put(lad,new THREE.CylinderGeometry(.021,.021,.003,24),K.M(0x5ea8c2),0,-.013,.052); const hd=K.put(lad,new THREE.CapsuleGeometry(.0050,.066,4,8),K.M(0xfdf3dc),0,.004,-.004); hd.rotation.x=PI/2; P.lw=K.put(lad,new THREE.CylinderGeometry(.0245,.022,.003,24),new THREE.MeshStandardMaterial({color:0x9fdcf0,roughness:.1,transparent:true,opacity:.85}),0,.006,.052);
      P.stream=K.put(S,new THREE.CylinderGeometry(1,1,1,12,1,true),new THREE.MeshStandardMaterial({color:0xb5e4f4,roughness:.1,transparent:true,opacity:.62,depthWrite:false})); P.stream.castShadow=false;
      /* 毛巾 */ const nu=18,nv=14, tg=new THREE.BufferGeometry(), I=[]; P.tn=[nu,nv]; tg.setAttribute('position',new THREE.BufferAttribute(new Float32Array((nu+1)*(nv+1)*3),3)); const col=new Float32Array((nu+1)*(nv+1)*3), ca=new THREE.Color(0xfdf3dc), cb=new THREE.Color(0x7fbfd0); for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ (i===2||i===nu-2||i===3||i===nu-3?cb:ca).toArray(col,(j*(nu+1)+i)*3); if(i<nu&&j<nv){ const a=j*(nu+1)+i,b=a+nu+1; I.push(a,b,a+1,a+1,b,b+1); } } tg.setAttribute('color',new THREE.BufferAttribute(col,3)); tg.setIndex(I); P.towel=K.put(S,tg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.96,side:THREE.DoubleSide})); P.towel.frustumCulled=false; return P; },
  props(t,H,K,P){ const s0=K.pop(t,ON,OFF); for(const s of P.st){ s.visible=s0>.01; s.scale.setScalar(max(1e-3,s0)); } P.tub.visible=s0>.01; P.tub.scale.setScalar(max(1e-3,s0)); P.tub.position.y=K.hop(t,ON,OFF); P.water.position.y=WL+.0018*sin(t*9)*W(9,9.4,30,31,t)-.010*E(30.4,31,t);
    const dy=H.dog?.yaw||0;
    P.foam.each((i,p,z)=>{ const f=P.fb[i], a=E(f.on,f.on+.55,t), b=E(f.off,f.off+.45,t); if(a<=0||b>=1) return 0; const q=f.p, d=.055*b; p.copy(f.h?H.head(q.x*(1+b*.6)+(q.x<0?-1:1)*b*.16,q.y-b*b*.20,q.z):H.body(q.x*(1+b*.25),q.y-d*2.2,q.z)); z.set(1,.92,1); return f.r*a*(1-b)*(1+.06*sin(t*3+i)); });
    P.float.each((i,p,z)=>{ const on=12+15*hash(i,6)*(i%2?1:.5), a=hash(i,1)*2*PI, q=Math.sqrt(.35+.62*hash(i,2)), s=E(on,on+.7,t)*s0; if(s<=0||s0<.02) return 0; p.set(TB.x+cos(a+.05*sin(t*.7+i))*(RX-.022)*q,WL+.004+P.tub.position.y,TB.z+sin(a+.05*sin(t*.7+i))*(RZ-.022)*q); z.set(1,.72,1); return (.009+.011*hash(i,3))*s; });
    const at=(j)=>{ const a=hash(j,1)*2*PI; return V(TB.x+cos(a)*RX*.75,WL+.01,TB.z+sin(a)*RZ*.75); };
    if(t<20) spray(P.splash,t,{t0:9.02,t1:9.82,life:.62,from:at,vel:j=>{ const a=hash(j,1)*2*PI; return V(cos(a)*.16,.34+.30*hash(j,2),sin(a)*.18); },g:1.7,size:.0075}); else spray(P.splash,t,{t0:30.35,t1:31.0,life:.5,from:at,vel:j=>{ const a=hash(j,1)*2*PI; return V(cos(a)*.10,.22+.22*hash(j,2),sin(a)*.10); },g:1.7,size:.006});
    spray(P.shake,t,{t0:31.5,t1:33.55,life:.52,from:(j)=>H.body((hash(j,1)*2-1)*.12,.40+.12*hash(j,2),-.2+.42*hash(j,3)),vel:j=>{ const a=hash(j,6)*2*PI, r=.34+.34*hash(j,7); return V(cos(a)*r,.20+.36*hash(j,8),sin(a)*r*.7); },g:1.5,size:.0062});
    spray(P.drip,t,{t0:26.5,t1:33.2,life:.42,from:(j)=>H.body((hash(j,1)<.5?-1:1)*.15,.27,-.2+.40*hash(j,3)),vel:()=>V(0,-.02,0),g:1.1,size:.0045,floor:t<30.6?WL:.006});
    /* 水沿著背往兩邊流下來 */ P.run.each((i,p,z)=>{ const per=.95, u=t-26.75-hash(i,4)*per, k=Math.floor(u/per), e=(u-k*per)/per; if(u<0||t>30.3) return 0; const j=i+k*61, a=(hash(j,1)<.5?-1:1)*(.10+1.75*e*e*(.5+.5*e)+.4*e), zz=-.20+.30*hash(j,2); p.copy(H.body(sin(a)*.196,.338+cos(a)*.172,zz)); z.set(.8,1.25,.8); return .0085*(.6+.6*hash(j,3))*E(0,.12,e)*(1-E(.80,1,e))*W(26.7,26.9,29.7,30.3,t); });
    /* 水瓢 */ const ls=s0, inH=E(24.2,24.36,t)-E(30.35,30.5,t), yA=H.pos('a').yaw, tilt=W(26.55,26.85,27.55,27.8,t)+W(28.45,28.75,29.35,29.6,t); P.lad.visible=ls>.02; P.lad.scale.setScalar(max(1e-3,ls)); P.lad.position.copy(STA).add(LADAT).lerp(H.palm('a',0).add(V(0,.012,0)),inH); if(inH<.02) P.lad.position.y=STH*s0+.018; P.lad.rotation.set(.95*tilt,inH<1?-2.4+(K.near(-2.4,yA)+2.4)*inH:yA,0,'YXZ'); P.lw.visible=t>25.85&&tilt<.75&&(t<26.9||t>28.1)&&t<29.0;
    P.lad.updateMatrixWorld(true); const pour=tilt>.55; P.stream.visible=pour&&ls>.5; if(pour){ const a=H.S.worldToLocal(P.lad.localToWorld(V(0,.002,.079))), top=H.body(0,.470,-.06).y, b=V(a.x-.012,min(top,a.y-.012),a.z); const d=b.clone().sub(a), w=.0068*E(.55,.8,tilt); P.stream.position.copy(a).addScaledVector(d,.5); P.stream.scale.set(w,d.length(),w); P.stream.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); }
    /* 毛巾：先拿在兩手中間，再披到小狗背上 */ const ts=s0, dr=E(35.9,36.6,t), got=E(33.65,34.25,t); P.towel.visible=ts>.02; if(P.towel.visible){ const [nu,nv]=P.tn, pa=P.towel.geometry.attributes.position, L=H.palm('m',0), R=H.palm('m',1), yM=H.pos('m').yaw, f=V(sin(yM),0,cos(yM)), c=L.clone().add(R).multiplyScalar(.5), mid=dr>.5?H.body(0,.5,.03):c, o=.10*sin(t*7)*W(36.8,37.0,40.2,40.5,t);
      for(let j=0;j<=nv;j++) for(let i=0;i<=nu;i++){ const u=i/nu*2-1, v=j/nv*2-1, A=L.clone().lerp(R,(v+1)/2).addScaledVector(R.clone().sub(L).normalize(),v*.018).add(V(0,.010-.052*(u+1),0)).addScaledVector(f,.020+.006*sin(v*7+u*3)); const a=u*1.95+o*.6, rr=.226+.006*(1+sin(v*9+u*5))+(abs(u)>.75?.014*(abs(u)-.75)*4:0), B=H.body(sin(a)*rr,.335+cos(a)*rr*.84,+.030+v*.122+.012*sin(u*5)); A.lerp(B,dr); if(got<1){ const k=(u+1)*2, n0=min(3,Math.floor(k)), f0=k-n0, zz=(n0%2?1-f0:f0)*2-1, F=V(STM.x+v*.040,(STH+.005+.0085*(n0+(f0>.92||f0<.08&&n0?.5:0)))*s0,STM.z+zz*.026*(1-.02*n0)); F.x=STM.x+(F.x-STM.x)*s0; F.z=STM.z+(F.z-STM.z)*s0; A.lerp(F,1-got); A.y+=.03*sin(PI*got); } else A.lerp(mid,1-min(1,ts)); if(A.y<.006) A.y=.006; pa.setXYZ(j*(nu+1)+i,A.x,A.y,A.z); } pa.needsUpdate=true; P.towel.geometry.computeVertexNormals(); } } };

/* ===== 5 挖寶 ===== */
const HO=V(.845,0,3.085), DGX=.625, DGZ=3.085;   // 12-23 10:00 家長：洞離水盆太近 → 往左移
const digging=t=>W(6.3,6.7,9.4,9.8,t)+W(10.4,10.8,13.5,13.9,t);
const digAct={ seconds:44, at:[.54,-.58], leanMax:.40, assist:{m:.08,a:.09},
  move:{m:[[.08,2.87,1.05],[5.0,7.0,.200,2.985,1.45],[19.0,20.8,.420,2.865,1.05,1],[29.5,30.6,.388,2.865,.75,1],[35.1,36.3,.400,2.940,1.05,1],[36.8,37.6,.392,3.035,1.50,1],[42.6,43.6,.392,3.035,.8,1]],
        a:[[.40,2.76,.90],[5.2,7.2,.535,2.745,.75,1],[18.6,20.4,.760,2.835,.95,1],[25.4,26.4,.755,2.850,.55,1],[34.8,36.2,.798,2.880,-1.15,1],[42.6,43.6,.798,2.880,-.7,1]]},
  squat:{m:[[37.3,38.1,41.6,42.7,.60]],a:[[32.6,33.4,34.0,34.9,1],[36.6,37.5,41.7,42.8,.95]]},
  lean:{m:[[7.2,8.0,13.8,14.4,.05],[15.2,15.7,17.2,17.8,.20],[36.8,37.6,41.4,42.4,.03]],a:[[7.6,8.4,13.6,14.4,.12],[21.0,21.8,24.6,25.2,.10],[32.8,33.5,33.9,34.6,.26],[36.8,37.6,41.4,42.4,.02]]},
  face:{m:[[0,'normal'],[5.0,'singOpen'],[6.0,'normal'],[14.2,'normal'],[17.4,'laugh'],[19.0,'normal'],[24.9,'singOpen'],[26.0,'normal'],[27.6,'laugh'],[29.4,'normal'],[34.4,'smile'],[36.0,'normal'],[39.6,'laugh'],[41.2,'normal']],
        a:[[0,'normal'],[5.1,'singOpen'],[6.2,'normal'],[9.8,'smile'],[11.0,'normal'],[14.6,'laugh'],[17.8,'normal'],[24.9,'singOpen'],[26.2,'normal'],[28.0,'laugh'],[29.8,'normal'],[33.9,'smile'],[35.2,'normal'],[39.7,'laugh'],[41.4,'normal']]},
  fx:{m:[[27.7,'laugh'],[40.0,'flower',3]],a:[[14.9,'laugh'],[40.12,'flower',3]]},
  look:{m:[[0,'dog'],[14.3,t=>FH().front('m',0,.20,.16)],[17.6,'mate'],[18.8,'dog'],[33.4,t=>FH().props.bone.position.clone()],[35.8,'dog'],[37.0,t=>FH().head(0,.10,.42)]],a:[[0,'dog'],[6.6,t=>HO.clone()],[10.0,'dog'],[14.3,'mate'],[17.8,'dog'],[32.4,t=>FH().props.bone.position.clone()],[35.4,'dog']]},
  hands:{m:[[[37.0,37.8,[.10,.30,.17]],[41.4,42.2,null]],
            [[15.4,15.9,t=>FH().front('m',-.055,.205+.035*cos(t*11),.150+.012*sin(t*11))],[17.0,17.6,null],[37.6,38.3,T(t=>rub(FH(),-1,t,.04,.475,.115))],[41.3,42.1,null]]],
         a:[[[14.4,14.9,t=>FH().front('a',.030,.475,.262)],[17.5,18.1,null],[32.9,33.6,t=>FH().props.drop.clone().add(V(-.030,.028,-.012))],[34.1,35.0,[.095,.375,.165]],[37.3,38.1,T(t=>rub(FH(),1,t+.8,-.12,.450,.165))],[41.3,42.0,null]],
            [[14.4,14.9,t=>FH().front('a',-.030,.480,.262)],[17.5,18.1,null],[32.9,33.6,t=>FH().props.drop.clone().add(V(.030,.028,-.012))],[34.1,35.0,[-.095,.375,.165]],[41.4,42.1,null]]]},
  dog:{ start:[.40,3.13,1.35],
    move:[[.40,3.13,1.35],[.8,2.3,.50,3.12,1.45,1],[2.7,4.2,DGX,DGZ,1.55,1],[18.0,18.7,DGX+.070,DGZ,1.55,1],[24.7,25.2,DGX-.02,DGZ,1.55,1],[25.2,27.0,.610,3.085,-1.50,1],
      {t0:28.3,t1:33.0,curve:[[.610,3.085],[.42,3.15],[.24,3.06],[.165,2.84],[.32,2.58],[.62,2.515],[.93,2.60],[1.075,2.80],[1.055,2.985],[.985,3.045]],yaw:-1.60,turn:.08,go:1},[33.05,33.6,1.084,3.055,-1.60,1],{t0:34.3,t1:37.0,curve:[[1.084,3.055],[.99,3.21],[.80,3.265],[.655,3.20],[.604,3.02]],yaw:-.03,turn:.36,go:1}],
    look:[[0,null],[4.6,'m'],[5.8,null],[25.4,'a'],[26.4,null],[33.6,'a'],[34.8,null]],
    pose(t,s,H){ const P=s.P, sn=W(.5,1.0,4.1,4.5,t), dg=digging(t); P.sit=1-E(.1,.5,t);
      P.hp+=.62*sn+.05*sin(t*14)*sn; P.bow+=.30*sn; P.hy+=.22*sin(t*2.2)*sn; bark(s,t,4.7); s.wag+=.10; s.wagF=9;
      /* 前腳輪流挖 */ P.bow+=.52*dg; P.hp+=.42*dg; const w=sin(t*19); s.G.FL+=dg*(.22+.50*w); s.G.FR+=dg*(.22-.50*w); s.x+=.006*dg*w; s.F.squeeze=max(s.F.squeeze,(W(7.4,7.45,9.3,9.35,t)+W(11.4,11.45,13.4,13.45,t))>.5?1:0); s.wag+=.18*dg; s.wagF=max(s.wagF,9+5*dg); P.ht+=.05*dg*w; P.hp-=.20*W(9.7,10.0,10.2,10.5,t);
      P.ht+=.16*W(14.4,14.8,15.8,16.2,t); s.F.open=max(s.F.open,.5*W(14.2,14.6,17.4,17.8,t)); s.F.tongue=max(s.F.tongue,.5*W(14.2,14.6,17.4,17.8,t));
      /* 頭伸進洞裡，屁股搖 */ const hd=W(18.2,18.9,24.5,24.95,t); P.bow+=1.05*hd; P.hp+=1.22*hd+.06*sin(t*9)*hd; s.wag+=.24*hd; s.wagF=max(s.wagF,9+7*hd); s.roll+=.055*sin(t*8.5)*hd*W(19,19.4,24,24.4,t); s.G.BL+=.10*sin(t*8.5)*hd; s.G.BR-=.10*sin(t*8.5)*hd;
      const hold=t>24.2&&t<32.75; if(hold) s.F.open=max(s.F.open,.40); P.hp-=.20*W(25.0,25.5,32.0,32.5,t);
      /* 後腳把土踢回去 */ const kk=W(26.95,27.15,28.15,28.3,t), k2=sin(t*21); s.G.BL+=kk*(.10+.50*k2); s.G.BR+=kk*(.10-.50*k2); P.bow+=.10*kk;
      P.bow+=.90*W(32.2,32.65,32.9,33.4,t); P.hp+=.55*W(32.2,32.65,32.9,33.4,t); s.F.open=max(s.F.open,.8*W(32.55,32.75,32.95,33.15,t)); happy(s,t,W(33.6,34.0,35.2,35.6,t));
      P.lie=W(36.95,37.75,44.6,45,t); happy(s,t,W(37.8,38.2,42.4,43,t)); P.hp-=.10*P.lie; P.ht+=.10*sin(t*1.7)*W(37.6,38.4,41.4,42.2,t); } },
  build(S,H,K){ const P={}, snow=H.fest==='xmas', soil=0x8a5a34; P.drop=V(.742,.018,3.005);
      /* 洞：中間深、邊邊淺 */ const n=44, hg=new THREE.CircleGeometry(1,n,0,2*PI), c=[], c0=new THREE.Color(0x2f1c10), c1=new THREE.Color(0x7a4d2c); hg.rotateX(-PI/2); for(let i=0;i<hg.attributes.position.count;i++) (i===0?c0:c1).toArray(c,i*3); hg.setAttribute('color',new THREE.Float32BufferAttribute(c,3)); P.hole=K.put(S,hg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1}),HO.x,.007,HO.z); P.hole.castShadow=false;
      const lumpGeo=new THREE.IcosahedronGeometry(1,2), lp=lumpGeo.attributes.position; for(let i=0;i<lp.count;i++){ const v=V().fromBufferAttribute(lp,i), k=1+.10*sin(v.x*7+v.y*5)+.08*sin(v.z*9); lp.setXYZ(i,v.x*k,v.y*k,v.z*k); } lumpGeo.computeVertexNormals();
      P.rim=swarm(S,34,lumpGeo,K.M(soil,1)); P.rim2=swarm(S,16,lumpGeo,K.M(snow?0xf4f8fb:0x74492a,1)); P.fly=swarm(S,90,lumpGeo,K.M(soil,1)); P.back=swarm(S,60,lumpGeo,K.M(soil,1));
      P.spots=[0,1,2,3].map(i=>K.oval(S,0x7a4a28,0,0,0,.010,.013,.004)); 
      /* 大骨頭 */ const sh=new THREE.Shape(), L=.052,h=.0125; sh.moveTo(-L,h); sh.lineTo(L,h); sh.bezierCurveTo(L-.004,h+.026,L+.036,h+.026,L+.027,.001); sh.bezierCurveTo(L+.036,-h-.026,L-.004,-h-.026,L,-h); sh.lineTo(-L,-h); sh.bezierCurveTo(-L+.004,-h-.026,-L-.036,-h-.026,-L-.027,-.001); sh.bezierCurveTo(-L-.036,h+.026,-L+.004,h+.026,-L,h);
      const bg=new THREE.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:true,bevelThickness:.0085,bevelSize:.0075,bevelOffset:-.005,bevelSegments:6,curveSegments:16}); bg.center(); P.bone=K.group(S); K.put(P.bone,bg,K.M(0xfbf1da,.6)); return P; },
  props(t,H,K,P){ const o=E(6.6,13.4,t), cl=E(27.1,28.35,t), r=.082*o*(1-cl); P.hole.visible=r>.004; P.hole.scale.set(max(.001,r),1,max(.001,r*.88));
    const fade=1-E(29.5,38,t);
    P.rim.each((i,p,z)=>{ const a=hash(i,1)*2*PI, on=6.8+6*hash(i,2), s=E(on,on+.5,t)*(1-.55*cl)*fade; if(s<=0) return 0; const q=(.086+.030*hash(i,3))*(1-cl*.75*hash(i,4)); p.set(HO.x+cos(a)*q,.004,HO.z+sin(a)*q*.86); z.set(1,.62,1); return (.010+.011*hash(i,5))*s; });
    P.rim2.each((i,p,z)=>{ const a=i/16*2*PI+.3, on=7+5*hash(i,2), s=E(on,on+.5,t)*(1-.7*cl)*fade; if(s<=0) return 0; p.set(HO.x+cos(a)*.108,.003,HO.z+sin(a)*.092); z.set(1.2,.5,1.1); return (.010+.006*hash(i,5))*s; });
    const paw=j=>V(HO.x-.055+.03*hash(j,1),.022,HO.z+(hash(j,2)-.5)*.07);
    if(t<10.1) spray(P.fly,t,{t0:6.5,t1:9.7,life:.70,from:paw,vel:j=>V(-.62-.30*hash(j,3),.46+.26*hash(j,4),(hash(j,5)-.5)*.30),g:1.9,size:.0085}); else spray(P.fly,t,{t0:10.6,t1:13.8,life:.70,from:paw,vel:j=>V(-.66-.30*hash(j,3),.48+.26*hash(j,4),(hash(j,5)-.5)*.30),g:1.9,size:.0085});
    spray(P.back,t,{t0:27.0,t1:28.4,life:.46,from:j=>V(HO.x-.135+.03*hash(j,1),.02,HO.z+(hash(j,2)-.5)*.08),vel:j=>V(.28+.14*hash(j,3),.30+.14*hash(j,4),(hash(j,5)-.5)*.12),g:1.7,size:.008});
    /* 市長褲子上的土 */ const A=H.PP.m; P.spots.forEach((q,i)=>{ const on=12.2+i*.45, off=15.9+i*.28, s=E(on,on+.1,t)*(1-E(off,off+.15,t)); q.visible=s>.01; if(!q.visible) return; const k=A.knees[i%2]; q.position.copy(H.toS(i<2?k:k.parent,.008*(i-1),i<2?-.018-.012*i:-.075-.010*i,.0415)); q.rotation.y=H.pos('m').yaw; q.scale.set(.0085*s+.0025*(i%3),(.0095+.002*(i%2))*s,.0035*s); });
    /* 骨頭 */ const b=P.bone, dy=H.dog?.yaw||0, m=H.mouth(0,.004,.338), hold=()=>H.palms('a').add(V(0,.020,0)).addScaledVector(V(sin(H.pos('a').yaw),0,cos(H.pos('a').yaw)),.012), u=E(33.6,33.75,t), one=E(36.4,37.0,t);
      const lay=E(32.75,32.98,t), hp=hold().lerp(H.palm('a',1).add(V(0,.024,0)).addScaledVector(V(sin(H.pos('a').yaw),0,cos(H.pos('a').yaw)),.016),one); b.position.copy(m).lerp(P.drop,lay).lerp(hp,u); b.visible=t>18.9&&K.pop(t,-1,41.5)>.02; const yy=dy*(1-lay)+(-.15)*lay; b.rotation.set(-PI/2*lay*(1-u),(yy)*(1-u)+(H.pos('a').yaw)*u,0,'YXZ'); b.scale.setScalar(max(1e-3,K.pop(t,-1,41.5))); if(t<24.5){ b.position.y=min(b.position.y,-.03); } } };

/* ===== 6 躲貓貓 ===== */
const HID=[2.445,1.90], PEEK=[2.015,1.712], KY=-.53;
const hideAct={ seconds:43, leanMax:.36, assist:{m:.07},
  move:{m:[[.970,2.420,1.80],[11.6,12.4,.978,2.415,1.20,1],[17.4,18.4,.978,2.415,.45,1],[22.6,23.6,.978,2.415,1.70,1],{t0:27.2,t1:31.6,curve:[[.978,2.415],[1.05,2.20],[1.15,1.97],[1.405,1.845]],yaw:.35,turn:.14},[37.6,38.6,1.405,1.845,.15,1]],
        a:[[1.408,2.245,-1.00],[.6,1.4,1.44,2.215,-.2,1],{t0:1.6,t1:9.2,curve:[[1.44,2.215],[1.60,2.05],[1.82,1.87],[2.10,1.74],[HID[0],HID[1]]],yaw:-.55,turn:.10,go:1},{t0:18.8,t1:22.6,curve:[[HID[0],HID[1]],[2.20,1.73],[PEEK[0],PEEK[1]]],yaw:-.62,turn:.16},[28.45,29.1,1.775,1.850,-.75,1],[37.6,38.6,1.765,1.845,-.40,1]]},
  tiptoe:(k,t)=>k==='a'?W(1.6,2.0,8.8,9.2,t)+W(18.8,19.2,22.3,22.6,t):0,
  squat:{m:[[.5,1.4,10.2,11.2,.78]],a:[[9.0,9.8,17.8,18.6,.35]]},
  lean:{m:[[1.0,1.7,9.8,10.4,.05]],a:[[22.5,23.0,28.2,28.4,.06]]},
  tilt:{a:[[22.4,23.0,28.0,28.4,.10]]},
  headTilt:{a:[[22.4,23.0,28.0,28.4,.10]]},
  nod:{m:[],a:[]},
  hop:(k,t)=>k==='a'?.075*bump(28.55,.42,t)+.040*bump(34.2,.36,t)+.040*bump(35.1,.36,t):0,
  face:{m:[[0,'normal'],[2.2,'smile'],[4.0,'normal'],[7.0,'smile'],[8.6,'normal'],[13.4,'smile'],[15.0,'normal'],[18.6,'singOpen'],[19.6,'normal'],[23.0,'smile'],[24.4,'normal'],[28.8,'laugh'],[30.6,'normal'],[33.4,'laugh'],[36.4,'normal'],[38.4,'smile'],[40.0,'normal']],
        a:[[0,'normal'],[.9,'smile'],[2.0,'normal'],[23.0,'smile'],[25.0,'normal'],[28.5,'singOpen'],[29.6,'laugh'],[31.6,'normal'],[33.6,'laugh'],[36.6,'normal'],[38.6,'smile'],[40.2,'normal']]},
  fx:{m:[[33.9,'laugh'],[38.6,'flower',3]],a:[[29.7,'laugh'],[33.98,'laugh'],[38.72,'flower',3]]},
  look:{m:[[0,'mate'],[1.2,'dog'],[4.6,t=>V(1.95,.3,1.8)],[6.2,'dog'],[19.8,'dog'],[23.0,t=>V(1.9,.3,1.7)],[24.6,'dog'],[31.6,'mate'],[33.0,'dog'],[38.8,'mate'],[40.2,'dog']],a:[[0,'dog'],[1.5,null],[3.2,'dog'],[4.8,null],[9.4,t=>V(1.6,.25,2.4)],[28.4,'dog'],[38.9,'mate'],[40.3,'dog']]},
  hands:{m:[[[1.3,2.1,T(t=>FH().head(-.105,.150+.004*sin(t*3),.215))],[8.6,9.3,[.11,.29,.15]],[10.4,11.1,null],[18.3,18.9,t=>FH().front('m',.225,.40+.012*sin(t*6),.105)],[20.6,21.3,null],[33.0,33.4,t=>clp('m',1,t)],[37.4,38.0,null]],
            [[1.3,2.1,T(t=>FH().head(-.020,.160+.004*sin(t*3),.262))],[8.6,9.3,[-.11,.29,.15]],[10.4,11.1,null],[18.3,18.9,t=>FH().front('m',-.225,.40+.012*sin(t*6),.105)],[20.6,21.3,null],[33.0,33.4,t=>clp('m',-1,t)],[37.4,38.0,null]]],
         a:[[[1.4,2.0,t=>FH().front('a',.155,.36,.10)],[8.8,9.4,null],[22.6,23.2,[.10,.36,.15]],[28.2,28.4,[.07,.40,.18]],[28.55,28.85,t=>FH().front('a',.215,.55+.010*sin(t*9),.06)],[31.2,31.9,null],[33.2,33.6,t=>clp('a',1,t)],[37.4,38.0,null]],
            [[.7,1.1,t=>FH().front('a',-.020,.475,.268)],[1.7,2.3,t=>FH().front('a',-.155,.36,.10)],[8.8,9.4,null],[22.6,23.2,[-.10,.36,.15]],[28.2,28.4,[-.07,.40,.18]],[28.55,28.85,t=>FH().front('a',-.215,.55+.010*sin(t*9+1),.06)],[31.2,31.9,null],[33.2,33.6,t=>clp('a',-1,t)],[37.4,38.0,null]]]},
  dog:{ start:[1.183,2.210,.05],
    move:[[1.183,2.210,.05],{t0:12.0,t1:14.4,curve:[[1.183,2.210],[1.27,2.05],[1.20,1.89],[1.07,1.79]],yaw:-2.2,turn:.24},{t0:15.4,t1:19.4,curve:[[1.07,1.79],[.89,1.97],[.695,2.22],[.66,2.52],[.84,2.76],[1.08,2.755]],yaw:-2.85,turn:.14,go:1},
      [22.4,23.2,1.10,2.745,2.45,1],{t0:23.6,t1:27.8,curve:[[1.10,2.745],[1.31,2.57],[1.455,2.39],[1.525,2.20]],yaw:2.52,turn:.10},[30.4,31.2,1.505,2.165,2.25,1],[36.4,37.5,1.480,2.150,.62,1]],
    spin:[[34.0,36.0,1]],
    look:[[0,null],[9.6,t=>V(1.9,.3,2.6)],[10.5,t=>V(.45,.3,2.6)],[11.3,'m'],[12.0,null],[19.2,'m'],[21.6,null],[22.6,t=>V(PEEK[0],.27,PEEK[1])],[31.4,'a'],[33.9,null],[36.2,null],[38.6,'a'],[39.6,null],[40.15,'m'],[41.4,null]],
    pose(t,s,H){ const P=s.P; P.lie=1-E(10.7,11.5,t); P.hp+=.05*P.lie; s.F.sleep=max(s.F.sleep,t>1.5&&t<8.9?1:0); s.wag=.10+.1*E(9,10,t); P.ht+=.20*W(11.2,11.6,12.0,12.4,t)-.18*W(19.6,20.0,21.0,21.4,t);
      const sn=W(12.3,12.8,14.9,15.4,t)+W(15.7,16.2,18.4,18.9,t); P.hp+=.60*sn+.04*sin(t*14)*sn; P.bow+=.22*sn; 
      P.sit+=W(19.6,20.2,21.8,22.3,t); /* 發現了：停住、豎起來、慢慢靠近 */ P.hp-=.10*W(22.8,23.1,23.5,23.9,t); P.hp+=.12*W(24,24.6,27.4,28,t); P.bow+=.14*W(24,24.6,27.2,27.8,t); s.wag=max(s.wag,.18*E(22.8,23.4,t)); bark(s,t,28.2);
      happy(s,t,W(29.2,29.6,39.6,40.4,t)); const j=bump(31.5,.44,t)+bump(32.35,.44,t); s.y+=.085*j; s.G.FL-=.40*j; s.G.FR-=.40*j; s.G.BL+=.45*j; s.G.BR+=.45*j; P.bow+=.20*(W(31.25,31.4,31.48,31.6,t)+W(32.1,32.25,32.33,32.45,t));
      P.sit+=E(37.4,38.1,t); s.wag+=.10*E(28,29,t); s.wagF=max(s.wagF,7+5*E(28,29,t)); } } };
const clp=(k,i,t)=>{ const H=FH(), sc=k==='m'?.56:.448, w=.018+.043*(.5+.5*cos(t*(k==='m'?11:11.7))); return H.front(k,i*w/sc,.46,.24); };
export const PLAY_B={dogBath:bathAct,dogDig:digAct,dogHide:hideAct};
