/* 12-26 優化（家長：做動作的時候會卡）：跟著市長、Avery 看動作時，鏡頭每 .07 秒要問「中間有沒有東西擋住」。
   原本每次都把整棟建築的三角形一個一個算（一棟好幾萬個）。改成先把三角形每 32 個裝一盒，射線碰到盒子才算裡面的，答案一樣。 */
import * as THREE from 'three';
const N=32, cache=new WeakMap(), inv=new THREE.Matrix4(), sph=new THREE.Sphere(), o=new THREE.Vector3(), d=new THREE.Vector3(), e=new THREE.Vector3();
function boxes(g){ const p=g.attributes.position, ix=g.index, key=p.version+'/'+(ix?ix.version:0); let c=cache.get(g); if(c&&c.key===key&&c.p===p) return c;
  const tri=Math.floor((ix?ix.count:p.count)/3), T=new Float32Array(tri*9), B=new Float32Array(Math.ceil(tri/N)*6), nb=B.length/6;
  for(let i=0;i<tri*3;i++){ const v=ix?ix.getX(i):i; T[i*3]=p.getX(v); T[i*3+1]=p.getY(v); T[i*3+2]=p.getZ(v); }
  for(let b=0;b<nb;b++){ const k=b*6; for(let a=0;a<3;a++){ let lo=Infinity,hi=-Infinity; for(let i=b*N*9+a,z=Math.min(tri,(b+1)*N)*9;i<z;i+=3){ const x=T[i]; if(x<lo) lo=x; if(x>hi) hi=x; } B[k+a]=lo; B[k+3+a]=hi; } }
  c={key,p,T,B,nb,tri}; cache.set(g,c); return c; }
/* 射線在 near～far 之間有沒有碰到 mesh（只回答有沒有，碰到第一個就停） */
function hit(ray,mesh,side){ const g=mesh.geometry; if(!g.boundingSphere) g.computeBoundingSphere(); sph.copy(g.boundingSphere).applyMatrix4(mesh.matrixWorld);
  const R=ray.ray, s=sph.center, tx=s.x-R.origin.x, ty=s.y-R.origin.y, tz=s.z-R.origin.z, D=R.direction, along=Math.max(ray.near,Math.min(ray.far,tx*D.x+ty*D.y+tz*D.z)), ax=tx-D.x*along, ay=ty-D.y*along, az=tz-D.z*along; if(ax*ax+ay*ay+az*az>sph.radius*sph.radius) return false;
  const c=boxes(g); inv.copy(mesh.matrixWorld).invert(); o.copy(R.origin).addScaledVector(D,ray.near).applyMatrix4(inv); e.copy(R.origin).addScaledVector(D,ray.far).applyMatrix4(inv); d.subVectors(e,o);   // t：0～1 就是 near～far
  const ox=o.x,oy=o.y,oz=o.z,dx=d.x,dy=d.y,dz=d.z, ix=1/(dx||1e-12),iy=1/(dy||1e-12),iz=1/(dz||1e-12), {T,B,nb,tri}=c;
  for(let b=0;b<nb;b++){ const k=b*6; let a=(B[k]-ox)*ix,z=(B[k+3]-ox)*ix,t0=Math.min(a,z),t1=Math.max(a,z); a=(B[k+1]-oy)*iy; z=(B[k+4]-oy)*iy; t0=Math.max(t0,Math.min(a,z)); t1=Math.min(t1,Math.max(a,z)); a=(B[k+2]-oz)*iz; z=(B[k+5]-oz)*iz; t0=Math.max(t0,Math.min(a,z)); t1=Math.min(t1,Math.max(a,z)); if(t1<t0-1e-6||t1<-1e-6||t0>1+1e-6) continue;
    for(let i=b*N*9,q=Math.min(tri,(b+1)*N)*9;i<q;i+=9){ const x=T[i],y=T[i+1],w=T[i+2],ux=T[i+3]-x,uy=T[i+4]-y,uz=T[i+5]-w,vx=T[i+6]-x,vy=T[i+7]-y,vz=T[i+8]-w, px=dy*vz-dz*vy,py=dz*vx-dx*vz,pz=dx*vy-dy*vx, det=ux*px+uy*py+uz*pz;
      if(det===0) continue; if(side!==THREE.DoubleSide){ const front=det>0; if(front!==(side===THREE.FrontSide)) continue; }
      const f=1/det, sx=ox-x,sy=oy-y,sz=oz-w, u=(sx*px+sy*py+sz*pz)*f; if(u<0||u>1) continue; const rx=sy*uz-sz*uy,ry=sz*ux-sx*uz,rz=sx*uy-sy*ux, v=(dx*rx+dy*ry+dz*rz)*f; if(v<0||u+v>1) continue; const t=(vx*rx+vy*ry+vz*rz)*f; if(t>=0&&t<=1) return true; } }
  return false; }
export function blocked(ray,list){ for(const m of list){ if(!ray.layers.test(m.layers)) continue; const g=m.geometry, r=g.drawRange;
    /* 會變形的、一次畫很多個的、多種材質的，照原本的方法 */
    if(m.isInstancedMesh||m.isSkinnedMesh||m.isBatchedMesh||!m.isMesh||Array.isArray(m.material)||m.morphTargetInfluences?.length||r.start||r.count!==Infinity){ if(ray.intersectObject(m,false).length) return true; continue; }
    if(m.material!==undefined&&hit(ray,m,m.material.side)) return true; } return false; }
