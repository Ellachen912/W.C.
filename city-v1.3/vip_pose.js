/* 12-22 單人 40 秒動作共用的姿勢工具（Avery 的骨架）：腿用固定長度 IK，只轉關節。
   座標＝人自己的比例，原點是兩腳中間、+z 是面向的方向。 */
import * as THREE from 'three';
const {sin,cos,PI,max,sqrt}=Math, V=(...p)=>new THREE.Vector3(...p), clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp;
export const HIP=.26, THIGH=.12, SHIN=.083, ANK=.057;
/* 身體：以腰為中心轉，再往下 drop、往前 z；回傳世界點 → 身體座標的換算 */
export function placeBody(body,{lean=0,yaw=0,roll=0,drop=0,x=0,z=0}){
  body.rotation.set(lean,yaw,roll,'YXZ'); const c=V(0,HIP,0); body.position.copy(c).sub(c.clone().applyQuaternion(body.quaternion)).add(V(x,-drop,z));
  const inv=body.quaternion.clone().invert(); return p=>p.clone().sub(body.position).applyQuaternion(inv); }
/* 腳踝放到 foot，膝蓋朝 fwd；腳掌 pitch（腳尖往上是負）、yaw */
export function legTo(ctx,i,foot,{fwd=V(0,0,1),pitch=0,yaw=0,rest}){
  const {body,legs,knees,ankles}=ctx, leg=legs[i]; leg.position.copy(rest[i]);
  const hip=rest[i].clone().applyQuaternion(body.quaternion).add(body.position), d=foot.clone().sub(hip), len=clamp(d.length(),.045,THIGH+SHIN-.0002), ax=d.normalize(), f=fwd.clone(); f.addScaledVector(ax,-ax.dot(f)).normalize();
  const a=clamp((len*len+THIGH*THIGH-SHIN*SHIN)/(2*len),-THIGH,THIGH), th=ax.clone().multiplyScalar(a).addScaledVector(f,sqrt(max(0,THIGH*THIGH-a*a))), sk=ax.clone().multiplyScalar(len).sub(th);
  const frame=dir=>{ const y=dir.clone().normalize().negate(), x=y.clone().cross(f).normalize(), z=x.clone().cross(y); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z)); };
  const tq=frame(th), sq=frame(sk); leg.quaternion.copy(body.quaternion).invert().multiply(tq); knees[i].quaternion.copy(tq).invert().multiply(sq);
  ankles[i].quaternion.copy(sq).invert().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch,yaw,0,'YXZ'))); }
/* 草地野餐的坐法：sit 0 站、1 坐在地上（腿往前伸、張開）。回傳要給 placeBody 的 drop */
export const SITH=.074, sitDrop=sit=>(HIP-SITH)*sit;
export function sitLegs(ctx,sit,rest){ const {body}=ctx, sp=.50;
  for(const i of [0,1]){ const g=i?-1:1, hipY=HIP-sitDrop(sit), foot=V(g*lerp(.064,.062+.2005*sin(sp),sit),lerp(ANK,.079,sit)+.012*sin(PI*sit),0), dy=hipY-foot.y; const reach=sqrt(max(0,.2015**2-dy*dy)); foot.z=lerp(0,reach*cos(sp*.9),Math.min(1,sit*1.6)); foot.x=g*(.062+lerp(.002,reach*sin(sp*.95),sit));
    legTo(ctx,i,foot,{fwd:V(sin(g*sp*.8*sit)+g*.30*sin(PI*sit),1.4*sit,cos(sp*.8*sit)),pitch:-.98*THREE.MathUtils.smoothstep(sit,.35,1),yaw:g*lerp(.14,sp*.8,sit),rest}); } }
export const keep=o=>o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; if(x.isMesh) x.castShadow=true; });
