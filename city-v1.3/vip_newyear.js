/* 12-24 元旦動作（家長 07:03 同意的分鏡；12/26～1/1，和 2027 頭帶同一天開始）：
   倒數放煙火 xCount（市民廣場，聖誕老公公前面）、升市旗 xFlag（市政廳 Lv3、4，用現有右邊的旗桿和市旗）、新年大合照 xPhoto（市政廳 Lv1～5）。
   引擎在 vip_xmas_acts.js。m＝市長、a＝Avery，手 0＝左手、1＝右手；舞台 +z 朝正門（小朋友這邊）。
   家長選的樣子：數字燈＝水晶雪球、木星煙火＝放射木星（加大紅斑）、相機＝復古木頭相機。 */
import { DIGITS, digit, goldText, headDigit, streamers, pointCloud, drawShell, digitsShell } from './vip_newyear_fx.js?v=nf3';
import { watchDog, preloadDog } from './dog_watch.js?v=m1224x';
import { takePhoto, showPhoto } from './memories.js?v=mem4';
import * as THREE_ from 'three';
const PI=Math.PI, {sin,cos,min,max,abs,hypot}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, IN=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);
const paint=(THREE,w,h,f)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d')); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; };
/* 揮手：手舉在頭的外側，左右擺 */
const waveAt=(k,side)=>t=>HH().front(k,side*(.255+.045*sin(t*8.5)),.60+.012*cos(t*8.5),.09);

/* ===== A 跨年倒數（12/31）=====（家長 12-24 08:47 重訂）
   居民到齊 → 從 10 倒數（水晶雪球＋左右各一位居民頭上有數字）→ 高空煙火、鏡頭拉遠 → 木星 → 2027 數字煙火停在天上 → 鏡頭回來、大家擁抱 → 拍一張紀念照 */
export const C0=7.4, STEP=1.15, ZERO=C0+STEP*10;
const NUM=['10','9','8','7','6','5','4','3','2','1','2027'], numAt=t=>t<C0?-1:min(10,Math.floor((t-C0)/STEP)), JUMP=ZERO+.05, DUR=.80;
const beats=Array.from({length:10},(_,i)=>C0+STEP*i);
const crowdNow=()=>globalThis.__wcCrowd?.()||[], once=(P,k,t,a,f)=>{ (P.did??={}); if(t<a-.5) P.did[k]=false; else if(t>=a&&t<a+1&&!P.did[k]){ P.did[k]=true; f(); } };
const DG=()=>globalThis.__nyDigit??(+(new URLSearchParams(location.search).get('dg')||2)-1);   // 家長 12-24 選 2 號「金色氣球」，雪球裡也用同一種
const SKY=-6, RED=[0xff4d5e,0xffb3be], GOLD=[0xffc42e,0xffe68a], BLUE=[0x3f9bff,0xa8dcff], PINK=[0xff6fb5,0xffd0e6], GREEN=[0x39d68a,0xc8ffd9], PURP=[0xa66bff,0xe3ccff];
/* 都在尖塔的上面和兩邊（尖塔頂大約 7.5 高），一朵一朵越來越熱鬧，最後停一下 → 2027 */
const SHELL=[[20.4,-1.9,9.0,1.7,GOLD],[21.8,1.9,9.8,1.8,RED],[23.2,-1.7,11.4,1.6,BLUE,'ring'],[24.5,1.7,11.6,2.1,GOLD,'willow'],[25.8,-2.0,9.6,1.8,GREEN],[27.0,1.9,8.9,1.6,PURP],[28.3,-1.8,11.8,1.6,PINK],[28.6,1.9,11.5,1.6,BLUE],[31.0,0,11.5,2.75,GOLD,'jupiter'],
  [38.2,-2.1,9.2,1.6,RED],[38.5,2.1,9.3,1.6,GREEN],[38.8,-1.4,12.2,1.6,GOLD],[39.1,1.5,12.1,1.6,PINK],[39.45,0,11.4,2.4,GOLD,'willow']].map(([t,x,y,R,c,kind])=>({t,x,y,z:SKY,R,c,kind})), BIG={t:43.7,x:0,y:11.5,z:SKY,h:2.3,end:66.5};
