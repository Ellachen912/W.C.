/* 12-22 Avery 的裙子自然垂放（堆木星積木、草地野餐在用；之後坐著、蹲著的動作都可以用）。
   規則：裙長固定不拉長；每一條布從腰往下走，碰到大腿、小腿就搭在上面，碰到地就攤開。
   站直時和原本的裙子完全相同。 */
import * as THREE from 'three';
const clamp=(x,a,b)=>x<a?a:x>b?b:x, sm=(a,b,x)=>{ x=clamp((x-a)/(b-a),0,1); return x*x*(3-2*x); };
const ROWS=24, THIGH=.12, SHIN=.083, OUT=.62, PASS=6, HEM=.034;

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
  const q=[0,0,0]; let posts=[], bars=[];
  /* 12-24 晚 優化（家長：做動作時很慢）：她蹲下、坐下時這裡每一格要跑一萬多次。
     算法一樣，只是先用「距離平方」判斷，沒碰到腿的直接跳過，不用每次開根號（Math.hypot 特別慢）；腿的資料攤平成一條 */
  const F=new Float64Array(8*8); let fn=0; const flat=()=>{ fn=caps.length*8; for(let i=0;i<caps.length;i++) for(let k=0;k<8;k++) F[i*8+k]=caps[i][k]; };
  function push(){ let q0=q[0],q1=q[1],q2=q[2];
    for(let i=0;i<fn;i+=8){ const x=q0-F[i],y=q1-F[i+1],z=q2-F[i+2],c3=F[i+3],c4=F[i+4],c5=F[i+5],R0=F[i+7]; let u=(x*c3+y*c4+z*c5)*F[i+6]; u=u<0?0:u>1?1:u; const dx=x-c3*u,dy=y-c4*u,dz=z-c5*u,d2=dx*dx+dy*dy+dz*dz; if(d2<R0*R0&&d2>1e-12){ const k=R0/Math.sqrt(d2)-1; q0+=dx*k; q1+=dy*k; q2+=dz*k; } }
    if(!posts.length&&!bars.length){ const f=q0*gx+q1*gy+q2*gz-floor; if(f>0){ q0-=gx*f; q1-=gy*f; q2-=gz*f; } q[0]=q0; q[1]=q1; q[2]=q2; return; }
    q[0]=q0; q[1]=q1; q[2]=q2;
    for(const o of posts){ const x=q[0]-o[0],y=q[1]-o[1],z=q[2]-o[2],h=-(x*gx+y*gy+z*gz); if(h>o[4]||h<-o[4]) continue; const dx=x+gx*h,dy=y+gy*h,dz=z+gz*h,d=Math.hypot(dx,dy,dz); if(d<o[3]&&d>1e-6){ const k=o[3]/d-1; q[0]+=dx*k; q[1]+=dy*k; q[2]+=dz*k; } }
    /* 12-24 三輪車的桿子在裙子前面：布被桿子擋住，中間往後凹，不會穿過去 */
    for(const o of bars){ const x=q[0]-o.a.x,y=q[1]-o.a.y,z=q[2]-o.a.z, s=x*o.d.x+y*o.d.y+z*o.d.z; if(s<-.05||s>o.L+.02) continue; const l=Math.abs(x*o.l.x+y*o.l.y+z*o.l.z); if(l>.085) continue; const f=x*o.f.x+y*o.f.y+z*o.f.z, lim=-o.r+Math.max(0,l-o.r)*1.25, k=o.w*(1-sm(.055,.085,l)); if(f>lim){ const m=(lim-f)*k; q[0]+=o.f.x*m; q[1]+=o.f.y*m; q[2]+=o.f.z*m; } }
    const f=q[0]*gx+q[1]*gy+q[2]*gz-floor; if(f>0){ q[0]-=gx*f; q[1]-=gy*f; q[2]-=gz*f; } }

  /* 坐著時前面的裙襬：搭在兩腿上、停在襪子前面，兩腿中間微微下凹，外側順著腿垂到地上。
     裙襬跟著腿走（不跟上身走），上身前傾時布鬆鬆堆在肚子前，不會往前滑過腳 */
  const V3=(x,y,z)=>new THREE.Vector3(x,y,z), mean=new Float32Array(R);
  for(let r=0;r<R;r++){ let a=0; for(let c=0;c<nc-1;c++) a+=Math.hypot(rest[(r*nc+c)*3],rest[(r*nc+c)*3+2]/.81); mean[r]=a/(nc-1); }
  const stat=[], line=new Float32Array(ROWS+1), line3=new Float32Array((ROWS+1)*3);
  function lap(body,inv,HP,K,A,sit){
    const up=V3(-gx,-gy,-gz), f=V3(0,0,1).applyQuaternion(inv), rt=V3(1,0,0).applyQuaternion(inv), M=HP[0].clone().add(HP[1]).multiplyScalar(.5), yaw=body.rotation.y, down=p=>{ const d=p.x*gx+p.y*gy+p.z*gz-floor; return p.addScaledVector(up,d+.004); };
    const side=HP.map((h,i)=>{ const g=i?-1:1, d=A[i].clone().sub(K[i]).normalize(), top=K[i].clone().addScaledVector(d,HEM), n=up.clone().addScaledVector(d,-up.dot(d)).normalize(), o=d.clone().cross(n).multiplyScalar(Math.sign(d.clone().cross(n).dot(rt))*g||1).normalize();
      return {T:top.clone().addScaledVector(n,.055), I:top.clone().addScaledVector(n,.022).addScaledVector(o,-.052), O:top.clone().addScaledVector(n,.022).addScaledVector(o,.054).addScaledVector(d,-.004), G:down(top.clone().addScaledVector(o,.074).addScaledVector(d,-.050)), S:down(M.clone().addScaledVector(rt,g*.205).addScaledVector(f,-.005))}; });
    const mid=side[0].T.clone().add(side[1].T).multiplyScalar(.5).addScaledVector(up,-.068).addScaledVector(f,-.004);
    const th=[-1.75,-1.30,-.95,-.66,-.40,0,.40,.66,.95,1.30,1.75], [l,e]=side, pt=[e.S,e.G,e.O,e.T,e.I,mid,l.I,l.T,l.O,l.G,l.S], curve=new THREE.CatmullRomCurve3(pt,false,'centripetal'), n1=pt.length-1;
    stat.length=0; caps.length=4; flat(); const k0=sm(.30,1,sit), W=V3(), Hm=V3(), q3=V3(), ot=V3();
    for(let c=0;c<nc-1;c++){ const w0=(top*nc+c)*3; let a=Math.atan2(rest[w0],rest[w0+2])+yaw; a=Math.atan2(Math.sin(a),Math.cos(a)); const w=k0*(1-sm(1.25,1.75,Math.abs(a))); if(w<=0) continue;
      let j=0; while(j<n1-1&&th[j+1]<a) j++; curve.getPoint((j+clamp((a-th[j])/(th[j+1]-th[j]),0,1))/n1,Hm); W.set(P[w0],P[w0+1],P[w0+2]);
      let L=0; for(let r=top+1;r<=H;r++) L+=seg[r*nc+c]; let d=W.distanceTo(Hm); if(d>L*1.10){ Hm.sub(W).multiplyScalar(L*1.10/d).add(W); d=L*1.10; } stat.push([c,a,d/L]);
      ot.copy(f).multiplyScalar(Math.cos(a)).addScaledVector(rt,Math.sin(a)); const puff=Math.min(.030,.32*Math.sqrt(Math.max(0,L-d)*d));
      let acc=0; for(let r=top+1;r<=H;r++){ const i=r*nc+c,b=i*3; acc+=seg[i]; const u=acc/L, pl=(Math.hypot(rest[b],rest[b+2]/.81)-mean[r])*.75, bu=puff*Math.sin(Math.PI*Math.pow(u,.8));
        q3.copy(W).lerp(Hm,u).addScaledVector(ot,bu+pl*.7).addScaledVector(up,bu*.45+pl*.7*u);
        q[0]=q3.x; q[1]=q3.y; q[2]=q3.z; push(); push(); if(w<1){ for(let k=0;k<3;k++) q[k]=P[b+k]+(q[k]-P[b+k])*w; push(); }
        P[b]=q[0]; P[b+1]=q[1]; P[b+2]=q[2]; }
      /* 布平均攤開：不讓紋路有的地方擠、有的地方拉 */
      let cum=0; line[0]=0; for(let r=top;r<=H;r++){ const b=(r*nc+c)*3,g=(r-top)*3; if(r>top){ cum+=Math.hypot(P[b]-line3[g-3],P[b+1]-line3[g-2],P[b+2]-line3[g-1]); line[r-top]=cum; } line3[g]=P[b]; line3[g+1]=P[b+1]; line3[g+2]=P[b+2]; }
      let k=1,ac=0; for(let r=top+1;r<H;r++){ const b=(r*nc+c)*3; ac+=seg[r*nc+c]; const want=ac/L*cum; while(k<H-top&&line[k]<want) k++; const u=clamp((want-line[k-1])/Math.max(1e-9,line[k]-line[k-1]),0,1); for(let j=0;j<3;j++) q[j]=P[b+j]+(line3[k*3-3+j]*(1-u)+line3[k*3+j]*u-P[b+j])*w; push(); P[b]=q[0]; P[b+1]=q[1]; P[b+2]=q[2]; }
      for(let r=top+1;r<=H;r++){ const b=(r*nc+c)*3,g=b-nc*3,m=seg[r*nc+c]*1.05,l=Math.hypot(P[b]-P[g],P[b+1]-P[g+1],P[b+2]-P[g+2]); if(l<=m) continue; for(let j=0;j<3;j++) q[j]=P[g+j]+(P[b+j]-P[g+j])*m/l; push(); P[b]=q[0]; P[b+1]=q[1]; P[b+2]=q[2]; } } }   // 不准比原本的裙長長

  /* 和引擎的 computeVertexNormals 同一套算法，直接讀寫陣列（快 5 倍） */
  function normals(){ N.fill(0); for(let t=0;t<idx.length;t+=3){ const a=idx[t]*3,b=idx[t+1]*3,c=idx[t+2]*3, x=P[c]-P[b],y=P[c+1]-P[b+1],z=P[c+2]-P[b+2],u=P[a]-P[b],v=P[a+1]-P[b+1],w=P[a+2]-P[b+2], nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u; N[a]+=nx;N[a+1]+=ny;N[a+2]+=nz; N[b]+=nx;N[b+1]+=ny;N[b+2]+=nz; N[c]+=nx;N[c+1]+=ny;N[c+2]+=nz; }
    for(let i=0;i<N.length;i+=3){ const l=1/(Math.sqrt(N[i]*N[i]+N[i+1]*N[i+1]+N[i+2]*N[i+2])||1); N[i]*=l; N[i+1]*=l; N[i+2]*=l; } }
  /* sit：0 站、1 坐在地上。body 已經擺好、腿的關節也擺好之後再呼叫。ground＝坐的地方的高度（例如野餐墊） */
  function drape({body,legs,knees,sit=0,t=0,things=[],ground=0,rods=[],belly=0}){ if(globalThis.__vipHide&&dress.geometry===geo) return;   // 12-26 優化：鏡頭看不到她時不用算布
    bars=rods.map(({a,b,r,w=1})=>{ const d=b.clone().sub(a), L=d.length(); d.normalize(); const f=new THREE.Vector3(0,0,1); f.addScaledVector(d,-f.dot(d)).normalize(); return {a,d,L,f,l:d.clone().cross(f),r,w}; });   // 身體座標
    if(dress.geometry!==geo) dress.geometry=geo; dress.userData.skirtNow={P,top,nc,geo};   // skirtNow：vip_share.js 用
    dress.morphTargetInfluences[0]=0; dress.scale.z=1;
    const inv=body.quaternion.clone().invert(), g=new THREE.Vector3(0,-1,0).applyQuaternion(inv); gx=g.x; gy=g.y; gz=g.z;
    floor=body.position.y-ground-.004;   // 世界高度＝body.y －（點・往下）
    caps.length=0; const K=[],HP=[],A=[];
    legs.forEach((l,i)=>{ const h=l.position.clone(), k=new THREE.Vector3(0,-THIGH,0).applyQuaternion(l.quaternion).add(h), a=new THREE.Vector3(0,-SHIN,0).applyQuaternion(l.quaternion.clone().multiply(knees[i].quaternion)).add(k);
      HP.push(h); K.push(k); A.push(a); const pad=body.userData.iceLap||0; cap(h,k,.051+pad); cap(k,a,.054+pad); });
    posts=things.map(({p,r,h})=>{ const v=p.clone().sub(body.position).applyQuaternion(inv); return [v.x,v.y,v.z,r,h]; });   // 旁邊的東西（直立的柱子：中心、半徑、半高）
    /* 兩腿中間的布會被兩邊撐住，只微微下凹 */
    const mh=HP[0].clone().add(HP[1]).multiplyScalar(.5).addScaledVector(g,.010*sit), mk=K[0].clone().add(K[1]).multiplyScalar(.5).addScaledVector(g,.020*sit); if(sit>0) cap(mh,mk,.049*sit); flat();
    /* 由腰往下一圈一圈放：每圈先順著布的方向走，再讓左右鄰居互相牽著、推出腿和地面、保持裙長 */
    const m=nc-1; P.set(rest.subarray(0,top*nc*3),0); for(let c=0;c<m;c++){ const b=(top*nc+c)*3; P[b]=rest[b]; P[b+1]=rest[b+1]; P[b+2]=rest[b+2]; }
    const fit=(b,L)=>{ const a=b-nc*3,p0=P[a],p1=P[a+1],p2=P[a+2],x=q[0]-p0,y=q[1]-p1,z=q[2]-p2,k=L/Math.max(1e-6,Math.sqrt(x*x+y*y+z*z)); q[0]=p0+x*k; q[1]=p1+y*k; q[2]=p2+z*k; };
    for(let r=top+1;r<=H;r++){
      for(let c=0;c<m;c++){ const i=r*nc+c,b=i*3,a=b-nc*3,L=seg[i],w=(top*nc+c)*3,ol=Math.hypot(rest[w],rest[w+2]),ox=rest[w]/ol,oz=rest[w+2]/ol;
        let dx=(rest[b]-rest[a])/L,dy=(rest[b+1]-rest[a+1])/L,dz=(rest[b+2]-rest[a+2])/L;
        dx+=(ox*OUT+gx-dx)*sit; dy+=(gy-dy)*sit; dz+=(oz*OUT+gz-dz)*sit; const k=L/Math.sqrt(dx*dx+dy*dy+dz*dz); q[0]=P[a]+dx*k; q[1]=P[a+1]+dy*k; q[2]=P[a+2]+dz*k;
        push(); fit(b,L); push(); for(let j=0;j<3;j++) D[b+j]=q[j]-rest[b+j]; }
      for(let s=0;s<PASS;s++){
        for(let c=0;c<m;c++){ const b=(r*nc+c)*3,l=(r*nc+(c+m-1)%m)*3,e=(r*nc+(c+1)%m)*3; E[b]=D[b]*.4+(D[l]+D[e])*.3; E[b+1]=D[b+1]*.4+(D[l+1]+D[e+1])*.3; E[b+2]=D[b+2]*.4+(D[l+2]+D[e+2])*.3; }
        for(let c=0;c<m;c++){ const i=r*nc+c,b=i*3; q[0]=rest[b]+E[b]; q[1]=rest[b+1]+E[b+1]; q[2]=rest[b+2]+E[b+2]; fit(b,seg[i]); push(); if(r-top<4) fit(b,seg[i]); D[b]=q[0]-rest[b]; D[b+1]=q[1]-rest[b+1]; D[b+2]=q[2]-rest[b+2]; } }
      for(let c=0;c<m;c++){ const b=(r*nc+c)*3; for(let j=0;j<3;j++) P[b+j]=rest[b+j]+D[b+j]; } }
    /* 布料跟著動作走時慢一點點（約 0.08 秒），不會一下子彈過去；時間跳掉就直接到位 */
    const dt=t-lastT, w=dt>0&&dt<.1?1-Math.exp(-dt*13):1; lastT=t;
    if(w<1) for(let r=top+1;r<=H;r++) for(let c=0;c<m;c++){ const b=(r*nc+c)*3; for(let j=0;j<3;j++) q[j]=last[b+j]+(P[b+j]-last[b+j])*w; for(let k=0;k<3;k++){ fit(b,seg[r*nc+c]); push(); } if(r-top<4) fit(b,seg[r*nc+c]); P[b]=q[0]; P[b+1]=q[1]; P[b+2]=q[2]; }
    last.set(P);
    if(sit>0) lap(body,inv,HP,K,A,sit);
    /* 裙襬底：腿動了就收進裙子裡面當內裡 */
    let move=0; for(let i=(H*nc)*3,j=0;j<m*3;j++) move=Math.max(move,Math.abs(P[i+j]-rest[i+j])); const fold=sm(0,.05,move);
    for(let r=H+1;r<R;r++) for(let c=0;c<m;c++){ const b=(r*nc+c)*3,h=(H*nc+c)*3,u=((H-(r-H))*nc+c)*3; for(let k=0;k<3;k++) P[b+k]=rest[b+k]+(P[u+k]-(k===1?0:.02*P[u+k])-rest[b+k])*fold; }
    for(let r=0;r<R;r++){ const a=r*nc*3,b=a+m*3; P[b]=P[a]; P[b+1]=P[a+1]; P[b+2]=P[a+2]; }
    if(belly>0)for(let i=0;i<n;i++){const b=i*3,y=rest[b+1],z=rest[b+2],r=Math.hypot(rest[b],z);if(y>.29&&y<.48&&z>0&&r>.001)P[b+2]+=.034*belly*Math.sin(Math.PI*(y-.29)/.19)**2*(z/r)**2;}
    normals(); const blend=sm(0,.03,move);
    for(let r=0;r<R;r++){ const a=r*nc*3,b=a+m*3; for(let k=0;k<3;k++) N[a+k]=N[b+k]=N[a+k]+N[b+k]; }
    for(let i=0;i<n;i++){ const b=i*3; let l=Math.sqrt(N[b]*N[b]+N[b+1]*N[b+1]+N[b+2]*N[b+2])||1; if(N[b]*rn[b]+N[b+1]*rn[b+1]+N[b+2]*rn[b+2]<0&&blend<.5) l=-l; const w=i<top*nc?0:i<(top+3)*nc?blend*(Math.floor(i/nc)-top)/3:blend; for(let k=0;k<3;k++) N[b+k]=rn[b+k]+(N[b+k]/l-rn[b+k])*w; }
    pa.needsUpdate=na.needsUpdate=true; }
  function restore(){ if(dress.geometry===geo) dress.geometry=src; dress.scale.z=1; dress.morphTargetInfluences[0]=0; lastT=-9; }
  return {drape,restore,debug:{geo,stat,mesh:dress,P,rest,seg,nc,top,H,caps,get floor(){return [gx,gy,gz,floor]}}}; }
