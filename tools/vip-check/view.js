/* 站點和鏡頭：每一個站位，從正前方左右 48 度、高度 18～48 度，量兩個人（頭、身體、腳、手前面的東西）有沒有被擋住。
   node c90.mjs feedBird 1 none view.js（要先開那個地方、那一級的任何一個動作） */
const T=__T,C=__wc,life=__life(),RV=__review;RV.frame=()=>{};RV.life=()=>0;await new Promise(r=>setTimeout(r,600));
const s=life.reviewState(),pid=__nlAll[new URLSearchParams(location.search).get('types')],g=C.groupOf[pid],LV=+new URLSearchParams(location.search).get('nllv'),TY=new URLSearchParams(location.search).get('types');g.updateMatrixWorld(true);
const L=[];g.traverse(o=>{if(!o.isMesh||o.isSprite||!o.visible)return;let n=o,ok=true;for(;n&&n!==g;n=n.parent)if(!n.visible||n===s.m.P.obj||n===s.a.P.obj)ok=false;const m=Array.isArray(o.material)?o.material[0]:o.material;if(ok&&m&&m.visible!==false&&!(m.transparent&&m.opacity<.35))L.push(o)});
const ray=new T.Raycaster(),front=g.rotation.y,D=.45,V=(x,y,z)=>g.localToWorld(new T.Vector3(x,y,z));
const S=globalThis.__VIEWPTS||{},out=[];
const who=(x,z)=>{const y=0.02,p=[];for(const [dx,h] of [[0,.44],[D,.36]])for(const k of [.12,.5,.8,1.05])for(const w of [-.09,.09])p.push([x+dx+w,h*k+.06,z]);p.push([x+D/2,.12,z+.1],[x+D/2,.3,z+.1]);return p};
function vis(x,z,yaw,el,dist){const P=who(x,z),gy=groundAt(x,z),c=V(x+D/2,gy+.27,z),eye=new T.Vector3(c.x+Math.sin(front+yaw)*Math.cos(el)*dist,c.y+Math.sin(el)*dist,c.z+Math.cos(front+yaw)*Math.cos(el)*dist);let n=0;for(const q of P){const p=V(q[0],gy+q[1],q[2]),d=p.clone().sub(eye),l=d.length();ray.set(eye,d.normalize());ray.near=.02;ray.far=l-.04;if(!ray.intersectObjects(L,false).length)n++}return n/P.length}
const gc={};function groundAt(x,z){const k=x.toFixed(2)+z.toFixed(2);if(gc[k]!=null)return gc[k];const a=V(x+D/2,.9,z);ray.set(a,new T.Vector3(0,-1,0));ray.near=0;ray.far=1.2;const h=ray.intersectObjects(L,false)[0];return gc[k]=h?g.worldToLocal(h.point.clone()).y:.02}
const pct=v=>Math.round(v*100);
for(const [n,x,z] of PTS){const row=[];for(const el of [20,28,36,44]){const r=[];for(let y=-48;y<=48;y+=12)r.push(pct(Math.min(vis(x,z,y*Math.PI/180,el*Math.PI/180,2),vis(x,z,y*Math.PI/180,el*Math.PI/180,3.2))));row.push(String(el).padStart(3)+'度| '+r.map(v=>String(v).padStart(3)).join(' '))}out.push(`${TY} Lv${LV} ${n} (${x},${z}) 地面 ${groundAt(x,z).toFixed(2)}\n     左48 36  24  12  正 12  24  36 右48\n`+row.join('\n'))}
return out.join('\n')
