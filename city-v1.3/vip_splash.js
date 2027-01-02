/* 12-22 Avery 撥水池的水（家長同意的分鏡；Avery 單人，40 秒，用市政廳 Lv4 真的水池）
   12-22 家長改：0～6 走到池邊、趴著看水 → 6～14 手指點水，水波散開 → 14～23 兩手左右撥水、再往上捧水潑起來（水花多一點、像真的水）→ 24～ 靈光乍現（不要突然嚇一跳），放兩艘小紙船、推出去、揮手、甩甩手、退回來。
   水池（12-22 實際量市政廳 Lv4 smallFountain）：中心 (0,1.8)、石盆半徑 .42（底 .44）、盆口高 .20、水面半徑 .36 高 .215；地面 .05。六道水柱落在 0、60、120…度，所以站在 210 度（兩道中間）。
   Lv5 的水池太高（水面到肩膀），撥不到，這個動作只能用在 Lv4。 */
import * as THREE from 'three';
import { createSkirt } from './vip_skirt.js?v=m1224x';
import { faceAt, playFx, fxTables } from './vip_act_fx.js?v=astro0102u';
import { placeBody, legTo, keep, ANK } from './vip_pose.js?v=x1';
import { SPL } from './vip_ix.js?v=s1';
const {sin,cos,PI,abs,max,min,exp}=Math, V=(...p)=>new THREE.Vector3(...p), lerp=THREE.MathUtils.lerp, clamp=THREE.MathUtils.clamp, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), SC=.448;
const POOL={x:0,z:1.8,rim:.42,base:.44,water:.36,top:.20,surf:.216,ground:.05}, STAND=.487, BACK=.27, ANG=210*PI/180;
/* 走過去的起點：路線把 Avery 帶到這裡、面向水池（遊戲和測試頁都用這個） */
export const splashStart=(p=POOL)=>{ const d=STAND+BACK, x=p.x+d*cos(ANG), z=p.z+d*sin(ANG); return {at:[x,z],face:[p.x,p.z],ground:p.ground}; };
const MOVE=BACK/SC, CEN=STAND/SC, WY=(POOL.surf-POOL.ground)/SC, RY=(POOL.top-POOL.ground)/SC, EDGE=(STAND-POOL.water)/SC, RIMZ=(STAND-POOL.rim)/SC;   // 都換成人的比例；z 從她的腳算起
const TAPS=[[6.95,1,-.060,.055],[8.25,1,.005,.085],[9.60,0,.070,.050],[10.85,1,-.085,.075],[11.75,0,.040,.090],[12.70,1,-.020,.045]];   // 秒、哪隻手（1 右）、x、離水邊多遠
const SW0=14.0, SW1=18.4, UPS=[19.35,20.75,22.15], IDEA=24.4, BOATS=[[26.4,28.1,28.9],[31.25,32.95,33.75]];   // 往上潑三次；兩艘船：[出現、放到水面、推]
const BOAT=2.1;   // 12-24 16:26 家長：紙船大一點、粉紅色（原本 1.15）
const PUT=32.95, PUSH=33.75;
const FACES=[[0,'normal'],[2.4,'smile'],[5.5,'smile'],[6.6,'normal'],[7.3,'smile'],[9.2,'normal'],[10.0,'smile'],[12.0,'singOpen'],[13.2,'smile'],[15.2,'laugh'],[17.0,'smile'],[18.2,'singOpen'],[19.4,'laugh'],[20.6,'smile'],[20.9,'laugh'],[22.0,'singOpen'],[22.9,'smile'],[24.35,'normal'],[24.9,'singOpen'],[26.2,'smile'],[27.6,'normal'],[28.5,'smile'],[29.4,'singOpen'],[30.6,'smile'],[32.3,'normal'],[33.3,'smile'],[34.3,'singOpen'],[35.4,'smile'],[37.1,'laugh'],[39.5,'smile'],[41.1,'normal']];
const FX=fxTables.splash=[[4.0,'flower',null,3],[15.4,'laugh'],[19.5,'rainbow'],[IDEA,'idea',[1]],[29.5,'flower',null,3],[34.1,'flower',null,3],[37.1,'joystar',[0,1]]];   // 12-24 16:27 家長：最後甩手拿掉，改成新的超級開心（拍手加星星）
export const splashFace=t=>faceAt(FACES,t), splashFx=(out,t)=>playFx(out,FX,t);
export const SPLASH={POOL,TAPS};