const seen=t=>{ const H=HH(); if(t>=42) return H.V(0,9,SKY); let s=SHELL[0]; for(const q of SHELL) if(t>=q.t) s=q; return H.V(s.x*.6,2+(s.y-2)*E(s.t,s.t+1.1,t),SKY); };
const jumpY=t=>{ const u=min(1,max(0,(t-JUMP)/DUR)); let y=.17*4*u*(1-u); for(const b of [45.1,45.8]){ const v=min(1,max(0,(t-b)/.55)); y+=.07*4*v*(1-v); } return y; };
/* 倒數時兩手一格一格往上舉：越接近 0 舉得越高，不蹲低 */
const lift=s=>t=>{ const k=E(0,1,min(1,max(0,(t-C0)/(ZERO-C0)))), n=(t-C0)/STEP, b=n>0&&n<10?Math.abs(sin(PI*min(1,(n%1)*2.4)))*.030:0; return HH().front(kOf,s*(.115+.115*k),.36+.17*k+b,.13-.07*k); }; let kOf='m';
const up=(k,s)=>t=>{ kOf=k; return lift(s)(t); };
const wave2=(k,s)=>t=>HH().front(k,s*(.235+.022*sin(t*8+s)),.60+.012*cos(t*8),.06);
const HUG=[54.1,58.5], hugArm=(k,s)=>()=>{ const o=k==='m'?1:-1, inner=s===o; return inner?HH().V(o*.10,k==='m'?.215:.245,-.02):HH().V(o*.075,k==='m'?.200:.225,.095); };   // 裡面的手繞到對方背後，外面的手抱到前面
const FACES=[[0,'smile'],[1.0,'singOpen'],[2.2,'smile'],...beats.flatMap((b,i)=>[[b,['sayA','sayB','sayC'][i%3]],[b+.55,'smile']]),[ZERO,'laugh'],[ZERO+2.2,'smile'],[22.9,'singOpen'],[24.6,'smile'],[32.3,'laugh'],[38.1,'smile'],[44.9,'laugh'],[48.5,'smile'],[53.9,'laugh'],[58.7,'smile'],[59.9,'laugh'],[63.8,'smile']];
const count={ cam:1.2, mateCam:1.0, camF:t=>t>19.8&&t<52.1?9:1.2, pre:1.45, hopEnd:64.9, seconds:66.8, shotFar:19,
  sky:t=>IN(17.6,22.5,62,66.5,t),
  move:{m:[[-.35,.02,.55],[3.2,4.0,-.35,.02,.42],[19.9,21.6,-.35,.02,PI-.42],[50.5,52.3,-.35,.02,.85],[52.5,53.9,-.120,.02,.80,1],[58.8,59.7,-.165,.03,.08]],
        a:[[.35,.02,-.55],[3.3,4.1,.35,.02,-.42],[20.0,21.7,.35,.02,-(PI-.42)],[50.6,52.4,.35,.02,-.85],[52.5,53.9,.120,.02,-.80,1],[58.8,59.7,.165,.03,-.08]]},
  hop:(k,t)=>jumpY(t-(k==='a'&&t>30?.12:0)), lean:{m:[[53.5,54.3,58.1,58.8,.05]],a:[[53.5,54.3,58.1,58.8,.05]]},
  nod:{m:beats.map(a=>[a,a+.15,a+.2,a+.42,.07]),a:beats.map(a=>[a,a+.15,a+.2,a+.42,.07])},
  face:{m:FACES,a:FACES},
  fx:{m:[[ZERO+.05,'cheer'],[22.8,'exclaim',[0,1]],[32.7,'star'],[46.4,'joystar',[]],[55.7,'star']],a:[[ZERO+.05,'cheer'],[22.95,'exclaim',[0,1]],[32.8,'star'],[46.5,'joystar',[]],[55.8,'star']]},
  look:{m:[[0,'cam'],[3.2,'mate'],[4.9,'cam'],[8.6,'mate'],[11.2,'cam'],[14.4,'mate'],[ZERO,'cam'],[20.1,seen],[50.7,'mate'],[53.7,'cam'],[54.9,'mate'],[56.5,'cam']],
        a:[[0,'cam'],[3.3,'mate'],[4.9,'cam'],[8.6,'mate'],[11.2,'cam'],[14.4,'mate'],[ZERO,'cam'],[20.2,seen],[50.8,'mate'],[53.7,'cam'],[55.1,'mate'],[56.6,'cam']]},
  hands:{m:[0,1].map(i=>{ const s=i?-1:1; return [...(i?[[.3,.8,waveAt('m',-1)],[2.9,3.4,null]]:[]),[6.7,7.3,up('m',s)],[ZERO,ZERO+.3,[s*.25,.63,.05]],[20.0,20.7,null],[44.8,45.2,wave2('m',s)],[47.7,48.3,null],[53.6,54.3,hugArm('m',s)],[58.2,58.8,null],[59.7,60.2,wave2('m',s)],[63.2,63.8,null]]; }),
         a:[0,1].map(i=>{ const s=i?-1:1; return [...(i?[]:[[.3,.8,waveAt('a',1)],[2.9,3.4,null]]),[6.7,7.3,up('a',s)],[ZERO,ZERO+.3,[s*.25,.63,.05]],[20.1,20.8,null],[44.9,45.3,wave2('a',s)],[47.7,48.3,null],[53.6,54.3,hugArm('a',s)],[58.2,58.8,null],[59.7,60.2,wave2('a',s)],[63.2,63.8,null]]; })},
  /* 鏡頭：一開始看得到大家 → 煙火時慢慢退遠、抬頭看高空 → 2027 打開後停住 → 慢慢回到市長這邊 */
  shot(t,wide){ const k=IN(19.3,24.0,49.1,53.5,t), hug=IN(53.1,55,58.5,59.9,t), d0=(wide?3.7:5.7)-.6*IN(10,18.6,19,19.4,t)-.45*hug, far=(wide?19.8:13.4)-.6*E(24,42.5,t), mix=(a,b)=>a+(b-a)*k; return {p:[0,mix((wide?.95:1.15)-.25*hug,1.0),mix(d0,far)],at:[0,mix((wide?.62:1.22)-.30*hug,wide?5.55:5.9),mix(0,-5)]}; },
  build(S,H,K){ const {group,cyl,put,THREE,M}=K, P={};
    /* 水晶雪球：綠色底座、金邊、玻璃球；裡面是雪地、數字、飄雪 */
    const G=P.g=group(S); G.position.z=.16; cyl(G,0x2f7d63,0,.034,0,.118,.068,.140); cyl(G,0x256650,0,.006,0,.146,.012); const gold=new THREE.MeshStandardMaterial({color:0xeebb45,roughness:.3,metalness:.45}); for(const [y,r] of [[.030,.134],[.066,.120]]) { const o=put(G,new THREE.TorusGeometry(r,.005,8,40),gold,0,y,0); o.rotation.x=PI/2; }
    const R=.158, cy=.215; P.cy=cy; const snow=put(G,new THREE.SphereGeometry(R*.95,32,16,0,2*PI,PI*.66,PI*.34),M(0xf8fbfd,.95),0,cy,0); snow.castShadow=false; const top=put(G,new THREE.SphereGeometry(R*.82,28,10,0,2*PI,0,PI/2),M(0xf8fbfd,.95),0,cy+R*.95*cos(PI*.66),0); top.scale.y=.13;
    P.tex=NUM.map(s=>paint(THREE,512,320,g=>goldText(g,s,256,170,s.length>2?186:s.length>1?250:300)));
    P.num=new THREE.Mesh(new THREE.PlaneGeometry(.272,.170),new THREE.MeshBasicMaterial({map:P.tex[0],transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide})); P.num.position.set(0,cy+.012,.02); P.num.renderOrder=6; G.add(P.num);
    const glass=put(G,new THREE.SphereGeometry(R,40,28),new THREE.MeshStandardMaterial({color:0xc9ecf6,roughness:.08,transparent:true,opacity:.24,depthWrite:false}),0,cy,0); glass.renderOrder=4; glass.castShadow=false;
    const shine=put(G,new THREE.TorusGeometry(R*.80,.0055,6,20,.9),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75,depthWrite:false}),0,cy,.055); shine.rotation.z=1.95; shine.renderOrder=5; shine.castShadow=false;
    P.N=30; P.fl=new THREE.InstancedMesh(new THREE.SphereGeometry(.0036,6,5),new THREE.MeshBasicMaterial({color:0xffffff}),P.N); P.fl.frustumCulled=false; G.add(P.fl); P.R=R;
    P.pc=pointCloud(S,5200); P.big=digitsShell(); P.rib=streamers(S,8,4); P.dig=[-1,1].map(s=>{ const o=headDigit(); o.side=s; S.add(o); return o; }); const k=DG(); for(const n of NUM.slice(0,10)) digit(k,n); return P; },
  props(t,H,K,P){ const {THREE}=K, z=K.show(t,this)*(1-E(45.9,46.25,t)); P.g.scale.setScalar(z+1e-4); P.g.visible=z>.01;   /* 2027 打開時大家跳起來，雪球在那一跳收走，後面擁抱才不會被擋住 */
    const n=numAt(t), i0=max(0,n); if(P.num.material.map!==P.tex[i0]) P.num.material.map=P.tex[i0]; const age=t-(n<0?0:C0+STEP*n), pop=1+(n<0?0:.26*sin(PI*min(1,max(0,age/.38)))); P.num.scale.set(pop,pop,1); P.num.material.opacity=n<0?.6+.4*E(C0-.4,C0,t):1;
    const m=new THREE.Matrix4(), q=new THREE.Quaternion(), one=H.V(1,1,1), fast=1+2.2*IN(ZERO,ZERO+.5,ZERO+4,ZERO+7,t); P.ft=(P.ft||0)+min(.05,max(0,t-(P.lt??t)))*fast; P.lt=t;
    for(let i=0;i<P.N;i++){ const a=i*2.4+P.ft*.5, r=P.R*.80*Math.sqrt(((i*7)%P.N)/P.N), u=((i*.37+P.ft*.13)%1+1)%1, y=P.R*(.72-1.12*u), lim=Math.sqrt(max(0,(P.R*.88)**2-y*y)), k=min(1,lim/(r+1e-6)); P.fl.setMatrixAt(i,m.compose(H.V(r*k*cos(a),P.cy+y,r*k*sin(a)),q,one)); } P.fl.instanceMatrix.needsUpdate=true;
    /* 頭上的數字：左邊一位、右邊一位居民 */
    const C=crowdNow(), at=c=>H.S.worldToLocal(c.P.d.head.getWorldPosition(H.V())); for(const o of P.dig){ if(!o.who||!C.includes(o.who)){ o.who=C.filter(c=>c.n<2&&Math.sign(at(c).x)===o.side)[0]||C.filter(c=>Math.sign(at(c).x)===o.side)[0]; } const on=o.who&&n>=0&&n<10; o.visible=!!on; if(!on) continue; const mp=digit(DG(),NUM[n]); if(o.material.map!==mp){ const f=!o.material.map; o.material.map=mp; if(f) o.material.needsUpdate=true; } const u=min(1,age/.30), k=(u<.6?1.28*(u/.6):1.28-.28*(u-.6)/.4)*(1-.9*E(STEP-.14,STEP,age)*(n===9?1:.5)); const p=at(o.who); o.position.set(p.x,p.y+.200+.012*sin(t*5),p.z); o.scale.setScalar(.235*k); }
    /* 居民丟彩帶：0 的那一刻、木星打開、2027 打開、擁抱 */
    [ZERO+.1,32.6,46.5,56.1].forEach((a,j)=>once(P,'rib'+j,t,a,()=>P.rib.fire(crowdNow().map(at).map(p=>p.setY(p.y+.06)),t))); P.rib.tick(t);
    P.pc.scale(1.6); P.pc.start(); for(const s of SHELL) if(t>s.t&&t<s.t+10) drawShell(P.pc,s,t); if(t>BIG.t) P.big(P.pc,BIG,t); P.pc.end();
    /* 紀念照：大家在前面，2027 在天上 */
    once(P,'photo',t,61.5,()=>{ const w=(x,y,z)=>H.S.localToWorld(H.V(x,y,z)); const o=P.pc.o, k=.44; takePhoto({id:'2026-12-31-countdown',pos:w(0,.85,4.2),look:w(0,1.14,0),fov:43,dim:{x:.5,y:.80,rx:.20,ry:.21,k:.58},before:()=>{ o.scale.setScalar(k); o.position.set(0,2.72-BIG.y*k,-1.15-SKY*k); o.material.uniforms.k.value=k; o.updateMatrixWorld(true); },after:()=>{ o.scale.setScalar(1); o.position.set(0,0,0); o.material.uniforms.k.value=1; o.updateMatrixWorld(true); },show:{text:'2026 再見！2027 你好！',tilt:-2}}); }); }
};

