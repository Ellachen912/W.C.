/* 兩人手掌最近的時候：globalThis.JT=[開始,結束]；每一對手掌的最近距離（城市的尺寸，碰到大約 .03 以內） */
const T=__T,life=__life(),RV=__review,C=__wc,V=()=>new T.Vector3();RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const PP=__xshow().PP,o={};let tt=0,seen=0;
for(let i=0;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();const st=s.mv&&s.av&&s.mv.phase==='stay'&&s.av.phase==='stay';if(!st){if(seen)break;if(i>2500)break;continue}seen=1;tt+=1/30;if(tt<JT[0]||tt>JT[1])continue;
 const W=k=>PP[k].rigs.map(r=>{r.palm.updateWorldMatrix(true,false);return r.palm.getWorldPosition(V())});const m=W('m'),a=W('a');m.forEach((p,i)=>a.forEach((q,j)=>{const d=p.distanceTo(q),k='市長'+i+'-Avery'+j;if(!o[k]||d<o[k][0])o[k]=[+d.toFixed(3),+tt.toFixed(1)]}))}
return JSON.stringify(o);
