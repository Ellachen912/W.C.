/* 聖誕市民廣場的聖誕紅（12-22 家長：從上面看太扁 → 重做成立體的）
   每朵三層花瓣：外層往下彎、中層斜斜往上、裡層包著花心；一叢中間高、兩邊低，花朝不同方向微微歪，底下是一團有層次的綠葉。
   最高約 .40（原本的平花 .34），花台一樣矮，不會擋到做動作的人。 */
import * as THREE from 'three';
const SOIL=.165;
const C=h=>new THREE.Color(h);
/* 一叢（右前方那個轉角）的位置：x、z、花心高度、大小；其他五個轉角每次轉 60 度 */
const BLOOMS=[[1.15,3.17,.30,.92],[1.42,3.09,.36,1.05],[1.50,3.27,.275,.82],[1.72,3.13,.385,1.12],[1.87,2.93,.36,1.0],[1.95,3.15,.285,.86],[2.08,2.76,.37,1.05],[2.24,2.86,.285,.82],[2.22,2.53,.31,.92]];
const BALLS=[[1.02,3.27,.225,.05],[1.70,3.31,.225,.048],[2.33,2.66,.225,.05],[2.10,2.98,.235,.042]];
let geo=null;
function build(){
  const F=[[],[]], L=[[],[]]; let [P,K]=F, s=71;   /* F 花瓣、L 葉子（分開，花瓣可以自己亮一點） */ const R=()=>(s=(s*16807)%2147483647)/2147483647;
  const v=new THREE.Vector3(), tri=(a,b,c,ka,kb,kc)=>{ for(const [q,k] of [[a,ka],[b,kb],[c,kc]]){ P.push(q.x,q.y,q.z); K.push(k.r,k.g,k.b); } };
  /* 一片花瓣或葉子：m＝花的方向，a＝繞花心的角度，up＝往上翹多少，curl＝尖端往下彎多少；中間有一條摺線 */
  const blade=(m,a,r0,len,w,up,curl,base,tip,y0=0)=>{ const ca=Math.cos(a), sa=Math.sin(a), n=3, row=[];
    let x=r0,y=y0,t=up; for(let i=0;i<=n;i++){ const u=i/n, ww=w*(i===0?.34:i===1?1:i===2?.80:0)*.5, k=base.clone().lerp(tip,u*.9);
      const mk=(sx,dy)=>{ v.set(x*ca-sx*sa,y+dy,x*sa+sx*ca); return v.clone().applyMatrix4(m); };
      row.push([mk(-ww,ww*.34),mk(0,0),mk(ww,ww*.34),k,k.clone().multiplyScalar(.80)]); x+=Math.cos(t)*len/n; y+=Math.sin(t)*len/n; t-=curl/n; }
    for(let i=0;i<n;i++){ const A=row[i],B=row[i+1]; tri(A[1],A[0],B[1],A[4],A[3],B[4]); if(i<n-1)tri(A[0],B[0],B[1],A[3],B[3],B[4]); tri(A[2],A[1],B[1],A[3],A[4],B[4]); if(i<n-1)tri(B[2],A[2],B[1],B[3],A[3],B[4]); } };
  const E=new THREE.Euler(), Q=new THREE.Quaternion(), mx=(x,y,z,k,tx,tz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),Q.setFromEuler(E.set(tx,0,tz)),new THREE.Vector3(k,k,k));
  const red=[C('#b8121f'),C('#f02a34')], mid=[C('#c21724'),C('#ff4048')], inn=[C('#98101b'),C('#e82632')], g1=[C('#124a30'),C('#2c8050')], g2=[C('#0c3a26'),C('#1f6a42')];
  const cx=1.72, cz=2.95;
  for(const [x,z,y,k] of BLOOMS){ const dx=x-cx, dz=z-cz, ax=.30*dz+.10*(R()-.5), az=-.30*dx+.10*(R()-.5), m=mx(x,y,z,k,ax,az), o=R()*6.28;
    for(let i=0;i<8;i++) blade(m,o+i*Math.PI/4+(R()-.5)*.12,.012,.150+.012*R(),.078,.16,.95,red[0],red[1],-.012);          // 外層：往下彎
    for(let i=0;i<6;i++) blade(m,o+.3+i*Math.PI/3,.010,.112,.062,.62,.80,mid[0],mid[1],.004);                              // 中層：斜斜往上
    for(let i=0;i<5;i++) blade(m,o+.1+i*Math.PI*.4,.008,.066,.040,1.02,.55,inn[0],mid[1],.012);                            // 裡層：包著花心
    /* 葉子：花下面兩圈，把土和花瓣中間填滿 */
    [P,K]=L; const m1=mx(x,Math.max(SOIL+.045,y-.055),z,k,ax,az), m2=mx(x,SOIL+.012,z,k,0,0), p=R()*6.28;
    for(let i=0;i<6;i++) blade(m1,p+i*Math.PI/3,.02,.170,.085,.12,.95,g1[0],g1[1]);
    for(let i=0;i<5;i++) blade(m2,p+.5+i*Math.PI*.4,.02,.150,.090,.55,.95,g2[0],g2[1]); [P,K]=F; }
  geo=[F,L].map(([p,k])=>{ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(k,3)); g.computeVertexNormals(); return g; }); return geo;
}
/* 花心的小黃珠、金色聖誕球：一起放進一個 InstancedMesh */
export function poinsettias(parent){
  const gs=geo||build(), leafM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62,side:THREE.DoubleSide}), petalM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,side:THREE.DoubleSide,emissive:'#b8101c',emissiveIntensity:.28}), bead=new THREE.MeshStandardMaterial({color:'#f2c14a',roughness:.45}), gold=new THREE.MeshStandardMaterial({color:'#d9a53c',metalness:.45,roughness:.32});
  const beads=[]; for(const [x,z,y,k] of BLOOMS) for(let i=0;i<5;i++){ const a=i*Math.PI*.5, r=i===4?0:.016*k; beads.push([x+Math.cos(a)*r,z+Math.sin(a)*r,y+(i===4?.036:.026)*k,.0125*k]); }
  const M=new THREE.Matrix4();
  /* 12-24 優化：六個花台一模一樣、只差轉 60 度 → 同一種零件一次畫六份（24 次變 4 次），花瓣和葉子一片都沒少 */
  const o=new THREE.Group(), rot=Array.from({length:6},(_,k)=>new THREE.Matrix4().makeRotationY(k*Math.PI/3)); o.name='立體聖誕紅';
  const put=(g,m,list,cast,recv)=>{ const im=new THREE.InstancedMesh(g,m,6*list.length); let n=0; for(const Q of rot) for(const X of list) im.setMatrixAt(n++,M.multiplyMatrices(Q,X)); im.instanceMatrix.needsUpdate=true; im.castShadow=cast; im.receiveShadow=recv; im.userData.noBake=1; o.add(im); };
  gs.forEach((g,i)=>put(g,i?leafM:petalM,[new THREE.Matrix4()],!i,true));
  for(const [list,m,sg] of [[beads,bead,[1,8,5]],[BALLS,gold,[1,14,10]]]) put(new THREE.SphereGeometry(...sg),m,list.map(([x,z,y,r])=>new THREE.Matrix4().makeScale(r,r,r).setPosition(x,y,z)),false,false);
  parent.add(o); }
/* 聖誕模型裡原本的平花：紅花、綠葉整個拿掉；金色那一塊只拿掉花台上的（花心、鈴鐺），小屋和樹上的金色照留 */
export function removeFlatFlowers(model){
  model.traverse(o=>{ if(!o.isMesh) return; const n=o.material?.name||''; if(n==='Poinsettia crimson'||n==='Evergreen'){ o.visible=false; o.userData.gone=1; return; }
    if(n!=='Champagne brass') return; const p=o.geometry.attributes.position, ix=o.geometry.index, N=ix?ix.count:p.count, keep=[]; const id=i=>ix?ix.getX(i):i;
    for(let i=0;i<N;i+=3){ let bed=true; for(let j=0;j<3;j++){ const q=id(i+j); if(Math.hypot(p.getX(q),p.getZ(q))<2.35||p.getY(q)>.55) bed=false; } if(!bed) keep.push(id(i),id(i+1),id(i+2)); }
    const gg=o.geometry.clone(); gg.setIndex(keep); o.geometry=gg; });
  const gone=[]; model.traverse(o=>{ if(o.userData.gone) gone.push(o); }); gone.forEach(o=>o.removeFromParent()); }
