/* 通用自檢：任何一個動作，從兩人都到位開始，用遊戲的步調跑到結束 */
const T=__T,life=__life(),RV=__review,C=__wc;RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const V=()=>new T.Vector3(),out=[],L={jump:[],head:[],palm:[],pitch:[],fast:[]},W={},sym={m:{},a:{}};let minD=9,minT=0,tt=0,seen=0,i=0,down={m:0,a:0};
const palmsOf=P=>{const L=[];P.obj.traverse(o=>{if(o.userData&&o.userData.__palm)L.push(o)});return L};
const headOf=w=>{const P=w.P;if(P.vHead)return P.vHead;let h=null;P.obj.traverse(o=>{if(!h&&o.name==='Mayor baseball lips')h=o.parent});return h};
const PP=__xshow().PP;
for(;i<9000;i++){for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();if(!s.mv||!s.av){if(seen)break;continue}
 if(!(s.mv.phase==='stay'&&s.av.phase==='stay')){if(seen)break;if(i>1500)break;continue}seen=1;tt+=1/30;
 for(const k of ['m','a']){const w=s[k],o=PP[k],P=w.P;P.obj.updateMatrixWorld(true);const h=o.head.getWorldPosition(V()),q=o.head.getWorldQuaternion(new T.Quaternion()),f=new T.Vector3(0,0,1).applyQuaternion(q),pit=-Math.asin(f.y)*57.3,b=o.body.getWorldPosition(V()),pm=o.rigs.map(r=>r.palm.getWorldPosition(V())),sc=k==='m'?.56:.448;
  const c=W[k];if(c&&tt>.2){const d=h.distanceTo(c.h);if(d>.045)L.head.push(k+tt.toFixed(1)+':'+d.toFixed(3));const bd=b.distanceTo(c.b);if(bd>.05)L.jump.push(k+tt.toFixed(1)+':'+bd.toFixed(3));pm.forEach((p,j)=>{const pd=p.distanceTo(c.pm[j])-bd;if(pd>.055)L.palm.push(k+j+' '+tt.toFixed(1)+':'+pd.toFixed(3))});
   c.v=(c.v||[]);c.v.push(Math.hypot(b.x-c.b.x,b.z-c.b.z)*30);if(c.v.length>12)c.v.shift();const av=c.v.reduce((x,y)=>x+y)/c.v.length;L.lf??={};if(c.v.length===12&&av>.30){if(!(tt-(L.lf[k]??-9)<1.2)&&L.fast.length<10)L.fast.push([k,tt,av]);L.lf[k]=tt}}
  W[k]={h,b,pm,v:c?.v};if(pit>24&&!(L.pitch.length&&L.pitch.at(-1)[0]===k&&tt-L.pitch.at(-1)[1]<1.5))L.pitch.push([k,tt,pit]);if(!isFinite(h.x+b.x+pm[0].x+pm[1].x)){out.push('壞掉 NaN '+k+tt.toFixed(1));i=1e9}
  const vis=new Set();o.head.traverse(q=>{if(q.isSprite&&q.visible&&q.material.opacity>.3)vis.add(q.material.map.uuid)});for(const u of vis){const S=sym[k][u]??=[];if(!S.length||tt-S.at(-1)[1]>.4)S.push([tt,tt]);else S.at(-1)[1]=tt}}
 const d=W.m.h.distanceTo(W.a.h);if(d<minD){minD=d;minT=tt}}
const cl=l=>{const o=[];for(const x of l){const t=+x.match(/[\d.]+(?=:)/)[0];if(!o.length||Math.abs(t-o.at(-1)[1])>.5)o.push([x,t]);else o.at(-1)[1]=t}return o.map(x=>x[0]).slice(0,9).join(' ')};
const all=k=>Object.values(sym[k]).flatMap(S=>S.map(x=>x[0])).sort((a,b)=>a-b).map(x=>x.toFixed(1));
return ['長度 '+tt.toFixed(1)+' 秒　兩人頭最近 '+minD.toFixed(3)+' @'+minT.toFixed(1),'身體跳 '+cl(L.jump),'頭跳 '+cl(L.head),'手跳 '+cl(L.palm),'低頭太多 '+L.pitch.map(([k,t,p])=>k+t.toFixed(1)+':'+p.toFixed(0)).join(' '),'走太快 '+L.fast.map(([k,t,p])=>k+t.toFixed(1)+':'+p.toFixed(2)).join(' '),'符號 市長 '+all('m').join(',')+' ｜ Avery '+all('a').join(','),...out].filter(x=>!/^(身體跳|頭跳|手跳|低頭太多|走太快) $/.test(x)).join('\n')
