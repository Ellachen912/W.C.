/* 12-30 採茶服裝（家長選 3 號、不要圍裙、花小一點）：斗笠、花布頭巾、腰帶、腰間竹簍。市長紅底白花、Avery 粉底紅花。
   teaOutfit(A) 第一次用時量身體做一次，之後留著重複用：show(true/false) 換上／換回；basket 竹簍、fill(0～1) 裝多滿。原本的帽子、髮飾只是先收起來。 */
import * as T from 'three'
const V=(x,y,z)=>new T.Vector3(x,y,z), HR=.23
const tex=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t}
const M=(o)=>new T.MeshStandardMaterial({roughness:.85,side:T.DoubleSide,...o})
// 花布：自己畫的大花＋葉子
const flowers=(bg,petal,core,leaf)=>tex(256,256,(g,w)=>{g.fillStyle=bg;g.fillRect(0,0,w,w)
 const fl=(x,y,r,a)=>{for(const ox of [-w,0,w])for(const oy of [-w,0,w]){g.save();g.translate(x+ox,y+oy);g.rotate(a)
  g.fillStyle=leaf;for(const s of [.6,2.7,4.6]){g.save();g.rotate(s);g.beginPath();g.ellipse(r*1.15,0,r*.5,r*.24,0,0,7);g.fill();g.restore()}
  g.fillStyle=petal;for(let i=0;i<5;i++){g.save();g.rotate(i*Math.PI*.4);g.beginPath();g.ellipse(r*.52,0,r*.5,r*.42,0,0,7);g.fill();g.restore()}
  g.fillStyle=core;g.beginPath();g.arc(0,0,r*.26,0,7);g.fill();g.restore()}}
 fl(70,66,52,.2);fl(196,150,46,1);fl(74,206,34,.6);fl(190,30,26,.1)})
