/* 量關節：頸（左右、上下、歪）、身體前傾、肩、肘、髖、膝；每 1/10 秒一筆 */
const T=__T,life=__life(),RV=__review,C=__wc,D=57.2958,V=(...a)=>new T.Vector3(...a);RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const PP=__xshow().PP,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),o={m:[],a:[]};let tt=0,seen=0;
for(let i=0;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();const st=s.mv&&s.av&&s.mv.phase==='stay'&&s.av.phase==='stay';if(!st){if(seen)break;if(i>2500)break;continue}seen=1;tt+=1/30;if(i%3)continue;
 for(const k of ['m','a']){const p=PP[k];if(!s[k].P.obj.visible)continue;p.body.updateMatrixWorld(true);
  const hq=p.body.getWorldQuaternion(new T.Quaternion()).invert().multiply(p.head.getWorldQuaternion(new T.Quaternion())),f=V(0,0,1).applyQuaternion(hq),r=V(1,0,0).applyQuaternion(hq);
  const bq=p.body.getWorldQuaternion(new T.Quaternion()),up=V(0,1,0).applyQuaternion(bq),bf=V(0,0,1).applyQuaternion(bq),wf=V(0,0,1).applyQuaternion(p.head.getWorldQuaternion(new T.Quaternion()));
  const row={t:+tt.toFixed(1),yaw:Math.atan2(f.x,f.z)*D,pit:-Math.asin(f.y)*D,wpit:-Math.asin(wf.y)*D,roll:Math.asin(r.y)*D,by:Math.atan2(bf.x,bf.z)*D,lean:-Math.asin(bf.y)*D,arm:[],leg:[]};
  p.rigs.forEach((g,j)=>{const S=g.arm.position.clone(),d=V(0,-1,0).applyQuaternion(g.arm.quaternion);let el=0,fx=null;const U=p.k==='a'?.112:.115;const E=S.clone();const q=g.forearm.quaternion,fd=V(0,-1,0).applyQuaternion(q);
   const out=g.side*d.x;let shE=Math.acos(Math.max(-1,Math.min(1,-d.y)))*D;if(g.forearm.visible){el=Math.acos(Math.max(-1,Math.min(1,fd.dot(V(0,-1,0)))))*D;fx=fd.clone().applyQuaternion(g.arm.quaternion)}
   const W=g.palm.position.clone().applyQuaternion(g.arm.quaternion);   /* 手腕相對肩膀 */
   const n=fx?fx.clone().sub(d.clone().multiplyScalar(fx.dot(d))):V();   /* 前臂往哪邊折 */
   row.arm.push([+shE.toFixed(0),+(Math.asin(out)*D).toFixed(0),+(Math.asin(d.z)*D).toFixed(0),+el.toFixed(0),+(n.z).toFixed(2),+(n.y).toFixed(2),+(g.side*n.x).toFixed(2),+(g.side*W.x).toFixed(3),+W.y.toFixed(3),+W.z.toFixed(3)])});
  p.legs?.forEach((l,j)=>row.leg.push([+(l.rotation.x*D).toFixed(0),+((p.knees?.[j]?.rotation.x||0)*D).toFixed(0)]));
  for(const q of ['yaw','pit','wpit','roll','by','lean'])row[q]=+row[q].toFixed(0);o[k].push(row)}}
return 'JSON'+JSON.stringify(o)
