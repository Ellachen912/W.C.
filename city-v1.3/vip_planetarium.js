/* 01-02 階段15-6 天文館夜宿（家長同意的分鏡、室內平面圖）：
   門口看著天色縮時變黑 → 門打開、小跑步進館，圓頂和正面打開 → 水星蹲著看 → 地球邊走邊聊 → 木星降下來→ 兩人一起推，盪出去又盪回來 → 土星學光環轉圈，市長撞到天王星
   → 搖晃等小朋友點摺好的睡袋 → 市長抱睡袋、Avery 提露營燈 → 鋪好、點燈、坐進睡袋 →（點露營燈）手影：兔子、大鳥、兔子騎大鳥 → 打哈欠、躺下
   → 躺著聊天 → 數八大行星 → 一起睡著、鏡頭帶過行星 → 圓頂關上、天亮、走出來。
   舞台座標：原點＝星象館（右格大圓頂）的中心，+z 是正門。只有天文台 Lv2 起。模型在 s2_astro.js 的 planetarium()，這裡在演出時把它切成前後兩半來開合，演完還原。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { makeHint, hintAt } from './vip_cart.js?v=astro0102y';
import { visitDoorFor, approachVisitDoor } from './visit-doors.js?v=fd5';
import { actGo, xmasShow } from './vip_xmas_acts.js?v=astro0102y';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min,hypot,abs,sqrt,exp}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), KS=['m','a'], D2=PI/180;
export const ASTRO_AT=[4.29,-.9];          // 星象館中心在天文台圖紙上的位置（CB-.15,-.9）
const R=1.75, RI=1.70, FLOOR=.245, WALK=.25, JOG=.42, LIFT=1.80;

/* ---------- 平面圖（家長 01-02 確認）：[名字, x, z, 離地多高（球底）, 半徑, 顏色] ---------- */
const PLAN=[['水星',-1.10,.55,.46,.08,'#bdb7bb'],['金星',-1.15,-.70,1.15,.15,'#ffd278'],['地球',-.75,-.30,.55,.17,'#479dfb'],['火星',-.35,-1.25,1.25,.12,'#f77746'],
  ['木星',.20,-.80,.95,.36,'#ffcb91'],['土星',.95,-.05,.78,.22,'#ffe29b'],['天王星',1.28,.70,.36,.18,'#7ae6e8'],['海王星',1.05,-.90,1.28,.18,'#4266ff']];
const P0=Object.fromEntries(PLAN.map(([n,x,z,h,r])=>[n,{x,y:h+r,z,r}]));
const ROLL={m:[-1.385,-.125],a:[-1.385,.185]}, RACK=.070, LAMP0=[-1.28,-.44], LAMP1=[.02,.40], BX={m:-.19,a:.19}, HIPZ=-.02, HEADZ=-.42, FOOTZ=.30, JY=.40, HG={m:[-.395,-.91],a:[-.315,-.50]};   // JY：木星降下來時球心離地多高；HG：兩人推木星站的地方（都在左邊）
const ORDER=['水星','金星','地球','火星','木星','土星','天王星','海王星'], JTOP=1.08+.82*sqrt(RI*RI-.68), JLEN=JTOP-FLOOR-JY;   // JLEN：木星降下來以後，線到球心多長

/* ---------- 貼圖 ---------- */
const canvas=(w,h,f)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; };
const seeded=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* 行星、絨布牆、地毯的貼圖（01-02 家長：行星要精緻、牆面要有質感會吸光、只散布一些星星）：tools/astro/make_textures.py 產生 */
const PIC={}, pic=n=>PIC[n]??=(()=>{ const t=new THREE.TextureLoader().load('./models/astro/'+n+'?v=4'); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t; })();
/* 圓頂上的星星：[左右 0～1, 上下 0～1]；前 7 顆最亮（make_textures.py 印出來的） */
const DOME_STARS=[[0.919,0.434],[0.754,0.172],[0.087,0.51],[0.326,0.381],[0.24,0.384],[0.401,0.472],[0.837,0.406],[0.296,0.246],[0.706,0.32],[0.452,0.191],[0.049,0.252],[0.064,0.325],[0.364,0.179],[0.547,0.331],[0.036,0.528],[0.273,0.188],[0.644,0.156],[0.353,0.301],[0.446,0.608],[0.729,0.262],[0.895,0.507],[0.129,0.32],[0.94,0.291],[0.71,0.126],[0.589,0.27],[0.145,0.234],[0.999,0.266],[0.639,0.273],[0.542,0.158],[0.817,0.215],[0.515,0.374],[0.277,0.57],[0.786,0.35],[0.012,0.131],[0.826,0.31],[0.894,0.205],[0.1,0.398],[0.745,0.412],[0.909,0.588],[0.562,0.563],[0.312,0.501],[0.214,0.25],[0.014,0.417],[0.867,0.322],[0.16,0.129],[0.477,0.464],[0.392,0.287],[0.921,0.114],[0.235,0.141],[0.498,0.258],[0.065,0.177],[0.97,0.345],[0.643,0.574],[0.995,0.489],[0.653,0.402],[0.407,0.179],[0.537,0.499],[0.56,0.393],[0.879,0.385],[0.464,0.542],[0.105,0.601],[0.173,0.59],[0.825,0.518],[0.106,0.246],[0.174,0.371],[0.357,0.487],[0.683,0.234],[0.216,0.317],[0.143,0.504],[0.896,0.272],[0.117,0.142],[0.463,0.279],[0.772,0.474],[0.604,0.607]];
function domeStars(){ const P=[],A=[]; DOME_STARS.forEach(([u,v],i)=>{ const e=max(0,min(1,(1-v-.335)/.665))*PI/2, a=(.5-u)*PI, r=(RI-.02)*cos(e); P.push(sin(a)*r,1.08+.82*(RI-.02)*sin(e),-cos(a)*r); A.push(i<7?1:i<26?.72:.48); }); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('s',new THREE.Float32BufferAttribute(A,1)); const U={D:{value:800},b:{value:1}}, o=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:'attribute float s; uniform float D; varying float vS; void main(){ vS=s; vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=max(1.6,D*.050*s/max(.1,-m.z)); gl_Position=projectionMatrix*m; }',fragmentShader:'uniform float b; varying float vS; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(1.,.95,.84,b*(.35+.6*vS)*(exp(-r*r*9.)+.10*max(0.,1.-r)));\n#include <colorspace_fragment>\n}'})); o.frustumCulled=false; return {o,U}; }
const quilt=(c,d)=>canvas(256,256,(g,w,h)=>{ g.fillStyle=c; g.fillRect(0,0,w,h); for(let y=0;y<h;y+=64){ const q=g.createLinearGradient(0,y,0,y+64); q.addColorStop(0,'rgba(20,16,30,.34)'); q.addColorStop(.22,'rgba(255,255,255,.10)'); q.addColorStop(.5,'rgba(255,255,255,.14)'); q.addColorStop(1,'rgba(20,16,30,.30)'); g.fillStyle=q; g.fillRect(0,y,w,64); } g.fillStyle=d; const r=seeded(9); for(let n=0;n<12;n++){ const x=30+(n%3)*82+((n/3|0)%2)*38, y=32+(n/3|0)*64, R0=6.5; g.beginPath(); for(let i=0;i<10;i++){ const a=i*PI/5-PI/2, q=i%2?R0*.45:R0; g.lineTo(x+q*cos(a),y+q*sin(a)); } g.fill(); } const im=g.getImageData(0,0,w,h); for(let i=0;i<im.data.length;i+=4){ const k=1+(r()-.5)*.07; for(let j=0;j<3;j++) im.data[i+j]*=k; } g.putImageData(im,0,0); });
const glowTex=()=>canvas(128,128,g=>{ const q=g.createRadialGradient(64,64,2,64,64,64); q.addColorStop(0,'rgba(255,226,150,1)'); q.addColorStop(.35,'rgba(255,200,110,.45)'); q.addColorStop(1,'rgba(255,180,90,0)'); g.fillStyle=q; g.fillRect(0,0,128,128); });
const mk=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
const put=(p,geo,m,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(geo,m.isMaterial?m:mk(m)); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; p.add(o); return o; };

/* 外面的夜色：整個畫面蓋一層深藍，用模板緩衝避開室內（1）和兩個人（2） */
const tag=(o,n)=>{ for(const m of [].concat(o.material||[])){ if(n&&(m.transparent||o.isSprite||o.isPoints)) continue; m.stencilWrite=n>0; m.stencilRef=n; m.stencilFunc=THREE.AlwaysStencilFunc; m.stencilZPass=n?THREE.ReplaceStencilOp:THREE.KeepStencilOp; } }, mark=(g,n)=>g.traverse(o=>tag(o,n)), shellMark=(g,on)=>g.traverse(o=>{ for(const m of [].concat(o.material||[])) if(!m.transparent){ m.stencilWrite=on; m.stencilRef=0; m.stencilFunc=THREE.AlwaysStencilFunc; m.stencilZPass=on?THREE.ReplaceStencilOp:THREE.KeepStencilOp; } });   // 外殼擋在室內前面時，那一塊也要算館外
function nightVeil(){ const g=new THREE.Group(), mk_=ref=>{ const m=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{k:{value:0}},vertexShader:'void main(){ gl_Position=vec4(position.xy,0.,1.); }',fragmentShader:'uniform float k; void main(){ gl_FragColor=vec4(.0035,.0075,.035,k);\n#include <colorspace_fragment>\n}',stencilWrite:true,stencilRef:ref,stencilFunc:THREE.EqualStencilFunc}), o=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m); o.frustumCulled=false; o.renderOrder=950; o.raycast=()=>{}; o.userData.veil=o.userData.keep=o.userData.noMerge=1; g.add(o); return {set opacity(v){ m.uniforms.k.value=v; o.visible=v>.003; }}; }; return {g,A:mk_(0),B:mk_(2)}; }

/* ---------- 把星象館切開：照每一片三角形在哪裡分組 ---------- */
function carve(root,space,pick){ const parts={}, inv=new THREE.Matrix4().copy(space.matrixWorld).invert(), M=new THREE.Matrix4(), I=new THREE.Matrix4(), v=[V(),V(),V()], c=V(), n=V(), e=V();
  root.traverse(o=>{ if(!o.isMesh||!o.visible||!o.geometry?.attributes.position||o.material?.colorWrite===false) return; for(let p=o;p&&p!==root;p=p.parent) if(p!==root&&p.userData.__skipCarve) return;
    const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry, A=geo.attributes, N=o.isInstancedMesh?o.count:1, bins={};
    for(let k=0;k<N;k++){ M.copy(o.matrixWorld).premultiply(inv); if(o.isInstancedMesh){ o.getMatrixAt(k,I); M.multiply(I); } const NM=new THREE.Matrix3().getNormalMatrix(M);
      for(let i=0;i<A.position.count;i+=3){ for(let j=0;j<3;j++) v[j].fromBufferAttribute(A.position,i+j).applyMatrix4(M); c.copy(v[0]).add(v[1]).add(v[2]).divideScalar(3); n.copy(v[1]).sub(v[0]).cross(e.copy(v[2]).sub(v[0])).normalize(); const key=pick(c,n); if(!key) continue;
        const b=bins[key]??={p:[],n:[],u:[],c:[]}; for(let j=0;j<3;j++){ b.p.push(v[j].x,v[j].y,v[j].z); if(A.normal){ e.fromBufferAttribute(A.normal,i+j).applyMatrix3(NM).normalize(); b.n.push(e.x,e.y,e.z); } if(A.uv) b.u.push(A.uv.getX(i+j),A.uv.getY(i+j)); if(A.color) b.c.push(A.color.getX(i+j),A.color.getY(i+j),A.color.getZ(i+j)); } } }
    for(const key in bins){ const b=bins[key], q=new THREE.BufferGeometry(); q.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3)); if(b.n.length) q.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3)); else q.computeVertexNormals(); if(b.u.length) q.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2)); if(b.c.length) q.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));
      const m=new THREE.Mesh(q,o.material); m.receiveShadow=true; (parts[key]??=new THREE.Group()).add(m); } });
  return parts; }