export function makeBoat(col='#fffaf0'){ const g=new THREE.Group(), pos=[], P=V, add=(...v)=>v.forEach(p=>pos.push(p.x,p.y,p.z));   // 摺紙船：船身兩片、船頭船尾尖、中間小三角帆
  const L=.062,W=.021,H=.022, a=P(-L,H*1.15,0), b=P(L,H*1.15,0), k1=P(-L*.55,0,0), k2=P(L*.55,0,0), s1=P(0,H*.80,W), s2=P(0,H*.80,-W), top=P(0,.056,0), i1=P(-L*.42,H*.62,0), i2=P(L*.42,H*.62,0);
  add(k1,k2,s1, k1,s1,a, k2,b,s1, k2,k1,s2, k1,a,s2, k2,s2,b, i1,i2,top, a,s1,i1, b,i2,s1, a,i1,s2, b,s2,i2);
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.38,roughness:.85,side:THREE.DoubleSide}))); const st=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshStandardMaterial({color:'#fff6df',roughness:.6})); st.scale.set(.0075,.0075,.0018); st.position.set(0,.035,.001); g.add(st); keep(g); return g; }

export function installSplash(ctx){
  const {out,body,head,legs,knees,ankles,rigs,dress,poseHand,inner,hopS}=ctx, rest=legs.map(l=>l.position.clone()); let root=null, rings=null, drops=null, boats=null, skirt=null;
  const wm=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide});
  function build(){ root=new THREE.Group(); root.scale.setScalar(SC); out.obj.add(root);
    /* 水波：柔邊、兩道波峰 */
    const cv=document.createElement('canvas'); cv.width=cv.height=256; const g2=cv.getContext('2d'), gr=g2.createRadialGradient(128,128,40,128,128,127);
    for(const [o,a] of [[0,0],[.30,.05],[.44,.40],[.52,.10],[.70,.18],[.86,.95],[.93,.55],[1,0]]) gr.addColorStop(o,'rgba(255,255,255,'+a+')'); g2.fillStyle=gr; g2.fillRect(0,0,256,256);
    wm.map=new THREE.CanvasTexture(cv); const pg=new THREE.PlaneGeometry(2,2);
    rings=Array.from({length:30},()=>{ const m=new THREE.Mesh(pg,wm.clone()); const c=m.userData.c={value:new THREE.Vector3(0,0,1)};
      m.material.onBeforeCompile=s=>{ s.uniforms.uPool=c; s.vertexShader='varying vec2 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vP=position.xy;'); s.fragmentShader='varying vec2 vP; uniform vec3 uPool;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.a*=1.-smoothstep(uPool.z*.965,uPool.z,length(vP-uPool.xy));'); }; m.rotation.x=-PI/2; m.visible=false; root.add(m); return m; });
    /* 水珠：小、透明，順著飛的方向拉長 */
    drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,9,7),new THREE.MeshPhysicalMaterial({color:'#eafaff',roughness:.05,transparent:true,opacity:.86,emissive:'#9fdcf2',emissiveIntensity:.42,depthWrite:false}),ND); drops.frustumCulled=false; root.add(drops);
    boats=[makeBoat('#ff7fb0'),makeBoat('#ffa3c8')]; root.add(...boats); keep(root); rings.forEach(r=>r.castShadow=false); drops.castShadow=false; if(dress) skirt=createSkirt(dress); }
  /* 水波：一個點擴散兩圈；超出水面範圍的部分用大小限制 */
  const W0=V(0,WY+.004,MOVE);
  const RING=2.0;   // 12-24 16:26 家長：水的紋路大一點
  function ripple(k,x,z,u,size=.13,op=.75){ const m=rings[k%rings.length]; if(u<=0||u>=1) return; const zz=EDGE+z, r=.016+size*RING*Math.sqrt(u); m.userData.c.value.set(-x/r,(zz-CEN)/r,POOL.water/SC/r); m.visible=true; m.position.set(x,W0.y+.0006*k,MOVE+zz); m.scale.setScalar(r); m.material.opacity=op*(1-u)*min(1,u*8); }
  const ND=620, M4=new THREE.Matrix4(), Q4=new THREE.Quaternion(), Y1=V(0,1,0), DV=V(), DP=V(), DS=V(); let dk=0;
  function drop(p0,v,age,life,s){ if(age<0||age>life||dk>=ND) return; const y=p0.y+v.y*age-1.9*age*age, z=p0.z+v.z*age; if(y<WY-.004&&age>.05&&z>MOVE+EDGE) return;
    DV.set(v.x,v.y-3.8*age,v.z); const sp=DV.length(), k=s*(1-.35*age/life), long=1+.95*min(1,sp/.9); Q4.setFromUnitVectors(Y1,DV.divideScalar(sp||1)); M4.compose(DP.set(p0.x+v.x*age,max(.01,y),z),Q4,DS.set(k/Math.sqrt(long),k*long,k/Math.sqrt(long))); drops.setMatrixAt(dk++,M4); }
  const rnd=(i,a)=>{ const q=sin(i*127.1+a*311.7)*43758.5453; return q-Math.floor(q); };
  function pose(t){
    if(!root) build(); const E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d); root.visible=true; rings.forEach(m=>m.visible=false); dk=0;
    /* 12-24 21:24 對著市長潑：tu＝這一段自己的時間；身體、手、水花都轉向市長 */
    const spl=ctx.out.splS??-1, on9=spl>=0&&spl<90, HITS=on9?SPL.hit:spl===99?[]:UPS, tu=on9?spl:t, toM=on9?ctx.out.mateDir?.()??.9:0, turn9=on9?ease(.1,.9,spl)*(1-ease(8.1,8.9,spl)):0, inY=.62*toM*turn9;
    const up=HITS.reduce((v,a)=>v+ease(a-.12,a+.16,tu)-ease(a+.30,a+.75,tu),0), dipU=HITS.reduce((v,a)=>v+ease(a-.62,a-.22,tu)-ease(a-.12,a+.05,tu),0), bw=(a,b,c,d)=>BOATS.reduce((v,[,,p])=>v+ease(p+a,p+b,t)-ease(p+c,p+d,t),0);
    /* 走過去、最後退回來 */
    const go=E(.35,2.15)-E(39.5,41.35), mv=W(.35,.6,1.9,2.15)+W(39.5,39.75,41.05,41.35), stride=.40*sin(2*PI*1.35*(t<20?t-.35:t-39.5))*mv; inner.position.set(0,0,BACK*go); inner.rotation.set(0,inY,0); const mv9=on9?sin(PI*ease(.1,.9,spl))+sin(PI*ease(8.1,8.9,spl)):0;
    /* 上身：趴著看 → 點水 → 撥水 → 站直 → 放船 */
    const near=W(2.3,3.1,23.2,24.1), low=E(6.2,6.9)*(1-E(23.0,23.9)), boatIn=bw(-1.85,-.95,.45,1.15), q=(t-SW0)*PI*1.62, sw=W(SW0,SW0+.5,SW1,SW1+.5), press=0;
    const lean=.40*near*(1-low)+.56*low+.56*boatIn-.10*up+.05*dipU+.03*sin(t*1.8)*(1-near), twist=.15*sin(q)*sw, shiver=0;
    const laugh=.7*W(15.2,15.5,16.7,17.0)+.7*W(20.9,21.2,21.7,22.0);
    const local=placeBody(body,{lean,yaw:twist+.05*shiver+.30*toM*turn9,roll:-.03*sin(q)*sw,drop:.012*(near+boatIn)-.004*laugh*abs(sin(t*11)),z:-.028*(near+boatIn)});
    legs.forEach((_,i)=>{ const g=i?-1:1, a=(i?-1:1)*stride, f=V(g*.064,ANK+max(0,-a*(t<20?1:-1))*.05+.028*mv9*max(0,sin(spl*13+(i?PI:0))),.19*a); legTo({body,legs,knees,ankles},i,f,{fwd:V(g*.12,0,1),pitch:0,yaw:g*.12,rest}); });
    /* 手 */
    const surf=(x,z,y=0)=>V(x,WY+.030+y,EDGE+z), rim=s=>V(s*.150,RY+.034,RIMZ+.045), base=s=>V(s*.165,.285,.03);
        rigs.forEach((r,i)=>{ const s=i?-1:1, w=W(2.45,3.05,39.6,40.1); let p=rim(s);   // 先算盆口、水面上的點，再換成身體座標
      if(t<14.3) for(const [at,hand,x,z] of TAPS) if(hand===i){ const k=ease(at-.55,at-.12,t)-ease(at+.22,at+.62,t); if(k>0) p.lerp(surf(x,z,.050*(1-ease(at-.16,at,t)+ease(at+.06,at+.24,t))),k); }
      if(t>13.5&&t<23.8) p.lerp(surf(s*.072+.066*sin(q)*sw,.050+.020*cos(q)*sw-.012*up,-.004+.030*abs(cos(q))*.5*sw-.014*dipU+.125*up),W(13.55,14.15,22.9,23.5));   // 左右撥 → 兩手捧水往上潑
      p=local(p); const go2=(v,k)=>{ if(k>0) p.lerp(v,k); };
      go2(V(s*.168,.300,.035),E(23.2,24.0));                                               // 站直以後手放下來
      if(i===0) go2(V(.118,.545,.140),W(24.45,24.85,25.7,26.15));                             // 想到了
      for(const [o,pt_,ps] of BOATS){ const w4=(a,b,c,d)=>ease(a,b,t)-ease(c,d,t);
        go2(V(s*.112,.420,.170),w4(o-.15,o+.15,pt_-.05,pt_+.35));                             // 拿船
        go2(local(surf(s*.116,.070,.022)),w4(pt_-1.0,pt_-.15,pt_+.05,pt_+.65));               // 放到水面
        if(i) go2(local(surf(.004,.022+.050*ease(ps-.15,ps+.25,t),.014)),w4(ps-.60,ps-.15,ps+.30,ps+.90)); }   // 輕輕推
      if(i) go2(V(-.225+.045*sin(2*PI*2.2*(t-35.1)),.585,.120),W(34.8,35.3,36.5,36.95));      // 跟小船揮手
      if(w>.001) poseHand(r,p,w,true,V(s*.85,-.6,-.45)); });
    skirt?.drape({body,legs,knees,sit:0,t,things:go>.5?[{p:V(0,(POOL.top-POOL.ground)/2/SC,CEN+MOVE*(1-go)),r:POOL.base/SC+.004,h:RY/2}]:[]});
    /* 頭：看水、看水波、看小船 */
    const h=head.rotation, watch=W(28.8,29.4,30.9,31.3)+W(33.6,34.2,37.0,37.6); h.set(.30*W(2.4,3.0,6.0,6.5)-.26*low-.28*boatIn-.26*near*(1-low)+.30*bw(-2.55,-2.15,-1.75,-1.15)+.16*watch-.14*W(24.5,24.8,25.6,26.0)-.10*up-.17*laugh,.34*(W(3.4,3.9,4.3,4.8)-W(4.7,5.2,5.6,6.1))+.30*watch*(t<31.3?E(28.8,31):E(33.6,38))-twist*.5+.42*shiver,.04*laugh*sin(t*12));
    for(const [at,hand,x] of TAPS) h.y+=(hand?-.10:.12)*(ease(at-.5,at-.1,t)-ease(at+.4,at+.9,t)); h.z+=.12*W(8.8,9.2,9.7,10.1)-.10*W(12.9,13.2,13.6,13.9);
    /* 水波 */
    let k=0; for(const [at,,x,z] of TAPS) for(const d of [0,.22]){ ripple(k++,x,z,(t-at-d)/1.7,.15,.8-.25*(d>0)); if(k>7) k=0; }
    if(t>SW0&&t<SW1+1.6) for(let i=0;i<8;i++){ const at=SW0+.31+i*.617; if(at<SW1+.2) for(const d of [0,.14]) ripple(8+(i%4)*2+(d>0),(i%2?-1:1)*(.06+.05*d*7),.045+.03*(i%3),(t-at-d)/1.25,.18,.75); }
    if(!on9&&spl!==99) for(const [i,a] of UPS.entries()) for(const [n,d] of [0,.13,.30,.62].entries()) ripple(16+(i%2)*4+n,(n%2?-1:1)*.035*(n>0),.06+.02*n,(t-a-d)/1.5,.26,.85);
    for(const [b,[,pt_,ps]] of BOATS.entries()) for(const [i,at] of [pt_,ps,ps+.55].entries()) ripple(24+b*3+i,(b?-.03:.03)+.02*i,.055+.03*i,(t-at)/1.6,.13,.6);
    /* 水花：左右撥時順著手的方向甩出一片；往上潑時像一朵打開的水花，水珠掉回水面再彈出小水圈 */
    for(let i=0;i<8;i++){ const at=SW0+.31+i*.617, d=i%2?-1:1; if(at>SW1) break; for(let j=0;j<84;j++){ const f=j/83, fan=(rnd(i,j+20)-.35);
        drop(V(d*(.035+.08*f),WY+.004,MOVE+EDGE+.035+.05*rnd(i,j+31)),V(d*(.14+.62*f*rnd(i,j)+.12),.52+.86*rnd(i,j+9)*(1-.35*f),fan*.60),t-at+.10-.10*f,.92,.0110+.0165*rnd(i,j+3)**2); } }
    if(on9) for(const [n,a] of SPL.hit.entries()){ const B=SPL.big[n], N=Math.round(210*B), sy=sin(toM), cy=cos(toM), rt=(x,z)=>[x*cy+z*sy,z*cy-x*sy];
        for(let j=0;j<N;j++){ const f=rnd(j,2+n), wide=(rnd(j,5+n)-.5), [ox,oz]=rt(wide*.16,.16+.05*rnd(j,6)), sp=(1.05+.95*f)*(.94+.10*n), [vx,vz]=rt(wide*(.55+.25*n),sp); drop(V(ox,WY+.03+.06*rnd(j,7),MOVE+EDGE*.55+oz),V(vx,1.02+.62*rnd(j,3+n)+.10*n,vz),spl-a+.03-.07*rnd(j,8),1.05,(.0105+.0175*rnd(j,9+n)**2)*(.95+.08*n)); }
        for(const [m,d] of [0,.13,.30,.62].entries()) ripple(16+(n%2)*4+m,(m%2?-1:1)*.05*(m>0)+.05,.05+.02*m,(spl-a-d)/1.5,.28,.9); }
    else if(spl!==99) for(const [n,a] of UPS.entries()) for(let j=0;j<130;j++){ const th=2*PI*rnd(j,1+n), out_=rnd(j,2+n), inner_=j%3===0;
        drop(V((rnd(j,5)-.5)*.13,WY+.012,MOVE+EDGE+.055+.04*(rnd(j,6)-.5)),V(cos(th)*(inner_?.10:.30)*(.4+out_),(inner_?1.55:.95)+.55*rnd(j,3+n),.10+max(-.10,sin(th)*(inner_?.10:.30)*(.4+out_))),t-a-.05*rnd(j,8),1.0,.0100+.0165*rnd(j,9+n)**2); }
    for(let n=0;n<TAPS.length;n++) for(let j=0;j<11;j++) drop(V(TAPS[n][2],WY+.004,MOVE+EDGE+TAPS[n][3]),V(.17*cos(j*.57+n),.34+.18*rnd(n,j),.17*sin(j*.57+n)),t-TAPS[n][0]-.02,.42,.0066+.0035*rnd(n,j+4));
    drops.count=dk; drops.instanceMatrix.needsUpdate=true;
    /* 兩艘小紙船：第一艘先漂到右邊慢慢轉，第二艘跟過去，一左一右；最後一起跳一下不見 */
    const held=rigs.map(r=>r.palm.position.clone().applyQuaternion(r.arm.quaternion).add(r.arm.position).applyQuaternion(body.quaternion).add(body.position)); held[0].lerp(held[1],.5).add(V(0,-.016,MOVE*go));
    out.boatHold=held[0].clone();
    for(const [n,boat] of boats.entries()){ const [o,pt_,ps]=BOATS[n], bye=1-hopS.pop, bs=(ctx.out.given?.()?(t>o+.10?1:0):ease(o,o+.35,t)*(1+.12*sin(PI*ease(o,o+.5,t))))*(1-bye);   /* 12-24 市長在旁邊時，紙船是市長給的：接到手上才出現（vip_support_props.js） */  boat.visible=bs>.01; boat.scale.setScalar(max(.001,bs*BOAT)); if(!boat.visible) continue;
      const f=ease(ps-.1,ps+4,t), g=1-(1-clamp((t-ps+.1)/5.2,0,1))**1.8, sg=n?-1:1, side=n?.17:.24, on=ease(pt_-.2,pt_,t);
      const sail=V(sg*side*g*g+.018*sin(t*1.3+n)*f,WY+.004+.0025*sin(t*3.1+n*2),MOVE+EDGE+.060+(n?.20:.27)*g+.012*sin(t*.9+n)*f);
      boat.position.copy(held[0]).lerp(sail,on); boat.position.y+=.05*sin(PI*bye); boat.rotation.set(.05*sin(t*2.7+n)*on,sg*(-1.15*ease(ps,ps+2.3,t))+.10*sin(t*1.1+n)*f,.06*sin(t*3.3+1+n)*on,'YXZ'); }
  }
  function end(){ if(!root) return; root.visible=false; skirt?.restore(); inner.position.set(0,0,0); body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach((l,i)=>{ l.position.copy(rest[i]); l.rotation.set(0,0,0); }); }
  return {pose,end,debug:{get skirt(){return skirt},POOL,WY,EDGE,RY,RIMZ,MOVE,get boats(){return boats},get drops(){return drops}}}; }
