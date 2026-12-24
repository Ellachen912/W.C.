/* 噴泉許願用的水：水兔子、水木星（家長 12-23 選 C1「透明水滴」，效果不好再改 C4）、水珠、泡泡。 */
import * as THREE from 'three';
const V=(...p)=>new THREE.Vector3(...p), {sin,cos,PI,min,max,sqrt,floor}=Math;
export const STYLE={ C1:{core:'#a9e4f5',deep:'#58bde2',edge:'#f4fdff',a0:.62,a1:.96}, C4:{core:'#8edcf3',deep:'#2f9bcc',edge:'#d9f6ff',a0:.94,a1:.99} };
/* 中間透、邊緣亮，左上角有亮點；晚上暗一點 */
export function waterMat(k='C1',bands=false){ const s=STYLE[k]; const m=new THREE.ShaderMaterial({transparent:true,depthWrite:true,uniforms:{core:{value:new THREE.Color(s.core)},deep:{value:new THREE.Color(s.deep)},edge:{value:new THREE.Color(s.edge)},a:{value:new THREE.Vector2(s.a0,s.a1)},t:{value:0},n:{value:1},fade:{value:1},band:{value:bands?1:0}},
  vertexShader:`varying vec3 vN,vV,vP; uniform float t; void main(){ vP=position; vec3 p=position+normal*.012*sin(position.y*9.+t*4.)*sin(position.x*8.+t*3.1); vec4 P=vec4(p,1.); vec3 N=normal;
    #ifdef USE_INSTANCING
    P=instanceMatrix*vec4(position,1.); N=mat3(instanceMatrix)*normal;
    #endif
    vec4 q=modelViewMatrix*P; vV=-q.xyz; vN=normalize(normalMatrix*N); gl_Position=projectionMatrix*q; }`,
  fragmentShader:`varying vec3 vN,vV,vP; uniform vec3 core,deep,edge; uniform vec2 a; uniform float n,fade,band,t; void main(){ vec3 N=normalize(vN),W=normalize(vV); float f=pow(1.-max(0.,dot(N,W)),2.2); vec3 c=mix(core,deep,smoothstep(.55,-.75,N.y)*.75);
    if(band>.5){ float y=vP.y+.05*sin(vP.x*3.+t*.6); float b=smoothstep(.10,.04,abs(y-.52))+smoothstep(.15,.08,abs(y-.12))+smoothstep(.12,.06,abs(y+.30))+smoothstep(.09,.04,abs(y+.62)); c=mix(c,deep*.72,.75*min(1.,b)); vec2 s=(vP.xy-vec2(-.30,-.32))/vec2(.26,.15); if(vP.z>0.) c=mix(c,deep*.62,.75*smoothstep(1.,.7,length(s))); }
    c=mix(c,edge,f*.92); vec3 H=normalize(normalize(vec3(-.45,.75,.6))+W); float h=pow(max(0.,dot(N,H)),46.); c+=vec3(1.)*h*.95; gl_FragColor=vec4(c*n,(mix(a.x,a.y,f)+h*.4)*fade); 
    #include <colorspace_fragment>
  }`}); return m; }
/* 圓滑接在一起的兔子：先算「離表面多遠」，再把表面撈成網格（surface nets），耳朵、身體接起來沒有縫 */
function rabbitGeo(){ const el=(p,c,r)=>{ const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=sqrt(x*x+y*y+z*z); return (k-1)*min(r[0],r[1],r[2]); }, smin=(a,b,k)=>{ const h=max(0,k-Math.abs(a-b))/k; return min(a,b)-h*h*k*.25; };
  const f=(x,y,z)=>{ const X=Math.abs(x), p=[X,y,z]; let d=el([x,y,z],[0,.30,-.02],[.25,.27,.25]); d=smin(d,el([x,y,z],[0,.66,.06],[.225,.200,.205]),.07); const ey=y-.98, ex=X-.105-.10*(y-.80), ez=z+.01+.12*(y-.80); d=smin(d,(sqrt((ex/.062)**2+(ey/.235)**2+(ez/.045)**2)-1)*.045,.05); d=smin(d,el(p,[.135,.07,.12],[.085,.065,.150]),.05); d=smin(d,el(p,[.130,.37,.19],[.050,.082,.052]),.045); d=smin(d,el([x,y,z],[0,.20,-.27],[.080,.080,.080]),.03); return d; };
  return netGeo(f,[-.36,-.03,-.40],.026,[28,49,32]); }
/* 圓滑接在一起的海豚（12-24 家長：木星改成另一種動物）：身體彎彎的，像正在跳出水面；鼻子朝 +z */
function dolphinGeo(){ const el=(p,c,r)=>{ const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2]; return (sqrt(x*x+y*y+z*z)-1)*min(r[0],r[1],r[2]); }, smin=(a,b,k)=>{ const h=max(0,k-Math.abs(a-b))/k; return min(a,b)-h*h*k*.25; };
  const f=(x,y0,z)=>{ const y=y0+.42*z*z, p=[Math.abs(x),y,z], q=[x,y,z]; let d=el(q,[0,0,.04],[.185,.200,.40]); d=smin(d,el(q,[0,.03,.30],[.150,.150,.165]),.10); d=smin(d,el(q,[0,-.045,.50],[.062,.048,.130]),.07); d=smin(d,el(q,[0,.035,-.42],[.070,.082,.25]),.14); d=smin(d,el([p[0],y,z-.35*(p[0]-.02)*-1],[.125,.055,-.66],[.140,.030,.080]),.05); d=smin(d,el([x,y,z+.55*(y-.17)],[0,.235,-.02],[.030,.125,.095]),.05); d=smin(d,el([p[0],y+.35*(p[0]-.17),z+.45*(p[0]-.17)],[.235,-.085,.17],[.125,.028,.068]),.05); return d; };
  return netGeo(f,[-.42,-.62,-.86],.030,[28,36,54]); }
