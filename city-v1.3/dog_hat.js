/* 小狗的聖誕小帽（12-23 家長：聖誕圍巾整個取消、效果不好，改戴聖誕小帽）。
   小小一頂、歪戴在兩耳中間；帽身是一整片彎的布，帽尖往旁邊垂，毛球蓋住收口。做法和居民的聖誕帽一樣。 */
import * as THREE from 'three';
export function dogXmasHat(head){
  const hat=new THREE.Group(); hat.name='小狗聖誕小帽'; hat.position.set(.022,.301,.035); hat.rotation.set(-.10,0,-.20); head.add(hat);
  const red=new THREE.MeshStandardMaterial({color:'#c4262e',roughness:.88,side:THREE.DoubleSide}), white=new THREE.MeshStandardMaterial({color:'#f8f3e8',roughness:.95});
  const add=(g,m)=>{ const o=new THREE.Mesh(g,m); o.castShadow=true; o.userData.noRay=o.userData.noBake=true; hat.add(o); return o; };
  // 帽身：沿著一條彎的中心線，一圈一圈縮小
  const line=new THREE.CatmullRomCurve3([[0,0,0],[.004,.055,-.004],[.024,.108,-.010],[.066,.128,-.010],[.104,.098,-.004]].map(p=>new THREE.Vector3(...p)));
  const R=u=>.070*Math.pow(1-u,.72)+.010, N=26, S=22, P=[], I=[], T=new THREE.Vector3(), X=new THREE.Vector3(), Z=new THREE.Vector3(0,0,1);
  for(let i=0;i<=N;i++){ const u=i/N, c=line.getPoint(u); line.getTangent(u,T); X.crossVectors(T,Z).normalize(); const zz=new THREE.Vector3().crossVectors(X,T).normalize();
    for(let j=0;j<=S;j++){ const a=j/S*Math.PI*2, r=R(u)*(1+.035*Math.sin(a*3+u*7)*u*(1-u)*4); P.push(c.x+(X.x*Math.cos(a)+zz.x*Math.sin(a))*r,c.y+(X.y*Math.cos(a)+zz.y*Math.sin(a))*r,c.z+(X.z*Math.cos(a)+zz.z*Math.sin(a))*r); } }
  for(let i=0;i<N;i++) for(let j=0;j<S;j++){ const a=i*(S+1)+j, b=a+S+1; I.push(a,b,a+1,a+1,b,b+1); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I); g.computeVertexNormals(); add(g,red);
  // 毛邊、毛球：表面有一點不規則的起伏，看起來軟軟的
  const fluff=(geo,k)=>{ const p=geo.attributes.position, n=geo.attributes.normal; for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i),z=p.getZ(i), d=k*(Math.sin(x*190+y*70)+Math.sin(z*210-x*60)+Math.sin(y*230+z*90))/3; p.setXYZ(i,x+n.getX(i)*d,y+n.getY(i)*d,z+n.getZ(i)*d); } geo.computeVertexNormals(); return geo; };
  const brim=add(fluff(new THREE.TorusGeometry(.084,.023,12,40),.0045),white); brim.rotation.x=Math.PI/2; brim.position.y=.004;
  const pom=add(fluff(new THREE.SphereGeometry(.030,18,14),.004),white); pom.position.set(.110,.088,-.003);
  return hat;
}