/* ===== B 升市旗（1/1）===== 舞台原點＝右邊那支旗桿；info.h＝旗桿高。旗面是建築本來那一面（只移動高度，做完放回原位）
   家長 12-24 08:47：居民都到了才開始；一路順利升到頂，不卡住；居民放彩帶；蝴蝶結升上去以後一直留著（newyear_event.js 會放回旗子上，到 1/3）。 */
const AX=.095, flap=(x,t)=>sin(x*9-t*4)*.04*x/.55;
export function makeBow(K,parent,H){ const {group,put,oval,THREE}=K, P={}, gm=new THREE.MeshStandardMaterial({color:0xf3b92f,roughness:.34,metalness:.30,side:THREE.DoubleSide,emissive:0x7a4a00,emissiveIntensity:.25}), G=P.rb=group(parent);
  for(const s of [-1,1]){ const o=put(G,new THREE.TorusGeometry(.021,.0085,8,20),gm,s*.024,.004,0); o.scale.set(1.15,.72,.55); o.rotation.z=s*.35; } oval(G,0xf3b92f,0,0,.002,.0115,.0115,.010).material=gm;
  P.tails=[-1,1].map(s=>{ const o=put(G,new THREE.PlaneGeometry(.026,.20,1,10),gm); o.geometry.translate(0,-.10,0); o.base=o.geometry.attributes.position.array.slice(); o.s=s; o.position.set(s*.009,-.004,.003); return o; });
  P.wave=(t,w)=>{ for(const o of P.tails){ const a=o.geometry.attributes.position; for(let i=0;i<a.count;i++){ const x=o.base[i*3], y=-o.base[i*3+1], u=y/.2; a.array[i*3]=x*(1-.25*u)+o.s*.028*u+w*u*(.045+.020*sin(t*4.2-u*4+o.s)); a.array[i*3+1]=-y*(1-.10*w*u); a.array[i*3+2]=w*.022*u*sin(t*5.2-u*5+o.s*1.4)+.004*u; } a.needsUpdate=true; o.geometry.computeVertexNormals(); } }; return P; }
