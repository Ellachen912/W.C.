/* 市長家 Lv5 望遠鏡（12-23 家長同意的新分鏡）。spring/mayor.js 的 yard.script.scope 每一格呼叫。
   0～6 兩人一起走進大門 → 6～9 市長從屋頂出來、走到望遠鏡 → 看、看不清楚（咦？）→ 轉一轉、再看（驚嘆）→ 轉到另一邊，天上亮一顆小星星（黃色星光）
   → 下樓，兩人一起從大門出來、面對面 → 小星星飛下來（驚嘆）→ 停在 Avery 手心（黃色星光）→ 飛回天空，兩人揮手。
   座標：屋頂用 scene（房子），門口用 lot（整塊地，和路線檔 visits/mayor.js 一樣）。 */
import * as THREE from 'three';
import { approachVisitDoor, visitDoorFor } from './visit-doors.js?v=foyer1';
const V=(...p)=>new THREE.Vector3(...p), {sin,cos,PI,min,max,hypot}=Math, cl=(x,a=0,b=1)=>max(a,min(b,x));
const sm=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), wr=a=>Math.atan2(sin(a),cos(a)), turn=(a,b,k)=>a+wr(b-a)*k;
const SP=.235, STEP=25;
/* 門口的走位（lot 座標） */
const IN={m:[[0,.45],[0,-.78]],a:[[.24,.41],[.05,.12],[0,-.78]]}, OUT={m:[[0,-.55],[0,.40],[.35,.62],[.80,1.05]],a:[[0,-.55],[0,.40],[.35,.62],[1.165,1.05]]};   // 停在噴泉右邊，才不會被噴水擋住臉
const CX=.982, CZ=1.05;
const T={am:1.1,roof:6.4,out:{a:25.7,m:27.8},star:36.4,catch:39.0,up:43.2,end:45.8};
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
  star.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; o.userData.noRay=true; }); star.visible=false; lot.add(star);
  return {lot,Y,star,entry:visitDoorFor(lot)}; }
