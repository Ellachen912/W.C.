/* 站點和鏡頭：每一個站位，從正前方左右 48 度、高度 18～48 度，量兩個人（頭、身體、腳、手前面的東西）有沒有被擋住。
   node c90.mjs feedBird 1 none view.js（要先開那個地方、那一級的任何一個動作） */
const T=__T,C=__wc,life=__life(),RV=__review;RV.frame=()=>{};RV.life=()=>0;await new Promise(r=>setTimeout(r,600));
const s=life.reviewState(),pid=__nlAll[new URLSearchParams(location.search).get('types')],g=C.groupOf[pid],LV=+new URLSearchParams(location.search).get('nllv'),TY=new URLSearchParams(location.search).get('types');g.updateMatrixWorld(true);
const L=[];g.traverse(o=>{if(!o.isMesh||o.isSprite||!o.visible)return;let n=o,ok=true;for(;n&&n!==g;n=n.parent)if(!n.visible||n===s.m.P.obj||n===s.a.P.obj)ok=false;const m=Array.isArray(o.material)?o.material[0]:o.material;if(ok&&m&&m.visible!==false&&!(m.transparent&&m.opacity<.35))L.push(o)});
const ray=new T.Raycaster(),front=g.rotation.y,D=.45,V=(x,y,z)=>g.localToWorld(new T.Vector3(x,y,z));
let ONE=0;const out=[];
const who=(x,z)=>{const p=[];for(const [dx,h] of (ONE?[[0,ONE]]:[[0,.44],[D,.36]]))for(const k of [.12,.5,.8,1.05])for(const w of [-.09,.09])p.push([x+dx+w,h*k+.06,z]);const c=ONE?0:D/2;p.push([x+c,.12,z+.1],[x+c,.3,z+.1]);return p};
function vis(x,z,yaw,el,dist){const P=who(x,z),gy=groundAt(x,z),c=V(x+(ONE?0:D/2),gy+.27,z),eye=new T.Vector3(c.x+Math.sin(front+yaw)*Math.cos(el)*dist,c.y+Math.sin(el)*dist,c.z+Math.cos(front+yaw)*Math.cos(el)*dist);let n=0;for(const q of P){const p=V(q[0],gy+q[1],q[2]),d=p.clone().sub(eye),l=d.length();ray.set(eye,d.normalize());ray.near=.02;ray.far=l-.04;if(!ray.intersectObjects(L,false).length)n++}return n/P.length}
const gc={};function groundAt(x,z){const k=x.toFixed(2)+z.toFixed(2);if(gc[k]!=null)return gc[k];const a=V(x+(ONE?0:D/2),.9,z);ray.set(a,new T.Vector3(0,-1,0));ray.near=0;ray.far=1.2;const h=ray.intersectObjects(L,false)[0];return gc[k]=h?g.worldToLocal(h.point.clone()).y:.02}
const pct=v=>Math.round(v*100);
/* 空不空：腳邊 .17 內地面一樣高、身體高度沒有東西 */
function free(x,z){for(const px of (ONE?[0]:[0,D/2,D])){let y0=null;for(let a=0;a<8;a++)for(const r of [.08,.17]){const p=V(x+px+r*Math.cos(a*Math.PI/4),.9,z+r*Math.sin(a*Math.PI/4));ray.set(p,new T.Vector3(0,-1,0));ray.near=0;ray.far=1.2;const h=ray.intersectObjects(L,false)[0];if(!h)return false;const y=g.worldToLocal(h.point.clone()).y;if(y0==null)y0=y;if(Math.abs(y-y0)>.02)return false}}return true}
const Q=(x,z)=>{let b=[0],all=0,n=0;for(const el of [24,33])for(const y of [-28,-14,0,14,28]){const v=vis(x,z,y*Math.PI/180,el*Math.PI/180,2.6);all+=v;n++;if(v-Math.abs(y)*.002>b[0])b=[v-Math.abs(y)*.002,y,el,v]}return {best:b,avg:all/n}};
for(const [n,x,z,one] of PTS){ONE=one||0;const q=Q(x,z);let t=`${TY} Lv${LV} ${n} (${x},${z}) ${free(x,z)?'地面空':'腳邊有東西'} 平均看得到 ${pct(q.avg)}% 最好 ${pct(q.best[3])}%（左右 ${q.best[1]}、高 ${q.best[2]} 度）`;
 if(q.avg<.97||!free(x,z)){const c=[];for(let dx=-.6;dx<=.61;dx+=.15)for(let dz=-.6;dz<=.61;dz+=.15){const X=+(x+dx).toFixed(2),Z=+(z+dz).toFixed(2);if(Z>3.15||!free(X,Z))continue;const k=Q(X,Z);c.push([k.avg-Math.hypot(dx,dz)*.12,X,Z,pct(k.avg)])}c.sort((a,b)=>b[0]-a[0]);t+='　建議 '+(c.slice(0,3).map(k=>`(${k[1]},${k[2]}) ${k[3]}%`).join('、')||'附近沒有空地')}out.push(t)}
return out.join('\n')