const straw=tex(512,256,(g,w,h)=>{g.fillStyle='#e6c987';g.fillRect(0,0,w,h);for(let i=0;i<128;i++){g.fillStyle=i%2?'rgba(150,105,45,.20)':'rgba(255,240,195,.30)';g.fillRect(i*4,0,2,h)}for(let j=0;j<9;j++){g.fillStyle='rgba(135,92,40,.38)';g.fillRect(0,j*29+10,w,4)}})
const weave=tex(256,128,(g,w,h)=>{g.fillStyle='#d2a765';g.fillRect(0,0,w,h);for(let i=0;i<16;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#e4c384':'#b98948';g.fillRect(i*16+1,j*16+2,14,12)}},2,1)
const mStraw=M({map:straw}),mWeave=M({map:weave}),mRim=M({color:'#a97a3d'}),mLeaf=M({color:'#8dc152',flatShading:true})
const mesh=(p,g,m,pos=[0,0,0],rot=[0,0,0],s=[1,1,1])=>{const o=new T.Mesh(g,m);o.position.set(...pos);o.rotation.set(...rot);o.scale.set(...s);p.add(o);return o}
function make(P,k,avery,o){
 const {body,face,headwear,arms}=k, was=headwear.visible
 headwear.visible=false
 const made=[],G=p=>{const g=new T.Group();p.add(g);made.push(g);return g}
 // ---- 帽子 ----
 const hat=G(face);hat.position.set(0,avery?.108:.098,avery?-.022:-.018);hat.rotation.x=-.13;if(avery)hat.scale.setScalar(1.09);else hat.scale.setScalar(1.03)
 if(o.hat==='cone'){
  mesh(hat,new T.LatheGeometry([[.002,.222],[.05,.206],[.11,.178],[.17,.138],[.235,.084],[.30,.036],[.345,.006],[.352,-.004]].map(a=>new T.Vector2(...a)),48),mStraw)
  mesh(hat,new T.TorusGeometry(.35,.007,6,48),mRim,[0,-.002,0],[Math.PI/2,0,0]);mesh(hat,new T.SphereGeometry(.014,10,8),mRim,[0,.222,0])
 }
 // ---- 頭巾：貼著頭往內打線，再抹順；兩側往下收到下巴的結 ----
 if(o.scarf){const m=M({map:o.scarf}),kk=G(face);P.obj.updateMatrixWorld(true)
  const hs=[];face.traverse(q=>{let u=q;while(u&&u!==face){if(made.includes(u)||u===headwear)return;u=u.parent}if(q.isMesh&&q.visible&&q.material.visible!==false)hs.push(q)})
  const rc=new T.Raycaster(),fi=face.matrixWorld.clone().invert(),n=64,mm=26,R=[],D=[]
  for(let j=0;j<=mm;j++){const v=j/mm;for(let i=0;i<=n;i++){const u=i/n*2-1,e=Math.abs(u)
    const th=.95+(1.34+.50*Math.pow(e,3))*v                      // 前緣一路往下到下巴
    const open=th<1.75?1.10:T.MathUtils.lerp(1.10,.20,Math.pow((th-1.75)/1.04,1.25))   // 臉的開口，往下收
    const a=Math.PI+u*(Math.PI-open),d=V(Math.sin(th)*Math.sin(a),Math.cos(th),Math.sin(th)*Math.cos(a))
    const from=face.localToWorld(d.clone().multiplyScalar(.6)),dir=face.localToWorld(V(0,0,0)).sub(from).normalize();rc.set(from,dir)
    const h=rc.intersectObjects(hs,false)[0];R.push(h?h.point.clone().applyMatrix4(fi).length():.22);D.push(d)}}
  const id=(j,i)=>j*(n+1)+i
  for(let t=0;t<14;t++){const q=R.slice();for(let j=0;j<=mm;j++)for(let i=0;i<=n;i++){let s=0,c=0;for(const [a,b] of [[0,1],[0,-1],[1,0],[-1,0]]){const J=j+a,I=i+b;if(J<0||J>mm||I<0||I>n)continue;s+=q[id(J,I)];c++}R[id(j,i)]=t<11?Math.max(q[id(j,i)],s/c):s/c}}
  const pos=[],uv=[],ix=[];D.forEach((d,q)=>{const p=d.clone().multiplyScalar(R[q]+.011);pos.push(p.x,p.y,p.z);const j=Math.floor(q/(n+1)),i=q%(n+1);uv.push((i/n)*2.1*.24*2/o.cell,(j/mm)*1.5*.24/o.cell)})
  for(let j=0;j<mm;j++)for(let i=0;i<n;i++)ix.push(id(j,i),id(j+1,i),id(j,i+1),id(j,i+1),id(j+1,i),id(j+1,i+1))
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();mesh(kk,g,m)
  // 下巴的結：接在兩側布角中間
  const L=V(...pos.slice(id(mm,0)*3,id(mm,0)*3+3)),Q=V(...pos.slice(id(mm,n)*3,id(mm,n)*3+3)),c=L.clone().lerp(Q,.5);c.z+=.012;c.y-=.004
  mesh(kk,new T.TubeGeometry(new T.CatmullRomCurve3([L,c,Q]),16,.012,8),m)
  for(const s of [-1,1]){mesh(kk,new T.SphereGeometry(1,16,12),m,[c.x+s*.034,c.y-.004,c.z+.008],[0,0,s*.35],[.034,.02,.014]);mesh(kk,new T.SphereGeometry(1,14,10),m,[c.x+s*.018,c.y-.03,c.z+.006],[0,0,s*.45],[.013,.027,.008])}
  mesh(kk,new T.SphereGeometry(.0135,12,10),m,[c.x,c.y-.002,c.z+.014])}
 // ---- 身體外形：往內打線，貼著衣服 ----
 P.obj.updateMatrixWorld(true)
 const targets=[];body.traverse(q=>{let u=q;while(u&&u!==body){if(u===face||arms.includes(u)||made.includes(u)||u===k.head||u.name?.includes('jup'))return;u=u.parent}if(q.isMesh&&q.visible)targets.push(q)})
 const ray=new T.Raycaster(),inv=body.matrixWorld.clone().invert()
 const surf=(a,y,off)=>{const d=V(Math.sin(a),0,Math.cos(a)),from=body.localToWorld(d.clone().multiplyScalar(.32).setY(y)),dir=body.localToWorld(V(0,y,0)).sub(from).normalize();ray.set(from,dir);const h=ray.intersectObjects(targets,false).map(q=>q.point.clone().applyMatrix4(inv)).filter(q=>Math.hypot(q.x,q.z)<.2)[0];let r=h?Math.hypot(h.x,h.z):.09;if(Math.abs(y-(avery?.352:.312))<.02){const q=avery?[.118,.105]:[.128,.128],e=1/Math.hypot(Math.sin(a)/q[0],Math.cos(a)/q[1]);r=Math.abs(Math.sin(a))>.5?Math.min(r,e):r}return d.multiplyScalar(r+off).setY(y)}
 const wrap=(half,y0,y1,off,mat,n=28,m=12,taper=()=>1,flare=0)=>{const pos=[],uv=[],ix=[];let prev=[]
  for(let j=0;j<=m;j++){const v=j/m,y=y0+(y1-y0)*v;for(let i=0;i<=n;i++){const u=i/n,a=(u*2-1)*half*taper(v),p=surf(a,y,off);let r=Math.hypot(p.x,p.z);if(flare&&j)r=Math.max(r,prev[i]-.001);prev[i]=r;p.set(Math.sin(a)*r,y,Math.cos(a)*r);pos.push(p.x,p.y,p.z);uv.push(a*.13/.12,y/.12)}
   }
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i;ix.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return new T.Mesh(g,mat)}
 const A=G(body),tie=M({color:o.tie}),W=avery?.352:.312
 A.add(wrap(Math.PI,W+.012,W-.012,.014,tie,60,2))
 // 背後蝴蝶結
 {const s=surf(Math.PI,W,.02);for(const k of [-1,1])mesh(A,new T.SphereGeometry(1,12,8),tie,[s.x+k*.034,W+.004,s.z-.004],[0,0,k*.3],[.034,.02,.01])}
 // ---- 竹簍 ----
 const R=avery?.062:.068,H=.088,q=G(body),s=surf(0,W-.05,0),home=V(0,W-.088,s.z+(avery?.066:.060))
 mesh(q,new T.LatheGeometry([[.002,0],[R*.78,0],[R*.98,H*.4],[R*.86,H*.8],[R,H]].map(a=>new T.Vector2(...a)),28),mWeave);mesh(q,new T.TorusGeometry(R,.0065,6,28),mRim,[0,H,0],[Math.PI/2,0,0])
 const tea=new T.Group();q.add(tea);mesh(tea,new T.CircleGeometry(R*.93,20),M({color:'#5f9440'}),[0,0,0],[-Math.PI/2,0,0])
 for(let i=0;i<16;i++){const a=i*2.4,r=R*.78*Math.sqrt(i/16);mesh(tea,new T.SphereGeometry(1,6,4),mLeaf,[Math.cos(a)*r,H*.04+(i%3)*.004,Math.sin(a)*r],[.3,a,.35],[.019,.005,.009])}
 q.position.copy(home)
 made.forEach(g=>{g.visible=false;g.traverse(x=>{x.userData.noMerge=1;x.userData.keep=1;x.userData.noRay=true;if(x.isMesh)x.castShadow=true})});headwear.visible=was
 return {on:false,basket:q,home,R,H,
  /* 01-02 家長：採完茶，腰間的竹簍留著 */
  waist(){if(this.on==='w')return;if(!this.on)this.hw=headwear.visible;this.on='w';made.forEach(g=>{g.visible=g===A||g===q});headwear.visible=this.hw??true;q.position.copy(home);q.rotation.set(0,0,0)},
  show(v){if(v===this.on)return;if(v&&this.on!=='w')this.hw=headwear.visible;this.on=v;q.rotation.set(0,0,0);made.forEach(g=>{g.visible=v});headwear.visible=v?false:(this.hw??true);if(!v)q.position.copy(home)},
  fill(v){tea.visible=v>.01;tea.position.y=H*(.12+.74*v);const w=.78+.18*v;tea.scale.set(w,1,w)}}
}
const LOOK={m:()=>({hat:'cone',tie:'#c9534f',cell:.17,scarf:flowers('#c9534f','#f7dcd6','#f0c25a','#7fae7a')}),a:()=>({hat:'cone',tie:'#d9707f',cell:.17,scarf:flowers('#f3cdd2','#d9707f','#f6dd8a','#8fb98a')})}
export function teaOutfit(A,who){return A.teaOutfit??=make(A.out,A.ctx,who==='a',LOOK[who]())}
export {mLeaf as teaLeaf}
