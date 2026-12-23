/* 市長家 Lv5 望遠鏡（家長 12-23 19:47～19:52 同意的第二版分鏡）。spring/mayor.js 的 yard.script.scope 每一格呼叫。
   0～6 兩人一起走進大門 → 6.3 市長在屋頂跳一下出現（不從地板升上來）→ 看不清楚（咦？）→ 轉一轉、再看（驚嘆）→ 小星星亮起來往下飛，整個身體轉過去看（黃色星光）
   → 市長跳一下從屋頂不見，兩人在門前跳一下出現、面對面 → 星星拖著金粉繞房子前面一大圈（驚嘆）→ 停在市長手心 → 飄上去變大 → 散成金色煙火慢慢落下（超開心星星＋拍手）。
   座標：屋頂用 scene（房子），門口用 lot（整塊地，和路線檔 visits/mayor.js 一樣）。 */
import * as THREE from 'three';
import { approachVisitDoor, visitDoorFor } from './visit-doors.js?v=foyer1';
const V=(...p)=>new THREE.Vector3(...p), {sin,cos,PI,min,max,hypot}=Math, cl=(x,a=0,b=1)=>max(a,min(b,x));
const sm=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), wr=a=>Math.atan2(sin(a),cos(a)), turn=(a,b,k)=>a+wr(b-a)*k;
const SP=.235, STEP=25;
/* 門口的走位（lot 座標） */
const IN={m:[[0,.45],[0,-.78]],a:[[.275,.41],[.05,.12],[0,-.78]]}, SPOT={m:[.80,1.05],a:[1.165,1.05]};   // 停在噴泉右邊，才不會被噴水擋住臉
const CX=.982, CZ=1.05;
const T={am:1.1,roof:6.3,off:20.6,on:21.5,fly:18.6,land:27.0,up:29.6,boom:33.4,end:38.0};
export const SCOPE_SECONDS=T.end;
const len=p=>p.slice(1).reduce((s,q,i)=>s+hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
/* 慢慢起步、等速、慢慢停：t 秒後走了多遠 */
function gone(L,t){ const r=.45, D=L/SP+r; if(t<=0) return 0; if(t>=D) return L; if(t<r) return SP*t*t/(2*r); if(t<D-r) return SP*(t-r/2); return L-SP*(D-t)**2/(2*r); }
function along(p,d){ for(let i=1;i<p.length;i++){ const l=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]); if(d<=l||i===p.length-1){ const u=cl(d/l); return {x:p[i-1][0]+(p[i][0]-p[i-1][0])*u,z:p[i-1][1]+(p[i][1]-p[i-1][1])*u,yaw:Math.atan2(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])}; } d-=l; } }
let clock=0, S=null;
function setup(w,lot){ const v=w.vis, at=v.pts[v.pts.length-1], ray=new THREE.Raycaster(), down=V(0,-1,0), ys=[]; ray.camera=new THREE.PerspectiveCamera(); lot.updateMatrixWorld(true);
  const probe=(x,z)=>{ const o=lot.localToWorld(V(x,0,z)); o.y=at.y+.30; ray.set(o,down); ray.far=.6; const h=ray.intersectObject(lot,true).filter(q=>{ if(!q.object.isMesh) return false; for(let n=q.object;n;n=n.parent){ if(!n.visible||n.userData.noRay) return false; if(n===lot) break; } return true; })[0]; return h?h.point.y:null; };
  const y0=probe(0,.45)??at.y; for(let i=0;i<=52;i++){ const z=-.85+i*.04, y=probe(z>.5?min(.95,.35+(z-.5)*1.1):0,z); ys.push(y==null?at.y:cl(y-y0+at.y,at.y-.12,at.y+.20)); }
  const Y=z=>{ const q=cl((z+.85)/.04,0,51.99), i=Math.floor(q); return ys[i]+(ys[i+1]-ys[i])*sm(0,1,q-i); };
  const star=new THREE.Group(), sh=new THREE.Shape(); for(let i=0;i<10;i++){ const r=i%2?.50:1, a=i*PI/5; sh[i?'lineTo':'moveTo'](r*sin(a),r*cos(a)); } sh.closePath();
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:true,bevelThickness:.16,bevelSize:.14,bevelSegments:4}),new THREE.MeshStandardMaterial({color:'#ffd66b',emissive:'#ffc23d',emissiveIntensity:.75,roughness:.45})); m.geometry.center(); star.add(m);
  star.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; o.userData.noRay=true; }); star.visible=false; lot.add(star); const Y0=lot.worldToLocal(V(at.x,Y(CZ),at.z)).y;
  /* 金粉：拖在星星後面；煙火：一百多顆小星星，散開後慢慢落下。兩個都是一次畫完 */
  const flat=new THREE.ShapeGeometry(sh), tiny=(n,c)=>{ const im=new THREE.InstancedMesh(flat,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.95,side:THREE.DoubleSide,depthWrite:false}),n); im.frustumCulled=false; im.userData.noMerge=im.userData.keep=1; im.userData.noRay=true; for(let i=0;i<n;i++) im.setColorAt(i,new THREE.Color(c[i%c.length])); im.visible=false; lot.add(im); return im; };
  return {lot,Y,Y0,star,trail:tiny(120,['#ffc834','#ffb01f','#fff0b0','#ffd95e']),fire:tiny(260,['#ffbf2b','#ffa81c','#fff2b8','#ffd34d','#ff9430']),entry:visitDoorFor(lot)}; }
