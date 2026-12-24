/* 手一格跳多遠的前後：globalThis.JT=[秒,秒…]，印那一刻前後 4 格兩手的位置（身體座標）和手臂有沒有彎 */
const T=__T,life=__life(),RV=__review,C=__wc,V=()=>new T.Vector3();RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const PP=__xshow().PP,out=[];let tt=0,seen=0;const f3=v=>v.toArray().map(x=>x.toFixed(3)).join(' ');
for(let i=0;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();const st=s.mv&&s.av&&s.mv.phase==='stay'&&s.av.phase==='stay';if(!st&&!seen){if(i>2500)break;continue}if(!st&&++seen>20)break;seen||=1;tt+=1/30;
 if(!JT.some(x=>Math.abs(x-tt)<.16))continue;for(const k of ['m','a']){const p=PP[k];out.push(tt.toFixed(2)+k+' '+p.rigs.map(r=>(r.forearm.visible?'彎':'直')+f3(p.body.worldToLocal(r.palm.getWorldPosition(V())))).join(' | ')+' 轉'+(p.out.shareTurn||0).toFixed(0)+' 身'+(p.body.getWorldQuaternion(new T.Quaternion()).y).toFixed(3))}}
return out.join('\n');