/* 留在旗子上的蝴蝶結：相對旗面中心的位置（和升到頂那一刻一模一樣） */
export const BOW_AT=(flag,t)=>[flag.position.x+AX-.02,flag.position.y-.158,flag.position.z+.018+flap(AX,t)];
function flagAct({h,r=0,lv}){
  const CX=lv===3?.22:-.40;   // 第 3 級前面還有一支掛三角旗的桿子，鏡頭往右一點，不擋到人
  const Y1=h-.2, Y0=.42, TOP=h-.03, UP=[17.0,26.0];
  const FY=t=>Y1+(Y0-Y1)*E(6.2,11.0,t)+(Y1-Y0)*(()=>{ const u=min(1,max(0,(t-UP[0])/(UP[1]-UP[0]))); return .75*u+.25*(u*u*(3-2*u))-.022*sin(u*2*PI*7)/7*(u<1?1:0); })();
  /* 兩條繩子從旗桿頂斜斜拉到前面：市長拉左邊那條、一起拉的時候 Avery 拉右邊那條 */
  const cord=(s,y)=>{ const u=(TOP-y)/(TOP-.06); return HH().V(s*(.022+.016*u),y,.035+.085*u); };
  const saw=p=>{ p=((p%1)+1)%1; return p<.62?1-E(0,.62,p):E(.62,1,p); };   // 左右手輪流往下拉
  const grip=(s,i,P=1.29)=>t=>{ const pull=(t>6.2&&t<11.0)||(t>UP[0]&&t<UP[1]); return cord(s,.225+(pull?.095*saw(t/P+i*.5):.05*(1-i)+.02)); };
  /* 第 4 級右邊有樹籬：整組轉向左前方（r），市旗放低時也跟著旗桿轉過來（像風吹的），升到頂再轉回原本的方向 */
  const turn=t=>r*(E(6.3,9.2,t)-E(24.4,26.4,t)), onFlag=(x,y,z,t)=>{ const a=turn(t)-r; return HH().V(x*cos(a)+z*sin(a),y,-x*sin(a)+z*cos(a)); };
  const knot=(dx,dy,dz=.045)=>t=>onFlag(AX+dx,FY(t)-.150+dy,dz,t);
  const RB=t=>{ const H=HH(), hand=H.palms('a').add(H.V(0,.006,0)), k=E(13.4,14.1,t); return hand.lerp(onFlag(AX,FY(t)-.158,.018+flap(AX,t),t),k); };
  const flagAtM=t=>HH().V(.08,FY(t),.36), folk=()=>HH().V(-.95,.36,.55);   // 看旗子時臉留一點給鏡頭；folk＝居民那邊
  /* 小狗坐在市長和居民中間的前面看升旗（家長 12-24 12:28） */
  const both=H=>H.front('m',0,.58,.05).lerp(H.front('a',0,.58,.05),.35), FDOG={max:1.0, at:lv===3?[-.44,.74,1.35]:[-.27,.84,1.25],look:[[-2,both]],act:[[26.35,'joy'],[30.9,'bye'],[34.5,'bye']],woof:[26.6,35.0]};
  return { cam:1.25, mateCam:1.05, camF:1.5, leanMax:.17, pre:1.45, hopEnd:38.0, seconds:39.9, shotFar:6,
    shot(t,wide){ const k=IN(17.5,25,29.5,32,t); return {p:[CX,(wide?1.75:2.35)-.55*k,(wide?3.3:4.7)+(wide?.9:.8)*k],at:[-.40,(wide?.45:.62)+(wide?.45:.42)*k,0]}; },
    move:{m:[[-.165,.135,1.30],[.2,1.0,-.165,.135,-.35],[5.0,5.9,-.165,.135,1.30],[28.8,30.4,-.24,.36,.85,1],[33.2,34.1,-.24,.36,-.55],[36.9,37.7,-.24,.36,.05]],
          a:[[.225,.30,-1.05],[10.6,12.0,.205,.135,-1.80,1],[15.2,16.6,.150,.150,-1.30,1],[28.8,30.4,.20,.36,-.85,1],[33.3,34.2,.20,.36,-.60],[36.9,37.7,.20,.36,-.05]]},
    lean:{m:[[5.8,6.2,11.0,11.4,.05],[16.4,16.9,26.2,26.8,.05]],a:[[12.0,12.5,15.0,15.4,.07],[16.6,17.0,26.2,26.8,.05]]},
    nod:{m:[[5.0,5.25,5.3,5.6,.12],[15.6,15.85,15.9,16.2,.12]],a:[[5.1,5.35,5.4,5.7,.10],[15.0,15.25,15.3,15.6,.11]]},
    face:{m:[[0,'smile'],[.7,'singOpen'],[2.2,'smile'],[6.2,'normal'],[11.0,'smile'],[17.0,'normal'],[19.5,'smile'],[26.0,'laugh'],[28.4,'smile'],[30.6,'laugh'],[33.0,'smile'],[34.4,'singOpen'],[36.0,'laugh'],[37.4,'smile']],
          a:[[0,'smile'],[.8,'singOpen'],[2.3,'smile'],[12.2,'normal'],[14.6,'smile'],[17.0,'normal'],[19.5,'smile'],[26.0,'laugh'],[28.4,'smile'],[30.6,'laugh'],[33.0,'smile'],[34.4,'singOpen'],[36.0,'laugh'],[37.4,'smile']]},
    fx:{m:[[26.1,'cheer'],[30.7,'star']],a:[[26.1,'cheer'],[30.7,'star']]},
    look:{m:[[0,'cam'],[1.0,folk],[4.9,'mate'],[6.0,flagAtM],[11.0,knot(0,0)],[15.3,'mate'],[16.6,flagAtM],[32.0,'mate'],[33.2,folk],[36.9,'cam']],
          a:[[0,'mate'],[1.0,folk],[4.9,'mate'],[6.2,flagAtM],[11.4,knot(0,0)],[15.0,'mate'],[16.8,flagAtM],[32.0,'mate'],[33.2,folk],[36.9,'cam']]},
    gaze:(k,t)=>.55*IN(11.2,12.0,14.6,15.2,t),
    hands:{m:[0,1].map(i=>[...(i?[[.8,1.3,waveAt('m',-1)],[3.8,4.3,null]]:[]),[5.7,6.2,grip(-1,i)],[11.2,11.8,null],[16.2,16.8,grip(-1,i)],[26.6,27.2,null],[30.6,31.1,clap('m',i)],[33.0,33.5,null],...(i?[]:[[34.1,34.6,waveAt('m',1)],[36.7,37.2,null]])]),
           a:[0,1].map(i=>[[-1.0,-.6,t=>HH().front('a',(i?-1:1)*.055,.36,.17)],[11.9,12.5,knot((i?-1:1)*-.012,-.010+.012*i,.062)],[14.9,15.4,null],[16.5,17.0,grip(1,i)],[26.6,27.2,null],[30.6,31.1,clap('a',i)],[33.0,33.5,null],...(i?[]:[[34.2,34.7,waveAt('a',1)],[36.7,37.2,null]])])},
    build(S,H,K){ const {THREE}=K, P={}; let best=null, bd=.4; H.lot.updateMatrixWorld(true); H.lot.traverse(o=>{ if(o.name==='元旦蝴蝶結') o.visible=false; const im=o.isMesh&&o.material?.map?.image; if(!im||im.width!==550||im.height!==340) return; const p=S.worldToLocal(o.getWorldPosition(H.V())), d=hypot(p.x,p.z); if(d<bd){ bd=d; best=o; } }); P.flag=best; if(best) P.y0=best.position.y;
      Object.assign(P,makeBow(K,S,H)); P.rib=streamers(S,8,2); P.dog=watchDog(H,FDOG);
      const cm=new THREE.MeshStandardMaterial({color:0x9a6b3c,roughness:.9}); P.cord=[-1,1].map(s=>{ const o=new THREE.Mesh(new THREE.CylinderGeometry(.0052,.0052,1,7),cm); S.add(o); const a=H.V(s*.022,TOP,.035), b=H.V(s*.038,.06,.120), d=b.clone().sub(a); o.position.copy(a).addScaledVector(d,.5); o.quaternion.setFromUnitVectors(H.V(0,1,0),d.clone().normalize()); o.L=d.length(); return o; }); return P; },
    props(t,H,K,P){ const z=K.show(t,this), z0=E(-1.0,-.6,t); if(P.flag){ P.flag.position.y=P.y0+(FY(t)-Y1); P.flag.rotation.y=turn(t); }
      P.cord.forEach(o=>{ o.visible=z>.02; o.scale.set(z+1e-4,o.L,z+1e-4); });
      const p=RB(t), on=E(13.4,14.1,t); P.rb.position.copy(p); P.rb.scale.setScalar(z0+1e-4); P.rb.visible=z0>.01; P.rb.rotation.set(0,-.35*(1-on)+(turn(t)-r)*on,0); P.wave(t,.35+.65*E(18,20,t));
      const at=c=>H.S.worldToLocal(c.P.d.head.getWorldPosition(H.V())); [26.05,31.0].forEach((a,j)=>once(P,'rib'+j,t,a,()=>P.rib.fire(crowdNow().map(at).map(q=>q.setY(q.y+.06)),t))); P.rib.tick(t); P.dog.tick(t); },
    end(H){ H.props.dog?.end(); if(H.props.flag){ H.props.flag.position.y=H.props.y0; H.props.flag.rotation.y=0; } }
  };
}
function clap(k,i){ return t=>{ const g=abs(sin(t*8.4)); return HH().front(k,(i?-1:1)*(.012+.050*g),.385,.165); }; }

