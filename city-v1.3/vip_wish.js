/* 噴泉許願「噴泉把願望變出來」：家長 12-23 11:52 同意的分鏡 9。用市政廳真的噴泉（Lv4 小噴泉、Lv5 大噴泉）。
   市長站噴泉左邊、Avery 右邊，面對面。舞台座標：x 往右、z 往鏡頭；C＝噴泉中心（y 是水面），R＝水池半徑。 */
import * as THREE from 'three';
import { waterRabbit, waterDolphin, waterJupiter, drops, ripple } from './vip_water.js?v=nb1224c';
const V=(...p)=>new THREE.Vector3(...p), {sin,cos,PI,min,max,abs}=Math, cl=(x,a=0,b=1)=>max(a,min(b,x)), sm=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const LOOK='C1';   /* 效果不好改 'C4'（軟軟果凍） */
/* 12-24 家長：木星改成另一種動物（水海豚），最後和兔子撞在一起變成大木星；結尾不再回頭向水池鞠躬，前面多一段互動（兩人一起晃三下、數一二三再丟）。
   INS：8.5 秒停住多出來的秒數；下面的秒數都是扣掉它以後的 */
const INS0=8.5, INS=2.3; export const WISH_SEC=38.4+INS;
const cut=r=>r<INS0?r:r<INS0+INS?INS0:r-INS;
const at=(t,L)=>{ let v=L[0][1]; for(const [s,x] of L) if(t>=s) v=x; return v; };
let S=null;
function make(st){ const g=new THREE.Group(); st.add(g); const o={g,rab:waterRabbit(LOOK),dol:waterDolphin(LOOK),jup:waterJupiter(LOOK),d:drops(150,LOOK),b:drops(64,LOOK),rings:[ripple(),ripple(),ripple(),ripple()],coins:[]}; g.add(o.rab,o.dol,o.jup,o.d,o.b,...o.rings);
  for(let i=0;i<2;i++){ const c=new THREE.Group(), m=(r,h,col)=>{ const q=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,28),new THREE.MeshStandardMaterial({color:col,metalness:.35,roughness:.35,emissive:col,emissiveIntensity:.18})); c.add(q); }; m(.027,.007,0xf0ac1f); m(.021,.0085,0xffd35a); c.traverse(q=>{ q.userData.keep=1; q.userData.noMerge=1; }); g.add(c); o.coins.push(c); }
  /* 水柱：好幾串水珠（跟噴泉一樣的感覺） */ o.col=drops(90,LOOK); g.add(o.col); return o; }
