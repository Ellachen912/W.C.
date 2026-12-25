const __R=.085; const T=__T,life=__life();let n=0;while(!__xshow().show&&n++<100)await new Promise(r=>setTimeout(r,200));const old=__review.life;__review.life=()=>{};const sh=__xshow().show,D=sh.def.T;let t=performance.now()/1000;const o=[];
const tick=()=>{t+=1/30;life.update(1/30,t,new T.Vector3(),390,700)};
while(__xshow().show.t<(D.UPJ.m>D.UPJ.a?D.UPJ.m:D.UPJ.a)+1.2)tick();
const v=new T.Vector3(),S=sh.S,seatY=sh.lot.localToWorld(new T.Vector3(0,sh.info.seat.y,0)).y;
for(const k of ['m','a']){const A=__xshow().PP[k];const low=(root,skip)=>{let m=9;(function w(q){if(skip.includes(q)||!q.visible)return;if(q.isMesh&&q.geometry.attributes.position){const P=q.geometry.attributes.position;for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);if(q.isSkinnedMesh)q.applyBoneTransform(i,v);q.localToWorld(v);const r=S.worldToLocal(v.clone()),c=sh.pos(k);const sx=(k==="m"?-1:1)*sh.info.seat.x;if(Math.hypot(r.x-sx,r.z)<(__R||.085))m=Math.min(m,v.y)}}q.children.forEach(w)})(root);return (m-seatY).toFixed(3)};
A.out.obj.updateMatrixWorld(true);o.push(k+' 大腿底 '+A.legs.map(l=>low(l,A.knees))+' 含小腿 '+low(A.legs[0],[])+' 身體底 '+low(A.body,[...A.legs,A.head,...A.rigs.map(r=>r.arm)])+' 手 '+A.rigs.map(r=>(r.palm.getWorldPosition(v).y-seatY).toFixed(3))+' 根 '+(A.out.obj.position.y).toFixed(3)+' 髖 '+(A.legs[0].getWorldPosition(v).y-seatY).toFixed(3))}
return '量 '+o.join(' | ');