/* ===== 新年大合照 ===== 相機在前面偏左；大家背後是市政廳和聖誕樹 */
const CP=[-.375,.425], CL=hypot(.375,.425), CD=[CP[0]*-1/CL,CP[1]*-1/CL], CY=Math.atan2(CD[0],CD[1]), LENS=(H,d=.10)=>H.V(CP[0]+CD[0]*d,.330,CP[1]+CD[1]*d);
const FLASH=[9.15,23.4,31.2], BLINK=[[5.8,9.15],[16.25,23.4],[27.9,31.2]], M0=[-.545,.450], M1=[-.175,.205], MH=[-.190,0], WP=[-.440,.235], AP=[-.140,.330];
const btn=()=>HH().V(CP[0]-.042,.388,CP[1]+.030);
const PH=t=>{ const H=HH(), out=H.V(CP[0]+CD[0]*.050+.055,.255-.075*E(32.8,34.4,t),CP[1]+CD[1]*.050+.004); if(t<38.2) return out; const hold=H.palms('a').add(H.V(0,.012,0)); return out.lerp(hold,E(38.2,38.8,t)); };
const side=(s)=>t=>{ const H=HH(), p=PH(min(t,38.19)); return H.V(p.x+.030,p.y-.020+s*.016,p.z+.018*s); };
const JUP=t=>{ const H=HH(), q=H.pos('m'), home=H.V(q.x-.150,.315+.010*sin(t*2.2),q.z+.055), L=LENS(H,.150);
  /* 忽然從相機下面「咻」一下冒出來，擋在鏡頭正前面，彈一下才停住（家長 12-24 11:33） */
  if(t<24.5){ const u=min(1,max(0,(t-22.2)/.34)), y=1-(1-u)**3+.16*sin(PI*min(1,max(0,(t-22.42)/.36))); return H.V(L.x,L.y-.24*(1-y)+(t>22.8?.006*sin((t-22.8)*5):0),L.z); }
  const k=1-E(26.2,27.9,t), p=home.clone().lerp(L,k); p.y+=.060*sin(PI*k)+(k>.98?.006*sin((t-22.8)*5):0); return p; };