/* ---------- 道具 ---------- */
/* 鼓鼓的圓角方塊（棉被、枕頭用） */
const puff=(w,h,d,e=.34,ey=.62)=>{ const g=new THREE.SphereGeometry(1,26,16), p=g.attributes.position, f=(v,k)=>Math.sign(v)*abs(v)**k; for(let i=0;i<p.count;i++) p.setXYZ(i,f(p.getX(i),e)*w/2,f(p.getY(i),ey)*h/2,f(p.getZ(i),e)*d/2); g.computeVertexNormals(); return g; };
/* 摺好的睡袋：三層棉被疊整齊、綁一條緞帶、上面放枕頭；底在 -.04 */
function fold(tex,c){ const g=new THREE.Group(), m=mk('#ffffff',{map:tex,roughness:1}), lin=mk('#efe4d2',{roughness:1}); [[.270,.0],[.266,.0015],[.262,-.001]].forEach(([w,x],i)=>{ put(g,puff(w,.027,.196),m,x,-.0265+i*.0245,0); if(i<2) put(g,puff(w-.014,.006,.184),lin,x,-.0145+i*.0245,0); });
  put(g,puff(.020,.082,.203,.25,.3),mk(c,{roughness:.9}),.068,-.001,0); const bow=mk(c,{roughness:.9}); for(const s of [-1,1]){ const b=put(g,puff(.016,.012,.034,.7,.8),bow,.068,.041,s*.019); b.rotation.x=s*.35; } put(g,new THREE.SphereGeometry(.0075,12,8),bow,.068,.043,0);
  const pl=g.userData.pillow=put(g,puff(.168,.040,.112,.45,.8),mk('#f3ebdc',{roughness:1}),-.030,.053,0); pl.rotation.y=.06; return g; }
/* 放睡袋的小木架 */
function rack(){ const g=new THREE.Group(), w=mk('#7a5a42',{roughness:.95}), w2=mk('#62472f',{roughness:.95}); for(const x of [-.088,0,.088]) put(g,puff(.078,.018,.66,.16,.5),w,x,.061,0); for(const z of [-.27,.27]){ put(g,puff(.25,.020,.030,.2,.4),w2,0,.044,z); for(const x of [-.095,.095]) put(g,new THREE.CylinderGeometry(.011,.009,.046,12),w2,x,.022,z); } return g; }
/* 被子：腰那一邊打開、腳那一邊收圓；原點在腳底，往 -z 長 */
function coverGeo(W=.155,H=.135){ const P=[],U=[],I=[],n=18,m=16; for(let i=0;i<=n;i++){ const u=i/n, k=u<.30?sqrt(max(0,1-((.30-u)/.30)**2)):1, z=-u; for(let j=0;j<=m;j++){ const a=PI*j/m; P.push(cos(a)*W*(.25+.75*k)*(k>0?1:0),max(.002,sin(a)**.8*H*k),z); U.push(j/m,u*1.2); } } for(let i=0;i<n;i++) for(let j=0;j<m;j++){ const a=i*(m+1)+j; I.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1); } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2)); g.setIndex(I); g.computeVertexNormals(); return g; }
function bed(tex,c){ const g=new THREE.Group(), L=FOOTZ-HEADZ; const sheet=new THREE.Group(); sheet.position.z=HEADZ; g.add(sheet); const pad=put(sheet,new THREE.BoxGeometry(.30,.022,1),mk('#ffffff',{map:tex}),0,.011,.5); const inn=put(sheet,new THREE.BoxGeometry(.25,.004,.97),mk('#e9dfcd',{roughness:1}),0,.024,.5); sheet.scale.z=.001;
  const pil=put(g,puff(.215,.050,.125,.45,.8),mk('#f3ebdc',{roughness:1}),0,.040,HEADZ+.085);
  const cov=new THREE.Group(); cov.position.set(0,.018,FOOTZ); g.add(cov); const body=put(cov,coverGeo(),mk('#ffffff',{map:tex,side:THREE.DoubleSide})); const cuff=put(cov,new THREE.TorusGeometry(1,.075,10,28,PI),mk('#efe4d2',{roughness:1})); cuff.scale.set(.155,.135,.155); cov.visible=false; return {g,sheet,pil,cov,body,cuff,L,pad,inn}; }
function lantern(){ const g=new THREE.Group(); put(g,new THREE.CylinderGeometry(.034,.038,.016,18),'#4f7a6d',0,.008,0); const glass=new THREE.MeshStandardMaterial({color:'#fff1c4',emissive:'#ffc55e',emissiveIntensity:0,roughness:.35}); put(g,new THREE.CylinderGeometry(.027,.030,.050,18),glass,0,.041,0); put(g,new THREE.CylinderGeometry(.018,.034,.018,18),'#4f7a6d',0,.075,0); for(let i=0;i<4;i++){ const a=i*PI/2+PI/4; put(g,new THREE.CylinderGeometry(.0022,.0022,.05,5),'#4f7a6d',cos(a)*.031,.041,sin(a)*.031); } put(g,new THREE.TorusGeometry(.026,.0032,6,20,PI),'#d9b45a',0,.080,0);
  const t=glowTex(), halo=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,opacity:0,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending})); halo.scale.setScalar(.34); halo.position.y=.05; halo.material.color.set('#ffb869'); g.add(halo); const pool=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.5),new THREE.MeshBasicMaterial({map:t,color:'#ff9d3c',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending})); pool.rotation.x=-PI/2; pool.position.y=.006; pool.renderOrder=2; g.add(pool); return {g,glass,halo,pool}; }
/* 行星的材質：像展館聚光燈從左上前方照，亮面到暗面柔柔過渡，邊緣收暗，有大氣的加一圈淡淡的光。不反光，也不受天色影響 */
const SPOT_L={value:V(-.5,.72,.62).normalize()};
function orb(map,{air='#000000',k=0,amb=.20,clear=false}={}){ return new THREE.ShaderMaterial({transparent:clear,depthWrite:!clear,uniforms:{map:{value:map},L:SPOT_L,air:{value:new THREE.Color(air)},k:{value:k},amb:{value:amb},b:{value:1}},
  vertexShader:'varying vec2 vU; varying vec3 vN,vP; void main(){ vU=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
  fragmentShader:'uniform sampler2D map; uniform vec3 L,air; uniform float k,amb,b; varying vec2 vU; varying vec3 vN,vP; void main(){ vec3 n=normalize(vN), v=normalize(cameraPosition-vP); vec4 c=texture2D(map,vU); float d=smoothstep(-.38,.95,dot(n,L)), f=1.-max(dot(n,v),0.); vec3 o=c.rgb*(amb+.80*d*vec3(1.,.965,.91))*(1.-.42*f*f*f); o+=air*k*pow(f,2.6)*(.18+.82*d); gl_FragColor=vec4(o*b,c.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}); }
const ringMat=(map,r)=>new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,uniforms:{map:{value:map},L:SPOT_L,r:{value:r},glow:{value:0},b:{value:1}},
  vertexShader:'varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz-(modelMatrix*vec4(0.,0.,0.,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
  fragmentShader:'uniform sampler2D map; uniform vec3 L; uniform float r,glow,b; varying vec2 vU; varying vec3 vP; void main(){ vec4 c=texture2D(map,vU); float q=dot(vP,L), s=length(vP-L*q), sh=q<0.?smoothstep(r*.90,r*1.06,s):1.; gl_FragColor=vec4(c.rgb*b*mix(.22,.90+glow,sh),c.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
const MAKE={'水星':['mercury',.03],'金星':['venus',.05,'#ffdf9c',.34],'地球':['earth',.41,'#7fbcff',.62],'火星':['mars',.44,'#ffb184',.22],'木星':['jupiter',.055,'#ffe2b8',.14],'土星':['saturn',.44,'#ffe9b8',.14],'天王星':['uranus',1.35,'#c9fbff',.34],'海王星':['neptune',.49,'#86aaff',.50]};
function planet([n,x,z,h,r]){ const g=new THREE.Group(), [file,tilt,air,k]=MAKE[n], ax=new THREE.Group(), ball=(q,m,p=ax)=>{ const o=put(p,new THREE.SphereGeometry(q,q>.1?64:28,q>.1?44:18),m); o.castShadow=o.receiveShadow=false; return o; }; ax.rotation.set(n==='土星'?.10:0,0,-tilt); g.add(ax);
  const b=ball(r,orb(pic(file+'.jpg'),{air,k})), o={n,g,b,ax,moons:[]};
  if(n==='地球'){ o.cloud=ball(r*1.018,orb(pic('earth-clouds.webp'),{amb:.24,clear:true})); o.cloud.renderOrder=1; }
  if(n==='土星'){ const G=new THREE.RingGeometry(r*1.24,r*2.02,128,1), P=G.attributes.position, U=G.attributes.uv; for(let i=0;i<P.count;i++) U.setXY(i,(hypot(P.getX(i),P.getY(i))/r-1.24)/.78,.5); const q=o.ring=new THREE.Mesh(G,ringMat(pic('saturn-ring.webp'),r)); q.rotation.x=-PI/2+.16; q.renderOrder=1; ax.add(q); }
  /* 地球的月亮、木星的四顆大衛星：小小的繞著走，也讓木星看起來更大 */
  for(const [R1,d,s,a] of n==='地球'?[[.040,.255,.20,2.2]]:[]){ const m=ball(R1,orb(pic('mercury.jpg'),{amb:.24}),g); o.moons.push([m,d,s,a]); }
  /* 掛鉤 */
  const br=mk('#b0905a',{roughness:.75,metalness:.25}), cp=put(g,new THREE.CylinderGeometry(r*.10,r*.17,r*.07,20),br,0,r*1.005,0), hk=put(g,new THREE.TorusGeometry(max(.008,r*.06),max(.0018,r*.014),8,18),br,0,r*1.09,0); cp.castShadow=hk.castShadow=false; return o; }

/* 手影：露營燈把後面的牆照出一塊暖光，兔子和大鳥是擋住光的影子（角色沒有手指，形狀由影子表現）。畫布橫向＝±60 度、直向＝離地 -.08～1.49 */
function shadows(){ const W=768,H=384,c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'), t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.generateMipmaps=false; t.minFilter=THREE.LinearFilter; t.wrapS=THREE.RepeatWrapping; t.repeat.x=-1;
  const m=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,1.57,48,1,true,PI*2/3,PI*2/3),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})); m.position.y=FLOOR+.705; m.renderOrder=1;
  const X=a=>W/2+a/60*W/2, Y=y=>H-(y+.08)/1.57*H, el=(x,y,a,b,r=0)=>{ g.beginPath(); g.ellipse(x,y,a,b,r,0,7); g.fill(); };
  /* o：{glow, hare:{a,y,up,ear,k,dir}, bird:{a,y,flap,k}} */
  const draw=o=>{ g.globalCompositeOperation='source-over'; g.globalAlpha=1; g.shadowBlur=0; g.fillStyle='#000'; g.fillRect(0,0,W,H); const q=g.createRadialGradient(W/2,Y(.52),10,W/2,Y(.52),W*.50), v=o.glow; q.addColorStop(0,`rgba(214,142,72,${.62*v})`); q.addColorStop(.45,`rgba(186,112,52,${.42*v})`); q.addColorStop(1,'rgba(120,64,28,0)'); g.fillStyle=q; g.fillRect(0,0,W,H);
    g.fillStyle='#000'; g.shadowColor='#000'; g.shadowBlur=7;
    const h=o.hare; if(h.k>.01){ g.save(); g.globalAlpha=h.k; g.translate(X(h.a),Y(h.y)); g.scale(h.dir*1.12*(h.s||1),1.12*(h.s||1)); g.rotate(-h.up*.28); el(0,-26,36,25); el(-22,-22,22,23); el(-45,-30,9,9); el(33,-50,20,17,.15); el(47,-46,9,8); el(21,-5,15,7); el(-24,-3,22,7); g.save(); g.translate(26,-60); for(const [d,l] of [[-.42,0],[-.10,.10]]){ g.save(); g.rotate(d-h.ear*(1+l*3)); el(0,-26,8,30); g.restore(); } g.restore(); g.restore(); }
    const b=o.bird; if(b.k>.01){ g.save(); g.globalAlpha=b.k; g.translate(X(b.a),Y(b.y)); g.scale(-1.25*(b.dir||1),1.25); el(0,0,34,13,-.06); el(-36,-7,14,11); g.beginPath(); g.moveTo(-47,-11); g.lineTo(-64,-4); g.lineTo(-46,0); g.fill(); g.beginPath(); g.moveTo(24,-6); g.lineTo(66,-14); g.lineTo(60,2); g.lineTo(68,12); g.lineTo(24,8); g.fill(); const f=b.flap; for(const [dx,w] of [[-4,1],[9,.82]]){ g.beginPath(); g.moveTo(dx-15,0); g.quadraticCurveTo(dx-22,-f*52*w,dx+4,-f*92*w); g.lineTo(dx+15,-f*78*w); g.lineTo(dx+22,-f*82*w); g.lineTo(dx+28,-f*60*w); g.lineTo(dx+36,-f*58*w); g.quadraticCurveTo(dx+30,-f*26*w,dx+20,2); g.fill(); } g.restore(); }
    t.needsUpdate=true; };
  return {m,draw}; }
