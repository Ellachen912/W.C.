/* 動作速度：每 1/30 秒記一次兩人的手、頭、身體、腳、位置，交給 speed.py 整理。node c90.mjs 動作 等級 節慶 speed.js */
const T=__T,life=__life(),RV=__review,C=__wc,V=()=>new T.Vector3();RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const PP=__xshow().PP,D={m:[],a:[]},g=x=>+x.toFixed(4),E=new T.Euler(),Q=new T.Quaternion();let seen=0,n=0;
for(let i=0;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();const st=s.mv?.phase==='stay'&&s.av?.phase==='stay';if(!st&&!seen){if(i>2500)break;continue}if(!st)break;seen=1;n++;
 for(const k of ['m','a']){const p=PP[k],b=p.body,sc=b.getWorldScale(V()).y,R=b.parent;const r=[];for(const q of p.rigs){const w=q.palm.getWorldPosition(V()).sub(b.getWorldPosition(V())).divideScalar(sc);r.push(g(w.x),g(w.y),g(w.z))}
  const h=p.head.getWorldQuaternion(new T.Quaternion()),f=V().set(0,0,1).applyQuaternion(h),bq=b.getWorldQuaternion(new T.Quaternion()),bf=V().set(0,0,1).applyQuaternion(bq),w=b.getWorldPosition(V());
  r.push(g(f.x),g(f.y),g(f.z),g(Math.atan2(bf.x,bf.z)),g(w.x),g(w.y),g(w.z));for(const l of p.legs){r.push(g(l.rotation.x))}D[k].push(r)}}
return 'SPD'+JSON.stringify(D)+'\n';