const PIDS=['2027-01-01-photo-1','2027-01-01-photo-2','2027-01-01-photo-3'];
/* 每按一次快門都真的拍一張：① 正面拍（市長還在跑）② 小木星塞在鏡頭前面 ③ 退後一點，連市政廳一起拍 */
const SNAP=[{t:9.17,pop:10.25,p:()=>[.05,.46,1.28],at:[.10,.27,0],fov:44,show:{text:'哈哈！市長來不及！',tilt:-4}},{t:23.42,p:()=>{ const j=JUP(23.42); return [j.x-.02,j.y+.02,j.z+.160]; },at:[-.075,.31,0],fov:61,show:{text:'喔喔！只拍到木星！',tilt:4}},{t:31.22,p:()=>[.08,.56,2.0],at:[.08,.50,-.4],fov:42,show:{text:'第三張：成功了！',tilt:-2}}];
/* 家長 12-24 10:04：太快看不清楚 → 每一拍停久一點（slow：在站好不動的地方放慢），鏡頭一段一段靠近正在發生的事 */
const CAM=[[0,0,-.05,.95],[3.5,4.6,-.32,.52],[6.0,8.0,-.12,.80],[10.0,11.0,.04,.60],[12.6,14.2,-.24,.64],[16.8,19.4,.0,.95],[21.1,22.5,-.08,.66],[24.6,25.6,-.06,.70],[27.9,29.2,.0,1.0],[33.4,34.8,-.04,.68],[38.6,40.4,.06,.60],[44.0,45.0,.0,.95]];
/* 小狗和大家坐同一排，在 Avery 旁邊，不往前站；大家嚇一跳、開心、鞠躬的時候牠也一起（家長 12-24 12:28） */
const pM=H=>H.front('m',0,.58,.05), pA=H=>H.front('a',0,.58,.05), pC=H=>H.V(.38,.46,3);   // 平常輪流看市長、Avery；要拍照、鞠躬時身體和頭都轉回正面（家長 12-24 13:14）
const PDOG={at:[.475,.030,-.05],turn:[[-2,-.05],[2.6,-.42],[8.2,-.05],[10.3,-.45],[15.4,-.05],[22.4,-.22],[24.6,-.35],[27.8,-.05],[33.6,-.42],[43.7,-.05]],
  look:[[-2,pC],[2.6,pM],[4.7,pC],[6.4,pM],[8.2,pC],[10.3,pM],[11.9,pA],[13.4,pM],[15.4,pC],[17.2,pM],[18.8,pC],[22.4,(H,t)=>JUP(t)],[24.6,pM],[26.4,(H,t)=>JUP(t)],[27.8,pC],[33.6,pA],[35.2,(H,t)=>PH(t)],[37.4,pA],[39.6,pC],[41.2,pA],[42.7,pM],[43.7,pC]],act:[[9.40,'startle'],[11.2,'joy'],[22.60,'startle'],[30.75,'joy'],[42.9,'bye'],[44.6,'bow']],woof:[11.4,31.7]};
