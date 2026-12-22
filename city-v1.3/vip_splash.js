/* 12-22 Avery 撥水池的水（家長同意的分鏡；Avery 單人，40 秒，用市政廳 Lv4 真的水池）
   0～6 走到池邊、趴著看水 → 6～14 手指點水，水波一圈圈散開 → 14～22 兩手左右撥水 → 22～30 水噴到臉，小嚇一跳、甩甩頭、大笑、擦臉 → 30～40 靈光乍現，放小紙船、推它、揮手、甩甩手、退回來。
   水池（12-22 實際量市政廳 Lv4 smallFountain）：中心 (0,1.8)、石盆半徑 .42（底 .44）、盆口高 .20、水面半徑 .36 高 .215；地面 .05。六道水柱落在 0、60、120…度，所以站在 210 度（兩道中間）。
   Lv5 的水池太高（水面到肩膀），撥不到，這個動作只能用在 Lv4。 */
import * as THREE from 'three';
import { createSkirt } from './vip_skirt.js?v=a40';
import { faceAt, playFx, fxTables } from './vip_act_fx.js?v=a40';
import { placeBody, legTo, keep, ANK } from './vip_pose.js?v=a40';
const {sin,cos,PI,abs,max,min,exp}=Math, V=(...p)=>new THREE.Vector3(...p), lerp=THREE.MathUtils.lerp, clamp=THREE.MathUtils.clamp, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), SC=.448;
const POOL={x:0,z:1.8,rim:.42,base:.44,water:.36,top:.20,surf:.216,ground:.05}, STAND=.487, BACK=.27, ANG=210*PI/180;
/* 走過去的起點：路線把 Avery 帶到這裡、面向水池（遊戲和測試頁都用這個） */
export const splashStart=(p=POOL)=>{ const d=STAND+BACK, x=p.x+d*cos(ANG), z=p.z+d*sin(ANG); return {at:[x,z],face:[p.x,p.z],ground:p.ground}; };
const MOVE=BACK/SC, CEN=STAND/SC, WY=(POOL.surf-POOL.ground)/SC, RY=(POOL.top-POOL.ground)/SC, EDGE=(STAND-POOL.water)/SC, RIMZ=(STAND-POOL.rim)/SC;   // 都換成人的比例；z 從她的腳算起
const TAPS=[[6.95,1,-.060,.055],[8.25,1,.005,.085],[9.60,0,.070,.050],[10.85,1,-.085,.075],[11.75,0,.040,.090],[12.70,1,-.020,.045]];   // 秒、哪隻手（1 右）、x、離水邊多遠
const SW0=14.0, SW1=21.4, BIG=22.35, BOAT0=31.25, PUT=32.95, PUSH=33.75;
const FACES=[[0,'normal'],[2.4,'smile'],[4.6,'talk'],[5.5,'smile'],[6.6,'normal'],[7.3,'smile'],[9.2,'normal'],[10.0,'smile'],[12.0,'singOpen'],[13.2,'smile'],[15.2,'laugh'],[17.0,'smile'],[18.2,'singOpen'],[19.4,'laugh'],[21.2,'smile'],[22.6,'normal'],[23.95,'calm'],[24.8,'laugh'],[27.3,'smile'],[28.0,'calm'],[28.9,'smile'],[29.75,'singOpen'],[31.0,'smile'],[32.3,'normal'],[33.3,'smile'],[34.3,'singOpen'],[35.4,'talk'],[36.4,'smile'],[37.4,'laugh'],[38.4,'smile'],[39.5,'normal']];
const FX=fxTables.splash=[[4.0,'flower',null,true],[15.4,'laugh'],[22.72,'startle'],[29.2,'idea',[0,1]],[34.4,'flower',null,3]];
export const splashFace=t=>faceAt(FACES,t), splashFx=(out,t)=>playFx(out,FX,t);
export const SPLASH={POOL,TAPS};