const headOf=P=>P.pairProxy.r.head;
function look(P,world,w,down=.42){ if(w<=.001) return; const h=headOf(P), par=h.parent; P.obj.updateMatrixWorld(true); const l=par.worldToLocal(world.clone()).sub(h.position); const y=cl(Math.atan2(l.x,l.z),-1.05,1.05), x=cl(-Math.atan2(l.y,hypot(l.x,l.z)),-.62,down); h.rotation.x+=(x-h.rotation.x)*w; h.rotation.y+=(y-h.rotation.y)*w; h.rotation.z+=(-Math.atan(Math.tan(x)*sin(y))-h.rotation.z)*w; }   /* 12-24 轉頭又抬頭時會變成歪頭 → 補正，頭保持正的 */
function bend(P,b){ if(b<=.001) return; const {body,legs,knees,ankles}=P.pairProxy.r; body.position.y-=.203*(1-cos(b)); legs.forEach((l,i)=>{ l.rotation.x-=b; knees[i].rotation.x+=2*b; ankles[i].rotation.x-=b; }); }
function put(P,par,x,y,z,yaw,worldY){ par.updateWorldMatrix(true,false); const p=par.localToWorld(V(x,y,z)); if(worldY!=null) p.y=worldY; P.obj.parent.worldToLocal(p); P.obj.position.copy(p); const q=par.getWorldQuaternion(new THREE.Quaternion()), e=new THREE.Euler().setFromQuaternion(q,'YXZ'); P.obj.rotation.set(0,yaw+e.y,0); P.obj.updateMatrixWorld(true); }
const fxAt=(P,t,list)=>{ for(const [a,k,l,free] of list) if(t>=a&&t<a+l){ if(k==='star') P.reaction('star',t-a); else P.playReaction(k,t-a,free||[]); } };
const FX={m:[[9.9,'ask',1.5],[15.3,'exclaim',1.3,[0,1]],[18.7,'star',1.9],[23.0,'exclaim',1.3,[0,1]],[33.5,'joystar',2.6,[]]],a:[[23.0,'exclaim',1.3,[0,1]],[33.5,'joystar',2.6,[]]]};   // 超開心只有星星，手是拍手
export function resetScope(){ clock=0; if(S){ for(const o of [S.star,S.trail,S.fire]){ o.visible=false; o.removeFromParent(); } S=null; } }
export function scopeStep(w,dt,{scene,lot,model,roofSpot,scopeSpot}){
  const P=w.P, avery=!!P.avery, j=avery?'a':'m';
  if(avery){ const mw=globalThis.__life?.()?.walkers.find(x=>x.P.mayor); if(!mw?.vis||mw.vis.gname!==w.vis.gname||mw.vis.phase!=='stay') return 'end'; }
  else { if(!S||S.lot!==lot){ resetScope(); S=setup(w,lot); } clock+=dt; }
  if(!S) return true;
  const t=clock; if(!w.vis.scriptKeep){ w.vis.scriptKeep=true; const st=w.vis.st; if(st?.go) w.vis.st={...st,go:st.go.slice(0,-1)}; }   // 結束時已經走到噴泉旁邊，從那裡繼續走出去，不走回門口
  if(t>=T.end){ P.obj.visible=true; if(!avery){ resetScope(); model.rotation.y=-.5; } return 'end'; }
  const W=(a,b,c,d)=>sm(a,b,t)-sm(c,d,t), wp=(x,y,z)=>lot.localToWorld(V(x,0,z)).setY(S.Y(z)+y);
  const front=t<T.roof-.2||t>=T.on-.05;
  if(front){   /* 門口：走進去、走出來、面對面看星星 */
    const goIn=t<T.roof;
    if(goIn){ const path=IN[j], L=len(path), d0=avery?T.am:0, d=gone(L,t-d0), q=along(path,d); { const a=along(path,max(0,d-.10)), b=along(path,min(L,d+.10)); if(hypot(b.x-a.x,b.z-a.z)>.02) q.yaw=Math.atan2(b.x-a.x,b.z-a.z); } put(P,lot,q.x,0,q.z,avery?turn(PI,q.yaw,sm(d0-.2,d0+.3,t)):PI,S.Y(q.z)); if(q.z>-1.1) approachVisitDoor(S.entry,P.obj.getWorldPosition(V())); P.obj.visible=d<L-.01; P.anim(dt,{walk:d>0&&d<L,ph:d*STEP/(avery?.45:.56),face:'smile'}); return true; }
    /* 門前：跳一下出現、面對面。星星繞圈時身體跟著慢慢轉 */
    const st=starAt(t), u=(t-T.on)/.62, sg=avery?-1:1, bk=W(30.4,30.9,99,100), c=SPOT[j];
    const land=sm(0,1,cl(u)), hop=.105*(1-land)+.045*sin(PI*cl(u)); let yaw=sg*.62; if(st&&t>22.0&&t<26.6){ const l=lot.worldToLocal(st.clone()), a=Math.atan2(l.x-c[0],l.z-c[1]); S.yw??={}; const goal=yaw+cl(wr(a-yaw),-1.15,1.15)*W(22.1,22.7,25.6,26.5); S.yw[j]=(S.yw[j]??yaw)+(goal-(S.yw[j]??yaw))*Math.min(1,dt*4); yaw=S.yw[j]; } else if(S.yw?.[j]!=null){ S.yw[j]+=(yaw-S.yw[j])*Math.min(1,dt*4); yaw=S.yw[j]; }
    put(P,lot,c[0]-sg*.055*bk,0,c[1]+.02*bk,yaw,S.Y(c[1])+(u<1?hop:0)); P.obj.visible=u>0;
    const face=t>22.9&&t<24.3?'singOpen':t>27.2&&t<29.4?'laugh':t>31.2&&t<33.3?'singOpen':t>33.4&&t<36.2?'laugh':'smile';
    P.anim(dt,{walk:false,face}); const r=P.pairProxy.r;
    if(u>0&&u<1) bend(P,.45*sin(PI*u)); else bend(P,.35*(sm(1,1.12,u)-sm(1.12,1.7,u)));
    const step=W(30.4,30.5,30.8,30.95)+(S.yw?W(22.2,22.5,25.8,26.4)*.45:0); if(step>.001) r.legs.forEach((l,i)=>{ const q=Math.max(0,sin(t*9+(i?PI:0)))*step; l.rotation.x-=.30*q; r.knees[i].rotation.x+=.58*q; r.ankles[i].rotation.x-=.28*q; });
    /* 星星停在市長手心，Avery 靠過來看 */
    const hold=avery?0:W(26.0,26.7,29.7,30.4), near=avery?W(27.2,27.9,29.3,29.9):0; if(near>.001&&P.bowBody) P.bowBody.rotation.x+=.13*near;
    const mate=globalThis.__life?.()?.walkers.find(x=>avery?x.P.mayor:x.P.avery), each=W(21.9,22.1,22.3,22.6)+W(28.0,28.4,29.2,29.6)+W(36.2,36.6,37.6,38.0);
    if(st) look(P,st,W(22.3,22.7,32.8,33.42)*(1-each),avery?.30:.30); if(t>32.8) look(P,lot.localToWorld(V(CX,0,CZ+.10)).setY(S.Y(CZ)+1.00-.55*sm(33.6,36.6,t)),W(32.8,33.6,36.2,36.7)*(1-each),.25); if(mate&&each>0) look(P,headOf(mate.P).getWorldPosition(V()),each*.72);
    if(hold>.001) for(const s of [-1,1]) P.holdHand(s,palmAt(s),hold);
    const clap=W(33.7,34.1,36.3,36.8); if(clap>.001) for(const s of [-1,1]) r.poseHand(r.rigs[s>0?0:1],V(s*(.026+.060*(.5+.5*cos((t-34)*PI*3.6+(avery?.6:0)))),.44,.165),clap,true);
    if(!avery) starTick(t);
    fxAt(P,t,FX[j]); return true; }
  /* 屋頂：只有市長；Avery 在屋裡 */
  if(avery){ P.obj.visible=false; P.anim(dt,{walk:false}); return true; }
  /* 出現、離開都是跳一下：人在空中才看得到，落地；離開時跳起來，在最高的地方不見 */
  const a0=(t-T.roof)/.60, a1=(t-T.off)/.60, on=a0>0&&a1<.55, hop=(a0<1?.10*(1-sm(0,1,cl(a0)))+.05*sin(PI*cl(a0)):0)+(a1>0?.16*sin(PI*.5*cl(a1/.55)):0);
  const ap=W(7.1,8.1,18.0,19.0), look1=W(8.1,8.7,9.4,9.9)+W(12.5,13.4,14.7,15.2), knob=W(11.4,11.9,12.7,13.2), out_=W(9.5,10.0,10.9,11.5)+W(14.9,15.3,99,100);
  model.rotation.y=-.5+.10*sin((t-11.6)*PI*1.6)*knob; const c=model.position, pan=model.rotation.y+.5, rot=p=>{ const x=p.x-c.x, z=p.z-c.z; return V(c.x+x*cos(pan)+z*sin(pan),p.y,c.z-x*sin(pan)+z*cos(pan)); };
  const spot=scopeSpot.clone(), pos=roofSpot.clone().lerp(spot,ap);
  /* 不看的時候往後站一點點、轉過來面向前面，臉才看得到；小星星飛下來時整個身體跟著它轉（不歪頭） */
  const st=starAt(t); let yaw=turn(-2.07,-.30,out_); if(st){ const l=scene.worldToLocal(st.clone()); yaw=turn(yaw,Math.atan2(l.x-pos.x,l.z-pos.z),W(17.3,18.1,20.3,20.9)*.92); } pos.x+=.05*out_*ap; pos.z+=.02*out_*ap;
  put(P,scene,pos.x,pos.y+hop,pos.z,yaw); P.obj.visible=on;
  const face=t>9.7&&t<11.4?'normal':t>15.2&&t<16.8?'singOpen':t>18.6&&t<20.4?'laugh':'smile';
  P.anim(dt,{walk:ap>.001&&ap<.999||out_>.02&&out_<.98||t>17.3&&t<18.2,ph:t*9,face});
  if(a0>0&&a0<1) bend(P,.45*sin(PI*a0)); else if(a0<1.8) bend(P,.35*(sm(1,1.12,a0)-sm(1.12,1.7,a0))); if(a1>-.4&&a1<=0) bend(P,.42*sm(-.4,-.05,a1)); else if(a1>0) bend(P,.42*(1-sm(0,.25,a1)));
  const u=.012*sin(t*1.3); if(P.bowBody) P.bowBody.rotation.x+=(-.114+u)*look1-.06*W(15.2,15.5,16.4,16.8);
  const eye=s=>scene.localToWorld(rot(V(1.374+s*.036,3.46+u,-1.83-s*.063)));
  if(look1>.001) for(const s of [-1,1]) P.holdHand(s,eye(s),look1);
  if(knob>.001){ const a=(t-11.4)*PI*2.6; P.holdHand(1,eye(1).add(V(.012*cos(a),.016*sin(a),0)),knob); P.holdHand(-1,eye(-1),knob*.9); }
  if(st){ look(P,st,W(17.4,18.0,20.3,20.8)*.55); }
  S.sky??=lot.worldToLocal(skyAt(scene,model,0)); starTick(t);
  fxAt(P,t,FX.m); return true; }
