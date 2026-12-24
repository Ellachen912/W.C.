/* 畫市民廣場：Avery 的左手離臉頰上的顏料多遠（城市的尺寸），和兩人手掌多近 */
const T=__T,life=__life(),RV=__review,C=__wc,V=()=>new T.Vector3();RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const PP=__xshow().PP,out=[];let tt=0,seen=0,n=0;
for(let i=0;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();const st=s.mv&&s.av&&s.mv.phase==='stay'&&s.av.phase==='stay';if(!st){if(seen)break;if(i>2500)break;continue}seen=1;tt+=1/30;if(tt<JT[0]||tt>JT[1]||n++%6)continue;
 const d=PP.a.head.children.find(o=>o.isGroup&&o.children.length===7&&o.children[0].isMesh);if(!d)continue;PP.a.out.obj.updateMatrixWorld(true);PP.m.out.obj.updateMatrixWorld(true);const c=d.getWorldPosition(V()),w=k=>PP[k].rigs[0].palm.getWorldPosition(V());out.push(tt.toFixed(1)+' 手離臉頰 '+c.distanceTo(w('a')).toFixed(3)+' 兩人手 '+w('a').distanceTo(w('m')).toFixed(3))}
return out.join('\n');