const headOf=P=>P.pairProxy.r.head;
function look(P,world,w,down=.42){ if(w<=.001) return; const h=headOf(P), par=h.parent; P.obj.updateMatrixWorld(true); const l=par.worldToLocal(world.clone()).sub(h.position); const y=cl(Math.atan2(l.x,l.z),-1.05,1.05), x=cl(-Math.atan2(l.y,hypot(l.x,l.z)),-.62,down); h.rotation.x+=(x-h.rotation.x)*w; h.rotation.y+=(y-h.rotation.y)*w; h.rotation.z*=1-w; }
function bend(P,b){ if(b<=.001) return; const {body,legs,knees,ankles}=P.pairProxy.r; body.position.y-=.203*(1-cos(b)); legs.forEach((l,i)=>{ l.rotation.x-=b; knees[i].rotation.x+=2*b; ankles[i].rotation.x-=b; }); }
function put(P,par,x,y,z,yaw,worldY){ par.updateWorldMatrix(true,false); const p=par.localToWorld(V(x,y,z)); if(worldY!=null) p.y=worldY; P.obj.parent.worldToLocal(p); P.obj.position.copy(p); const q=par.getWorldQuaternion(new THREE.Quaternion()), e=new THREE.Euler().setFromQuaternion(q,'YXZ'); P.obj.rotation.set(0,yaw+e.y,0); P.obj.updateMatrixWorld(true); }
const fxAt=(P,t,list)=>{ for(const [a,k,l,free] of list) if(t>=a&&t<a+l){ if(k==='star') P.reaction('star',t-a); else P.playReaction(k,t-a,free||[]); } };
const FX={m:[[11.8,'ask',1.5],[17.3,'exclaim',1.3,[0,1]],[22.2,'star',1.9],[37.4,'exclaim',1.3,[0,1]],[39.9,'star',1.9]],a:[[37.4,'exclaim',1.3,[0,1]],[39.9,'star',1.9]]};
export function resetScope(){ clock=0; if(S){ S.star.visible=false; S.star.removeFromParent(); S=null; } }
export function scopeStep(w,dt,{scene,lot,model,roofSpot,scopeSpot}){
  const P=w.P, avery=!!P.avery, j=avery?'a':'m';
  if(avery){ const mw=globalThis.__life?.()?.walkers.find(x=>x.P.mayor); if(!mw?.vis||mw.vis.gname!==w.vis.gname||mw.vis.phase!=='stay') return 'end'; }
  else { if(!S||S.lot!==lot){ resetScope(); S=setup(w,lot); } clock+=dt; }
  if(!S) return true;
  const t=clock; if(!w.vis.scriptKeep){ w.vis.scriptKeep=true; const st=w.vis.st; if(st?.go) w.vis.st={...st,go:st.go.slice(0,-1)}; }   // 結束時已經走到噴泉旁邊，從那裡繼續走出去，不走回門口
  if(t>=T.end){ P.obj.visible=true; if(!avery){ resetScope(); model.rotation.y=-.5; } return 'end'; }
  const W=(a,b,c,d)=>sm(a,b,t)-sm(c,d,t), wp=(x,y,z)=>lot.localToWorld(V(x,0,z)).setY(S.Y(z)+y);
  const front=t<T.roof||t>=T.out[j];
  if(front){   /* 門口：走進去、走出來、面對面看星星 */
    const goIn=t<T.roof, path=(goIn?IN:OUT)[j], L=len(path), d0=goIn?(avery?T.am:0):T.out[j], d=gone(L,t-d0), q=along(path,d), moving=d>0&&d<L;
    let yaw=goIn?(avery?turn(PI,q.yaw,sm(d0-.2,d0+.3,t)):PI):q.yaw; if(!goIn){ const face=avery?-.62:.62, p2=OUT[j], y1=Math.atan2(.35,.22), y2=Math.atan2(p2[3][0]-.35,p2[3][1]-.62); yaw=turn(turn(0,y1,sm(.88,1.08,d)),y2,sm(1.28,1.48,d)); yaw=turn(yaw,face,sm(L-.12,L,d)); if(t>T.up-.2) yaw=turn(yaw,avery?-.35:.35,sm(T.up-.2,T.up+.8,t)); }
    put(P,lot,q.x,0,q.z,yaw,S.Y(q.z)); if(q.z>-1.1) approachVisitDoor(S.entry,P.obj.getWorldPosition(V()));
    P.obj.visible=goIn?d<L-.01:t>=T.out[j];
    const wave=W(T.up+.2,T.up+.7,T.up+1.9,T.up+2.4), hold=avery?W(38.7,39.3,43.0,43.5):0, near=avery?0:W(39.2,40.0,42.6,43.3);
    const face=t>37.3&&t<38.8?'singOpen':t>39.9&&t<41.9?'laugh':'smile';
    P.anim(dt,{walk:moving,ph:d*STEP/(avery?.45:.56),face});
    if(!goIn&&!moving){ const st=starAt(t); bend(P,.42*near); if(P.bowBody) P.bowBody.rotation.x+=.10*near;
      const mate=globalThis.__life?.()?.walkers.find(x=>avery?x.P.mayor:x.P.avery);
      const each=W(36.3,36.5,36.7,37.0)+W(41.0,41.4,42.2,42.6);
      if(st) look(P,st,W(36.6,37.1,45.0,45.6)*(1-each)*(t>38.4&&t<43.4?.8:1),avery?.30:.16); if(mate&&each>0) look(P,headOf(mate.P).getWorldPosition(V()),each*.72);
      if(hold>.001) for(const s of [-1,1]) P.holdHand(s,palmAt(s),hold);
      if(wave>.001){ const s=avery?-1:1, r=P.pairProxy.r; r.poseHand(r.rigs[s>0?0:1],V(s*(.225+.04*sin((t-T.up)*PI*3)),.60,.12),wave,true); } }
    if(!avery) starTick(t);
    fxAt(P,t,FX[j]); return true; }
  /* 屋頂：只有市長；Avery 在屋裡 */
  if(avery){ P.obj.visible=false; P.anim(dt,{walk:false}); return true; }
  const emerge=W(6.4,7.8,26.3,27.7), ap=W(7.9,9.3,24.6,26.1), pan=.42*W(20.0,21.5,24.8,27.2), look1=W(9.4,10.2,11.2,11.8)+W(15.4,16.1,16.8,17.3)+W(18.9,19.5,21.4,22.0), knob=W(13.4,13.9,14.9,15.4), out_=W(11.4,12.0,12.9,13.6)+W(16.9,17.3,18.4,19.1)+W(21.6,22.2,24.0,24.7);
  model.rotation.y=-.5+pan; const c=model.position, rot=p=>{ const x=p.x-c.x, z=p.z-c.z; return V(c.x+x*cos(pan)+z*sin(pan),p.y,c.z-x*sin(pan)+z*cos(pan)); };
  const spot=rot(scopeSpot), pos=roofSpot.clone().lerp(spot,ap), base=-2.07+pan*ap;
  /* 不看的時候往後站一點點、轉過來面向前面，臉才看得到 */
  const yaw=turn(base,-.30,out_); pos.x+=.05*out_*ap; pos.z+=.02*out_*ap;
  put(P,scene,pos.x,pos.y-.76*(1-emerge),pos.z,yaw); P.obj.visible=emerge>.002;
  const face=t>11.6&&t<13.4?'normal':t>17.2&&t<18.7?'singOpen':t>22.2&&t<24.2?'laugh':'smile';
  P.anim(dt,{walk:ap>.001&&ap<.999||out_>.02&&out_<.98,ph:t*9,face});
  const u=.012*sin(t*1.3); if(P.bowBody) P.bowBody.rotation.x+=(-.114+u)*look1;
  const eye=s=>scene.localToWorld(rot(V(1.374+s*.036,3.46+u,-1.83-s*.063)));
  if(look1>.001) for(const s of [-1,1]) P.holdHand(s,eye(s),look1);
  if(knob>.001){ const a=(t-13.4)*PI*2.6; P.holdHand(1,eye(1).add(V(.012*cos(a),.016*sin(a),0)),knob); P.holdHand(-1,eye(-1),knob*.9); }
  const sky=skyAt(scene,model,pan); if(t>21.2) look(P,sky,W(21.9,22.4,23.9,24.5)*.8);
  S.sky=lot.worldToLocal(sky.clone()); starTick(t);
  fxAt(P,t,FX.m); return true; }