/* 天上的小星星：順著鏡筒的方向 */
function skyAt(scene,model,pan){ const a=-.5+pan; return scene.localToWorld(model.position.clone().add(V(-.775*cos(a)*1.05,1.45,.775*sin(a)*1.05+.55))); }
/* 星星的路線：天上 → 屋頂前面 → 繞房子前面一大圈 → 市長手心 → 兩人中間上方變大 → 散開 */
const MX=SPOT.m[0], AX=SPOT.a[0], at=(x,z,h)=>S.lot.localToWorld(V(x,0,z)).setY(S.Y(CZ)+h);
const palmAt=s=>at(MX+.125+s*.028,CZ+.085-s*.016,.225), CATCH=()=>at(MX+.128,CZ+.090,.285), HIGH=()=>at(CX,CZ+.10,1.06);
function starAt(t){ if(t<17.0||t>T.boom+.05) return null; const from=S?.sky?S.lot.localToWorld(S.sky.clone()):null; if(!from) return null; const p=pathAt(t,from); p.y+=.010*sin(t*2.6); return p; }
function pathAt(t,from){ const c=S.curve??=new THREE.CatmullRomCurve3([from,at(.55,.60,2.75),at(1.30,1.55,1.60),at(1.98,1.60,1.10),at(1.85,2.65,.80),at(.55,3.10,.98),at(-1.15,2.30,1.15),at(-1.10,1.15,1.38),at(-.05,.95,1.52),at(.95,1.45,1.00),CATCH()],false,'centripetal');
  const u=cl((t-T.fly)/(T.land-T.fly)), k=.35*u+.65*u*u*(3-2*u); if(t<=T.up) return c.getPointAt(cl(k)); return CATCH().lerp(HIGH(),sm(T.up,T.up+1.7,t)); }
