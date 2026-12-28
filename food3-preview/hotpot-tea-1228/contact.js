// Offline compatibility probe: final rendered procedural mesh vertices sampled after shareVips.
const T=__T, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const H0=__xshow().show, delay=H0.def.face.m[2][0]-15, result={},samples=[], tol=.004;
const mark=(key,t,depth)=>{if(depth<=tol)return;const r=result[key]??={frames:0,first:+t.toFixed(3),last:0,max:0,at:0};r.frames++;r.last=+t.toFixed(3);if(depth>r.max){r.max=+depth.toFixed(5);r.at=+t.toFixed(3)}};
const vis=(o)=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;};
const mat=new T.Matrix4(),p=V(),q=V(),hmat=new T.Matrix4(),stageInv=new T.Matrix4();
function vertices(root,fn,children=true,stride=2){let max=0;const f=o=>{if(!o.isMesh||!o.geometry?.attributes.position||!vis(o))return;mat.copy(stageInv).multiply(o.matrixWorld);const a=o.geometry.attributes.position;for(let i=0;i<a.count;i+=stride){p.fromBufferAttribute(a,i).applyMatrix4(mat);max=Math.max(max,fn(p));}};children?root.traverse(f):f(root);return max;}
function cyl(p,x,z,r,lo,hi){return Math.min(r-Math.hypot(p.x-x,(p.z-z)/.953),p.y-lo,hi-p.y)}
function box(p,c,inv,w,d,lo,hi){q.copy(p).sub(c).applyQuaternion(inv);return Math.min(w/2-Math.abs(q.x),d/2-Math.abs(q.z),p.y-lo,hi-p.y)}
const wp=o=>H0.S.worldToLocal(o.getWorldPosition(V()));
const geomFace=A=>{let m=null;A.head.traverse(o=>{if(!m&&o.isMesh&&o.geometry.attributes.position.count>900)m=o;});return m;};
let HH=H0;
const dt=globalThis._qaDt||1/30;
let frames=0,recovery=0;
for(let i=0;i<Math.ceil((H0.def.seconds+3)/dt);i++){
 _step(globalThis._qaLong&&i===Math.floor(70/dt)?dt*5:dt);HH=__xshow().show;if(!HH){recovery+=dt;continue;}
 const H=HH,t=H.t;frames++;const PP=__xshow().PP;H.S.updateMatrixWorld(true);stageInv.copy(H.S.matrixWorld).invert();
 const ty=H.props.ty;
 const potRim=p=>Math.min(.106-Math.hypot(p.x,p.z),Math.hypot(p.x,p.z)-.097,p.y-(ty+.037),ty+.058-p.y);
 for(const [id,o] of [['meat',H.props.meat.g],['rabbit',H.props.rabbit],['veg',H.props.veg]])if(o.visible)mark('food/'+id+'-rim',t,vertices(o,p=>potRim(p)+.003,true,1));

 // Table plane and pedestal; main actual radius and height. Guest table also tested.
 const guests=[];for(const o of H.lot.children){} // use actual named table centers rather than assumed stage offset.
 H.lot.traverse(o=>{if(o.name==='Hotpot dining table (guest)'){const c=wp(o);guests.push(c)}});
 const table=p=>Math.max(cyl(p,0,0,.245,ty-.035,ty),cyl(p,0,0,.045,ty-.310,ty-.035),...guests.map(c=>cyl(p,c.x,c.z,.15,ty-.035,ty)));
 for(const k of ['m','a']){
 const A=PP[k],b=H.props[k],other=PP[k==='m'?'a':'m'];if(!A.on)continue;
 A.out.obj.updateMatrixWorld(true);other.out.obj.updateMatrixWorld(true);
 const sit=H.def.sitK(k,t);
 // Real chair assembly is tagged by production geometry where available; otherwise infer from seated path.
 const row=H.def.move[k].find(x=>Array.isArray(x)&&x[5]===1);
 const sx=row[2],sz=row[3],seat=H.props.seatY[k],inv=new T.Quaternion().setFromAxisAngle(V(0,1,0),-row[4]),center=V(sx,0,sz),cc=V(0,0,-.024).applyAxisAngle(V(0,1,0),row[4]).add(center);
 const seatW=k==='m'?.205:.18, seatD=k==='m'?.132:.118;
 const seatSurface=p=>box(p,cc,inv,seatW,seatD,seat-.027,seat);
 const skin=geomFace(A);if(!skin)throw Error('head skin missing');
 hmat.copy(skin.matrixWorld).invert().multiply(H.S.matrixWorld);
 const face=p=>{q.copy(p).applyMatrix4(hmat);return (.23-q.length())*A.s};
 // Exclude headwear from face proxy: check actual skin/eyebrow/face using skin sphere and clearance.
 const trunk=A.body.children.filter(o=>o.isMesh);
 mark(k+'/torso-table',t,Math.max(...trunk.map(o=>vertices(o,table,false))));
 for(let j=0;j<2;j++){
  const rig=A.rigs[j];mark(k+'/arm'+j+'-table',t,vertices(rig.arm,table));
  mark(k+'/leg'+j+'-table',t,vertices(A.legs[j],table));
  mark(k+'/shoe'+j+'-seat',t,vertices(A.ankles[j],seatSurface));
  mark(k+'/shin'+j+'-seat',t,vertices(A.knees[j],seatSurface));
  mark(k+'/palm'+j+'-face',t,vertices(rig.palm,face));
 }
 mark(k+'/head-table',t,vertices(skin,table));
 const bw=b.bowl.g;mark(k+'/bowl-face',t,vertices(bw,face));mark(k+'/bowl-table',t,vertices(bw,table));
 const bInv=bw.matrixWorld.clone().invert().multiply(H.S.matrixWorld);
 // Actual bowl lathe ring from .022 base to .042 rim, wall thickness, open interior. 
 const bowlWall=p=>{q.copy(p).applyMatrix4(bInv);const y=q.y,r=Math.hypot(q.x,q.z),ro=y<.004?.022+.003*Math.max(0,y/.004):y<.022?.025+.014*(y-.004)/.018:.039+.003*(y-.022)/.013;return Math.min(y,.035-y,ro-r,r-Math.max(0,ro-.004));};
 const bowlInside=p=>{q.copy(p).applyMatrix4(bInv);return Math.min(q.y-.005,.035-q.y,.034-Math.hypot(q.x,q.z));}
 for(let j=0;j<2;j++){mark(k+'/palm'+j+'-bowlInside',t,vertices(A.rigs[j].palm,bowlInside));mark(k+'/arm'+j+'-bowlWall',t,vertices(A.rigs[j].arm,bowlWall));}
 for(const typ of ['chop','ladle','spoon'])if(b[typ].g.visible){const u=b[typ];mark(k+'/'+typ+'-table',t,vertices(u.g,table));mark(k+'/'+typ+'-face',t,vertices(u.g,face));mark(k+'/'+typ+'-gripError',t,wp(u.g).distanceTo(wp(A.rigs[k==='m'?0:1].palm)));}
 const target=H.props.contact?.[k];if(target)mark(k+'/tool-tip-target',t,target.tip.distanceTo(target.target));
 const r=H.props.rabbit;if(r.visible)mark(k+'/rabbit-face',t,vertices(r,face));
 if(t-delay<18.9&&H.props.rabbit.visible)mark(k+'/rabbit-raw-bowl',t,vertices(H.props.rabbit,bowlInside));
 if(H.props.meat.g.visible)mark(k+'/meat-face',t,vertices(H.props.meat.g,face));
 // Main floor and back of seat are separately checked in visual review. Report hips/thigh support with actual lowest points.
 if(sit>.98&&Math.abs((t-delay)%1)<dt*1.1){const q0=wp(A.out.obj),foot=A.ankles.map(wp),hp=A.legs.map(wp);samples.push({t:+t.toFixed(2),k,seat,root:q0.y,hips:hp.map(x=>x.y),feet:foot.map(x=>x.y),ik:A.err});}
 const tt=t-delay,off=k==='a'?.25:0;
 // Hands intended to remain in contact with outer wall while lifted: measure hand centers vs exact grip markers.
 if(tt>53.4+off&&tt<56.76+off)for(let j=0;j<2;j++){const target=H.S.worldToLocal(bw.localToWorld(V((j===0?1:-1)*.051,.019,-.016)));mark(k+'/bowl-grip'+j,t,wp(A.rigs[j].palm).distanceTo(target));}
 for(let j=0;j<2;j++)mark(k+'/IK-reach'+j,t,A.err[j]||0);
 const d=wp(A.head).distanceTo(wp(other.head));mark(k+'/head-head',t,.26-d);
 }
}
return {delay,frames,recovery,dt,tol,result,samples};