/* 天上的小星星：順著鏡筒的方向 */
function skyAt(scene,model,pan){ const a=-.5+pan; return scene.localToWorld(model.position.clone().add(V(-.775*cos(a)*1.05,1.45,.775*sin(a)*1.05+.55))); }
/* 星星停在 Avery 兩手上面 */
const CATCH=()=>S.lot.localToWorld(V(CX+.098,0,CZ+.112)).setY(S.Y(CZ)+.232), palmAt=s=>S.lot.localToWorld(V(CX+.112+s*.026,0,CZ+.098+s*.022)).setY(S.Y(CZ)+.186);
function starAt(t){ if(!S?.sky||t<21.2) return null; const from=S.lot.localToWorld(S.sky.clone()), mid=S.lot.localToWorld(V(CX,0,CZ+.20)).setY(S.Y(CZ)+.44), hold=CATCH();
  const c=new THREE.CatmullRomCurve3([from,S.lot.localToWorld(V(.45,3.6,.15)),S.lot.localToWorld(V(.90,2.0,1.25)),mid]);
  let p=c.getPoint(sm(T.star-2.6,T.star+1.0,t)); p.lerp(hold,sm(38.2,T.catch,t)); const up=sm(T.up+.25,T.end,t), fw=S.lot.localToWorld(V(-.05,0,.17)).sub(S.lot.localToWorld(V(0,0,0))); p.addScaledVector(fw,sm(T.up,T.up+.5,t)); /* 先往前離開 Avery 的臉再往上飛 */ p.lerp(from,up*up*.9); p.y+=.010*sin(t*2.6); return p; }
function starTick(t){ const st=starAt(t), g=S.star; g.visible=!!st; if(!st) return; S.lot.worldToLocal(st); g.position.copy(st); const tw=1+.16*sin(t*7)*(t<34||t>43.5?1:.35); g.scale.setScalar(max(.001,.034*(t<T.star-2.6?1.35:1.35-.35*sm(T.star-2.6,T.star+.6,t))*sm(21.2,21.7,t)*(1-sm(45.2,45.75,t))*tw)); g.rotation.set(0,.45*sin(t*1.3),.18*sin(t*1.9)); g.children[0].material.emissiveIntensity=.75+.55*W2(t); }
const W2=t=>sm(37.1,37.4,t)-sm(37.9,38.6,t);
