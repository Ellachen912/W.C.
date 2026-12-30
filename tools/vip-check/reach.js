// 手有沒有真的到目標：引擎的 A.err（世界單位）；頭距、食物離臉
const T=__T,life=__life(),RV=__review,C=__wc,V=()=>new T.Vector3();RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const E={m0:[],m1:[],a0:[],a1:[]};let seen=0,n=0,TT,mh=9,mt=0;const errs=[];
for(let i=0;i<9000;i++){for(const g of C.anims)g(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();const st=s.mv?.phase==='stay'&&s.av?.phase==='stay';if(!st&&!seen){if(i>2500)break;continue}if(!st)break;seen=1;n++;const {show,PP}=__xshow();if(!show)continue;TT??=show.def.T;const t=show.t;
 for(const k of ['m','a'])for(const j of [0,1]){const e=PP[k].err[j];if(e>.006){const L=E[k+j],l=L.at(-1);if(l&&t-l[1]<.25){l[1]=+t.toFixed(1);if(e>l[2]){l[2]=+e.toFixed(3);l[3]=+t.toFixed(1)}}else L.push([+t.toFixed(1),+t.toFixed(1),+e.toFixed(3),+t.toFixed(1)])}}
 const d=PP.m.head.getWorldPosition(V()).distanceTo(PP.a.head.getWorldPosition(V()));if(d<mh){mh=d;mt=t}}
return 'RCH'+JSON.stringify({sec:n/30,minHead:[+mh.toFixed(3),+mt.toFixed(1)],TT,E});
