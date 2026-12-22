/* 污水處理廠的曝氣池（12-22 家長：小朋友看不懂白色泡泡是做什麼 → 做得像真的）
   真的曝氣池：鼓風機把空氣從管子送到池底，一排排小洞冒出細細的泡泡往上升，到水面破掉；好細菌有了空氣，就會把髒東西吃掉。
   做法：前面是玻璃，看得到水裡的藍色空氣管和往上跑的泡泡；泡泡到水面變大、破掉，水面跟著滾動。泡泡全部是一個模型（一次繪製）。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, mat, anims, canvasTex } from './lib.js';
import { beam } from './stage1.js';
let _t=null; const surf=()=>_t||(_t=canvasTex((g,S)=>{ g.fillStyle='#8a9a5c'; g.fillRect(0,0,S,S); let r=17; const R=()=>(r=(r*16807)%2147483647)/2147483647;
  for(let i=0;i<70;i++){ g.strokeStyle=R()<.5?'rgba(214,222,176,.35)':'rgba(84,98,52,.30)'; g.lineWidth=2+R()*5; g.beginPath(); const x=R()*S,y=R()*S; g.moveTo(x,y); g.bezierCurveTo(x+30,y-18,x+50,y+22,x+90,y+R()*20-10); g.stroke(); } },256));
export function aeration(cx,cz,w,d){ const H=.40, L=.335, C='#e6eaee', AIR='#4f86c6', zb=cz-d/2, zf=cz+d/2, xl=cx-w/2;
  rbox(w,.06,d,'#cfd6dc',cx,0,cz,.006); rbox(w,H,.07,C,cx,0,zb+.035,.006); for(const s of [-1,1]) rbox(.07,H,d,C,cx+s*(w/2-.035),0,cz,.006); rbox(.05,H-.02,d-.1,'#dfe4e8',cx,0,cz,.006);
  rbox(w,.09,.05,C,cx,0,zf-.025,.006); rbox(w+.03,.035,.08,'#ffffff',cx,H-.01,zf-.025,.006); for(const s of [-1,0,1]) rbox(.06,H,.06,C,cx+s*(w/2-.03),0,zf-.025,.006);   // 前面：玻璃觀察窗
  const gl=add(new THREE.Mesh(new THREE.PlaneGeometry(w-.1,H-.1),new THREE.MeshStandardMaterial({color:'#d5eef5',roughness:.05,transparent:true,opacity:.18,depthWrite:false}))); gl.position.set(cx,.09+(H-.1)/2,zf-.012); gl.castShadow=false; gl.userData.noCheck=1; gl.userData.noBake=1;
  // 空氣管：後面一根粗的，每一排往下接到池底
  const n=6, X=k=>xl+.07+(w-.14)*(k+.5)/n; beam([xl,H+.05,zb+.035],[cx+w/2-.05,H+.05,zb+.035],.032,AIR,8);
  for(let k=0;k<n;k++){ cyl(.017,.017,H+.03,AIR,X(k),.05,zb+.1,6); beam([X(k),.085,zb+.1],[X(k),.085,zf-.09],.015,AIR,6); }
  // 水：半透明的褐綠色，看得到底下的管子和泡泡
  const wm=new THREE.MeshStandardMaterial({color:'#93a25f',roughness:.2,transparent:true,opacity:.42,depthWrite:false}); const wt=new THREE.Mesh(new THREE.PlaneGeometry(w-.14,L-.09),wm); wt.position.set(cx,.09+(L-.09)/2,zf-.05); wt.userData.noBake=1; wt.userData.noCheck=1; ROOT.add(wt);
  const tex=surf().clone(); tex.needsUpdate=true; tex.repeat.set(1.6,.8); const top=new THREE.Mesh(new THREE.PlaneGeometry(w-.13,d-.11),new THREE.MeshStandardMaterial({map:tex,roughness:.18,transparent:true,opacity:.80,depthWrite:false})); top.rotation.x=-Math.PI/2; top.position.set(cx,L,cz); top.userData.noBake=1; top.userData.noCheck=1; top.receiveShadow=true; ROOT.add(top);
  // 泡泡：從管子上冒出來，邊升邊變大，到水面停一下就破掉
  const N=180, geo=new THREE.SphereGeometry(1,6,4), im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:'#f6fbf8',roughness:.06,transparent:true,opacity:.66,depthWrite:false}),N); im.renderOrder=3; im.name='曝氣泡泡'; im.frustumCulled=false; im.userData.noBake=1; im.userData.noCheck=1; ROOT.add(im);
  let sd=77; const R=()=>(sd=(sd*16807)%2147483647)/2147483647, B=Array.from({length:N},(_,i)=>({x:X(i%n)+(R()-.5)*.09,z:zb+.14+(d-.24)*Math.pow((Math.floor(i/n)+R())/(N/n),.6),p:R(),s:.24+.16*R(),r:.008+.009*R(),w:R()*6.3})), o=new THREE.Object3D();
  const put=t=>{ B.forEach((b,i)=>{ const k=(t*b.s+b.p)%1, up=Math.min(1,k/.62), top1=k>.62?(k-.62)/.38:0; const wob=.018*Math.sin(t*5+b.w)*up; o.position.set(b.x+wob+(top1?.03*Math.sin(b.w)*top1:0),.10+(L-.10)*up,b.z+.012*Math.cos(t*4+b.w)); let s=b.r*(.55+.75*up); if(top1) s=b.r*(1.3+.9*top1)*(top1>.86?Math.max(.001,1-(top1-.86)/.14):1); o.scale.set(s,top1?s*.62:s,s); o.updateMatrix(); im.setMatrixAt(i,o.matrix); }); im.instanceMatrix.needsUpdate=true; tex.offset.set(.03*Math.sin(t*.5),.03*Math.cos(t*.4)); };
  put(0); anims.push(put); }
