/* 頭比身體多轉多少、上半身接手多少：globalThis.JT=[開始,結束]，每 .3 秒一行 */
const T=__T,life=__life(),RV=__review,C=__wc,Q=()=>new T.Quaternion();RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const PP=__xshow().PP,out=[];let tt=0,seen=0,n=0;
for(let i=0;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();const st=s.mv&&s.av&&s.mv.phase==='stay'&&s.av.phase==='stay';if(!st){if(seen)break;if(i>2500)break;continue}seen=1;tt+=1/30;if(tt<JT[0]||tt>JT[1]||n++%9)continue;
 out.push(tt.toFixed(1)+' '+['m','a'].map(k=>{const p=PP[k],f=new T.Vector3(0,0,1).applyQuaternion(p.head.quaternion);return k+' 頭'+(Math.atan2(f.x,f.z)*57.3).toFixed(0)+' 接手'+(p.out.shareTurn||0).toFixed(0)+' 手'+p.rigs.map(r=>r.forearm.visible?r.palm.position.length().toFixed(3):'垂').join(',')}).join('｜'))}
return out.join('\n');