function makeBoat(){ const g=new THREE.Group(), pos=[], P=V, add=(...v)=>v.forEach(p=>pos.push(p.x,p.y,p.z));   // 摺紙船：船身兩片、船頭船尾尖、中間小三角帆
  const L=.062,W=.021,H=.022, a=P(-L,H*1.15,0), b=P(L,H*1.15,0), k1=P(-L*.55,0,0), k2=P(L*.55,0,0), s1=P(0,H*.80,W), s2=P(0,H*.80,-W), top=P(0,.056,0), i1=P(-L*.42,H*.62,0), i2=P(L*.42,H*.62,0);
  add(k1,k2,s1, k1,s1,a, k2,b,s1, k2,k1,s2, k1,a,s2, k2,s2,b, i1,i2,top, a,s1,i1, b,i2,s1, a,i1,s2, b,s2,i2);
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); geo.computeVertexNormals();
  g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:'#fffaf0',roughness:.85,side:THREE.DoubleSide}))); const st=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshStandardMaterial({color:'#e59a56',roughness:.6})); st.scale.set(.0075,.0075,.0018); st.position.set(0,.035,.001); g.add(st); keep(g); return g; }

export function installSplash(ctx){
  const {out,body,head,legs,knees,ankles,rigs,dress,poseHand,inner}=ctx, rest=legs.map(l=>l.position.clone()); let root=null, rings=null, drops=null, boat=null, skirt=null;
  const wm=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide});
  function build(){ root=new THREE.Group(); root.scale.setScalar(SC); out.obj.add(root);
    rings=Array.from({length:20},()=>{ const m=new THREE.Mesh(new THREE.RingGeometry(.90,1,48),wm.clone()); m.rotation.x=-PI/2; m.visible=false; root.add(m); return m; });
    const dm=new THREE.MeshPhysicalMaterial({color:'#bfeefb',roughness:.08,emissive:'#5fb9d8',emissiveIntensity:.25}), dg=new THREE.SphereGeometry(1,12,9); drops=Array.from({length:44},()=>{ const m=new THREE.Mesh(dg,dm); m.visible=false; root.add(m); return m; });
    boat=makeBoat(); root.add(boat); keep(root); rings.forEach(r=>r.castShadow=false); drops.forEach(d=>d.castShadow=false); if(dress) skirt=createSkirt(dress); }
  /* 水波：一個點擴散兩圈；超出水面範圍的部分用大小限制 */
  const W0=V(0,WY+.004,MOVE);
  function ripple(k,x,z,u,size=.13,op=.75){ const m=rings[k%rings.length]; if(u<=0||u>=1) return; const zz=EDGE+z, d=Math.hypot(x,CEN-zz), room=max(.02,POOL.water/SC-d), r=min(room,.012+size*Math.sqrt(u)); m.visible=true; m.position.set(x,W0.y+.0006*k,MOVE+zz); m.scale.setScalar(r); m.material.opacity=op*(1-u)*min(1,u*8); }
  let dk=0; function drop(p0,v,age,life,s){ if(age<0||age>life||dk>=drops.length) return; const m=drops[dk++], y=p0.y+v.y*age-1.9*age*age; if(y<WY-.01&&age>.05&&p0.z+v.z*age>MOVE+EDGE) return; m.visible=true; m.position.set(p0.x+v.x*age,max(.01,y),p0.z+v.z*age); const k=s*(1-.5*age/life); m.scale.set(k,k*(1+.5*min(1,abs(v.y-3.8*age))),k); }
  const rnd=(i,a)=>{ const q=sin(i*127.1+a*311.7)*43758.5453; return q-Math.floor(q); };
  function pose(t){
    if(!root) build(); const E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d); root.visible=true; rings.forEach(m=>m.visible=false); drops.forEach(m=>m.visible=false); dk=0;
    /* 走過去、最後退回來 */
    const go=E(.35,2.15)-E(38.35,39.55), mv=W(.35,.6,1.9,2.15)+W(38.35,38.55,39.35,39.55), stride=.40*sin(2*PI*1.55*(t<20?t-.35:t-38.35))*mv; inner.position.set(0,0,BACK*go); inner.rotation.set(0,0,0);
    /* 上身：趴著看 → 點水 → 撥水 → 站直 → 放船 */
    const near=W(2.3,3.1,22.45,22.8), low=E(6.2,6.9)*(1-E(22.35,22.7)), boatIn=W(31.9,32.8,34.2,34.9), q=(t-SW0)*PI*1.62, sw=W(SW0,SW0+.5,SW1,SW1+.5), press=0;
    const lean=.40*near*(1-low)+.56*low+.56*boatIn-.13*W(22.45,22.75,23.5,23.95)+.10*W(26.0,26.2,27.0,27.3)+.03*sin(t*1.8)*(1-near), twist=.15*sin(q)*sw, shiver=W(23.9,24.0,24.55,24.7)*sin(t*30);
    const laugh=W(24.8,25.05,26.9,27.3)+.7*W(15.2,15.5,16.7,17.0)+.7*W(19.4,19.7,20.9,21.2);
    const local=placeBody(body,{lean,yaw:twist+.05*shiver,roll:-.03*sin(q)*sw,drop:.012*(near+boatIn)-.004*laugh*abs(sin(t*11)),z:-.028*(near+boatIn)});
    legs.forEach((_,i)=>{ const g=i?-1:1, a=(i?-1:1)*stride, f=V(g*.064,ANK+max(0,-a*(t<20?1:-1))*.05,.19*a); legTo({body,legs,knees,ankles},i,f,{fwd:V(g*.12,0,1),pitch:0,yaw:g*.12,rest}); });
    /* 手 */
    const surf=(x,z,y=0)=>V(x,WY+.030+y,EDGE+z), rim=s=>V(s*.150,RY+.034,RIMZ+.045), base=s=>V(s*.165,.285,.03);
        rigs.forEach((r,i)=>{ const s=i?-1:1, w=W(2.45,3.05,37.9,38.4); let p=rim(s);   // 先算盆口、水面上的點，再換成身體座標
      if(t<14.3) for(const [at,hand,x,z] of TAPS) if(hand===i){ const k=ease(at-.55,at-.12,t)-ease(at+.22,at+.62,t); if(k>0) p.lerp(surf(x,z,.050*(1-ease(at-.16,at,t)+ease(at+.06,at+.24,t))),k); }
      if(t>13.5&&t<23.2) p.lerp(surf(s*.072+.066*sin(q)*sw,.050+.020*cos(q)*sw,-.004+.030*abs(cos(q))*.5),W(13.55,14.15,22.75,23.1));
      if(t>21.3&&t<23.2) p.lerp(surf(s*.060,.050+.03*E(22.1,BIG),-.008+.10*E(BIG,BIG+.22)),W(21.4,21.9,22.7,23.1));   // 用力往上一潑
      p=local(p); const go2=(v,k)=>{ if(k>0) p.lerp(v,k); };
      go2(V(s*.168,.300,.035),E(22.45,23.0));                                              // 站直以後手放下來
      go2(V(s*.200,.455+.010*sin(t*20),.110),W(22.5,22.9,23.75,24.2));                      // 嚇一跳，手張開
      go2(V(s*(.045+.030*abs(sin(t*9))),.410,.160),W(24.7,25.05,26.9,27.35));               // 大笑
      if(i) go2(V(-.140,.560+.010*sin((t-27.9)*PI*3.2),.172),W(27.4,27.85,28.75,29.15));      // 擦擦臉頰
      go2(V(s*.066,.420,.170),W(31.1,31.4,32.9,33.3));                                       // 拿船
      go2(local(surf(s*.068,.060,.022)),W(31.95,32.8,33.0,33.6));                            // 放到水面
      if(i) go2(local(surf(.004,.022+.050*E(33.6,34.0),.014)),W(33.15,33.6,34.05,34.65));     // 輕輕推
      if(i) go2(V(-.225+.045*sin(2*PI*2.2*(t-35.1)),.585,.120),W(34.8,35.3,36.5,36.95));      // 跟小船揮手
      go2(V(s*.180,.330+.030*sin(t*27+i),.130+.012*cos(t*27)),W(36.95,37.2,37.75,38.0));      // 甩甩手
      if(w>.001) poseHand(r,p,w,true,V(s*.85,-.6,-.45)); });
    skirt?.drape({body,legs,knees,sit:0,t,things:go>.5?[{p:V(0,(POOL.top-POOL.ground)/2/SC,CEN+MOVE*(1-go)),r:POOL.base/SC+.004,h:RY/2}]:[]});
    /* 頭：看水、看水波、看小船 */
    const h=head.rotation, watch=W(33.6,34.2,37.0,37.6); h.set(.30*W(2.4,3.0,6.0,6.5)+.16*low+.12*boatIn+.30*W(31.2,31.6,32.0,32.6)+.16*watch-.20*W(22.65,22.85,23.6,23.9)-.17*laugh+.05*W(27.5,27.9,28.8,29.1),.34*(W(3.4,3.9,4.3,4.8)-W(4.7,5.2,5.6,6.1))+.30*watch*E(33.6,38)-twist*.5+.42*shiver,.04*laugh*sin(t*12));
    for(const [at,hand,x] of TAPS) h.y+=(hand?-.10:.12)*(ease(at-.5,at-.1,t)-ease(at+.4,at+.9,t)); h.z+=.12*W(8.8,9.2,9.7,10.1)-.10*W(12.9,13.2,13.6,13.9);
    /* 水波 */
    let k=0; for(const [at,,x,z] of TAPS) for(const d of [0,.22]){ ripple(k++,x,z,(t-at-d)/1.7,.15,.8-.25*(d>0)); if(k>7) k=0; }
    if(t>SW0&&t<SW1+1.6) for(let i=0;i<13;i++){ const at=SW0+.31+i*.617; if(at<SW1+.2) ripple(8+i%6,(i%2?-1:1)*.085,.055,(t-at)/1.15,.17,.65); }
    for(const d of [0,.16,.34]) ripple(14+d*6|0,0,.07,(t-BIG-d)/1.5,.24,.8);
    for(const [i,at] of [PUT,PUSH,PUSH+.35,PUSH+1.6].entries()) ripple(16+i,.0+.02*i,.055+.03*i,(t-at)/1.6,.13,.6);
    /* 水花 */
    for(let i=0;i<13;i++){ const at=SW0+.31+i*.617, d=i%2?-1:1; if(at>SW1) break; for(let j=0;j<5;j++) drop(V(d*.10,WY,MOVE+EDGE+.055),V(d*(.10+.28*rnd(i,j)),.42+.26*rnd(i,j+9),(rnd(i,j+20)-.35)*.24),t-at-.02*j,.75,.0062+.003*rnd(i,j+3)); }
    for(let j=0;j<20;j++){ const a=t-BIG-.012*j, toFace=j<9; drop(V((rnd(j,1)-.5)*.13,WY+.02,MOVE+EDGE+.06),toFace?V((rnd(j,2)-.5)*.30,1.18+.16*rnd(j,3),-.30-.16*rnd(j,4)):V((rnd(j,5)-.5)*.75,.72+.42*rnd(j,6),(rnd(j,7)-.3)*.42),a,toFace?.40+.04*rnd(j,8):.95,.0068+.0045*rnd(j,8)); }
    if(t>23.9&&t<25.1) for(let j=0;j<10;j++){ const p=root.worldToLocal(head.localToWorld(V(0,0,0))); drop(p.add(V(.20*sin(j*2.1),.02,.20*cos(j*2.1))),V(.5*sin(j*2.1),.25,.5*cos(j*2.1)),t-23.95-.05*j,.55,.0055); }
    if(t>37&&t<38.4) for(let j=0;j<10;j++) drop(V((j%2?-1:1)*.18,.31,MOVE+.14),V((j%2?-1:1)*(.05+.2*rnd(j,1)),.15*rnd(j,2),.10+.2*rnd(j,3)),t-37.15-.07*j,.42,.0050);
    /* 小紙船 */
    const bs=E(BOAT0,BOAT0+.35)*(1+.12*sin(PI*E(BOAT0,BOAT0+.5)))*(1-E(38.9,39.4)); boat.visible=bs>.01; boat.scale.setScalar(max(.001,bs*1.15));
    if(boat.visible){ const heldAt=()=>{ const a=rigs.map(r=>r.palm.position.clone().applyQuaternion(r.arm.quaternion).add(r.arm.position).applyQuaternion(body.quaternion).add(body.position)); return a[0].lerp(a[1],.5).add(V(0,-.016,MOVE*go)); };
      const f=E(PUSH-.1,38.8), g=1-(1-clamp((t-PUSH+.1)/5,0,1))**1.8, sail=V(.02*sin(t*1.3)*f+.20*g*g,WY+.001+.0025*sin(t*3.1),MOVE+EDGE+.060+.27*g), held=heldAt(), on=E(32.75,PUT); boat.position.copy(held).lerp(sail,on); boat.rotation.set(.05*sin(t*2.7)*on,-.5*(1-on)*0+(-1.15*E(PUSH,36))+.10*sin(t*1.1)*f,.06*sin(t*3.3+1)*on,'YXZ'); }
  }
  function end(){ if(!root) return; root.visible=false; skirt?.restore(); inner.position.set(0,0,0); body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach((l,i)=>{ l.position.copy(rest[i]); l.rotation.set(0,0,0); }); }
  return {pose,end,debug:{get skirt(){return skirt},POOL,WY,EDGE,RY,RIMZ,MOVE,get boat(){return boat},get drops(){return drops}}}; }