function netGeo(f,lo,h,n){ const id=(i,j,k)=>i+(n[0]+1)*(j+(n[1]+1)*k), F=new Float32Array((n[0]+1)*(n[1]+1)*(n[2]+1)); for(let k=0;k<=n[2];k++)for(let j=0;j<=n[1];j++)for(let i=0;i<=n[0];i++) F[id(i,j,k)]=f(lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);
  const vid=new Int32Array(n[0]*n[1]*n[2]).fill(-1), cid=(i,j,k)=>i+n[0]*(j+n[1]*k), P=[], I=[], C=[]; for(let q=0;q<8;q++) C.push([q&1,q>>1&1,q>>2&1]); const ED=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<n[2];k++)for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++){ const v=C.map(c=>F[id(i+c[0],j+c[1],k+c[2])]); let s=0; for(const x of v) if(x<0) s++; if(s===0||s===8) continue; let a=[0,0,0],m=0; for(const [e,g] of ED) if((v[e]<0)!==(v[g]<0)){ const u=v[e]/(v[e]-v[g]); for(let q=0;q<3;q++) a[q]+=C[e][q]+(C[g][q]-C[e][q])*u; m++; } vid[cid(i,j,k)]=P.length/3; P.push(lo[0]+(i+a[0]/m)*h,lo[1]+(j+a[1]/m)*h,lo[2]+(k+a[2]/m)*h); }
  const quad=(a,b,c,d,flip)=>{ if(min(a,b,c,d)<0) return; flip?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d); };
  for(let k=1;k<n[2];k++)for(let j=1;j<n[1];j++)for(let i=1;i<n[0];i++){ const o=F[id(i,j,k)]<0; if(o!==(F[id(i+1,j,k)]<0)) quad(vid[cid(i,j-1,k-1)],vid[cid(i,j,k-1)],vid[cid(i,j,k)],vid[cid(i,j-1,k)],!o); if(o!==(F[id(i,j+1,k)]<0)) quad(vid[cid(i-1,j,k-1)],vid[cid(i-1,j,k)],vid[cid(i,j,k)],vid[cid(i,j,k-1)],!o); if(o!==(F[id(i,j,k+1)]<0)) quad(vid[cid(i-1,j-1,k)],vid[cid(i,j-1,k)],vid[cid(i,j,k)],vid[cid(i-1,j,k)],!o); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I);
  const N=new Float32Array(P.length), e=.012; for(let q=0;q<P.length;q+=3){ const [x,y,z]=[P[q],P[q+1],P[q+2]], v=V(f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)).normalize(); N.set([v.x,v.y,v.z],q); } g.setAttribute('normal',new THREE.BufferAttribute(N,3)); return g; }
const own=g=>{ g.traverse(o=>{ o.userData.keep=1; o.userData.noMerge=1; o.userData.noRay=true; o.castShadow=false; }); return g; };
export function waterRabbit(k){ const g=new THREE.Group(), m=waterMat(k), b=new THREE.Mesh(rabbitGeo(),m); b.renderOrder=6; g.add(b); const dark=new THREE.MeshStandardMaterial({color:'#2a6d93',roughness:.25}); const s=new THREE.SphereGeometry(1,16,12); for(const [x,y,z,a,c] of [[-.085,.69,.245,.026,.034],[.085,.69,.245,.026,.034],[0,.628,.262,.022,.016]]){ const o=new THREE.Mesh(s,dark); o.scale.set(a,c,.016); o.position.set(x,y,z); o.renderOrder=7; g.add(o); } g.mat=m; return own(g); }
export function waterDolphin(k){ const g=new THREE.Group(), m=waterMat(k), b=new THREE.Mesh(dolphinGeo(),m); b.renderOrder=6; g.add(b); const dark=new THREE.MeshStandardMaterial({color:'#2a6d93',roughness:.25}), e=new THREE.SphereGeometry(1,16,12); for(const x of [-1,1]){ const o=new THREE.Mesh(e,dark); o.scale.set(.014,.030,.026); o.position.set(x*.140,.000,.345); o.renderOrder=7; g.add(o); } g.mat=m; return own(g); }
export function waterJupiter(k){ const g=new THREE.Group(), m=waterMat(k,true), b=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),m); b.renderOrder=6; g.add(b); g.mat=m; g.ball=b; return own(g); }
/* 一堆小水珠：set(第幾顆, 位置, 大小) */
export function drops(n,k){ const im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),waterMat(k),n), m4=new THREE.Matrix4(), q=new THREE.Quaternion(); im.frustumCulled=false; im.renderOrder=5; own(im); im.set=(i,p,s)=>{ m4.compose(p,q,V(1,1,1).multiplyScalar(max(1e-5,s))); im.setMatrixAt(i,m4); }; im.done=()=>{ im.instanceMatrix.needsUpdate=true; }; return im; }
export function ripple(){ const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,40),new THREE.MeshBasicMaterial({color:'#f2fcff',transparent:true,opacity:0,depthWrite:false})); m.rotation.x=-PI/2; m.renderOrder=5; return own(m); }
