/* 小狗的臉部表情（12-23 家長：張開嘴的表情、用力的表情）。
   直接用遊戲的 toy-dog.glb，不換模型：下巴的頂點往下移（真的打開），嘴巴裡面貼著臉的曲面，顏色照市長和 Avery 的開心大笑。
   用法：const face=dogFace(headMesh); 每一格 face({open:0~1, tongue:0~1, squeeze:0~1, sleep:0~1})；sleep＝閉眼睡覺（彎彎的眼睛）；want:0~1＝想吃，眼睛睜大、亮點變大；全部 0＝原本的臉，一個頂點都不動。
   幾何會先複製一份，不會改到別的小狗。 */
import * as THREE from 'three';
const LX=[0,.008,.016,.024,.032,.04,.048,.056,.064], LY=[.047,.044,.042,.041,.040,.041,.044,.049,.053];   // 模型原本嘴巴線的高度（頭的座標）
const line=x=>{ const a=Math.min(.0639,Math.abs(x)), i=Math.min(7,Math.floor(a/.008)); return LY[i]+(LY[i+1]-LY[i])*(a-LX[i])/.008; };
const W=.052, D=.052, arch=x=>Math.pow(Math.max(0,1-(x/W)**2),.6);
const ss=THREE.MathUtils.smoothstep;
export function dogFace(head){
  const geo=head.geometry=head.geometry.clone(), pos=geo.attributes.position, col=geo.attributes.color, idx=geo.index, n=pos.count;
  const B=new Float32Array(n*3), jaw=[], eye=[], brow=[], part=new Uint8Array(n);
  for(let i=0;i<n;i++){ const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i), r=col.getX(i), g=col.getY(i), b=col.getZ(i); B.set([x,y,z],i*3);
    const dark=r<.2, white=b>.97, ax=Math.abs(x); part[i]=dark||white?1:0;
    if((dark||white)&&ax>.045&&ax<.12&&y>.115&&y<.195&&z>.165) eye.push(i);
    else if(!dark&&b>.55&&ax>.045&&ax<.1&&y>.198&&y<.24&&z>.155) brow.push(i);
    else if(!dark&&!white&&y<line(x)){ const w=arch(x*.86)*ss(z,.10,.22); if(w>.001) jaw.push([i,w]); } }
  // 臉的正面高度（下巴全開時），拿來把嘴巴貼在曲面上
  const O=B.slice(); for(const [i,w] of jaw){ O[i*3+1]-=D*w; O[i*3+2]-=.010*w; }
  const tris=[]; for(let i=0;i<idx.count;i+=3){ const a=idx.getX(i),b=idx.getX(i+1),c=idx.getX(i+2); if(part[a]||part[b]||part[c]||O[a*3+2]<.09) continue; tris.push([a*3,b*3,c*3]); }
  const front=(x,y,V)=>{ let best=-1; for(const [a,b,c] of tris){ const x0=V[a]-x,y0=V[a+1]-y,x1=V[b]-x,y1=V[b+1]-y,x2=V[c]-x,y2=V[c+1]-y, u=x1*y2-x2*y1, v=x2*y0-x0*y2, w=x0*y1-x1*y0;
      if((u<-1e-9||v<-1e-9||w<-1e-9)&&(u>1e-9||v>1e-9||w>1e-9)) continue; const s=u+v+w; if(Math.abs(s)<1e-12) continue; const z=(u*V[a+2]+v*V[b+2]+w*V[c+2])/s; if(z>best) best=z; } return best; };
  function patch(nx,ny,at,mat){ const open=[], shut=[], I=[]; for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++){ const {x,y,lift}=at(i/nx*2-1,j/ny), z=front(x,y,O), z0=front(x,line(x),B); open.push(x,y,(z<0?.2:z)+lift); shut.push(x,line(x),z0+.002); }
    for(let j=0;j<ny;j++) for(let i=0;i<nx;i++){ const a=j*(nx+1)+i, b=a+nx+1; I.push(a,b,a+1,a+1,b,b+1); }
    const g=new THREE.BufferGeometry(), p=new THREE.Float32BufferAttribute(open.slice(),3); g.setAttribute('position',p); g.setIndex(I); g.computeVertexNormals();
    const m=new THREE.Mesh(g,mat); m.visible=false; m.frustumCulled=false; m.userData.noRay=m.userData.noBake=true; head.add(m);
    return k=>{ m.visible=k>.02; if(!m.visible) return; for(let i=0;i<open.length;i++) p.array[i]=shut[i]+(open[i]-shut[i])*k; p.needsUpdate=true; }; }
  const inside=patch(28,10,(u,v)=>{ const x=u*W; return {x,y:line(x)-v*D*arch(x),lift:.003}; },new THREE.MeshBasicMaterial({color:'#793b2c',side:THREE.DoubleSide}));
  const tongue=patch(16,12,(u,v)=>{ const half=.026*Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(v-.45)/.55),2)))*(.82+.18*ss(v,0,.4)), x=u*half; return {x,y:line(0)-D*(.44+.78*v)+.004*u*u,lift:.006+.010*(1-u*u)*Math.sin(Math.PI*Math.min(1,.15+v*.85))}; },new THREE.MeshStandardMaterial({color:'#e77e68',emissive:'#e77e68',emissiveIntensity:.25,roughness:.8,side:THREE.DoubleSide}));
  // 用力：原本的眼睛收進去，換成 ＞＜
  const ink=new THREE.MeshStandardMaterial({color:'#2b1c16',roughness:.6}), squint=[-1,1].map(s=>{ const pt=(x,y)=>new THREE.Vector3(s*x,y,front(s*x,y,B)+.004), c=new THREE.CurvePath(), a=[], P=[[.108,.178],[.056,.155],[.108,.133]];
    for(let k=0;k<2;k++) for(let i=0;i<=10;i++){ if(k&&!i) continue; const u=i/10; a.push(pt(P[k][0]+(P[k+1][0]-P[k][0])*u,P[k][1]+(P[k+1][1]-P[k][1])*u)); }
    const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a),36,.0062,7,false),ink); for(const e of [a[0],a.at(-1)]){ const q=new THREE.Mesh(new THREE.SphereGeometry(.0062,8,6),ink); q.position.copy(e); m.add(q); } m.visible=false; m.userData.noRay=m.userData.noBake=true; head.add(m); return m; });
  const nap=[-1,1].map(s=>{ const a=[]; for(let i=0;i<=12;i++){ const u=i/6-1, x=.082+.027*u, y=.146+.015*u*u; a.push(new THREE.Vector3(s*x,y,front(s*x,y,B)+.004)); }
    const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(a),24,.0055,7,false),ink); m.visible=false; m.userData.noRay=m.userData.noBake=true; head.add(m); return m; });
  let last='';
  return ({open=0,tongue:tg=0,squeeze=0,sleep=0,want=0}={})=>{ const key=open.toFixed(3)+tg.toFixed(3)+squeeze.toFixed(3)+sleep.toFixed(3)+want.toFixed(3); if(key===last) return; last=key; const A=pos.array;
    for(const [i,w] of jaw){ A[i*3+1]=B[i*3+1]-D*w*open; A[i*3+2]=B[i*3+2]-.010*w*open; }
    const shut=Math.max(squeeze,sleep), shutEye=Math.min(1,shut*2); for(const i of eye){ const s=Math.sign(B[i*3]), lit=part[i]&&col.getZ(i)>.97, g=1+.13*want; let x=B[i*3]*s, y=B[i*3+1]; if(lit){ x=.076+(x-.076)*(1+.30*want); y=.166+(y-.166)*(1+.30*want); }
      A[i*3]=s*(.082+(x-.082)*g); A[i*3+1]=.154+(y-.154)*g*(1-.92*shutEye); A[i*3+2]=B[i*3+2]+(lit?.003*want:0)-(shut>=.5?.07:0); }
    for(const i of brow){ A[i*3]=B[i*3]*(1-.10*squeeze); A[i*3+1]=B[i*3+1]-.007*squeeze+.009*want; }
    pos.needsUpdate=true; inside(open); tongue(Math.min(open,tg)); for(const m of squint) m.visible=squeeze>=.5; for(const m of nap) m.visible=sleep>=.5&&squeeze<.5; };
}
