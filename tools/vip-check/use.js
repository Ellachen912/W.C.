const EM=await import('./vip_emotion.js?v=x1');const ids={};for(const k of ['flower','snow','star','laugh','yummy','exclaim','startle','idea','jupiter'])ids[EM.icon(k).uuid]=k;
const T=__T,life=__life(),RV=__review,C=__wc;RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,700));
const S={};let tt=0,seen=0;for(let i=0;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();if(!s.mv||!s.av){if(seen)break;continue}if(!(s.mv.phase==='stay'&&s.av.phase==='stay')){if(seen||i>1500)break;continue}seen=1;tt+=1/30;
for(const w of [s.m,s.a])w.P.obj.traverse(q=>{if(q.isSprite&&q.visible&&q.material.opacity>.3){const k=ids[q.material.map?.uuid];if(k){const L=S[k]??=[];if(!L.length||tt-L.at(-1)[1]>.6)L.push([tt,tt]);else L.at(-1)[1]=tt}}})}
return 'USE '+JSON.stringify({sec:+tt.toFixed(1),use:Object.fromEntries(Object.entries(S).map(([k,L])=>[k,L.map(x=>+x[0].toFixed(1))]))})