const M4=new THREE.Matrix4(), Q=new THREE.Quaternion(), E3=new THREE.Euler();
function starTick(t){ const st=starAt(t), g=S.star, inv=p=>S.lot.worldToLocal(p); g.visible=!!st;
  const grow=sm(T.up+.5,T.boom-.35,t), pre=sm(T.boom-.35,T.boom-.12,t)-sm(T.boom-.12,T.boom+.02,t), beat=1+.12*sin(t*7)*W3(t);
  if(st){ g.position.copy(inv(st.clone())); g.scale.setScalar(max(.001,(.040*sm(17.0,17.7,t)+.235*grow)*beat*(1-.18*pre+.30*sm(T.boom-.10,T.boom+.04,t)))); g.rotation.set(0,.45*sin(t*1.3)*(1-grow)+grow*(t-T.up)*1.5,.18*sin(t*1.9)); g.children[0].material.emissiveIntensity=.75+.45*(sm(17,18.4,t)-sm(20,21,t))-.30*grow+.5*sm(T.boom-.25,T.boom,t); }
  /* 金粉 */
  const tr=S.trail, n=tr.count; tr.visible=t>17.6&&t<T.boom; if(tr.visible){ const from=S.lot.localToWorld(S.sky.clone()); for(let i=0;i<n;i++){ const life=1.5, k=((t*80+i)%n)/n, born=t-k*life, moving=born>17.5&&born<T.land+.1||born>T.up+.1&&born<T.up+1.6, p=moving?inv(pathAt(born,from)):V(0,-9,0), a=i*2.4, q=.014+.075*k; p.x+=q*cos(a); p.y+=q*sin(a*1.7)-.10*k*k; p.z+=q*sin(a); E3.set(a,t*2+i,a*1.3); Q.setFromEuler(E3); M4.compose(p,Q,V(1,1,1).multiplyScalar(moving?.030*(1-k)**.7*(.6+.4*sin(t*9+i)):0)); tr.setMatrixAt(i,M4); } tr.instanceMatrix.needsUpdate=true; }
  /* 煙火：先很快散開成一顆大圓球，停一下，再像金色柳條慢慢往下落、一閃一閃，落到地上前淡掉 */
  const f=S.fire, b=t-T.boom; f.visible=b>0&&b<4.6; if(f.visible){ const N=f.count, h=inv(HIGH()); for(let i=0;i<N;i++){ const y=1-2*(i+.5)/N, r=Math.sqrt(1-y*y), a=i*2.39996, ring=i%3===0?.62:i%3===1?.85:1, sp=.84*ring, o=1-Math.exp(-b*4.2), dly=.25+.35*((i*.618)%1), fall=max(0,b-dly), p=V(h.x+sp*1.25*r*cos(a)*o+.03*sin(b*2+i),h.y+sp*.80*y*o-.17*fall**1.45,h.z+sp*.70*r*sin(a)*o); let s=.050*(.50+.75*((i*.37)%1)**2)*(1-sm(2.6+.9*((i*.29)%1),3.6+.9*((i*.29)%1),b))*sm(0,.10,b)*(.72+.28*sin(b*11+i*1.9));
      if(p.y<S.Y0+.03) s=0; for(const q of [SPOT.m,SPOT.a]) if(hypot(p.x-q[0],p.z-q[1])<.17&&p.y<S.Y0+.66&&p.z>q[1]-.02) s=0;   /* 不從臉前面穿過去 */
      E3.set(.5*sin(b*3+i),b*2.2+i,a+b); Q.setFromEuler(E3); M4.compose(p,Q,V(1,1,1).multiplyScalar(max(1e-5,s))); f.setMatrixAt(i,M4); } f.instanceMatrix.needsUpdate=true; } }
const W3=t=>1-.7*sm(T.land-.3,T.land,t);