/* 噴泉原本的水：變小、變高都是同一組水滴，結束恢復原狀 */
function jets(lot,wy,k){ if(!S.pts){ S.pts=[]; lot?.traverse(q=>{ if(q.isPoints) S.pts.push([q,q.scale.y,q.position.y]); }); } for(const [q,s,y] of S.pts){ q.scale.y=s*k; q.position.y=y+wy*(1-k)-.24*cl((.85-k)/.5); } }   /* 安靜的時候整個沉到水面下，不會剩一圈白線 */
export function wishEnd(){ if(!S) return; for(const [q,s,y] of S.pts||[]){ q.scale.y=s; q.position.y=y; } S.g.removeFromParent(); S=null; }
export function poseWish(T0,stage,ctx,M,A){ const real=T0.t, t=cut(real), E=(a,b)=>sm(a,b,t), W=(a,b,c,d)=>sm(a,b,t)-sm(c,d,t), {hand,palm,world,look,jump}=T0, cnt=cl((real-INS0)/INS), one=cnt>0&&cnt<1?sin(PI*cl(cnt*1.06))**.5*sin(cnt*6*PI-PI/2)*.5+.5*sin(PI*cnt):0; if(!S||S.g.parent!==stage||t<.05&&S.used>1){ wishEnd(); S=make(stage); } S.used=max(S.used||0,t);
  const C=stage.worldToLocal(ctx.center.clone()), Rm=stage.worldToLocal(ctx.rim.clone()), R=abs(Rm.x-C.x), wy=C.y, rimY=wy+(R>.55?.035:.012), night=window.__wcNight||0, on=(x,z,y=wy)=>V(C.x+x,y,C.z+z);
  for(const o of [S.rab,S.dol,S.jup]) o.mat.uniforms.t.value=t; for(const o of [S.rab.mat,S.dol.mat,S.jup.mat,S.d.material,S.b.material,S.col.material]) o.uniforms.n.value=1-.45*night;
  /* 站位：固定；17 秒往後退半步 */
  const bk=W(17.2,17.6,36.2,37.0), pos=[M,A].map(p=>stage.worldToLocal(p.startW.world.clone()));
  [M,A].forEach((p,j)=>{ const d=j?-1:1; p.obj.position.set(pos[j].x-d*.055*bk,0,pos[j].z+.02*bk); const w=W(17.2,17.35,17.55,17.7)+W(36.2,36.4,36.8,37.0); p.r.legs[0].rotation.x-=.25*w*sin((t-17.2)*12); p.r.legs[1].rotation.x+=.25*w*sin((t-17.2)*12); p.obj.rotation.y=d*(1.18-.10*W(23.6,24.3,25.3,26)); });
  const floor=pos[0].clone().add(V(.115,.006,.105));
  /* 手：拿著金幣 → 丟 */
  const hc=E(.35,.7), toss=(s)=>W(s-.55,s-.12,s+.10,s+.55), fling=(s)=>E(s-.12,s+.10), sq=W(4.75,5.3,5.75,6.35);
  const holdC=(p,i,w,s)=>{ const d=i?-1:1, q=toss(s), f=fling(s); hand(p,i,d*(.135-.02*q),.375+.03*q+.150*q*f+.075*one,.170-.050*q*(1-f)+.040*q*f+.030*one,w); };
  /* 一起晃三下：手往上帶、膝蓋跟著彎一下，看著對方 */
  if(one>.001) for(const p of [M,A]){ const b=.30*(1-cl(one*2))*sin(PI*cnt); p.r.body.position.y-=.203*(1-cos(b)); p.r.legs.forEach((l,i)=>{ l.rotation.x-=b; p.r.knees[i].rotation.x+=2*b; p.r.ankles[i].rotation.x-=b; }); p.r.body.rotation.x-=.05*one; }
  const kM=(hc-E(3.2,3.7))+(E(5.9,6.4)-E(9.9,10.5)); if(kM>.001) holdC(M,1,cl(kM),t<6?3.0:9.7); const kA=hc-E(9.9,10.5); if(kA>.001) holdC(A,0,kA,9.7);
  /* 市長蹲下撿 */
  if(sq>.001){ const b=1.18*sq; M.r.body.position.y-=.203*(1-cos(b)); M.r.legs.forEach((l,i)=>{ l.rotation.x-=b; M.r.knees[i].rotation.x+=2*b; M.r.ankles[i].rotation.x-=b; }); M.r.body.rotation.x+=.20*sq; M.holdHand(-1,floor.clone().add(V(0,.014,0)),W(4.95,5.4,5.6,6.0)); }
  const shy=W(6.2,7.15,7.5,8.5); if(shy>.001) hand(M,0,.150+.25*(1-shy),.660+.012*sin(t*16),.010+.45*(1-shy),shy);   /* 手從前面舉上去，不會從背後翻過去 */
  /* 金幣 */
  const drop=(a,b,h,u)=>a.clone().lerp(b,u).add(V(0,h*4*u*(1-u),0)), F=[on(-R*.42,R*.42),on(R*.42,R*.42)], hit=on(-R*.96,.14,rimY+.01), pm=palm(M,1), pa=palm(A,0);
  let c0=pm.clone().add(V(0,.018,0)), tilt=0; const u1=cl((t-3.0)/.55), u2=cl((t-3.55)/.5), pick=t>5.55, th=cl((t-9.7)/.75);
  if(!pick&&t>3.0){ S.from??=pm.clone(); c0=u1<1?drop(S.from,hit,.10,u1):drop(hit,floor,.13,u2); tilt=u2<1?t*14:0; if(t>4.05){ c0.y+=.018*Math.exp(-(t-4.05)*7)*abs(sin((t-4.05)*22)); } } else if(t<3.0) S.from=null;
  const cs=E(.50,.78); for(const [i,c] of S.coins.entries()){ let p=i?pa.clone().add(V(0,.018,0)):c0; if(t>=9.7){ S['f'+i]??=p.clone(); p=drop(S['f'+i],F[i],.26,th); } else S['f'+i]=null; c.position.copy(p); c.rotation.set(t>9.7?t*13:i?0:tilt,0,0); c.scale.setScalar(max(.001,cs)); c.visible=cs>.01&&th<1; }
  /* 許願 */
  const pray=W(11.0,11.8,15.0,15.7); if(pray>.001) for(const p of [M,A]){ for(const i of [0,1]) hand(p,i,(i?-1:1)*.029,.430,.158,pray); p.r.head.rotation.x+=.20*pray; }
  const lean=W(15.3,15.9,16.9,17.2); for(const p of [M,A]) p.r.body.rotation.x+=.13*lean;
  /* 水：安靜 → 冒泡 → 噴得好高 → 平常 */
  jets(ctx.lot,ctx.wyLot,1-.86*W(11.0,13.0,16.9,17.15)+.55*(E(17.15,17.7)-E(35.0,37.0)));
  /* 水兔子：從左前方的水裡跳出來，沿著池邊跳到 Avery 面前，再從木星上面跳過去 */
  const rp=a=>on(R*.985*cos(a),R*.985*sin(a),rimY), a0=2.35, a1=.42, hops=5, SZ=.215; let rv=E(19.3,19.55)*(1-E(31.0,31.12)), pR, yaw=0, sq2=0;
  if(t<20.1){ const u=cl((t-19.3)/.8), s=on(R*.55*cos(a0),R*.55*sin(a0),wy-.17); pR=s.lerp(rp(a0),sm(.15,1,u)).add(V(0,.26*sin(PI*u),0)); yaw=.5; }
  else if(t<25.9){ const u=cl((t-20.6)/3.3)*hops, n=min(hops-1,Math.floor(u)), f=cl((u-n)/.78), a=a0+(a1-a0)*(n+sm(0,1,f))/hops; pR=rp(a).add(V(0,.085*sin(PI*f),0)); const go=W(20.4,20.7,23.8,24.1); yaw=.45+(PI/2-(a-PI/2)*.9-.45)*go+.75*E(23.9,24.3)*0; sq2=.12*(1-sin(PI*f))*go; if(t>23.9) yaw=1.05; }
  else { const u=cl((t-26.9)/1.25), p0=rp(a1), p1=rp(2.55); pR=p0.clone().lerp(p1,sm(0,1,u)); pR.z+=.10*sin(PI*u); pR.y+=(.50-(rimY-wy)+.17)*sin(PI*u); yaw=t<26.7?1.05-2.4*E(25.9,26.7):-1.35+1.6*E(28.2,28.7); sq2=.18*W(26.6,26.8,26.85,26.95)+.16*W(28.1,28.2,28.3,28.6); }
  /* 水海豚：25 秒從左邊跳出來、落進右邊 → 27 秒和兔子一起往左跳（兔子在上面） → 在水面和兔子互看 → 30 秒一起往上飛、撞在一起 → 變成大木星 */
  const JZ=R*.60, DS=max(.235,R*.36), big=on(0,max(JZ,.235+max(.185,R*.25)),wy+.66), under=wy-.22, up=E(30.0,31.0);
  const leap=(x0,x1,h,u)=>{ const v=cl(u); return [on(R*(x0+(x1-x0)*v),JZ+.02,under+(h+.22)*4*v*(1-v)),Math.atan2((h+.22)*4*(1-2*v),abs(x1-x0)*R)*.85]; };
  let pD,pit=0,dy=PI/2; if(t<26.75){ [pD,pit]=leap(-.62,.62,.34,(t-25.0)/1.45); } else if(t<28.45){ dy=-PI/2; [pD,pit]=leap(.62,-.50,.27,(t-26.95)/1.35); } else { const v=E(28.6,29.2); pD=on(-R*.40,JZ,under+(.20+.015*sin(t*5))*v); pit=1.0*v; dy=-PI/2-.55*v; }
  const pt0=pD.clone(); if(t>30.0){ pD.lerp(big.clone().add(V(-.10,-.02,0)),up*up).add(V(0,.10*sin(PI*up),0)); pit=1.0+.3*up; pR.lerp(big.clone().add(V(.10,-.12,0)),up*up).add(V(0,.12*sin(PI*up),0)); yaw+=up*2*PI; dy+=up*2*PI; }
  const dv=t>25.0&&t<31.12?1-E(31.0,31.12):0, wetY=cl((pD.y-(wy-.20))/.06), puff=1+.35*E(30.85,31.1);
  S.rab.visible=rv>.01; S.rab.position.copy(pR); S.rab.rotation.set(0,yaw,0); S.rab.scale.set(SZ*(1+sq2*.6)*rv*puff,SZ*(1-sq2)*rv*puff,SZ*(1+sq2*.6)*rv*puff);
  S.dol.visible=dv>.01&&wetY>.01; S.dol.position.copy(pD); S.dol.rotation.set(-pit,dy,0,'YXZ'); S.dol.scale.setScalar(max(.001,DS*dv*wetY*puff));
  /* 大木星：撞在一起那一刻冒出來，彈一下，水柱托著慢慢轉；最後輕輕縮回水裡 */
  const gr=cl((t-31.0)/.55), jv=t>31.0?(gr<1?sm(0,.7,gr)*(1+.22*sin(PI*cl((gr-.35)/.65))):1)*(1-E(36.0,36.9)):0, pJ=big.clone().add(V(0,.014*sin(t*2.4)-.50*E(35.8,36.9),0)); S.jup.visible=jv>.01; S.jup.position.copy(pJ); S.jup.scale.setScalar(max(.001,max(.185,R*.25)*jv)); S.jup.rotation.set(0,t*.55,.14);
  const ch=E(31.2,31.8)*(1-E(35.6,36.0)), H=max(0,pJ.y-.15-wy)*ch; for(let i=0;i<90;i++){ const u=(t*1.3+i*.6180)%1, a=(sin(i*12.9898)*43758.5%1)*2*PI, r=.050*Math.sqrt(abs(sin(i*78.233)*9631.7%1))*(1.25-.5*u), z0=JZ+(big.z-C.z-JZ)*u; S.col.set(i,on(r*cos(a),z0+r*sin(a),wy+H*u),ch>.02?.0235*(1-.25*u)*min(1,u*8)*ch:0); } S.col.done(); S.col.visible=ch>.02;
  /* 水珠：0～19 金幣水花，20～39 兔子跳出來，40～54 水裡冒泡，60～149 散開變成小雨 */
  const D=S.d; for(let i=0;i<150;i++) D.set(i,V(0,-9,0),0);
  const spl=(k,n,p,s,pw)=>{ const u=(t-s)/.65; if(u<=0||u>=1) return; for(let i=0;i<n;i++){ const a=i/n*2*PI+k, v=pw*(.6+.4*sin(i*3.7)**2); D.set(k+i,p.clone().add(V(.10*pw*8*u*cos(a)*.6,v*4*u*(1-u)*.9,.10*pw*8*u*sin(a)*.6)),.0095*(1-u*.6)); } };
  spl(0,10,F[0],10.45,.10); spl(10,10,F[1],10.45,.10); spl(20,20,on(R*.62*cos(a0),R*.62*sin(a0)),19.35,.17); for(const [x,at_] of [[-.55,25.12],[.55,26.30],[.55,27.05],[-.45,28.15]]) if(t>at_&&t<at_+.65) spl(20,20,on(R*x,JZ+.02),at_,.15);
  /* 12-24 冒泡要更明顯：硬幣一落水就開始冒，越冒越多、越冒越大，像水在滾；17 秒水柱噴起來時一起破掉 */
  const boil=sm(10.7,16.4,t); for(let i=0;i<64;i++){ const T0=.75+.5*((i*.37)%1), k=Math.floor((t-10.7)/T0-((i*.618)%1)), u=(t-10.7)/T0-((i*.618)%1)-k, h=(i*.618+k*.377)%1, h2=(i*.271+k*.733)%1, a=2*PI*h, on_=k>=0&&t<17.35&&((i*.4142)%1)<.18+.85*boil, r=R*(.24+.62*Math.sqrt(h2)), big=(.016+.030*((i*.531)%1))*(.55+.75*boil), z=r*sin(a), rise=u<.45?-.9+1.4*sm(0,.45,u):.5+(.4+3.2*((i*.29)%1)*boil)*(u-.45)/.55, pop=u>.90?1+.5*(u-.90)/.10:1;
    S.b.set(i,on(r*cos(a),z,wy+big*rise),on_&&u<.985?big*sm(0,.25,u)*pop:0); } S.b.done(); S.b.visible=t>10.6&&t<17.4;
  const burst=t-31.0; if(burst>0&&burst<5) for(let i=0;i<90;i++){ const a=i*2.39996, z=1-2*(i+.5)/90, q=sqrtr(z), sp=.55+.35*((i*.618)%1), wide=(abs(pos[0].x)+.14)*sp, d0=.10*((i*.381)%1), b=burst-d0; if(b<0) continue; const o=sm(0,.7,b)*(1-0), x=wide*1.35*q*cos(a)*o, zz=C.z+JZ*(1-o)+(.05-C.z*.0)*0+JZ*o*.6+.42*q*sin(a)*o, y0=big.y+.16*z*o, y=y0-.34*max(0,b-.25)**1.55; if(y<.0) continue;
      const p=V(C.x+x,y,zz); /* 不從臉前面穿過去：碰到頭就在頭上彈開 */ let s=.0085+.005*((i*.27)%1); for(const h of [M,A]){ const c=h.obj.position; if(Math.hypot(p.x-c.x,p.z-c.z)<.135&&p.y<.47) s=0; } D.set(60+i,p,s*min(1,b*5)); }
  D.done(); D.visible=true;
  /* 漣漪 */
  const rg=[[10.45,F[0]],[10.45,F[1]],[19.35,on(R*.6*cos(a0),R*.6*sin(a0))],[t<26.7?25.1:t<27.6?27.05:28.15,on(R*(t<26.7?-.55:t<27.6?.55:-.45),JZ)]]; S.rings.forEach((o,i)=>{ const u=((t-rg[i][0])/1.5); o.visible=u>0&&u<1; if(o.visible){ o.position.copy(rg[i][1]).setY(wy+.006); o.scale.setScalar(.03+.15*u); o.material.opacity=.75*(1-u); } });
  /* 12-24 家長：最後舉手沒必要 → 只抬頭看水珠、互看笑 */
  /* Avery 彎膝蓋跟兔子揮手 */
  const hi=W(23.9,24.4,25.4,25.9); if(hi>.001){ const b=.45*hi; A.r.body.position.y-=.203*(1-cos(b)); A.r.legs.forEach((l,i)=>{ l.rotation.x-=b; A.r.knees[i].rotation.x+=2*b; A.r.ankles[i].rotation.x-=b; }); hand(A,0,.205+.040*sin((t-24)*PI*4),.560,.120,hi); }
  /* 看哪裡 */
  const hm=world(M.r.head), ha=world(A.r.head), water=on(0,R*.5,wy), rabH=pR.clone().add(V(0,.13,0));
  for(const [p,o] of [[M,ha],[A,hm]]){ look(p,o,cl(W(6.4,6.8,7.6,8.0)+W(8.0,8.45,9.2,9.5)+W(35.3,35.8,38.4,39)),.30); look(p,t<4.9?c0:floor,W(2.9,3.2,p===M?5.7:4.9,p===M?6.2:5.6),.42); look(p,water,W(1.5,2.0,2.6,2.9)+W(9.6,9.9,10.9,11.3)+W(15.3,15.8,17.0,17.3),.36);
    look(p,on(0,.10,wy+.52),W(17.2,17.5,19.2,19.5),.3); look(p,rabH,W(19.4,19.8,25.0,25.4)+W(26.9,27.1,28.5,29.0),.36); look(p,pD.clone().setY(max(pD.y,wy+.05)),W(25.1,25.5,26.8,27.1)+W(28.7,29.1,31.0,31.3),.3); look(p,big,W(31.0,31.3,35.2,35.7)*.85,.3); }
  /* 表情符號 */
  for(const p of [M,A]) for(const [s,k,l,f] of FX) if(t>=s&&t<s+l){ if(['laugh','star','rainbow'].includes(k)) p.out.reaction(k,t-s); else p.out.playReaction(k,t-s,f); }
  if(real<1.4) for(const p of [M,A]) jump(p,0); }
const sqrtr=z=>Math.sqrt(max(0,1-z*z));
const FX=[[4.1,'ask',1.5,[]],[6.8,'laugh',1.22],[10.45,'star',1.9],[17.25,'startle',1.2,[0,1]],[19.45,'exclaim',1.3,[0,1]],[27.4,'joystar',2.6,[0,1]],[31.05,'rainbow',3],[36.0,'laugh',1.22]];
export const wishFaces=(real,a)=>real>INS0+.2&&real<INS0+INS-.1?'singOpen':at(cut(real),[[0,'smile'],[3.2,'normal'],[5.6,'smile'],[6.7,'laugh'],[8.2,'smile'],[9.6,'normal'],[10.4,'smile'],[11.5,'calm'],[15.1,'normal'],[19.35,'singOpen'],[21.9,'smile'],[a?23.9:27.3,'laugh'],[a?25.6:30.0,'smile'],[27.3,'laugh'],[30.0,'smile'],[33.7,'normal'],[35.8,'laugh'],[37.3,'smile']].sort((p,q)=>p[0]-q[0]));