/* 數行星：外圍的光圈＋跳出來的大數字 */
const ringTex=()=>canvas(256,256,g=>{ const q=g.createRadialGradient(128,128,50,128,128,126); q.addColorStop(0,'rgba(255,214,120,0)'); q.addColorStop(.36,'rgba(255,214,120,.28)'); q.addColorStop(.50,'rgba(255,240,190,1)'); q.addColorStop(.60,'rgba(255,206,110,.50)'); q.addColorStop(1,'rgba(255,190,90,0)'); g.fillStyle=q; g.fillRect(0,0,256,256); });
const sprite=(map,o={})=>{ const m=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,opacity:0,depthWrite:false,depthTest:false,toneMapped:false,...o})); m.visible=false; return m; };
/* 數行星（01-02 家長）：流星從手邊飛出去，飛到哪顆哪顆就從裡面亮起來，碰到就消失，再飛往下一顆 */
const softTex=()=>canvas(128,128,g=>{ const q=g.createRadialGradient(64,64,2,64,64,64); q.addColorStop(0,'rgba(255,255,255,1)'); q.addColorStop(.25,'rgba(255,255,255,.55)'); q.addColorStop(.6,'rgba(255,255,255,.14)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=q; g.fillRect(0,0,128,128); });
function trail(){ const g=new THREE.Group(), N=ORDER.length, U={p:{value:0},a:{value:0},s:{value:-1},e:{value:0}}, pos=n=>V(P0[n].x,FLOOR+P0[n].y,P0[n].z), L=[V(BX.a-.08,FLOOR+.34,-.20),...ORDER.map(pos)], curves=[];
  for(let i=0;i<N;i++){ const a=L[i], b=L[i+1], d=b.clone().sub(a), m=a.clone().add(b).multiplyScalar(.5), side=V(-d.z,0,d.x).normalize().multiplyScalar(.10*(i%2?-1:1)*min(1.4,d.length())); m.y+=.10+.14*d.length(); m.add(side); curves.push(new THREE.QuadraticBezierCurve3(a,m,b)); }
  const mat=(soft)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:U,vertexShader:'attribute float q; varying float vQ; varying vec3 vN,vP; void main(){ vQ=q; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader:`uniform float p,a,s; varying float vQ; varying vec3 vN,vP; void main(){ float d=p-vQ; if(d<0.||vQ<s) discard; float w=(vQ-s)/max(.001,p-s), k=${soft?'.60':'1.35'}*w*w; ${soft?'k*=pow(max(dot(normalize(vN),normalize(cameraPosition-vP)),0.),2.5);':''} gl_FragColor=vec4(mix(vec3(1.,.84,.55),vec3(1.,.97,.88),exp(-d*5.)),k*a);\n#include <colorspace_fragment>\n}`});
  const M=[mat(0),mat(1)]; curves.forEach((c,i)=>{ for(const j of [0,1]){ const t=new THREE.TubeGeometry(c,48,j?.020:.0042,j?10:6,false), u=t.attributes.uv, q=new Float32Array(u.count); for(let v=0;v<u.count;v++) q[v]=i+u.getX(v); t.setAttribute('q',new THREE.BufferAttribute(q,1)); const o=new THREE.Mesh(t,M[j]); o.renderOrder=3+j; o.frustumCulled=false; g.add(o); } });
  /* 沿路留下一點點細細的星塵 */
  const r=seeded(41), P=[], Q=[], F=[]; for(let i=0;i<N;i++) for(let j=0;j<16;j++){ const u=r(), v=curves[i].getPoint(u), w=.050; P.push(v.x+(r()-.5)*w*2,v.y+(r()-.5)*w*2,v.z+(r()-.5)*w*2); Q.push(i+u); F.push(r()*6.28); } const sg=new THREE.BufferGeometry(); sg.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); sg.setAttribute('q',new THREE.Float32BufferAttribute(Q,1)); sg.setAttribute('f',new THREE.Float32BufferAttribute(F,1)); const T={value:0}, D={value:1};
  const dust=new THREE.Points(sg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{...U,T,D,E:U.e},vertexShader:'attribute float q,f; uniform float p,T,D,E; varying float vA; void main(){ float d=p-q; vA=d<0.?0.:smoothstep(E-.02,E+.5,q)*(.45+.55*sin(T*2.6+f)); vec4 m=modelViewMatrix*vec4(position,1.); gl_PointSize=D*(.020+.010*sin(f*3.))/max(.1,-m.z); gl_Position=projectionMatrix*m; }',fragmentShader:'uniform float a; varying float vA; void main(){ float r=length(gl_PointCoord-.5)*2.; float k=max(0.,1.-r); gl_FragColor=vec4(1.,.93,.76,k*k*vA*a);\n#include <colorspace_fragment>\n}'})); dust.frustumCulled=false; dust.renderOrder=5; g.add(dust);
  const tex=softTex(), head=sprite(tex,{blending:THREE.AdditiveBlending,depthTest:true}); head.material.color.set('#fff0c8'); head.renderOrder=6; g.add(head); const aura=ORDER.map((n,i)=>{ const o=sprite(tex,{blending:THREE.AdditiveBlending,depthTest:true}); o.material.color.set(PLAN.find(q=>q[0]===n)[5]); o.position.copy(L[i+1]); o.scale.setScalar(P0[n].r*(n==='土星'?6.6:5.0)); o.renderOrder=2; g.add(o); return o; }); g.visible=false;
  return {g,tick(p,a,s,e,t,moving,lit){ U.e.value=e; g.visible=a>.004||lit.some(v=>v>.01); if(!g.visible) return; U.p.value=p; U.a.value=a; U.s.value=s; T.value=t; const C=globalThis.__cam; D.value=(globalThis.innerHeight||800)*min(2,globalThis.devicePixelRatio||1)*.5*(C?C.projectionMatrix.elements[5]:2)*(g.getWorldScale(V()).x); const i=max(0,min(N-1,Math.floor(p-1e-4))), u=max(0,min(1,p-i)); head.visible=moving>.01&&a>.01; head.position.copy(curves[i].getPoint(u)); head.material.opacity=moving*a; head.scale.setScalar(.20*(1+.15*sin(t*17))); aura.forEach((o,q)=>{ o.visible=lit[q]>.01; o.material.opacity=lit[q]; }); }}; }