const photo={ shotFar:6, rate:.92, slow:[[2.4,3.2,.45],[4.7,5.4,.5],[9.9,10.9,.45],[11.4,12.1,.5],[20.2,21.1,.4],[22.8,23.3,.4],[24.4,25.2,.45],[27.9,28.8,.5],[30.1,30.7,.45],[33.2,34.2,.5],[41.0,42.1,.5],[42.9,43.7,.5]],
  shot(t,wide,camera){ let x=CAM[0][2], w=CAM[0][3]; for(const [a,b,X,W] of CAM.slice(1)){ const k=E(a,b,t); x+=(X-x)*k; w+=(W-w)*k; } const asp=camera?.aspect||(wide?1.44:.46), d=wide?max(1.9,w/(.287*asp))*1.22:w/(.404*asp); return {p:[x*.8,.32+d*(wide?.19:.20),d],at:[x,(wide?.36+.03*d:.32+.115*d),0]}; }, cam:1.15, mateCam:1.0, camF:1.15, pre:1.45, hopEnd:47.0, seconds:48.9, bow:t=>t>44.6&&t<46.7, leanMax:.17,
  move:{m:[[...M0,.50],[3.1,3.9,...M0,1.95],{t0:5.95,t1:9.1,curve:[M0,WP,M1],yaw:1.45},[9.8,10.4,...M1,1.00],[11.8,12.5,...M1,-.55],{t0:12.5,t1:15.6,curve:[M1,WP,M0],yaw:1.95},{t0:16.6,t1:20.3,curve:[M0,WP,MH],yaw:.20},[42.1,42.9,...MH,.85],[43.9,44.5,...MH,.06]],
        a:[[.190,0,-.45],[3.2,4.0,.190,0,-.85],[19.0,20.0,.190,0,-.20],[34.4,38.0,...AP,-1.70],[39.1,42.7,.190,0,-.45],[43.9,44.5,.190,0,-.06]]},
  lean:{m:[[4.1,4.6,5.7,6.1,.08],[15.5,15.8,16.2,16.6,.08],[44.5,45.2,45.8,46.5,.42]],a:[[37.9,38.3,38.7,39.1,.08],[44.5,45.2,45.8,46.5,.20]]},
  nod:{m:[[4.7,4.95,5.0,5.25,.08],[43.3,43.5,43.55,43.8,.11]],a:[[43.35,43.55,43.6,43.85,.11]]},
  hop:(k,t)=>{ const u=min(1,max(0,(t-30.92)/.62)); return .095*4*u*(1-u); },
  face:{m:[[0,'smile'],[.8,'singOpen'],[2.0,'smile'],[4.0,'normal'],[6.0,'smile'],[9.2,'normal'],[11.0,'laugh'],[12.4,'smile'],[15.2,'normal'],[16.2,'smile'],[22.4,'normal'],[25.4,'smile'],[29.3,'laugh'],[34.3,'smile'],[42.6,'laugh'],[44.3,'normal'],[46.3,'smile']],
        a:[[0,'smile'],[.9,'singOpen'],[2.1,'smile'],[9.2,'normal'],[11.0,'laugh'],[12.4,'smile'],[22.45,'normal'],[25.6,'smile'],[29.3,'laugh'],[34.3,'smile'],[42.6,'laugh'],[44.3,'normal'],[46.3,'smile']]},
  fx:{m:[[9.25,'startle',[0,1]],[11.05,'laugh'],[22.42,'startle',[0,1]],[31.55,'joystar',[0,1]],[42.8,'star']],a:[[9.25,'startle',[0,1]],[11.05,'laugh'],[22.5,'startle',[0,1]],[31.55,'joystar',[0,1]],[42.8,'star']]},
  look:{m:[[0,'cam'],[3.2,'mate'],[3.9,()=>LENS(HH(),-.02)],[6.0,'mate'],[10.0,'mate'],[12.6,()=>LENS(HH(),-.02)],[16.6,'mate'],[19.9,'cam'],[22.35,JUP],[28.3,'cam'],[34.0,'mate'],[42.2,'mate'],[43.9,'cam'],[44.5,null],[46.4,'cam']],
        a:[[0,'cam'],[3.2,'mate'],[19.2,'cam'],[22.35,JUP],[28.3,'cam'],[33.4,t=>PH(t)],[39.1,'mate'],[43.9,'cam'],[44.5,null],[46.4,'cam']]},
  gaze:(k,t)=>.5*(IN(3.9,4.5,5.7,6.1,t)+IN(12.6,13.4,16.2,16.6,t)+(k==='a'?IN(36.6,37.4,38.8,39.2,t):0)),
  hands:{m:[[[29.0,29.6,[.24,.63,.05]],[32.2,32.8,null]],
            [[.3,.8,waveAt('m',-1)],[2.8,3.3,null],[4.8,5.4,btn],[5.9,6.4,null],[15.6,16.05,btn],[16.4,16.9,null],[25.2,25.7,t=>HH().front('m',-.135,.50+.040*sin(t*8),.175+.030*cos(t*8))],[27.2,27.7,null],[29.0,29.6,[-.24,.63,.05]],[32.2,32.8,null]]],
         a:[[[.3,.8,waveAt('a',1)],[2.8,3.3,null],[29.0,29.6,[.24,.63,.05]],[32.2,32.8,null],[37.6,38.2,side(1)],[38.7,39.2,[.086,.352,.160]],[44.3,45.0,[.084,.335,.200]],[45.9,46.5,[.086,.352,.160]],[47.45,47.8,null]],
            [[29.0,29.6,[-.24,.63,.05]],[32.2,32.8,null],[37.6,38.2,side(-1)],[38.7,39.2,[-.086,.352,.160]],[44.3,45.0,[-.084,.335,.200]],[45.9,46.5,[-.086,.352,.160]],[47.45,47.8,null]]]},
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
    P.ph=group(S); const pm=P.pm=new THREE.MeshStandardMaterial({map:pic,roughness:.7,emissive:0xffffff,emissiveMap:pic,emissiveIntensity:.18}); const face=put(P.ph,new THREE.PlaneGeometry(.186,.153),pm,0,0,.0024); face.castShadow=false; box(P.ph,0xfffdf7,0,0,0,.188,.155,.004);
    /* 市長的小木星：飄到鏡頭前面 */
    P.jup=group(S); const src=PP().m?.out?.jupiter?.jup; let mm=src?.userData.jupiterMat||null; src?.traverse(o=>{ if(!mm&&o.isMesh&&o.material?.map) mm=o.material; }); P.ball=put(P.jup,new THREE.SphereGeometry(.038,28,20),mm||M(0xe0a56c,.6)); const halo=P.halo=put(P.jup,new THREE.SphereGeometry(.049,20,14),new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:.22,depthWrite:false})); halo.castShadow=false; P.dog=watchDog(H,PDOG); return P; },
  end(H){ H.props.dog?.end(); },
  props(t,H,K,P){ P.dog.tick(t); const z=K.show(t,this); P.cam.scale.setScalar(z+1e-4); P.cam.visible=z>.01;
    P.btn.position.y=.060-.006*(IN(5.4,5.5,5.75,5.9,t)+IN(16.02,16.12,16.25,16.35,t));
    let on=0; for(const [a,b] of BLINK) if(t>a&&t<b){ const u=(t-a)/(b-a); on=sin((t-a)*2*PI*(b-t<1.2?4.5:1.8))>-.1?1:0; } P.lamp.material.color.setHex(on?0xffd23c:0x7a3a20); P.lamp.scale.setScalar(on?1.35:1);
    let f=0; for(const a of FLASH) f=max(f,IN(a,a+.06,a+.12,a+.55,t)); P.fl.visible=f>.01; P.fl.material.opacity=.72*f; P.fl.position.copy(LENS(H,.115)); P.fl.scale.setScalar(.30+.42*f);
    const s=E(32.7,34.4,t)*(1-E(this.hopEnd+.45,this.hopEnd+.85,t)), got=E(38.2,38.9,t); P.ph.visible=t>32.7&&s>.01; P.ph.position.copy(PH(t)); P.ph.scale.setScalar(.45+.55*E(32.7,34.4,t)); if(t>this.hopEnd) P.ph.scale.multiplyScalar(s+1e-4); { /* 兩手扶著左右兩邊：相片的方向跟著兩隻手的連線，寬度剛好在兩手中間，手不會從中間穿出來（家長 12-24 12:11） */
      const a=H.palm('a',0), b=H.palm('a',1), dx=a.x-b.x, dz=a.z-b.z, w=hypot(dx,dz), face=E(38.7,39.3,t); P.ph.rotation.set(-.10-.08*got,.35*(1-got)+got*(face*Math.atan2(-dz,dx)+(1-face)*H.pos('a').yaw),0,'YXZ'); { const y=P.ph.rotation.y, f=.016*face; P.ph.position.x+=sin(y)*f; P.ph.position.z+=cos(y)*f; P.ph.position.y+=.010*face; } P.ph.scale.multiplyScalar(1+(min(1,max(.6,(w-.010)/.188))-1)*face); }
    SNAP.forEach((q,i)=>once(P,'snap'+i,t,q.t,()=>{ const w=a=>H.S.localToWorld(H.V(...a)); takePhoto({id:PIDS[i],pos:w(q.p()),look:w(q.at),fov:q.fov,hide:[P.cam,P.fl,P.halo],show:q.pop?null:q.show,done:i<2?c=>{ P['shot'+i]=c; }:c=>{ const k=document.createElement('canvas'); k.width=512; k.height=420; const g=k.getContext('2d'); g.fillStyle='#fffdf7'; g.fillRect(0,0,512,420); g.drawImage(c,26,22,460,328); g.fillStyle='#c2303a'; g.font='700 46px Huninn,"PingFang TC",Arial,sans-serif'; g.textAlign='center'; g.fillText('2027',256,400); const x=new THREE_.CanvasTexture(k); x.colorSpace=THREE_.SRGBColorSpace; P.pm.map=P.pm.emissiveMap=x; P.pm.needsUpdate=true; }}); }));
    /* 第一張：閃光那一刻先拍下來，兩人驚嘆約 1 秒後相片才跳出來，和第二張一樣（家長 12-24 12:23） */
    SNAP.forEach((q,i)=>{ if(q.pop) once(P,'pop'+i,t,q.pop,()=>{ if(P['shot'+i]) showPhoto(P['shot'+i],q.show); }); });
    const j=E(22.2,22.32,t)*(1-E(28.2,29.0,t)); P.jup.visible=j>.01; if(P.jup.visible){ P.jup.position.copy(JUP(t)); P.jup.scale.setScalar(j*(1+.45*(1-E(26.2,27.9,t)))+1e-4);   /* 擋鏡頭時大一點，手機上才看得清楚 */ P.ball.rotation.y=3.3+.12*sin((t-23.4)*2)+max(0,t-26.2)*1.1; P.ball.rotation.z=.12; } }
};
setTimeout(preloadDog,9000);
export const NEWYEAR={xCount:count,xFlag:flagAct,xPhoto:photo};
