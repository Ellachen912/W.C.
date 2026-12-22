/* 小狗趴下、睡覺的身體（12-23 家長：腿怪、後頸凸一塊）。每隻腳是一整根，橫放像香腸 → 趴下時把腳的頂點沿一條彎的骨頭折起來：
   前腳：前臂平放、腳掌貼地；後腳：大腿收成一團靠在身體旁邊，只露出腳掌。睡覺（nap）時脖子真的往前彎，項圈跟著走，下巴靠近前腳。
   用法：rig.lieFx??=dogLie(rig); rig.lieFx(趴下 0~1, 睡覺 0~1)。站著、坐著時一個頂點都不動。 */
import * as THREE from 'three';
const ss=THREE.MathUtils.smoothstep, DROP=.188;   // 趴下時身體往下多少（肚子剛好貼地）
export function dogLie(rig){
  const own=m=>{ const g=m.geometry=m.geometry.clone(); return {m,P:g.attributes.position,N:g.attributes.normal,p0:Float32Array.from(g.attributes.position.array),n0:Float32Array.from(g.attributes.normal.array)}; };
  function leg(mesh,hind,side){ const o=own(mesh), n=o.P.count, p1=new Float32Array(n*3), n1=new Float32Array(n*3), S=90, L=.31, C=[], ds=L/S; let y=0,z=0;
    const phi=s=>hind?1.38*(1-ss(s,.185,.25)):1.40*(1-ss(s,.205,.262));
    for(let i=0;i<=S;i++){ const s=i*ds, a=phi(s), k=hind&&s<.185?.50:1; C.push([y,z,a]); y-=Math.cos(a)*ds*k; z+=Math.sin(a)*ds*k; }
    let low=9; for(let i=0;i<n;i++){ const X=o.p0[i*3], Y=o.p0[i*3+1], Z=o.p0[i*3+2], s=Math.min(L,Math.max(0,-Y)), f=Math.min(S-1,Math.floor(s/ds)), u=s/ds-f, c=C[f], d=C[f+1], a=c[2]+(d[2]-c[2])*u, over=Math.max(0,Y);
      const fat=hind?1+.55*(1-ss(s,.05,.19)):1, tall=hind?1+.42*(1-ss(s,.05,.19)):1;
      p1[i*3]=X*(hind?1+.12*(1-ss(s,.05,.19)):1)+side*(hind?.030:.004); p1[i*3+1]=c[0]+(d[0]-c[0])*u+Z*tall*Math.sin(a)+over*Math.cos(a); p1[i*3+2]=c[1]+(d[1]-c[1])*u+Z*Math.cos(a)-over*Math.sin(a)*fat;
      const ny=o.n0[i*3+1], nz=o.n0[i*3+2]; n1[i*3]=o.n0[i*3]; n1[i*3+1]=ny*Math.cos(a)+nz*Math.sin(a); n1[i*3+2]=nz*Math.cos(a)-ny*Math.sin(a);
      low=Math.min(low,p1[i*3+1]); }
    const lift=-(mesh.position.y-DROP)-low; for(let i=0;i<n;i++) p1[i*3+1]+=lift;      // 腳底剛好在地面
    return k=>{ const A=o.P.array,B=o.N.array; for(let i=0;i<n*3;i++){ A[i]=o.p0[i]+(p1[i]-o.p0[i])*k; B[i]=o.n0[i]+(n1[i]-o.n0[i])*k; } o.P.needsUpdate=o.N.needsUpdate=true; }; }
  const legs=[leg(rig.FL,false,1),leg(rig.FR,false,-1),leg(rig.BL,true,1),leg(rig.BR,true,-1)];
  // 脖子：以胸口為軸往前彎
  const body=own(rig.body), col=rig.body.geometry.attributes.color, PY=.40, PZ=.09, ANG=1.02, W=new Float32Array(body.P.count);
  for(let i=0;i<W.length;i++){ const y=body.p0[i*3+1], z=body.p0[i*3+2], s=(y-PY)*.86+(z-PZ)*.5; let w=ss(s,-.03,.17)*ss(z,-.10,.06);
    if(col.getX(i)>.45&&col.getY(i)<.12&&col.getZ(i)<.12) w=ss(.10,-.03,.17); W[i]=w; }
  const bend=k=>{ const A=body.P.array,B=body.N.array; for(let i=0;i<W.length;i++){ const j=i*3, a=ANG*W[i]*k, c=Math.cos(a), s=Math.sin(a), y=body.p0[j+1]-PY, z=body.p0[j+2]-PZ, ny=body.n0[j+1], nz=body.n0[j+2];
      A[j+1]=PY+y*c-z*s; A[j+2]=PZ+y*s+z*c; B[j+1]=ny*c-nz*s; B[j+2]=ny*s+nz*c; } body.P.needsUpdate=body.N.needsUpdate=true; };
  const h=rig.head.position.clone(); let L=-1,Np=-1;
  return (lie,nap)=>{ if(Math.abs(lie-L)>.0005||(lie===0&&L!==0)){ L=lie; for(const f of legs) f(lie); }
    if(Math.abs(nap-Np)>.0005||(nap===0&&Np!==0)){ Np=nap; bend(nap); const a=ANG*nap, y=h.y-PY, z=h.z-PZ; rig.head.position.set(h.x,PY+y*Math.cos(a)-z*Math.sin(a),PZ+y*Math.sin(a)+z*Math.cos(a)); }
    rig.tailLie=2.12*nap; rig.model.position.y-=DROP*lie; };
}