/* ---------- 時間表 ---------- */
/* 關鍵格：[[秒,值…],…]，每格用 d 秒平順換過去 */
const keyed=(L,t,d=.7)=>{ let v=L[0].slice(1); for(let i=1;i<L.length;i++){ const [a,...z]=L[i]; if(t<=a) break; const u=E(a,a+d,t); v=v.map((x,j)=>x+(z[j]-x)*u); } return v; };
const len=L=>{ const c=new THREE.CatmullRomCurve3(L.map(([x,z])=>V(x,0,z)),false,'centripetal'); return c.getLength(); };
function make(){
  const ST={m:[-.20,3.35],a:[.20,3.35]}, move={m:[[...ST.m,.55]],a:[[...ST.a,-.55]]}, runs={m:[],a:[]}, at={m:ST.m,a:ST.a};
  /* 走一段：整段同一個自然速度，只有頭尾各 .25 秒銜接，不特別放慢（01-02 家長）；回傳到達的時間 */
  const go=(k,t0,pts,yaw,spd=WALK)=>{ const c=[at[k],...pts], T=max(.6,len(c)/spd+.25), t1=t0+T; move[k].push({t0,t1,curve:c,yaw,steady:min(.3,.25/T)}); at[k]=c.at(-1); if(spd>.3) runs[k].push([t0,t1]); return t1; };
  const turn=(k,t0,t1,yaw)=>move[k].push([t0,t1,...at[k],yaw,1]);
  /* 第一段：參觀 */
  const IN0=7.6, ia=go('a',IN0,[[.12,2.75],[.10,1.9],[.22,1.02]],-.10,JOG), im=go('m',IN0+.75,[[-.10,2.75],[-.10,1.9],[-.24,1.02]],.10,JOG), OPEN=IN0+3.3, ARR=max(ia,im), WOW=ARR+.25;
  const W1=WOW+3.1, M1=max(go('m',W1,[[-.52,.35],[-.80,.16]],-.55),go('a',W1+.3,[[-.10,.80],[-.62,.58]],-1.35))+.1;
  const W2=M1+5.0, E1=max(go('m',W2,[[-1.02,-.02],[-1.07,-.28]],.95),go('a',W2+.2,[[-.45,.22],[-.43,-.24]],-.95));
  const W3=E1+4.4, J1=max(go('m',W3+.3,[[-.95,-.66],[-.46,-.93]],1.15),go('a',W3,[[-.43,-.40],[-.40,-.50]],1.05))+.1;
  /* 木星降到身邊 → 兩人站同一側推：第一次推不動，點頭再推，盪出去又盪回來，兩人往後跳開 */
  const step=(k,t0,t1,x,z,yaw)=>{ move[k].push([t0,t1,x,z,yaw,1]); at[k]=[x,z]; };
  const HJ=J1+4.4, PX=HJ+.6; step('m',PX,PX+1.1,...HG.m,1.57); step('a',PX+.1,PX+1.2,...HG.a,1.57);
  const P1=PX+1.5, P2=P1+3.9, RL=P2+.9, JB=RL+.95, JL=RL+7.0; step('m',JB,JB+.75,-.60,-.98,1.1); step('a',JB-.05,JB+.70,-.88,-.55,1.05);
  const W4=JL+.9, S1=go('a',W4,[[-.35,-.30],[.35,-.16],[.84,.0]],0)+.3, mS=go('m',W4+.2,[[-.50,-.62],[-.16,.0],[.26,.60]],.25)+.3;
  const HIT=mS+4.0; move.m.push([mS+.3,HIT,.985,.70,.25,1]); at.m=[.985,.70]; const BACK=HIT+1.25, FIX=HIT+2.6, LAUGH=HIT+5.0;
  turn('m',LAUGH-1.3,LAUGH-.3,-1.0); go('a',max(HIT+1.0,S1+7.3),[[.55,.30],[.44,.70]],1.0);
  const W5=LAUGH+2.6, H0=max(go('m',W5+.5,[[.55,1.08],[-.05,.98],[-.25,.58]],-.15),go('a',W5,[[.30,.52],[.20,.52]],-.30))+1.0;
  /* 第二段：打地鋪 */
  const B=H0, NOD=B+.25, W6=B+1.5, GR=max(go('m',W6,[[-.70,.22],[-1.08,.04]],-1.25),go('a',W6+.2,[[-.35,-.12],[-.99,-.52]],-1.20))+.1;
  const W7=GR+2.6, LAY=go('m',W7+1.0,[[-.85,-.22],[BX.m,-.63]],0)+.1, aw=go('a',W7,[[-.50,-.90],[.25,-.92],[.62,-.35],[.55,.24]],-1.0);
  const U1=LAY+1.3, SIDE=U1+2.0; go('m',SIDE+.6,[[0,-.66],[BX.a,-.63]],0); const U2=SIDE+3.5, UP=U2+1.9;
  const Q=max(go('a',max(UP-.6,aw+.3),[[.44,.46],[.29,.50]],-1.20)), LIT=Q+2.0, backM=go('m',UP+.9,[[0,-.70],[BX.m,-.62]],0);
  const sm=go('m',max(backM+.2,LIT-.2),[[BX.m,-.30],[BX.m,HIPZ]],0), sa=go('a',LIT+1.9,[[.50,.30],[.44,.06],[BX.a,HIPZ]],0), SIT=max(sm,sa)+.3;
  /* 第三段：坐好等小朋友點露營燈 → 手影（兔子、大鳥、一起飛）→ 打哈欠躺下 → 聊天 → 數八大行星 → 一起睡 → 鏡頭帶過行星 */
  const HL=SIT+1.9, C=HL+.5, WING=C+10, TG=C+16.5, LG=C+24, LIE=LG+2.6, CN=LIE+2.2;
  const CT=[0,1.6,3.15,4.7,6.3,7.95,9.5,11.1].map(v=>CN+2.0+v), CE=CT[7]+3.6, CH=CE+.4, YA=CH+15.6, YM=YA+2.6, SL=YM+4.6, PT=SL+4.4, PE=PT+20, CLOSE=PE+.8, DAWN=CLOSE+4.8, EXIT=DAWN+4.4;
  const SAYS=[['m','jupiter',CH+.5],['a','saturn',CH+4.0],['m','uranus',CH+7.5],['a','earth',CH+11.0]];   // 躺下聊天：家長挑的「胖胖圓」對話框，四個都不一樣
  for(const k of KS){ const x=k==='m'?-.13:.13; move[k].push([CLOSE+3.3,CLOSE+3.32,x,2.10,0,1]); at[k]=[x,2.10]; } const ea=go('a',EXIT,[[.14,2.7],[.20,3.35]],-.4), em=go('m',EXIT+.5,[[-.14,2.7],[-.20,3.35]],.4), END=max(ea,em)+1.6;

  /* ---------- 姿勢 ---------- */
  const look={}, face={}, fx={}, hands={m:[[],[]],a:[[],[]]}, nod={m:[],a:[]}, lean={m:[],a:[]}, squat={m:[],a:[]}, twist={m:[],a:[]}, tilt={m:[],a:[]};
  const jy=t=>P0['木星'].y+(JY-P0['木星'].y)*E(J1+.8,J1+3.4,t)*(1-E(JL-.2,JL+2.4,t));
  const jsw=t=>{ const u=t-RL; if(u<0) return .012*sin((t-P1)*7)*IN(P1+.2,P1+.6,P1+2.0,P1+2.4,t)+.035*E(P2+.15,RL,t); return (.035*(1-E(0,.35,u))+.27*exp(-.17*u)*sin(u*2*PI/2.7))*(1-E(RL+5.2,RL+7.0,t)); };   // 木星的線斜多少
  const jup=()=>{ const t=HH().t, a=jsw(t); return V(.20+JLEN*sin(a),fl()+jy(t)+JLEN*(1-cos(a)),-.80); };   // 木星現在在哪裡
  const pt=n=>()=>{ const p=P0[n]; return V(p.x,fl()+p.y,p.z); }, fl=()=>HH()?.props?.fl??.1, mate='mate', dn=(x,y,z)=>()=>V(x,fl()+y,z), skyUp=k=>()=>HH().front(k,0,1.25,1.2);
  const both=(o,...L)=>KS.forEach(k=>o[k].push(...L.map(a=>[...a])));
  look.m=[[0,mate],[1.4,()=>V(0,1.9,.2)],[5.5,mate],[IN0,null],[ARR,()=>V(.2,1.35,-.9)],[WOW+2.3,mate],[W1,null],[M1,pt('水星')],[M1+3.1,mate],[W2,null],[W2+1.0,pt('地球')],[E1+.1,mate],[E1+1.8,pt('地球')],[E1+2.9,mate],[W3,null],[W3+1.6,mate],[W3+2.6,null],[J1,jup],[J1+3.5,mate],[HJ-.2,()=>waitJ('m')],[HJ+.02,jup],[P1+2.5,mate],[P2,jup],[RL+3.1,mate],[RL+5.0,jup],[JL-.3,mate],[W4,null],[W4+2.2,()=>HH().front('a',0,.6,0)],[mS,mate],[mS+.5,null],[HIT+.25,pt('天王星')],[FIX,()=>HH().front('m',0,.62,1)],[LAUGH-.4,mate],[W5,null],[W5+2.6,mate],[H0-.8,()=>waitLook('m')],[B,mate],[W6,null],[GR-.2,dn(ROLL.m[0],.05,.02)],[GR+1.9,mate],[W7,null],[LAY,dn(BX.m,.03,-.15)],[SIDE+.2,mate],[SIDE+1.0,dn(BX.a,.03,-.15)],[UP+.1,mate],[UP+.9,null],[LIT-.5,dn(...[LAMP1[0],.05,LAMP1[1]])],[LIT+1.0,mate],[sm-1.2,null],[SIT-.2,mate]];
  look.a=[[0,mate],[1.6,()=>V(0,1.9,.2)],[5.5,mate],[IN0,null],[ARR,()=>V(.2,1.35,-.9)],[WOW+2.3,mate],[W1,null],[M1,pt('水星')],[M1+3.1,mate],[W2,null],[W2+1.2,pt('地球')],[E1+.1,mate],[E1+2.0,pt('地球')],[E1+2.9,mate],[W3,null],[W3+1.4,mate],[W3+2.4,null],[J1,jup],[J1+3.5,mate],[HJ-.2,()=>waitJ('a')],[HJ+.02,jup],[P1+2.5,mate],[P2,jup],[RL+3.1,mate],[RL+5.0,jup],[JL-.3,mate],[W4,null],[S1-.4,pt('土星')],[S1+.6,null],[HIT+.5,mate],[W5,null],[W5+2.6,mate],[H0-.8,()=>waitLook('a')],[B,mate],[W6,null],[GR-.2,dn(LAMP0[0],.05,LAMP0[1])],[GR+1.9,mate],[W7,null],[W7+2.5,mate],[W7+3.8,null],[aw-.2,()=>HH().front('m',0,.40,.2)],[UP-.4,null],[Q-.2,dn(LAMP1[0],.05,LAMP1[1])],[LIT+.9,mate],[LIT+1.9,null],[SIT-.2,mate]];
  const waitJ=k=>{ const u=((HH().holdT||0)+(k==='m'?0:1.5))%5.4; return u<3.4?jup():HH().front(k==='m'?'a':'m',0,.6,.05); };
  const waitLook=k=>{ const h=HH().holdT||0, u=(h+(k==='m'?0:1.6))%6.4; return u<2.6?V(-1.38,fl()+.06,.03):u<4.6?HH().front(k==='m'?'a':'m',0,.6,.05):HH().front(k,0,.62,1.2); };
  both(nod,[6.1,6.35,6.37,6.65,.13],[M1+3.5,M1+3.75,M1+3.77,M1+4.05,.12],[NOD+.1,NOD+.35,NOD+.37,NOD+.65,.13],[LIT+1.1,LIT+1.35,LIT+1.37,LIT+1.65,.10]);
  both(nod,[1.5,2.0,5.0,5.5,-.12],[ARR,ARR+.5,WOW+1.9,WOW+2.4,-.16],[J1,J1+.5,J1+1.4,J1+2.2,-.18]); nod.m.push([E1+1.0,E1+1.2,E1+1.22,E1+1.45,.10]); nod.a.push([E1+3.3,E1+3.5,E1+3.52,E1+3.75,.10],[S1-.4,S1,S1+.3,S1+.7,-.14]);
  both(lean,[WOW,WOW+.35,WOW+1.3,WOW+1.9,-.13],[M1+.3,M1+1.0,M1+2.7,M1+3.3,.16]); both(squat,[M1,M1+.8,M1+4.1,M1+4.8,.38],[GR,GR+.7,GR+1.0,GR+1.7,.85]);
  squat.m.push([LAY+.1,LAY+.8,SIDE-.1,SIDE+.5,.85],[SIDE+2.5,SIDE+3.2,UP,UP+.7,.85]); lean.m.push([U1,U1+.7,U1+1.1,U1+1.7,.30],[U2,U2+.7,U2+1.1,U2+1.7,.30]); squat.a.push([Q,Q+.7,LIT+.2,LIT+.9,.85]);
  both(lean,[J1+.8,J1+1.2,J1+1.9,J1+2.5,-.12],[P1,P1+.4,P1+2.0,P1+2.4,.13],[P2,P2+.35,RL+.05,RL+.45,.17],[RL+.5,RL+.9,JB+.7,JB+1.3,-.10]); both(squat,[P1,P1+.4,P1+2.0,P1+2.4,.20],[P2,P2+.35,RL-.05,RL+.3,.30]);
  both(nod,[P1+2.9,P1+3.12,P1+3.14,P1+3.4,.14]);
  const talk=(k,L)=>L.map(([a,b])=>[[a,'talk'],[b,'smile']]).flat();
  const chat=(a,b)=>{ const L=[], D=[.26,.16,.34,.14,.22,.30]; for(let t=a,i=0;t<b-.3;i++){ L.push([t,i%2?'smile':'laugh']); t+=D[i%6]; } return L; };   // 躺著聊天：一直是笑笑的眼睛，嘴巴一開一合
  const jf=[[J1+.7,'oh'],[J1+3.4,'smile'],[P1,'focus'],[P1+.8,'squeeze'],[P1+2.1,'oh'],[P1+2.8,'smile'],[P2,'squeeze'],[RL+.05,'oh'],[RL+.6,'laugh'],[JB-.1,'oh'],[JB+.95,'laugh'],[RL+5.0,'smile']];
  face.m=[[0,'smile'],[2.0,'oh'],[4.4,'smile'],[ARR,'oh'],[WOW+1.9,'smile'],...talk('m',[[W2+2.0,E1+1.0],[E1+2.9,E1+3.3]]),...jf,[HIT,'oh'],[BACK,'squeeze'],[BACK+.7,'oh'],[FIX+.4,'focus'],[FIX+1.9,'smile'],[LAUGH,'laugh'],[LAUGH+2.3,'smile'],[LAY+.3,'focus'],[UP,'smile'],
    [C+4.6,'laugh'],[C+8.4,'smile'],[TG+2.6,'laugh'],[TG+4.6,'smile'],[LG,'laugh'],[LG+2.0,'smile'],[LIE+.3,'calm'],[LIE+1.9,'smile'],[CT[0]+.1,'oh'],[CT[1],'smile'],[CT[4]+.1,'oh'],[CT[5],'smile'],[CT[7]+.6,'oh'],[CT[7]+2.4,'smile'],
    ...chat(SAYS[0][2]+.2,SAYS[0][2]+2.8),[SAYS[0][2]+2.8,'smile'],...chat(SAYS[2][2]+.2,SAYS[2][2]+2.8),[SAYS[2][2]+2.8,'smile'],[CH+14.0,'laugh'],[CH+15.2,'smile'],[YM,'oh'],[YM+.45,'yawnS'],[YM+.95,'yawnL'],[YM+2.35,'yawnS'],[YM+2.7,'calm'],[YM+3.5,'normal'],[YM+4.1,'calm'],[CLOSE+3.3,'smile']];
  face.a=[[0,'smile'],[2.3,'oh'],[4.6,'smile'],[ARR,'oh'],[WOW+1.9,'smile'],...talk('a',[[E1+1.2,E1+2.6]]),...jf,[S1+.4,'laugh'],[HIT+.3,'oh'],[HIT+2.2,'smile'],[LAUGH,'laugh'],[LAUGH+2.3,'smile'],[LIT,'oh'],[LIT+.7,'smile'],
    [C+.3,'oh'],[C+1.3,'smile'],[C+4.6,'laugh'],[C+6.0,'smile'],[WING+1.6,'oh'],[WING+3.0,'smile'],[TG+2.6,'laugh'],[TG+4.6,'smile'],[LG,'laugh'],[LG+2.0,'smile'],[LIE+.3,'calm'],[LIE+1.9,'smile'],[CT[0]+.1,'oh'],[CT[1],'smile'],[CT[4]+.1,'oh'],[CT[5],'smile'],[CT[7]+.6,'oh'],[CT[7]+2.4,'smile'],
    ...chat(SAYS[1][2]+.2,SAYS[1][2]+2.8),[SAYS[1][2]+2.8,'smile'],...chat(SAYS[3][2]+.2,SAYS[3][2]+2.8),[SAYS[3][2]+2.8,'smile'],[CH+14.0,'laugh'],[CH+15.2,'smile'],[YA,'oh'],[YA+.45,'yawnS'],[YA+.95,'yawnL'],[YA+2.35,'yawnS'],[YA+2.7,'calm'],[YA+3.6,'normal'],[YA+4.5,'calm'],[YA+5.3,'normal'],[YA+6.0,'calm'],[CLOSE+3.3,'smile']];
  fx.m=[[WOW+.1,'startle',[]],[J1+.7,'startle',[]],[JB+1.0,'laugh','only'],[HIT+.1,'startle',[]],[LAUGH+.1,'laugh','only'],[NOD,'star','only'],[LG+.1,'laugh','only']];
  fx.a=[[WOW+.1,'startle',[]],[J1+.7,'startle',[]],[JB+1.0,'laugh','only'],[LAUGH+.1,'laugh','only'],[NOD,'star','only'],[LIT,'idea','only'],[C+.1,'idea','only'],[LG+.1,'laugh','only']];
  for(const [k,n,t] of SAYS) fx[k].push([t,'say-'+n,'only']);
  const big=(s,y)=>[s*(y>.55?.305:.335),y,.055], A2=(k,i)=>i?-1:1;
  for(const k of KS) for(const i of [0,1]){ const s=A2(k,i), m=k==='m', h=hands[k][i], arms=(y,w=.085,z=.25)=>()=>HH().front(k,s*w,y,z), w=m?0:1;
    h.push([M1+.5,M1+1.1,[s*.075,.27,.17]],[M1+3.9,M1+4.5,null]);                                        // 蹲著：手放膝蓋
    if(m) h.push([E1+.1,E1+.6,i?null:[.15,.38,.15]],[E1+1.1,E1+1.6,null]); else h.push([E1+1.3,E1+1.8,i?[-.15,.38,.15]:null],[E1+2.4,E1+2.9,null]);   // 說話時手比一比
    /* 推木星：手貼在球的左邊 */
    const ball=()=>{ const c=jup(), z=HG[k][1]+.80-s*.055; return V(c.x-sqrt(max(.01,.372*.372-z*z)),c.y+.02,c.z+z); };
    h.push([PX+.7,PX+1.3,ball],[P1+2.35,P1+2.8,[s*.12,.40,.17]],[P2-.35,P2+.1,ball],[RL+.12,RL+.55,[s*.22,.52,.13]],[JB-.1,JB+.25,[s*.27,.50,.08]],[JB+1.2,JB+1.9,null]);
    if(m) h.push([mS+.1,mS+.8,big(s,.46)],[HIT,HIT+.35,[s*.20,.50,.10]],[HIT+1.9,HIT+2.3,[s*.16,.40,.12]],[FIX,FIX+.6,[s*.185,.665,.06]],[FIX+1.7,FIX+2.3,null]); else h.push([S1+.1,S1+.9,big(s,.46)],[S1+7.0,S1+7.7,null]);
    if(m) h.push([GR+.35,GR+.85,dn(ROLL.m[0]+.10,.11,s*.11+.03)],[GR+1.0,GR+1.7,[s*.090,.215,.235]],[LAY+.2,LAY+.9,()=>{ const t=HH().t, z=HEADZ+.02+.17*E(U1,U1+1.2,t); return V(BX.m-s*-.06,fl()+.06,z); }],[SIDE-.2,SIDE+.4,null],[SIDE+2.6,SIDE+3.3,()=>V(BX.a+s*.06,fl()+.06,HEADZ+.02+.17*E(U2,U2+1.2,HH().t))],[UP,UP+.6,null]);
    else { const one=i===0; if(one) h.push([GR+.35,GR+.85,dn(LAMP0[0]+.02,.10,LAMP0[1]-.02)],[GR+1.0,GR+1.7,[.15,.285,.13]],[Q+.3,Q+.9,dn(LAMP1[0]+.01,.10,LAMP1[1])],[LIT+.1,LIT+.6,null]); }
    /* 睡袋裡 */
    const lap=m?[s*.10,.28,.20]:[s*.115,.335,.185], rest=[s*.135,.29,.03], hare=(t0,n,dt)=>{ for(let q=0;q<n;q++) h.push([t0+q*dt,t0+q*dt+dt-.1,[s*(.045+.02*(q%2)),.49+(i===q%2?.055:-.035),.225]]); };
    h.push([SIT+.2,SIT+.8,[s*.20,.40,.06]],[SIT+1.0,SIT+1.6,lap]);
    if(!m){ h.push([C+1.0,C+1.7,[s*.055,.49,.235]]); hare(C+2.3,9,.72); h.push([C+9.2,C+9.9,lap]); if(i===1) h.push([WING+3.2,WING+3.7,[s*.10,.50,.20]],[WING+5.2,WING+5.8,lap]);      // 手舉到燈前，一上一下：兔子跳
      h.push([TG+.6,TG+1.2,[s*.055,.49,.235]]); hare(TG+1.4,8,.72); h.push([LG-.3,LG+.3,lap]); }
    else { for(let q=0;q<7;q++) h.push([C+5.0+q*.40,C+5.0+q*.40+.18,[s*.085,.42,.22]],[C+5.2+q*.40,C+5.2+q*.40+.17,[s*.022,.42,.235]]); h.push([C+8.2,C+8.8,lap]);                                     // 拍手
      for(const [t0,n] of [[WING,4],[TG,5]]) for(let q=0;q<n;q++) h.push([t0+q*1.45,t0+q*1.45+.72,big(s,.60)],[t0+.73+q*1.45,t0+.73+q*1.45+.71,big(s,.36)]); h.push([WING+5.85,WING+6.4,lap],[LG-.2,LG+.4,lap]); }                                            // 像翅膀慢慢拍
    h.push([LIE+.2,LIE+1.2,rest]);
    /* 數行星：兩人輪流指 */
    ORDER.forEach((n,q)=>{ if((q%2===0)===m) return; const p=P0[n], side=p.x>BX[k]?0:1; if(i!==side) return; const lat=min(1,abs(p.x-BX[k])/1.1), aim=[s*(.17+.11*lat),.50,.20]; h.push([CT[q]-1.15,CT[q]-.55,aim],[CT[q]+.55,CT[q]+1.15,rest]); });
    /* 躺著打哈欠：一隻手慢慢舉到嘴邊（嘴巴先張開才遮），另一隻手往旁邊伸一下 */
    const y0=m?YM:YA, near_=i===(m?1:0); h.push([y0+.1,y0+.9,near_?[s*.17,.48,.16]:[s*.25,.50,.08]],near_?[y0+1.15,y0+1.75,()=>{ const h=PP()[k]?.head; return h?HH().S.worldToLocal(h.localToWorld(V(s*.03,-.075,.235))):HH().front(k,0,.5,.2); }]:[y0+2.0,y0+2.8,rest]); if(near_) h.push([y0+2.7,y0+3.5,rest]);
    h.push([CLOSE+3.25,CLOSE+3.3,null]); }

  const bagIn=t=>E(SIT+.32,SIT+.80,t)*(t<CLOSE+3.3?1:0);
  /* 身體往後躺多少：0＝坐直、1＝躺平 */
  const lieOf=(k,t)=>E(LIE+.2,LIE+2.0,t)-.24*IN(CN,CN+1.2,SL-.8,SL+1.2,t);   // 數行星時頭和肩膀稍微墊高
  const rollOf=(k,t)=>(k==='m'?.16:-.16)*IN(CH-.3,CH+.8,YA-.8,YA+.3,t)+(k==='m'?-.05:.08)*E(SL+.5,SL+2.5,t);
  /* 上半身轉多少、頭再轉多少（+＝往畫面右邊），頭抬多少（-＝抬頭）：看牆上的影子要轉過去看 */
  const look8=k=>ORDER.map((n,q)=>{ const p=P0[n]; return [CT[q]-.9,max(-.62,min(.62,(p.x-BX[k])*.62)),.30]; });
  const BY={m:[[0,0],[C+1.4,.62],[WING-.5,.30],[WING+2.2,.70],[TG-.3,.45],[TG+1.2,.66],[LG,.42],[LG+2.0,0],[LIE,0]],
            a:[[0,0],[C+1.2,-.30],[C+2.6,-.66],[WING-.3,-.40],[WING+2.2,.20],[TG-.2,-.40],[TG+1.2,-.60],[LG,-.42],[LG+2.0,0],[LIE,0]]};
  const HD={m:[[0,0,.06],[HL-.9,.30,.04],[C-.2,.40,.04],[C+1.6,.72,-.10],[C+7.6,.55,.02],[WING,.15,.02],[WING+2.2,.72,-.16],[TG-.2,.40,.02],[TG+1.2,.72,-.16],[LG-.1,.45,.04],[LG+2.1,.10,.04],[LIE,0,.10],[CN-.5,0,.36],...look8('m'),[CE-2.4,0,.30],[CH-.2,.62,.16],[YA-.5,.50,.18],[YM-.3,.06,.14],[SL-.5,.10,.32]],
            a:[[0,0,.06],[HL-.9,-.30,.10],[C-.2,0,.22],[C+1.0,-.25,.10],[C+2.6,-.72,-.12],[C+7.4,-.45,.02],[C+8.4,-.72,-.12],[WING,-.55,.02],[WING+2.0,.70,-.14],[TG-.2,-.40,.02],[TG+1.2,-.72,-.12],[LG-.1,-.45,.04],[LG+2.1,0,.06],[LIE,0,.10],[CN-.5,0,.36],...look8('a'),[CE-2.4,0,.30],[CH-.2,-.62,.16],[YA-.3,0,.12],[YM+.3,-.45,.18],[SL-.5,-.12,.32]]};
  const yawOf=(k,t)=>keyed(BY[k],t,.9)[0];
  /* 行星亮不亮：點到的亮一下再慢慢變暗，木星最後 */
  const beat=(n,t)=>{ const a=CT[ORDER.indexOf(n)]; return IN(a-.05,a+.45,a+.6,a+1.7,t); };
  const glowOf=(n,t)=>{ if(t>=CLOSE+3.4) return 1; const a=CT[ORDER.indexOf(n)], on=E(CN,CN+1.3,t), base=1-.25*E(LIE,LIE+2,t), c=.13+.85*E(a-.1,a+.8,t), rest=E(CH,CH+3,t), end=E(SL,SL+3,t), pan=E(PT-1.2,PT+.8,t)*(1-E(PE-1.5,PE+.3,t)); let v=base+(c-base)*on; v+=(.62-v)*rest; v+=(.30-v)*end; v+=(.98-v)*pan; v+=.45*beat(n,t); return v+(1-v)*E(CLOSE+3.3,CLOSE+3.4,t); };
  const sway=(k,t)=>t>HJ-.5&&t<HJ+.5?[t<=HJ?E(HJ-.5,HJ,t):1-E(HJ,HJ+.45,t),t-HJ+(HH().holdT||0)]:t>H0-.5&&t<=H0+.02?[E(H0-.5,H0,t),t-H0+(HH().holdT||0)]:t>H0&&t<H0+.5?[1-E(H0,H0+.45,t),t-H0+(HH().holdT||0)]:k==='a'&&t>aw+.2&&t<UP-.6?[IN(aw+.2,aw+.7,UP-1.1,UP-.6,t),t-aw]:null;
  const spin=(k,t)=>k==='a'?2*PI*2*ramp((t-S1-.6)/6.4):2*PI*ramp((t-mS-.5)/(HIT-mS-.5)), ramp=q=>{ q=max(0,min(1,q)); const r=.18, v=1/(1-r); return q<r?v*q*q/(2*r):q>1-r?1-v*(1-q)*(1-q)/(2*r):v*(q-r/2); };
  const spinning=(k,t)=>k==='a'?IN(S1+.6,S1+1.0,S1+6.6,S1+7.0,t):IN(mS+.5,mS+.9,HIT-.3,HIT,t);
  const skyK=t=>E(1.0,5.4,t)*(1-E(DAWN,DAWN+4.0,t));   // 外面多暗：進館前就全黑，關上圓頂後才天亮
  const open=t=>E(OPEN,OPEN+2.6,t)*(1-E(CLOSE,CLOSE+3.0,t));
  const ground=(k,t)=>{ const z=HH().pos(k,t).z; return fl()*(1-E(2.80,3.12,z)); };
  /* 鏡頭：[秒, 看哪裡 [x,y,z], 左右轉, 高度角, 至少看到多寬, 多高]，中間平順移動 */
  const WIDE=[[0,.80,1.7],0,20,4.7,3.5], DOOR=[[0,.50,3.1],0,16,2.2,1.5], ROOM=[[0,.78,-.05],0,24,3.7,2.35], N=(x,y,z,el=18,w=1.5,h=1.25,yaw=0)=>[[x,y,z],yaw,el,w,h], BED=N(0,.20,-.10,38,1.30,.95), PUSH=N(-.05,.45,-.75,22,1.75,1.15,-15), PUSH2=N(-.12,.47,-.72,15,2.2,1.25,0), LAMPV=N(0,.10,.34,30,1.55,1.35), SHADE=N(.12,.62,-.45,12,2.5,1.50), CHAT=N(0,.34,-.28,31,1.16,1.0), FULL=N(.04,.80,-.10,15,3.0,2.0), SHOT=[[0,...DOOR],[1.6,...DOOR],[3.6,...WIDE],[OPEN+1.0,...WIDE],[ARR+.3,...ROOM],[W1+.2,...ROOM],[M1,...N(-.86,.48,.35,16,1.15,1.0)],[W2+.6,...N(-.86,.48,.35,16,1.15,1.0)],[E1,...N(-.75,.52,-.22,15,1.35,1.15)],[W3+.5,...N(-.75,.52,-.22,15,1.35,1.15)],[J1+.2,...N(-.05,.80,-.65,11,1.9,1.65)],[J1+1.0,...N(-.05,.80,-.65,11,1.9,1.65)],[J1+3.6,...PUSH],[P1+2.3,...PUSH],[P2-.2,...N(-.06,.42,-.75,24,1.55,1.05,-17)],[RL,...N(-.06,.42,-.75,24,1.55,1.05,-17)],[RL+1.0,...PUSH2],[JL,...PUSH2],[W4+1.4,...N(.40,.70,-.35,13,2.0,1.45)],[S1+.6,...N(.72,.66,.25,15,2.0,1.45)],[(mS+HIT)/2+.3,...N(.80,.60,.30,29,1.85,1.3,-12)],[HIT-.4,...N(.90,.56,.36,19,1.75,1.25,-26)],[HIT+1.6,...N(.90,.46,.38,14,1.55,1.05,-26)],[LAUGH-1.0,...N(.78,.44,.45,13,1.5,1.0,-20)],[W5,...N(.74,.44,.48,13,1.5,1.0,-10)],[H0-.6,...N(-.52,.45,.25,22,2.5,1.45)],[W6,...N(-.52,.45,.25,22,2.5,1.45)],[GR-.2,...N(-1.10,.28,-.18,24,1.35,1.0,34)],[W7+.3,...N(-1.10,.28,-.18,24,1.35,1.0,34)],[LAY+.3,...N(.06,.35,-.20,30,1.75,1.15)],[Q-.3,...N(.06,.38,-.20,30,1.75,1.25)],[LIT,...N(.06,.32,.02,26,1.5,1.15)],[SIT+.2,...LAMPV],[HL+.1,...LAMPV],[C+2.3,...SHADE],[LG-.1,...SHADE],[LG+1.6,...N(0,.25,.05,22,1.15,.95)],[LIE+.4,...N(0,.25,.05,22,1.15,.95)],...ORDER.map((n,q)=>[CT[q]-(q?.35:.6),...N(P0[n].x*.42,.76,-.05,18,2.25,1.95)]),[CT[7]+.5,...N(P0['海王星'].x*.42,.76,-.05,18,2.25,1.95)],[CT[7]+2.0,...FULL],[CE-.5,...FULL],[CH+.5,...CHAT],[CH+14.6,...CHAT],[YA+.4,...N(0,.25,-.20,34,1.15,.90)],[SL-.3,...N(0,.25,-.20,34,1.15,.90)],[SL+2.2,...BED],[CLOSE-1.2,...BED],[CLOSE+1.6,...WIDE],[EXIT+.4,...WIDE],[EXIT+2.4,...DOOR],[END-.9,...DOOR]];
  /* 睡著後：鏡頭一口氣慢慢繞過八顆行星，再回到兩個人（不在每顆前面停下來） */
  const TOUR=[[0,.20,-.10,38,1.30,.95,0],...['水星','地球','金星','火星','木星','海王星','土星','天王星'].map(n=>{ const p=P0[n], w=n==='土星'?1.25:n==='木星'?1.35:max(.80,p.r*5.2); return [p.x,p.y+.10,p.z,8,w,w*.8,n==='金星'?16:n==='水星'?6:0]; }),[0,.20,-.10,38,1.30,.95,0]];
  const tour=t=>{ const x=(TOUR.length-1)*ramp2((t-PT)/(PE-PT)), i=min(TOUR.length-2,Math.floor(x)), u=x-i, G=j=>TOUR[max(0,min(TOUR.length-1,j))], q=TOUR[0].map((_,c)=>{ const a=G(i-1)[c], b=G(i)[c], d=G(i+1)[c], e=G(i+2)[c]; return .5*(2*b+(d-a)*u+(2*a-5*b+4*d-e)*u*u+(3*b-a-3*d+e)*u*u*u); }); return {at:V(q[0],q[1],q[2]),yaw:q[6],el:max(4,q[3]),w:max(.5,q[4]),h:max(.4,q[5])}; }, ramp2=q=>{ q=max(0,min(1,q)); const r=.10, v=1/(1-r); return q<r?v*q*q/(2*r):q>1-r?1-v*(1-q)*(1-q)/(2*r):v*(q-r/2); };
  const cam=t=>{ if(t>PT&&t<PE) return tour(t); let i=0; while(i<SHOT.length-1&&t>=SHOT[i+1][0]) i++; const A=SHOT[i], Z=SHOT[min(i+1,SHOT.length-1)], u=Z===A?0:E(A[0],Z[0],t), L=(a,b)=>a+(b-a)*u; return {at:V(...A[1].map((v,j)=>L(v,Z[1][j]))),yaw:L(A[2],Z[2]),el:L(A[3],Z[3]),w:L(A[4],Z[4]),h:L(A[5],Z[5])}; };
  const bump=t=>{ const u=t-HIT; if(u<0) return 0; return .21*exp(-u*.55)*(u<1.25?sin(PI*u/1.25):abs(sin(PI*u/1.25))); };   // 天王星被撞開，盪回來敲一下

  return { livePos:true, hold:H0, holds:[H0,HL], t0:0, seconds:END, entryBlend:.4, cam:1.25, mateCam:1.3, camF:1.45, leanMax:.34, jupKeep:true, soft:true, squatStyle:'B', stanceFeet:true, marks:{IN0,OPEN,ARR,M1,E1,J1,HJ,P1,P2,RL,JB,JL,S1,mS,HIT,LAUGH,H0,GR,LAY,U1,U2,Q,LIT,SIT,HL,SH:C,WING,TG,LG,YA,YM,LIE,CH,CN,CE,SL,PT,PE,CLOSE,DAWN,EXIT,END},
    sections:[[0,'門口天黑'],[IN0,'進館'],[W1,'水星'],[W2,'地球聊天'],[J1-.3,'木星降下來'],[PX,'推木星'],[W4,'土星、撞天王星'],[W5,'等點睡袋'],[B+.1,'拿睡袋'],[W7,'鋪睡袋'],[LIT-2,'點燈、坐好'],[C,'手影'],[TG-.2,'兔子騎大鳥'],[LIE-.1,'躺下'],[CN,'數行星'],[CH-.2,'躺下聊天'],[YA-.3,'打哈欠'],[SL-.2,'一起睡'],[PT,'帶過行星'],[CLOSE-.3,'天亮出來']],   // 驗收頁時間軸的段落（review.js）
    move, look, face, fx, hands, nod, lean, squat, twist, tilt, sway, spin,
    run:(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.30,b-.45,b-.05,t); return 0; },
    stance:(k,t)=>IN(HJ-.6,HJ-.1,PX-.2,PX+.2,t)+IN(H0-.6,H0-.1,W6-.4,W6,t), sky:t=>skyK(t)*(1-.20*open(t)),
    hop:(k,t)=>ground(k,t)+.085*IN(SIT,SIT+.34,SIT+.36,SIT+.74,t)+.050*IN(JB+.02,JB+.28,JB+.30,JB+.58,t),
    sitK:(k,t)=>bagIn(t), sitSink:{m:.02,a:.02},
    build(S,H){ const P={}, lot=H.lot, G=lot.getObjectByName('星象館'), lotY=S.worldToLocal(lot.localToWorld(V(ASTRO_AT[0],FLOOR,ASTRO_AT[1]))).y; P.fl=lotY; if(!G) return P; lot.updateMatrixWorld(true); S.updateMatrixWorld(true);
      P.G=G; P.dome=G.getObjectByName('天文台圓頂'); P.tube=G.getObjectByName('大望遠鏡'); P.door=visitDoorFor(G); P.entry=G.getObjectByName('Visitor entrance');
      /* 室內：全部放在星象館群組裡（同一個座標） */
      const IN_=P.room=new THREE.Group(); G.add(IN_); IN_.visible=false; const paint=new THREE.MeshBasicMaterial({map:pic('wall.jpg'),side:THREE.BackSide});   /* 絨布：完全不反光 */
      const uv=(g,f)=>{ const p=g.attributes.position, u=g.attributes.uv; for(let i=0;i<p.count;i++){ const a=Math.atan2(p.getX(i),-p.getZ(i)); u.setXY(i,.5-a/PI*1,f(p.getY(i))); } };
      const wall=new THREE.CylinderGeometry(RI,RI,.86,64,1,true,PI/2,PI); uv(wall,y=>.004+(y+.43)/.86*.331); put(IN_,wall,paint,0,.66,0); const cap=new THREE.SphereGeometry(RI,64,24,PI,PI,0,PI/2); uv(cap,y=>.335+.665*Math.asin(min(1,y/RI))/(PI/2)); const cm=put(IN_,cap,paint,0,1.08,0); cm.scale.y=.82;
      const cp=pic('carpet.jpg'), fm=mk('#a8917a',{map:cp,roughness:1,envMapIntensity:0,emissive:'#ffffff',emissiveMap:cp,emissiveIntensity:.95}), fo=P.floor_=put(IN_,new THREE.CircleGeometry(R+.02,64),fm,0,FLOOR-.006,0); fo.rotation.x=-PI/2; fo.castShadow=false;
      /* 切開的邊收一圈白邊 */
      const trim=mk('#4a4248',{roughness:1}), arch=put(IN_,new THREE.TorusGeometry(R-.02,.045,8,56,PI),trim,0,1.08,0); arch.scale.y=.82; for(const s of [-1,1]) put(IN_,new THREE.BoxGeometry(.09,.86,.09),trim,s*(R-.02),.66,0);
      for(const o of IN_.children) o.castShadow=false; SPOT_L.value.set(-.5,.72,.62).normalize().applyQuaternion(G.getWorldQuaternion(new THREE.Quaternion()));
      const rail=put(IN_,new THREE.TorusGeometry(1.38,.009,8,96),mk('#8a6f45',{roughness:.8,metalness:.2,transparent:true}),0,1.90,0); P.rails=[rail.material]; rail.rotation.x=PI/2; rail.castShadow=false;
      P.stars=domeStars(); IN_.add(P.stars.o);
      const line=new THREE.LineBasicMaterial({color:'#a99a80',transparent:true,opacity:.5}); P.planets={};
      for(const q of PLAN){ const o=planet(q), [n,x,z]=q, r=hypot(x,z), hang=new THREE.Group(), rail=r>1.2||z>.3, top=rail?[x,1.90,z]:[x,1.08+.82*sqrt(max(.01,RI*RI-r*r)),z]; hang.position.set(...top); IN_.add(hang); if(rail&&abs(r-1.38)>.02){ const e=V(x*1.38/r,1.90,z*1.38/r), d=V(...top).sub(e), arm=put(IN_,new THREE.CylinderGeometry(.007,.007,d.length()+.01,10),P.rails[P.rails.push(mk('#b0905a',{roughness:.75,metalness:.25,transparent:true}))-1],...e.clone().addScaledVector(d,.5).toArray()); arm.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); arm.castShadow=false; }   /* 線要垂直（01-02 家長：水星的線歪了）：從軌道伸一小截橫桿出來，線直直往下 */ o.g.position.set(x-top[0],FLOOR+P0[n].y-top[1],z-top[2]); hang.add(o.g); o.str=new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(),o.g.position.clone().add(V(0,q[4]*1.12,0))]),line); hang.add(o.str); o.hang=hang; P.planets[n]=o; }
      /* 外殼切成：後半（留著）、正面（沉下去）、圓頂左右兩片（轉到後面） */
      const skip=o=>{ if(o) o.userData.__skipCarve=1; }; skip(P.dome); skip(P.entry); skip(IN_);
      const base=carve(G,G,(c,n)=>c.y<.262?'floor':(abs(n.y)>.9&&hypot(c.x,c.z)<R-.15&&c.z<1.3&&c.y<1.3)?null:c.z>0?'front':'rear'); [P.dome,P.entry,IN_].forEach(o=>{ if(o) delete o.userData.__skipCarve; });
      skip(P.tube); const dm=P.dome?carve(P.dome,G,c=>hypot(c.x,c.z)<.30&&c.y>2?'rear':c.z<=0?'rear':c.x<0?'left':'right'):{}; if(P.tube) delete P.tube.userData.__skipCarve;
      const X=P.shell=new THREE.Group(); X.visible=false; G.add(X); P.front=base.front||new THREE.Group(); P.left=dm.left||new THREE.Group(); P.right=dm.right||new THREE.Group(); P.mats=[]; for(const g of [P.left,P.right]) g.traverse(o=>{ if(o.isMesh){ o.material=o.material.clone(); o.material.side=THREE.DoubleSide; P.mats.push(o.material); } }); for(const g of [base.floor,base.rear,dm.rear,P.front,P.left,P.right]) if(g) X.add(g);
      P.solid=G.children.filter(o=>o!==X&&o!==IN_&&o!==P.entry&&o!==P.dome); P.vis=P.solid.map(o=>o.visible); P.kids=P.dome?P.dome.children.filter(o=>o!==P.tube):[];
      /* 睡袋、枕頭、露營燈、木星抱枕：放在舞台上 */
      P.tex={m:quilt('#5f7299','#e9d9ae'),a:quilt('#c98d9c','#fbeed2')}; P.roll={m:fold(P.tex.m,'#d9c08a'),a:fold(P.tex.a,'#efd9c0')}; P.rack=rack(); P.rack.position.set(-1.385,P.fl,.03); S.add(P.rack); P.bed={m:bed(P.tex.m),a:bed(P.tex.a)}; P.lamp=lantern(); S.add(P.roll.m,P.roll.a,P.bed.m.g,P.bed.a.g,P.lamp.g); for(const k of KS) P.bed[k].g.position.set(BX[k],P.fl,0);
      P.shade=shadows(); IN_.add(P.shade.m); P.shade.m.visible=false; P.trail=trail(); IN_.add(P.trail.g);
      P.hint=makeHint({rect:[-1.53,-1.24,-.31,.37],rad:.05,wide:.10,map:(x,z)=>[x,P.fl+.012,z]}); S.add(P.hint.g); P.hintL=makeHint({rect:[-.035,.075,.345,.455],rad:.045,wide:.07,map:(x,z)=>[x,P.fl+.012,z]}); S.add(P.hintL.g); P.hintL.g.children[0].visible=false;   /* 燈用圓光圈，不用地上的方框 */ P.ringL=sprite(ringTex(),{blending:THREE.AdditiveBlending}); P.ringL.position.set(LAMP1[0],P.fl+.055,LAMP1[1]); P.ringL.scale.setScalar(.36); P.ringL.renderOrder=4; S.add(P.ringL); P.night=nightVeil(); S.add(P.night.g); P.posts=[-1.05,.75].map(x=>{ const o=sprite(glowTex(),{blending:THREE.AdditiveBlending,depthTest:true}); o.material.color.set('#ffcf8a'); o.scale.setScalar(1.15); o.renderOrder=960; o.userData.veil=1; o.position.copy(S.worldToLocal(lot.localToWorld(V((ASTRO_AT[0]+.15)+x,1.17,2.75+.10)))); S.add(o); return o; }); mark(IN_,1); shellMark(X,true); S.traverse(o=>{ if(!o.userData.veil) tag(o,1); }); for(const k of KS) if(PP()[k]?.out?.obj) mark(PP()[k].out.obj,2); globalThis.__astroOpen=lot.uuid; return P; },
    /* 坐進睡袋、躺下：屁股留在原地，上半身往後倒，腿往前伸平 */
    pose(k,t,A,{body,legs,knees,ankles}){ const sp=spinning(k,t); if(sp>.01){ const c=(t-S1)*2*PI*1.25; for(const i of [0,1]){ const u=max(0,sin(c+(i?PI:0)))*sp; legs[i].rotation.x-=.38*u; knees[i].rotation.x+=.72*u; } body.position.y+=.008*abs(sin(c))*sp; }
      const b=bagIn(t); if(b<=.001) return; const th=-.06-1.20*lieOf(k,t), q=new THREE.Quaternion().setFromEuler(new THREE.Euler(th,yawOf(k,t),0,'YXZ')); q.multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),rollOf(k,t)*lieOf(k,t)));
      if(k==='m'){ const w=IN(WING,WING+.6,WING+5.4,WING+6,t)+IN(TG,TG+.6,LG-.9,LG-.2,t); q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),.07*sin((t-WING)*2*PI/2.9)*w)); }
      const y0=k==='m'?YM:YA, yw=IN(y0,y0+1.1,y0+2.1,y0+2.9,t); q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(1,0,0),(-.13*yw+.07*IN(y0+2.6,y0+3.2,y0+3.5,y0+4.3,t))*.35));
      const q0=body.quaternion.clone().slerp(q,b), hip=V(0,.085+.014*yw,0), pos=hip.sub(V(0,.26,0).applyQuaternion(q0)); body.position.lerp(pos,b); body.quaternion.copy(q0); const inv=q0.clone().invert();
      for(const i of [0,1]){ const want=inv.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI/2+.02,0,(i?-1:1)*.04))); legs[i].quaternion.slerp(want,b); knees[i].rotation.x*=1-b; ankles[i].rotation.x=ankles[i].rotation.x*(1-b)+.15*b; } },
    late(k,t,A,{head,body}){ const H_=()=>HH().holdT||0; const b=bagIn(t); if(k==='m'){ const h=E(HIT,HIT+.12,t)*(1-E(FIX+.7,FIX+1.5,t)), h2=E(BACK,BACK+.12,t)*(1-E(FIX+.7,FIX+1.5,t)), hat=hatOf(A); if(hat){ hat.rotation.z=hat.userData.z0+.20*h+.14*h2; hat.rotation.x=hat.userData.x0+.05*h; } }
      if(b<=.001) return; let [yaw,p]=keyed(HD[k],t,.7);
      /* 打哈欠：吸氣時頭慢慢往後仰，吐氣時往下垂，再輕輕搖一搖 */
      const y0=k==='m'?YM:YA; p+=-.34*IN(y0,y0+1.2,y0+1.9,y0+2.8,t)+.20*IN(y0+2.5,y0+3.2,y0+3.5,y0+4.3,t); yaw+=.05*sin((t-y0)*9)*IN(y0+3.0,y0+3.2,y0+3.7,y0+4.1,t);
      if(t>=HL-.01&&t<HL+.5){ const h=H_(), w=1-E(HL,HL+.45,t); yaw+=(k==='m'?-1:1)*.22*(1-cos(h*.9+(k==='m'?0:.8)))*.5*w; p+=.035*sin(h*1.7+(k==='m'?0:1))*w; }
      for(const a of k==='m'?[CH+5.2,CH+12.4]:[CH+1.8,CH+8.9]) p+=.10*IN(a,a+.25,a+.27,a+.55,t); p+=(t>LG&&t<LG+2||t>CH+14.0&&t<CH+15.2)?.04*sin(t*16):0;
      const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(p,yaw,0,'YXZ')); head.quaternion.slerp(q,b); },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter){ aside(A.out,E(0,.9,t)); const z=max(1-E(SIT-.9,SIT-.3,t),E(EXIT+1,EXIT+1.8,t)); A.out.jupiter.jup.scale.setScalar(max(.001,z)); A.out.jupiter.orbit.root.visible=z>.5; } if(HH()?.props?.door&&(t<ARR||t>EXIT-.6)) approachVisitDoor(HH().props.door,A.out.obj.position); },
    actorEnd(k,A){ A.out.obj.userData.actExit=[]; const hat=hatOf(A); if(hat&&k==='m'){ hat.rotation.z=hat.userData.z0; hat.rotation.x=hat.userData.x0; } },
    props(t,H,K,P){ if(!P.G) return; const o=open(t), T=H.t; if(t>SL+1) P.slept=1; if(P.rack) P.rack.visible=o>.02;
      /* 打開：大望遠鏡先收進圓頂，正面沉到地下，圓頂左右兩片往後轉 */
      const on=o>0; if(P.on!==on){ P.on=on; P.shell.visible=P.room.visible=on; P.solid.forEach((q,i)=>q.visible=on?false:P.vis[i]); P.kids.forEach(q=>q.visible=!on); }
      const tuck=max(E(OPEN-1.0,OPEN-.1,t)*(1-E(CLOSE+3.0,CLOSE+3.9,t)),0); if(P.tube){ P.tube.scale.setScalar(max(.001,1-tuck)); P.tube.visible=tuck<.995; }
      const dn_=-LIFT*E(.0,.72,o); P.front.position.y=dn_; if(P.entry){ P.y0??=P.entry.position.y; P.entry.position.y=P.y0+dn_; P.entry.visible=dn_>-LIFT+.02; } P.front.visible=dn_>-LIFT+.02; const a=E(.18,1,o)*PI/2, s=1+.045*E(.18,.35,o); P.left.rotation.y=-a; P.right.rotation.y=a; P.left.scale.set(s,1+.02*(s>1),s); P.right.scale.copy(P.left.scale); P.left.visible=P.right.visible=o<.998;
      /* 行星：慢慢自轉；靠近時輕輕晃 */
      for(const n in P.planets){ const q=P.planets[n]; q.b.rotation.y=T*(n==='木星'?.16:.11)+(n==='木星'?2.2:n==='地球'?2.9:n==='火星'?2.4:n==='海王星'?2.2:0); if(q.cloud) q.cloud.rotation.y=T*.16; for(const [m,d,s,a] of q.moons){ const c=T*s+a; if(n==='地球') m.scale.setScalar(max(.001,1-IN(J1+1,J1+2,JL+.5,JL+1.5,t))); m.position.set(cos(c)*d,sin(c)*d*.10,sin(c)*d); } q.hang.rotation.set(0,0,0); }
      const ur=P.planets['天王星'].hang, sw=bump(t); ur.rotation.z+=sw*.45; ur.rotation.x-=sw*.85;
      { const v=1-IN(PT+.2,PT+1.4,PE-1.4,PE-.1,t); for(const m of P.rails){ m.opacity=v; m.visible=v>.01; } }   // 帶過行星時軌道先淡掉，不擋在行星前面
      P.planets['土星'].ring.material.uniforms.glow.value=.55*IN(S1+.3,S1+1.2,HIT,HIT+1,t)*(.75+.25*sin(t*4));
      /* 睡袋：捲著 → 抱起來 → 放下、往前滾開 */
      const lit=E(LIT-.15,LIT+.25,t)*(1-E(CLOSE+3,CLOSE+3.2,t)), dim=1-.45*E(LIE,LIE+2,t)-.33*E(SL,SL+3.5,t);
      const have=E(GR+.75,GR+1.0,t), drop=E(LAY+.25,LAY+.95,t);
      for(const k of KS){ const g=P.roll[k], j=k==='m'?0:1, U=j?U2:U1, u=E(U,U+1.5,t), b=P.bed[k]; g.visible=u<.995&&o>.02; const p=V(ROLL[k][0],P.fl+.040+RACK,ROLL[k][1]); let yaw=PI/2; if(have>0){ const c=H.front('m',0,.350+j*.178,.335,T); p.lerp(c,have); yaw=PI/2+(H.pos('m',T).yaw-PI/2+PI-PI)*have; if(abs(yaw)>9) yaw=0; } if(drop>0){ p.lerp(V(BX[k],P.fl+.040,HEADZ+.03),drop); p.y+=.05*sin(PI*drop); yaw*=1-drop; }
        const r=1-.72*u; p.z+=u*b.L; if(u>0) p.y=P.fl+.040*r+.012; g.position.copy(p); g.rotation.set(0,yaw,0); g.scale.set(1,r,r); g.userData.pillow.visible=u<.004; b.sheet.scale.z=max(.001,u*b.L); b.g.visible=u>.002&&o>.02; b.pil.visible=u>=.004; b.pil.position.y=.040+.062*(1-E(U,U+.45,t));
        const inb=E(SIT+.45,SIT+1.15,t), L=max(0,lieOf(k,t)), Lz=.285+.115*min(1,L)-.045*IN(CN-.1,CN+1,SL-.6,SL+1.0,t), br=.5-.5*cos((t-SL)*2*PI/3.4), belly=(k==='m'?.13:.06)*br*E(SL,SL+1.2,t); b.cov.visible=inb>.01; b.cov.scale.set((.55+.45*inb)*(k==='a'?.96:1),max(.02,inb)*(1+belly)*(.84+.16*min(1,L)),Lz*inb+.001); b.cuff.position.z=-1; b.cuff.scale.z=.155/Lz; b.cov.rotation.y=0; }
      /* 露營燈 */
      { const up=E(GR+.8,GR+1.05,t), down=E(Q+.55,Q+1.0,t), p=V(LAMP0[0],P.fl,LAMP0[1]); if(up>0&&PP().a?.on) p.lerp(H.palm('a',0).add(V(0,-.108,0)),up); if(down>0) p.lerp(V(LAMP1[0],P.fl,LAMP1[1]),down); P.lamp.g.position.copy(p); P.lamp.g.rotation.z=.16*sin(t*5)*up*(1-down)*IN(W7,W7+.5,aw-.4,aw+.2,t); P.lamp.g.visible=o>.02; const f=lit*dim*(1+.05*sin(t*7)+.03*sin(t*11.3)); P.lamp.glass.emissiveIntensity=2.2*f; P.lamp.halo.material.opacity=.34*f; P.lamp.pool.material.opacity=.62*f; P.lamp.pool.visible=P.lamp.halo.visible=f>.01; }
      /* 燈亮以後室內暗一點 */
      const dusk_=1-.28*lit-.14*lit*E(SL,SL+3.5,t); P.room.children[0].material.color.setScalar(1.08*dusk_); P.floor_.material.emissiveIntensity=1.75*dusk_; P.stars.U.b.value=.55+.45*dusk_; { const C=globalThis.__cam; P.stars.U.D.value=(globalThis.innerHeight||800)*min(2,globalThis.devicePixelRatio||1)*.5*(C?C.projectionMatrix.elements[5]:2)*P.room.getWorldScale(V()).x; }
      /* 外面的夜色：只壓暗館外，不碰室內；人在門外時一起變暗，進館後恢復 */
      { const k=skyK(t); P.night.A.opacity=k*(.58+.14*o); P.night.B.opacity=k*.34*(1-E(.15,.6,o)); P.night.g.visible=k>.005; for(const q of P.posts){ q.visible=k>.35; q.material.opacity=.85*E(.35,.95,k); } }
      /* 木星降到身邊再升回去：線跟著放長；靠近人的時候衛星先收起來 */
      { const q=P.planets['木星'], J=P0['木星'], y=jy(t), dy=y-J.y; q.y0??=q.g.position.y; q.g.position.y=q.y0+dy; const l=-(q.y0+J.r*1.12); q.str.scale.y=(l-dy)/l; const w=max(.001,1-E(0,.35,-dy)); for(const [m] of q.moons) m.scale.setScalar(w); const near=IN(J1+2.4,J1+3.4,JL,JL+1,t); q.hang.rotation.x*=1-near; q.hang.rotation.z=q.hang.rotation.z*(1-near)+jsw(t); }
      /* 木星降下來時，地球往上升一點（像滑輪），不擋住兩個人 */
      { const q=P.planets['地球'], J=P0['地球'], dy=.42*IN(J1+.8,J1+3.4,JL-.2,JL+2.4,t); q.y0??=q.g.position.y; q.g.position.y=q.y0+dy; const l=-(q.y0+J.r*1.12); q.str.scale.y=(l-dy)/l; }
      /* 行星的線（01-02 家長：歪歪的）：不晃，而且在畫面上永遠是直的（鏡頭往下看時，旁邊的直線會被透視拉斜）；正在被推、被撞的那顆除外 */
      { const C=globalThis.__cam, d0=V(0,1,0); if(C) for(const n in P.planets){ const q=P.planets[n], free=n==='木星'?1-IN(J1+2.4,J1+3.4,JL,JL+1,t):n==='天王星'?1-min(1,abs(sw)*60):1, b=V(0,q.str.geometry.attributes.position.getY(1)*q.str.scale.y,0); q.str.quaternion.identity(); q.str.position.set(0,0,0); if(free<.01) continue; const B=q.hang.localToWorld(b.clone()), nn=V(0,1,0).applyQuaternion(C.quaternion).cross(B.clone().sub(C.position)).normalize(), d=V(0,1,0); d.addScaledVector(nn,-d.dot(nn)).normalize(); if(d.y<.95) continue; q.str.quaternion.slerp(new THREE.Quaternion().setFromUnitVectors(d0,q.hang.worldToLocal(B.clone().add(d)).sub(b).normalize()),free); q.str.position.copy(b).sub(b.clone().applyQuaternion(q.str.quaternion)); } }
      /* 數行星：亮一下、變暗 */
      for(const n in P.planets){ const q=P.planets[n], v=glowOf(n,t); if(q.v===v) continue; q.v=v; for(const o of [q.b,q.cloud,q.ring,...q.moons.map(m=>m[0])]) if(o) o.material.uniforms.b.value=v; }
      { const at_=CT.map(a=>E(a-1.05,a,t)), p=at_.reduce((x,y)=>x+y,0), i=max(0,at_.findLastIndex(v=>v>0)), mv=at_[i]>0&&at_[i]<1?min(1,at_[i]*8):0, a=E(CN+.4,CN+.9,t), sum=(x,y)=>CT.reduce((v,c)=>v+E(c-x,c+y,t),0), wave=q=>{ const u=(t-CT[7]-.9)/1.9*9-1; return u>-1&&u<10?exp(-((u-q)*(u-q))/1.4):0; };
        /* 流星（01-02 家長）：劃過去、碰到行星就消失，線不留在天空；八顆都亮了以後，光從水星到海王星輕輕傳一遍 */
        P.trail.tick(p,a,sum(.72,.32),sum(.50,.95),t,mv,ORDER.map((n,q)=>(.20*E(CT[q]-.05,CT[q]+.6,t)+.55*beat(n,t)+.35*wave(q))*(1-E(CH,CH+3,t))));
        ORDER.forEach(n=>P.planets[n].ax.scale.setScalar(1+(P0[n].r<.14?.26:.09)*beat(n,t))); }
      /* 手影 */
      { const v=E(C+1.0,C+2.0,t)*(1-E(LG+.6,LG+2.2,t)); P.shade.m.visible=v>.005; if(v>.005){ const on=IN(C+2.2,C+2.5,C+9.6,C+10,t), u=(t-C-2.3)/1.44, hop=abs(sin(PI*u)), run=E(C+2.4,C+10,t), up=max(0,cos(PI*((u%1+1)%1))), fly=max(0,min(1,(t-WING-.3)/5.6));
          /* 一起飛：大鳥從左邊低低飛來 → 兔子跳上去 → 往右、轉身往左、再轉身往右飛出去 */
          const g=t-TG, RIDE=TG+2.4, path=[[0,-58,.50],[1.2,-26,.42],[2.4,5,.33],[3.6,26,.46],[4.5,24,.56],[5.7,-8,.56],[6.6,-20,.46],[7.6,12,.42],[8.8,66,.60]], at_=x=>{ let n=0; while(n<path.length-2&&x>=path[n+1][0]) n++; const A=path[max(0,n-1)], B_=path[n], C_=path[n+1], D_=path[min(path.length-1,n+2)], w=max(0,min(1,(x-B_[0])/(C_[0]-B_[0]))); return [1,2].map(c=>.5*(2*B_[c]+(C_[c]-A[c])*w+(2*A[c]-5*B_[c]+4*C_[c]-D_[c])*w*w+(3*B_[c]-A[c]-3*C_[c]+D_[c])*w*w*w)); };
          const duo=g>0, [ba,by]=duo?at_(g):[-50+112*fly,.60+.08*sin(PI*fly)], turn_=1-2*E(3.7,4.5,g)+2*E(5.9,6.7,g), dir=abs(turn_)<.16?.16*(turn_<0?-1:1):turn_, ra=11, ry=.20+.13*hop*on+.035*abs(sin(t*3.2))*IN(WING+1,WING+1.4,TG,TG+.4,t), j=E(RIDE-.65,RIDE,t), seat=[ba+dir*2.2,by+.085], ride=t>RIDE;
          P.shade.draw({glow:v*(1+.05*sin(t*7)),hare:{k:E(C+1.3,C+2.0,t),a:(-25+36*run)+(seat[0]-ra)*j,y:ry+(seat[1]-ry)*j+.16*sin(PI*j)*(ride?0:1),up:ride?.12*sin(t*4):up*.6*on+.5*IN(RIDE-.65,RIDE-.4,RIDE-.2,RIDE,t),ear:.10*sin(t*6)+(ride?.35:0),dir:ride?dir:1,s:1-.34*j},
            bird:{k:duo?E(0,.5,g):E(WING+.3,WING+1.0,t)*(1-E(TG-.6,TG-.1,t)),a:ba,y:by+.03*sin(t*4.3)*(duo?0:1),dir,flap:duo?-.16+.44*cos((t-TG-.72)*2*PI/1.45):.12+.72*cos((t-WING-.72)*2*PI/1.45)}}); } }
      /* 捲起來的睡袋：等小朋友點 */
      { const G_=H.goN||0; [[P.hint,H0],[P.hintL,HL]].forEach(([F,T0],n)=>{ const w=H.holding&&G_===n?E(.1,1.2,H.hT||0):G_>n&&t>=T0?1-E(T0,T0+.35,t):0; hintAt(F,w,H.hT||0,G_>n&&t>=T0?(t-T0)/.55:0); const R_=n===1?P.ringL:null; if(R_){ R_.visible=w>.01; R_.material.opacity=w*(.62+.30*sin((H.hT||0)*2.2)); } }); }
      const c=globalThis.__actClose??={k:0,at:V()}, q=cam(t), f=H.S.localToWorld(V(0,0,1)).sub(H.S.localToWorld(V())); c.cine=1; c.front=1; c.k=E(0,1.2,t)*(1-E(END-.9,END-.05,t)); c.at=H.S.localToWorld(q.at); c.yaw=Math.atan2(f.x,f.z)+q.yaw*D2; c.el=q.el*D2; c.w=q.w; c.h=q.h; },
    end(H){ const P=H.props; if(P?.shade){ P.shade.m.material.map.dispose(); } if(P?.slept) globalThis.__wcAfterStayover?.();   /* 第一次夜宿結束 → 行星換班提示卡（planet.js） */ for(const k of KS) if(PP()[k]?.out?.obj) mark(PP()[k].out.obj,0); globalThis.__astroOpen=null; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } if(!P?.G) return; P.solid.forEach((q,i)=>q.visible=P.vis[i]); P.kids.forEach(q=>q.visible=true); if(P.tube){ P.tube.scale.setScalar(1); P.tube.visible=true; } if(P.entry){ P.entry.position.y=P.y0??P.entry.position.y; P.entry.visible=true; }
      shellMark(P.shell,false); for(const g of [P.room,P.shell]){ g.removeFromParent(); g.traverse(o=>{ o.geometry?.dispose(); }); } P.mats.forEach(m=>m.dispose()); P.room.traverse(o=>{ const m=o.material; m?.dispose?.();   /* 行星、牆的貼圖留著，下次不用重抓 */ }); } };
}
/* 市長頭上的帽子（整組歪一下再扶正） */
function hatOf(A){ if(A._hat!==undefined) return A._hat; let h=A.headwear?.isObject3D?A.headwear:null; A.head.traverse(o=>{ if(!h&&/帽|hat|headwear/i.test(o.name||'')) h=o; }); if(h){ h.userData.z0=h.rotation.z; h.userData.x0=h.rotation.x; } return A._hat=h; }
/* 等小朋友點睡袋 */
const TAPS=[['sleep',()=>[-1.38,.12,.03],[.66,.50,.90]],['lamp',()=>[LAMP1[0],.08,LAMP1[1]],[.42,.34,.42]]];
export function nightTap(ray,lot,say=(run)=>run()){ const h=xmasShow(), q=TAPS[h?.goN||0]; if(h?.act!=='xPlanetNight'||!h.holding||!h.S||!q) return false; const box=new THREE.Box3(), [x,y,z]=q[1](); box.setFromCenterAndSize(h.S.localToWorld(V(x,(h.props.fl||.1)+y,z)),V(...q[2])); if(!ray.intersectsBox(box)) return false; say(()=>actGo(),q[0]); return true; }
export const PLANETNIGHT={xPlanetNight:make};
