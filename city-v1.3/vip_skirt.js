/* 12-22 Avery 的裙子自然垂放（積木動作先用；之後坐著、蹲著的動作都可以用）。
   規則：裙長固定不拉長；每一條布從腰往下走，碰到大腿、小腿就搭在上面，碰到地就攤開。
   站直時和原本的裙子完全相同。 */
import * as THREE from 'three';
const clamp=(x,a,b)=>x<a?a:x>b?b:x, sm=(a,b,x)=>{ x=clamp((x-a)/(b-a),0,1); return x*x*(3-2*x); };
const ROWS=24, THIGH=.12, SHIN=.083, OUT=.62, PASS=6;

export function createSkirt(dress){
  const src=dress.geometry, sp=src.attributes.position, sn=src.attributes.normal, su=src.attributes.uv;
  const lathe=src.type==='LatheGeometry', nr=lathe?src.parameters.points.length:7, nc=sp.count/nr;   // 平日＝車削的一整件；節慶＝百褶裙
  const at=(c,r)=>lathe?c*nr+(nr-1-r):r*nc+c;   // r 由上往下
  const read=i=>[sp.getX(i),sp.getY(i),sp.getZ(i),sn.getX(i),sn.getY(i),sn.getZ(i),su.getX(i),su.getY(i)];
  let top=0; while(sp.getY(at(0,top+1))>.38) top++;
  const hem=lathe?nr-3:nr-2, tail=nr-1-hem, R=top+ROWS+1+tail, H=top+ROWS, n=R*nc;   // 0..top 上身、top..H 裙子、H 之後是裙襬底
  const rest=new Float32Array(n*3), rn=new Float32Array(n*3), uv=new Float32Array(n*2), seg=new Float32Array(n);
  for(let c=0;c<nc;c++){
    const pts=[]; for(let r=0;r<nr;r++) pts.push(read(at(c,r)));
    const len=[0]; for(let r=top+1;r<=hem;r++) len.push(len.at(-1)+Math.hypot(...[0,1,2].map(k=>pts[r][k]-pts[r-1][k])));
    for(let r=0;r<R;r++){ let v;
      if(r<=top) v=pts[r]; else if(r>H) v=pts[hem+r-H];
      else { const d=(r-top)/ROWS*len.at(-1); let j=1; while(j<len.length-1&&len[j]<d) j++; const u=(d-len[j-1])/(len[j]-len[j-1]); v=pts[top+j].map((b,k)=>pts[top+j-1][k]*(1-u)+b*u); }
      const i=r*nc+c; for(let k=0;k<3;k++){ rest[i*3+k]=v[k]; rn[i*3+k]=v[k+3]; } uv[i*2]=v[6]; uv[i*2+1]=v[7]; }
    for(let r=top+1;r<R;r++){ const i=(r*nc+c)*3,j=i-nc*3; seg[r*nc+c]=Math.hypot(rest[i]-rest[j],rest[i+1]-rest[j+1],rest[i+2]-rest[j+2]); } }
  const idx=[]; for(let r=0;r<R-1;r++) for(let c=0;c<nc-1;c++){ const a=r*nc+c,b=a+nc; idx.push(a,b,a+1,b,b+1,a+1); }
  const P=new Float32Array(rest), D=new Float32Array(n*3), E=new Float32Array(n*3), N=new Float32Array(rn);
  const geo=new THREE.BufferGeometry(), pa=new THREE.BufferAttribute(P,3).setUsage(THREE.DynamicDrawUsage), na=new THREE.BufferAttribute(N,3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position',pa); geo.setAttribute('normal',na); geo.setAttribute('uv',new THREE.BufferAttribute(uv,2)); geo.setIndex(idx);
  geo.morphAttributes.position=[new THREE.BufferAttribute(new Float32Array(rest),3)];   // 不會用到；留著讓材質不用重新編譯
  geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.3,0),.6);

  let lastT=-9; const last=new Float32Array(rest);
  const caps=[]; const cap=(a,b,r)=>caps.push([a.x,a.y,a.z,b.x-a.x,b.y-a.y,b.z-a.z,1/Math.max(1e-9,a.distanceToSquared(b)),r]);
  let gx=0,gy=-1,gz=0,floor=-9;   // 身體座標裡的「往下」和地面
  const q=[0,0,0]; let posts=[];
  function push(){ for(const c of caps){ const x=q[0]-c[0],y=q[1]-c[1],z=q[2]-c[2],u=clamp((x*c[3]+y*c[4]+z*c[5])*c[6],0,1); const dx=x-c[3]*u,dy=y-c[4]*u,dz=z-c[5]*u,d=Math.hypot(dx,dy,dz); if(d<c[7]&&d>1e-6){ const k=c[7]/d-1; q[0]+=dx*k; q[1]+=dy*k; q[2]+=dz*k; } }
    for(const o of posts){ const x=q[0]-o[0],y=q[1]-o[1],z=q[2]-o[2],h=-(x*gx+y*gy+z*gz); if(h>o[4]||h<-o[4]) continue; const dx=x+gx*h,dy=y+gy*h,dz=z+gz*h,d=Math.hypot(dx,dy,dz); if(d<o[3]&&d>1e-6){ const k=o[3]/d-1; q[0]+=dx*k; q[1]+=dy*k; q[2]+=dz*k; } }
    const f=q[0]*gx+q[1]*gy+q[2]*gz-floor; if(f>0){ q[0]-=gx*f; q[1]-=gy*f; q[2]-=gz*f; } }

  /* sit：0 站、1 坐在地上。body 已經擺好、腿的關節也擺好之後再呼叫 */
  function drape({body,legs,knees,sit=0,t=0,things=[]}){
    if(dress.geometry!==geo) dress.geometry=geo;
    dress.morphTargetInfluences[0]=0; dress.scale.z=1;
    const inv=body.quaternion.clone().invert(), g=new THREE.Vector3(0,-1,0).applyQuaternion(inv); gx=g.x; gy=g.y; gz=g.z;
    floor=body.position.y-.004;   // 世界高度＝body.y －（點・往下）
    caps.length=0; const K=[],HP=[];
    legs.forEach((l,i)=>{ const h=l.position.clone(), k=new THREE.Vector3(0,-THIGH,0).applyQuaternion(l.quaternion).add(h), a=new THREE.Vector3(0,-SHIN,0).applyQuaternion(l.quaternion.clone().multiply(knees[i].quaternion)).add(k);
      HP.push(h); K.push(k); cap(h,k,.051); cap(k,a,.054); });
    posts=things.map(({p,r,h})=>{ const v=p.clone().sub(body.position).applyQuaternion(inv); return [v.x,v.y,v.z,r,h]; });   // 旁邊的東西（直立的柱子：中心、半徑、半高）
    /* 兩腿中間的布會被兩邊撐住，只微微下凹 */
    const mh=HP[0].clone().add(HP[1]).multiplyScalar(.5).addScaledVector(g,.010*sit), mk=K[0].clone().add(K[1]).multiplyScalar(.5).addScaledVector(g,.020*sit); if(sit>0) cap(mh,mk,.049*sit);
    /* 由腰往下一圈一圈放：每圈先順著布的方向走，再讓左右鄰居互相牽著、推出腿和地面、保持裙長 */
    const m=nc-1; for(let c=0;c<m;c++){ const b=(top*nc+c)*3; P[b]=rest[b]; P[b+1]=rest[b+1]; P[b+2]=rest[b+2]; }
    const fit=(b,L)=>{ const a=b-nc*3,k=L/Math.max(1e-6,Math.hypot(q[0]-P[a],q[1]-P[a+1],q[2]-P[a+2])); for(let j=0;j<3;j++) q[j]=P[a+j]+(q[j]-P[a+j])*k; };
    for(let r=top+1;r<=H;r++){
      for(let c=0;c<m;c++){ const i=r*nc+c,b=i*3,a=b-nc*3,L=seg[i],w=(top*nc+c)*3,ol=Math.hypot(rest[w],rest[w+2]),ox=rest[w]/ol,oz=rest[w+2]/ol;
        let dx=(rest[b]-rest[a])/L,dy=(rest[b+1]-rest[a+1])/L,dz=(rest[b+2]-rest[a+2])/L;
        dx+=(ox*OUT+gx-dx)*sit; dy+=(gy-dy)*sit; dz+=(oz*OUT+gz-dz)*sit; const k=L/Math.hypot(dx,dy,dz); q[0]=P[a]+dx*k; q[1]=P[a+1]+dy*k; q[2]=P[a+2]+dz*k;
        push(); fit(b,L); push(); for(let j=0;j<3;j++) D[b+j]=q[j]-rest[b+j]; }
      for(let s=0;s<PASS;s++){
        for(let c=0;c<m;c++){ const b=(r*nc+c)*3,l=(r*nc+(c+m-1)%m)*3,e=(r*nc+(c+1)%m)*3; for(let j=0;j<3;j++) E[b+j]=D[b+j]*.4+(D[l+j]+D[e+j])*.3; }
        for(let c=0;c<m;c++){ const i=r*nc+c,b=i*3; for(let j=0;j<3;j++) q[j]=rest[b+j]+E[b+j]; fit(b,seg[i]); push(); if(r-top<4) fit(b,seg[i]); for(let j=0;j<3;j++) D[b+j]=q[j]-rest[b+j]; } }
      for(let c=0;c<m;c++){ const b=(r*nc+c)*3; for(let j=0;j<3;j++) P[b+j]=rest[b+j]+D[b+j]; } }
    /* 布料跟著動作走時慢一點點（約 0.08 秒），不會一下子彈過去；時間跳掉就直接到位 */
    const dt=t-lastT, w=dt>0&&dt<.1?1-Math.exp(-dt*13):1; lastT=t;
    if(w<1) for(let r=top+1;r<=H;r++) for(let c=0;c<m;c++){ const b=(r*nc+c)*3; for(let j=0;j<3;j++) q[j]=last[b+j]+(P[b+j]-last[b+j])*w; for(let k=0;k<3;k++){ fit(b,seg[r*nc+c]); push(); } if(r-top<4) fit(b,seg[r*nc+c]); P[b]=q[0]; P[b+1]=q[1]; P[b+2]=q[2]; }
    last.set(P);
    /* 裙襬底：腿動了就收進裙子裡面當內裡 */
    let move=0; for(let i=(H*nc)*3,j=0;j<m*3;j++) move=Math.max(move,Math.abs(P[i+j]-rest[i+j])); const fold=sm(0,.05,move);
    for(let r=H+1;r<R;r++) for(let c=0;c<m;c++){ const b=(r*nc+c)*3,h=(H*nc+c)*3,u=((H-(r-H))*nc+c)*3; for(let k=0;k<3;k++) P[b+k]=rest[b+k]+(P[u+k]-(k===1?0:.02*P[u+k])-rest[b+k])*fold; }
    for(let r=0;r<R;r++){ const a=r*nc*3,b=a+m*3; P[b]=P[a]; P[b+1]=P[a+1]; P[b+2]=P[a+2]; }
    geo.computeVertexNormals(); const blend=sm(0,.03,move);
    for(let r=0;r<R;r++){ const a=r*nc*3,b=a+m*3; for(let k=0;k<3;k++) N[a+k]=N[b+k]=N[a+k]+N[b+k]; }
    for(let i=0;i<n;i++){ const b=i*3; let l=Math.hypot(N[b],N[b+1],N[b+2])||1; if(N[b]*rn[b]+N[b+1]*rn[b+1]+N[b+2]*rn[b+2]<0&&blend<.5) l=-l; const w=i<top*nc?0:i<(top+3)*nc?blend*(Math.floor(i/nc)-top)/3:blend; for(let k=0;k<3;k++) N[b+k]=rn[b+k]+(N[b+k]/l-rn[b+k])*w; }
    pa.needsUpdate=na.needsUpdate=true; }
  function restore(){ if(dress.geometry===geo) dress.geometry=src; dress.scale.z=1; dress.morphTargetInfluences[0]=0; lastT=-9; }
  return {drape,restore,debug:{P,rest,seg,nc,top,H,caps,get floor(){return [gx,gy,gz,floor]}}}; }
