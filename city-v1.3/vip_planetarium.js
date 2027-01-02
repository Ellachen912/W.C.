/* 01-02 階段15-6 天文館夜宿（家長同意的分鏡、室內平面圖）：
   門口看著天色縮時變黑 → 門打開、小跑步進館，圓頂和正面打開 → 水星蹲著看 → 地球邊走邊聊 → 木星「好大」→ 土星學光環轉圈，市長撞到天王星
   → 搖晃等小朋友點捲起來的睡袋 → 市長抱兩個睡袋、Avery 提露營燈 → 鋪好、點燈、坐在睡袋裡聊天 → 伸懶腰、打哈欠、躺下
   → 市長先睡著，木星掉下來變成抱枕 → 搖醒、大笑、抱著木星睡著 → 圓頂關上、天亮、走出來。
   舞台座標：原點＝星象館（右格大圓頂）的中心，+z 是正門。只有天文台 Lv2 起。模型在 s2_astro.js 的 planetarium()，這裡在演出時把它切成前後兩半來開合，演完還原。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { makeHint, hintAt } from './vip_cart.js?v=astro0102i';
import { visitDoorFor, approachVisitDoor } from './visit-doors.js?v=fd5';
import { actGo, xmasShow } from './vip_xmas_acts.js?v=astro0102i';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min,hypot,abs,sqrt,exp}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), KS=['m','a'], D2=PI/180;
export const ASTRO_AT=[4.29,-.9];          // 星象館中心在天文台圖紙上的位置（CB-.15,-.9）
const R=1.75, RI=1.70, FLOOR=.245, WALK=.25, JOG=.42, LIFT=1.80;

/* ---------- 平面圖（家長 01-02 確認）：[名字, x, z, 離地多高（球底）, 半徑, 顏色] ---------- */
const PLAN=[['水星',-1.10,.55,.32,.08,'#bdb7bb'],['金星',-1.15,-.70,1.15,.15,'#ffd278'],['地球',-.75,-.30,.55,.17,'#479dfb'],['火星',-.35,-1.25,1.25,.12,'#f77746'],
  ['木星',.20,-.80,.95,.36,'#ffcb91'],['土星',.95,-.05,.78,.22,'#ffe29b'],['天王星',1.28,.70,.36,.18,'#7ae6e8'],['海王星',1.05,-.90,1.28,.18,'#4266ff']];
const P0=Object.fromEntries(PLAN.map(([n,x,z,h,r])=>[n,{x,y:h+r,z,r}]));
const ROLL={m:[-1.385,-.125],a:[-1.385,.185]}, RACK=.070, LAMP0=[-1.28,-.44], LAMP1=[.02,.40], BX={m:-.19,a:.19}, HIPZ=-.02, HEADZ=-.42, FOOTZ=.30, BALL=.105;

/* ---------- 貼圖 ---------- */
const canvas=(w,h,f)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; };
const seeded=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* 行星、絨布牆、地毯的貼圖（01-02 家長：行星要精緻、牆面要有質感會吸光、只散布一些星星）：tools/astro/make_textures.py 產生 */
const PIC={}, pic=n=>PIC[n]??=(()=>{ const t=new THREE.TextureLoader().load('./models/astro/'+n+'?v=2'); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t; })();
const quilt=(c,d)=>canvas(256,256,(g,w,h)=>{ g.fillStyle=c; g.fillRect(0,0,w,h); for(let y=0;y<h;y+=64){ const q=g.createLinearGradient(0,y,0,y+64); q.addColorStop(0,'rgba(20,16,30,.34)'); q.addColorStop(.22,'rgba(255,255,255,.10)'); q.addColorStop(.5,'rgba(255,255,255,.14)'); q.addColorStop(1,'rgba(20,16,30,.30)'); g.fillStyle=q; g.fillRect(0,y,w,64); } g.fillStyle=d; const r=seeded(9); for(let n=0;n<12;n++){ const x=30+(n%3)*82+((n/3|0)%2)*38, y=32+(n/3|0)*64, R0=6.5; g.beginPath(); for(let i=0;i<10;i++){ const a=i*PI/5-PI/2, q=i%2?R0*.45:R0; g.lineTo(x+q*cos(a),y+q*sin(a)); } g.fill(); } const im=g.getImageData(0,0,w,h); for(let i=0;i<im.data.length;i+=4){ const k=1+(r()-.5)*.07; for(let j=0;j<3;j++) im.data[i+j]*=k; } g.putImageData(im,0,0); });
const glowTex=()=>canvas(128,128,g=>{ const q=g.createRadialGradient(64,64,2,64,64,64); q.addColorStop(0,'rgba(255,226,150,1)'); q.addColorStop(.35,'rgba(255,200,110,.45)'); q.addColorStop(1,'rgba(255,180,90,0)'); g.fillStyle=q; g.fillRect(0,0,128,128); });
const mk=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
const put=(p,geo,m,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(geo,m.isMaterial?m:mk(m)); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; p.add(o); return o; };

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
function orb(map,{air='#000000',k=0,amb=.20,clear=false}={}){ return new THREE.ShaderMaterial({transparent:clear,depthWrite:!clear,uniforms:{map:{value:map},L:SPOT_L,air:{value:new THREE.Color(air)},k:{value:k},amb:{value:amb}},
  vertexShader:'varying vec2 vU; varying vec3 vN,vP; void main(){ vU=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
  fragmentShader:'uniform sampler2D map; uniform vec3 L,air; uniform float k,amb; varying vec2 vU; varying vec3 vN,vP; void main(){ vec3 n=normalize(vN), v=normalize(cameraPosition-vP); vec4 c=texture2D(map,vU); float d=smoothstep(-.38,.95,dot(n,L)), f=1.-max(dot(n,v),0.); vec3 o=c.rgb*(amb+.80*d*vec3(1.,.965,.91))*(1.-.42*f*f*f); o+=air*k*pow(f,2.6)*(.18+.82*d); gl_FragColor=vec4(o,c.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}); }
const ringMat=(map,r)=>new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,uniforms:{map:{value:map},L:SPOT_L,r:{value:r},glow:{value:0}},
  vertexShader:'varying vec2 vU; varying vec3 vP; void main(){ vU=uv; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz-(modelMatrix*vec4(0.,0.,0.,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*p; }',
  fragmentShader:'uniform sampler2D map; uniform vec3 L; uniform float r,glow; varying vec2 vU; varying vec3 vP; void main(){ vec4 c=texture2D(map,vU); float b=dot(vP,L), s=length(vP-L*b), sh=b<0.?smoothstep(r*.90,r*1.06,s):1.; gl_FragColor=vec4(c.rgb*mix(.22,.90+glow,sh),c.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'});
const MAKE={'水星':['mercury',.03],'金星':['venus',.05,'#ffdf9c',.34],'地球':['earth',.41,'#7fbcff',.62],'火星':['mars',.44,'#ffb184',.22],'木星':['jupiter',.055,'#ffe2b8',.14],'土星':['saturn',.44,'#ffe9b8',.14],'天王星':['uranus',1.35,'#c9fbff',.34],'海王星':['neptune',.49,'#86aaff',.50]};
function planet([n,x,z,h,r]){ const g=new THREE.Group(), [file,tilt,air,k]=MAKE[n], ax=new THREE.Group(), ball=(q,m,p=ax)=>{ const o=put(p,new THREE.SphereGeometry(q,q>.1?64:28,q>.1?44:18),m); o.castShadow=o.receiveShadow=false; return o; }; ax.rotation.set(n==='土星'?.10:0,0,-tilt); g.add(ax);
  const b=ball(r,orb(pic(file+'.jpg'),{air,k})), o={n,g,b,ax,moons:[]};
  if(n==='地球'){ o.cloud=ball(r*1.018,orb(pic('earth-clouds.webp'),{amb:.24,clear:true})); o.cloud.renderOrder=1; }
  if(n==='土星'){ const G=new THREE.RingGeometry(r*1.24,r*2.02,128,1), P=G.attributes.position, U=G.attributes.uv; for(let i=0;i<P.count;i++) U.setXY(i,(hypot(P.getX(i),P.getY(i))/r-1.24)/.78,.5); const q=o.ring=new THREE.Mesh(G,ringMat(pic('saturn-ring.webp'),r)); q.rotation.x=-PI/2+.16; q.renderOrder=1; ax.add(q); }
  /* 地球的月亮、木星的四顆大衛星：小小的繞著走，也讓木星看起來更大 */
  for(const [R1,d,s,a] of n==='地球'?[[.040,.255,.20,2.2]]:n==='木星'?[[.021,.425,.42,.4],[.018,.465,.33,2.1],[.029,.515,.24,3.9],[.026,.565,.17,5.4]]:[]){ const m=ball(R1,orb(pic('mercury.jpg'),{amb:.24}),g); if(n==='木星') m.material.uniforms.air.value.set('#e8c48a'), m.material.uniforms.k.value=.25; o.moons.push([m,d,s,a]); }
  /* 掛鉤 */
  const br=mk('#b0905a',{roughness:.75,metalness:.25}), cp=put(g,new THREE.CylinderGeometry(r*.10,r*.17,r*.07,20),br,0,r*1.005,0), hk=put(g,new THREE.TorusGeometry(max(.008,r*.06),max(.0018,r*.014),8,18),br,0,r*1.09,0); cp.castShadow=hk.castShadow=false; return o; }

/* ---------- 時間表 ---------- */
const len=L=>{ const c=new THREE.CatmullRomCurve3(L.map(([x,z])=>V(x,0,z)),false,'centripetal'); return c.getLength(); };
function make(){
  const ST={m:[-.20,3.35],a:[.20,3.35]}, move={m:[[...ST.m,.55]],a:[[...ST.a,-.55]]}, runs={m:[],a:[]}, at={m:ST.m,a:ST.a};
  /* 走一段：整段同一個自然速度，只有頭尾各 .25 秒銜接，不特別放慢（01-02 家長）；回傳到達的時間 */
  const go=(k,t0,pts,yaw,spd=WALK)=>{ const c=[at[k],...pts], T=max(.6,len(c)/spd+.25), t1=t0+T; move[k].push({t0,t1,curve:c,yaw,steady:min(.3,.25/T)}); at[k]=c.at(-1); if(spd>.3) runs[k].push([t0,t1]); return t1; };
  const turn=(k,t0,t1,yaw)=>move[k].push([t0,t1,...at[k],yaw,1]);
  /* 第一段：參觀 */
  const IN0=6, ia=go('a',IN0,[[.12,2.75],[.10,1.9],[.22,1.02]],-.10,JOG), im=go('m',IN0+.75,[[-.10,2.75],[-.10,1.9],[-.24,1.02]],.10,JOG), OPEN=IN0+3.3, ARR=max(ia,im), WOW=ARR+.25;
  const W1=WOW+3.1, M1=max(go('m',W1,[[-.52,.35],[-.80,.16]],-.55),go('a',W1+.3,[[-.10,.80],[-.62,.58]],-1.35))+.1;
  const W2=M1+5.0, E1=max(go('m',W2,[[-1.02,-.02],[-1.07,-.28]],.95),go('a',W2+.2,[[-.45,.22],[-.43,-.24]],-.95));
  const W3=E1+4.4, J1=max(go('m',W3+.3,[[-.80,-.55],[-.22,-.60]],.85),go('a',W3,[[.05,-.42],[.58,-.56]],-.85))+.1;
  const W4=J1+5.4, S1=go('a',W4,[[.80,-.30],[.84,.0]],0)+.3, mS=go('m',W4+.2,[[-.14,.0],[.26,.60]],.25)+.3;
  const HIT=mS+4.0; move.m.push([mS+.3,HIT,.985,.70,.25,1]); at.m=[.985,.70]; const BACK=HIT+1.25, FIX=HIT+2.6, LAUGH=HIT+5.0;
  turn('m',LAUGH-1.3,LAUGH-.3,-1.0); go('a',max(HIT+1.0,S1+7.3),[[.55,.30],[.44,.70]],1.0);
  const W5=LAUGH+2.6, H0=max(go('m',W5+.5,[[.55,1.08],[-.05,.98],[-.25,.58]],-.15),go('a',W5,[[.30,.52],[.20,.52]],-.30))+1.0;
  /* 第二段：打地鋪 */
  const B=H0, NOD=B+.25, W6=B+1.5, GR=max(go('m',W6,[[-.70,.22],[-1.08,.04]],-1.25),go('a',W6+.2,[[-.35,-.12],[-.99,-.52]],-1.20))+.1;
  const W7=GR+2.6, LAY=go('m',W7+1.0,[[-.85,-.22],[BX.m,-.63]],0)+.1, aw=go('a',W7,[[-.50,-.90],[.25,-.92],[.62,-.35],[.55,.24]],-1.0);
  const U1=LAY+1.3, SIDE=U1+2.0; go('m',SIDE+.6,[[0,-.66],[BX.a,-.63]],0); const U2=SIDE+3.5, UP=U2+1.9;
  const Q=max(go('a',max(UP-.6,aw+.3),[[.44,.46],[.29,.50]],-1.20)), LIT=Q+2.0, backM=go('m',UP+.9,[[0,-.70],[BX.m,-.62]],0);
  const sm=go('m',max(backM+.2,LIT-.2),[[BX.m,-.30],[BX.m,HIPZ]],0), sa=go('a',LIT+1.9,[[.50,.30],[.44,.06],[BX.a,HIPZ]],0), SIT=max(sm,sa)+.3;
  const C=SIT+2.0, RING=C+5.4, FUN=RING+3.2, YS=FUN+3.0, YW=YS+4.0, LIE=YW+4.2, SL=LIE+2.6, FALL=SL+6.4, LAND=FALL+.95, HUG=LAND+1.7, WAKE=HUG+6.0, START=WAKE+3.2, HA=START+2.0, FIN=HA+2.9, CLOSE=FIN+6.0, DAWN=CLOSE+2.6, EXIT=CLOSE+4.2;
  for(const k of KS){ const x=k==='m'?-.13:.13; move[k].push([CLOSE+3.3,CLOSE+3.32,x,2.10,0,1]); at[k]=[x,2.10]; } const ea=go('a',EXIT,[[.14,2.7],[.20,3.35]],-.4), em=go('m',EXIT+.5,[[-.14,2.7],[-.20,3.35]],.4), END=max(ea,em)+1.6;

  /* ---------- 姿勢 ---------- */
  const look={}, face={}, fx={}, hands={m:[[],[]],a:[[],[]]}, nod={m:[],a:[]}, lean={m:[],a:[]}, squat={m:[],a:[]}, twist={m:[],a:[]}, tilt={m:[],a:[]};
  const pt=n=>()=>{ const p=P0[n]; return V(p.x,fl()+p.y,p.z); }, fl=()=>HH()?.props?.fl??.1, mate='mate', dn=(x,y,z)=>()=>V(x,fl()+y,z), skyUp=k=>()=>HH().front(k,0,1.25,1.2);
  const both=(o,...L)=>KS.forEach(k=>o[k].push(...L.map(a=>[...a])));
  look.m=[[0,mate],[1.4,()=>V(0,1.9,.2)],[4.3,mate],[IN0,null],[ARR,()=>V(.2,1.35,-.9)],[WOW+2.3,mate],[W1,null],[M1,pt('水星')],[M1+3.1,mate],[W2,null],[W2+1.0,pt('地球')],[E1+.1,mate],[E1+1.8,pt('地球')],[E1+2.9,mate],[W3,null],[W3+1.6,mate],[W3+2.6,null],[J1,pt('木星')],[J1+3.0,mate],[W4,null],[W4+2.2,()=>HH().front('a',0,.6,0)],[mS,mate],[mS+.5,null],[HIT+.25,pt('天王星')],[FIX,()=>HH().front('m',0,.62,1)],[LAUGH-.4,mate],[W5,null],[W5+2.6,mate],[H0-.8,()=>waitLook('m')],[B,mate],[W6,null],[GR-.2,dn(ROLL.m[0],.05,.02)],[GR+1.9,mate],[W7,null],[LAY,dn(BX.m,.03,-.15)],[SIDE+.2,mate],[SIDE+1.0,dn(BX.a,.03,-.15)],[UP+.1,mate],[UP+.9,null],[LIT-.5,dn(...[LAMP1[0],.05,LAMP1[1]])],[LIT+1.0,mate],[sm-1.2,null],[SIT-.2,mate]];
  look.a=[[0,mate],[1.6,()=>V(0,1.9,.2)],[4.3,mate],[IN0,null],[ARR,()=>V(.2,1.35,-.9)],[WOW+2.3,mate],[W1,null],[M1,pt('水星')],[M1+3.1,mate],[W2,null],[W2+1.2,pt('地球')],[E1+.1,mate],[E1+2.0,pt('地球')],[E1+2.9,mate],[W3,null],[W3+1.4,mate],[W3+2.4,null],[J1,pt('木星')],[J1+1.2,mate],[J1+1.9,pt('木星')],[J1+3.0,mate],[W4,null],[S1-.4,pt('土星')],[S1+.6,null],[HIT+.5,mate],[W5,null],[W5+2.6,mate],[H0-.8,()=>waitLook('a')],[B,mate],[W6,null],[GR-.2,dn(LAMP0[0],.05,LAMP0[1])],[GR+1.9,mate],[W7,null],[W7+2.5,mate],[W7+3.8,null],[aw-.2,()=>HH().front('m',0,.40,.2)],[UP-.4,null],[Q-.2,dn(LAMP1[0],.05,LAMP1[1])],[LIT+.9,mate],[LIT+1.9,null],[SIT-.2,mate]];
  const waitLook=k=>{ const h=HH().holdT||0, u=(h+(k==='m'?0:1.6))%6.4; return u<2.6?V(-1.38,fl()+.06,.03):u<4.6?HH().front(k==='m'?'a':'m',0,.6,.05):HH().front(k,0,.62,1.2); };
  both(nod,[4.6,4.85,4.87,5.15,.13],[M1+3.5,M1+3.75,M1+3.77,M1+4.05,.12],[NOD+.1,NOD+.35,NOD+.37,NOD+.65,.13],[LIT+1.1,LIT+1.35,LIT+1.37,LIT+1.65,.10]);
  both(nod,[1.5,2.0,3.8,4.3,-.12],[ARR,ARR+.5,WOW+1.9,WOW+2.4,-.16],[J1,J1+.5,J1+2.5,J1+3.0,-.18]); nod.m.push([E1+1.0,E1+1.2,E1+1.22,E1+1.45,.10]); nod.a.push([E1+3.3,E1+3.5,E1+3.52,E1+3.75,.10],[S1-.4,S1,S1+.3,S1+.7,-.14]);
  both(lean,[WOW,WOW+.35,WOW+1.3,WOW+1.9,-.13],[M1+.3,M1+1.0,M1+2.7,M1+3.3,.16]); both(squat,[M1,M1+.8,M1+4.1,M1+4.8,.72],[GR,GR+.7,GR+1.0,GR+1.7,.85]);
  squat.m.push([LAY+.1,LAY+.8,SIDE-.1,SIDE+.5,.85],[SIDE+2.5,SIDE+3.2,UP,UP+.7,.85]); lean.m.push([U1,U1+.7,U1+1.1,U1+1.7,.30],[U2,U2+.7,U2+1.1,U2+1.7,.30]); squat.a.push([Q,Q+.7,LIT+.2,LIT+.9,.85]);
  both(lean,[HA-.1,HA+.1,HA+.1,HA+.2,0]);
  const talk=(k,L)=>L.map(([a,b])=>[[a,'talk'],[b,'smile']]).flat();
  face.m=[[0,'smile'],[ARR,'oh'],[WOW+1.9,'smile'],...talk('m',[[W2+2.0,E1+1.0],[E1+2.9,E1+3.3]]),[J1+.2,'oh'],[J1+2.3,'laugh'],[J1+4.2,'smile'],[HIT,'oh'],[BACK,'squeeze'],[BACK+.7,'oh'],[FIX+.4,'focus'],[FIX+1.9,'smile'],[LAUGH,'laugh'],[LAUGH+2.3,'smile'],[LAY+.3,'focus'],[UP,'smile'],...talk('m',[[C+3.8,C+5.2],[RING+.2,RING+2.0]]),[FUN,'laugh'],[FUN+2.3,'smile'],[YS+.3,'calm'],[YS+2.8,'smile'],[YW+1.4,'oh'],[YW+2.9,'smile'],[LIE+1.9,'calm'],[START,'oh'],[HA,'laugh'],[FIN+.4,'smile'],[FIN+2.4,'calm'],[CLOSE+3.3,'smile']];
  face.a=[[0,'smile'],[ARR,'oh'],[WOW+1.9,'smile'],...talk('a',[[E1+1.2,E1+2.6]]),[J1+.3,'oh'],[J1+1.3,'laugh'],[J1+4.0,'smile'],[S1+.4,'laugh'],[HIT+.3,'oh'],[HIT+2.2,'smile'],[LAUGH,'laugh'],[LAUGH+2.3,'smile'],[LIT,'oh'],[LIT+.7,'smile'],...talk('a',[[C+.3,C+3.4]]),[RING+1.2,'laugh'],[FUN+2.4,'smile'],[YS+.9,'calm'],[YS+3.3,'smile'],[YW,'oh'],[YW+1.5,'smile'],[LIE+1.9,'calm'],[SL+.8,'normal'],[LAND-.05,'oh'],[HUG+1.5,'smile'],[WAKE,'sayA'],...talk('a',[[WAKE+1.2,START-.2]]),[HA,'laugh'],[FIN+.4,'smile'],[FIN+2.6,'calm'],[CLOSE+3.3,'smile']];
  fx.m=[[WOW+.1,'startle',[]],[J1+2.3,'star','only'],[HIT+.1,'startle',[]],[LAUGH+.1,'laugh','only'],[NOD,'star','only'],[FUN+.1,'laugh','only'],[START,'startle','only'],[HA+.1,'laugh','only']];
  fx.a=[[WOW+.1,'startle',[]],[J1+2.3,'star','only'],[LAUGH+.1,'laugh','only'],[NOD,'star','only'],[LIT,'idea','only'],[FUN+.1,'laugh','only'],[LAND,'startle','only'],[HA+.1,'laugh','only']];
  const big=(s,y)=>[s*(y>.55?.305:.335),y,.055], A2=(k,i)=>i?-1:1;
  for(const k of KS) for(const i of [0,1]){ const s=A2(k,i), m=k==='m', h=hands[k][i], arms=(y,w=.085,z=.25)=>()=>HH().front(k,s*w,y,z), w=m?0:1;
    h.push([M1+.5,M1+1.1,[s*.075,.27,.17]],[M1+3.9,M1+4.5,null]);                                        // 蹲著：手放膝蓋
    if(m) h.push([E1+.1,E1+.6,i?null:[.15,.38,.15]],[E1+1.1,E1+1.6,null]); else h.push([E1+1.3,E1+1.8,i?[-.15,.38,.15]:null],[E1+2.4,E1+2.9,null]);   // 說話時手比一比
    h.push([J1+.3+w*.9,J1+1.1+w*.9,big(s,m?.53:.62)],[J1+3.9,J1+4.6,null]);                                // 好大！
    if(m) h.push([mS+.1,mS+.8,big(s,.46)],[HIT,HIT+.35,[s*.20,.50,.10]],[HIT+1.9,HIT+2.3,[s*.16,.40,.12]],[FIX,FIX+.6,[s*.185,.665,.06]],[FIX+1.7,FIX+2.3,null]); else h.push([S1+.1,S1+.9,big(s,.46)],[S1+7.0,S1+7.7,null]);
    if(m) h.push([GR+.35,GR+.85,dn(ROLL.m[0]+.10,.11,s*.11+.03)],[GR+1.0,GR+1.7,[s*.125,.245,.20]],[LAY+.2,LAY+.9,()=>{ const t=HH().t, z=HEADZ+.02+.17*E(U1,U1+1.2,t); return V(BX.m-s*-.06,fl()+.06,z); }],[SIDE-.2,SIDE+.4,null],[SIDE+2.6,SIDE+3.3,()=>V(BX.a+s*.06,fl()+.06,HEADZ+.02+.17*E(U2,U2+1.2,HH().t))],[UP,UP+.6,null]);
    else { const one=i===0; if(one) h.push([GR+.35,GR+.85,dn(LAMP0[0]+.02,.10,LAMP0[1]-.02)],[GR+1.0,GR+1.7,[.15,.285,.13]],[Q+.3,Q+.9,dn(LAMP1[0]+.01,.10,LAMP1[1])],[LIT+.1,LIT+.6,null]); }
    /* 睡袋裡 */
    const lap=[s*.10,.28,.20];
    h.push([SIT+.2,SIT+.8,[s*.20,.40,.06]],[SIT+1.0,SIT+1.6,lap]);
    if(!m) h.push([C+.3,C+1.1,[s*.20,.56,.10]],[C+1.5,C+2.4,[s*.33,.46,.07]],[C+3.3,C+3.9,lap]); else h.push([RING,RING+.6,big(s,.46)],[RING+3.0,RING+3.6,lap]);
    const y0=YS+(m?0:.6); h.push([y0,y0+1.0,[s*.250,.625,.05]],[y0+2.3,y0+3.0,lap]);                        // 伸懶腰：雙手往兩側上方
    if(s>0===m){} if(i===(m?0:1)) h.push([YW+(m?1.2:-.2),YW+(m?1.9:.5),[s*.05,.585,.195]],[YW+(m?2.9:1.5),YW+(m?3.5:2.1),lap]);   // 打哈欠：手在嘴巴前面
    h.push([LIE+.2,LIE+1.2,[s*.135,.29,.03]]);
    const hug=()=>{ const P=HH().props, b=P.ball, sd=V(s,0,0); return b.clone().add(sd.multiplyScalar(BALL*.86)).add(V(0,.01,-.035)); };
    if(m) h.push([HUG-.9,HUG-.1,hug]);
    else { h.push([LAND,LAND+.25,[s*.16,.46,.14]],[LAND+1.3,LAND+2.0,[s*.135,.29,.03]]); h.push([WAKE,WAKE+.9,i?()=>V(BX.m+.10,fl()+.15+.012*sin((HH().t-WAKE)*9),-.14):lap],[START+.1,START+.7,lap],[FIN+.3,FIN+1.5,i?hug:[s*.135,.29,.03]]); }
    h.push([CLOSE+3.25,CLOSE+3.3,null]); }

  const bagIn=t=>E(SIT+.32,SIT+.80,t)*(t<CLOSE+3.3?1:0);
  /* 身體往後躺多少：0＝坐直、1＝躺平 */
  const lieOf=(k,t)=>{ const m=k==='m'; let v=E(LIE+.2,LIE+2.0,t); if(m){ v-=.60*E(START+.15,START+.9,t); v+=.60*E(FIN,FIN+1.8,t); } else { v-=.96*E(WAKE-.3,WAKE+.7,t); v+=.96*E(FIN+.2,FIN+2.0,t); v+=.34*IN(FUN,FUN+.6,FUN+1.4,FUN+2.2,t); } return v; };
  const rollOf=(k,t)=>k==='m'?.16*IN(HUG-.9,HUG,HUG+.3,HUG+1.2,t)-.10*E(FIN+1,FIN+2.2,t)+.05*sin((t-HUG)*3.6)*IN(HUG+1.4,HUG+1.9,HUG+4.2,HUG+4.8,t):.34*IN(SL+.8,SL+1.6,SL+2.5,SL+3.2,t)-.34*IN(SL+2.7,SL+3.5,SL+4.6,SL+5.4,t)+.16*E(FIN+1.2,FIN+2.4,t);
  /* 坐著時上半身轉向對方 */
  const yawOf=(k,t)=>{ const s=k==='m'?1:-1; return s*(.42*IN(C-.4,C+.5,YS-.6,YS+.2,t)+.38*IN(YW+1,YW+1.6,LIE,LIE+.8,t)+.55*(k==='a'?IN(WAKE-.1,WAKE+.8,FIN,FIN+.8,t):IN(START+.5,START+1.2,FIN,FIN+.8,t))); };
  const shake=t=>IN(WAKE+.9,WAKE+1.2,START-.2,START+.05,t)*sin((t-WAKE)*9);
  const sway=(k,t)=>t>H0-.5&&t<=H0+.02?[E(H0-.5,H0,t),t-H0+(HH().holdT||0)]:t>H0&&t<H0+.5?[1-E(H0,H0+.45,t),t-H0+(HH().holdT||0)]:k==='a'&&t>aw+.2&&t<UP-.6?[IN(aw+.2,aw+.7,UP-1.1,UP-.6,t),t-aw]:null;
  const spin=(k,t)=>k==='a'?2*PI*2*ramp((t-S1-.6)/6.4):2*PI*ramp((t-mS-.5)/(HIT-mS-.5)), ramp=q=>{ q=max(0,min(1,q)); const r=.18, v=1/(1-r); return q<r?v*q*q/(2*r):q>1-r?1-v*(1-q)*(1-q)/(2*r):v*(q-r/2); };
  const spinning=(k,t)=>k==='a'?IN(S1+.6,S1+1.0,S1+6.6,S1+7.0,t):IN(mS+.5,mS+.9,HIT-.3,HIT,t);
  const open=t=>E(OPEN,OPEN+2.6,t)*(1-E(CLOSE,CLOSE+3.0,t));
  const ground=(k,t)=>{ const z=HH().pos(k,t).z; return fl()*(1-E(2.80,3.12,z)); };
  /* 鏡頭：[秒, 看哪裡 [x,y,z], 左右轉, 高度角, 至少看到多寬, 多高]，中間平順移動 */
  const WIDE=[[0,.80,1.7],0,20,4.7,3.5], DOOR=[[0,.50,3.1],0,16,2.2,1.5], ROOM=[[0,.78,-.05],0,24,3.7,2.35], N=(x,y,z,el=18,w=1.5,h=1.25,yaw=0)=>[[x,y,z],yaw,el,w,h], BED=N(0,.20,-.10,38,1.30,.95), SHOT=[[0,...DOOR],[1.6,...DOOR],[3.6,...WIDE],[OPEN+1.0,...WIDE],[ARR+.3,...ROOM],[W1+.2,...ROOM],[M1,...N(-.86,.42,.35,16,1.15,.95)],[W2+.6,...N(-.86,.42,.35,16,1.15,.95)],[E1,...N(-.75,.52,-.22,15,1.35,1.15)],[W3+.5,...N(-.75,.52,-.22,15,1.35,1.15)],[J1+.2,...N(.18,.80,-.65,11,1.9,1.65)],[W4+.6,...N(.18,.80,-.65,11,1.9,1.65)],[S1+.6,...N(.72,.66,.25,15,2.0,1.45)],[HIT-.6,...N(.80,.58,.40,14,1.7,1.25)],[HIT+1.6,...N(.82,.44,.50,12,1.35,1.0)],[W5,...N(.78,.44,.50,12,1.45,1.0)],[H0-.6,...N(-.52,.45,.25,22,2.5,1.45)],[W6,...N(-.52,.45,.25,22,2.5,1.45)],[GR-.2,...N(-1.10,.28,-.18,24,1.35,1.0,34)],[W7+.3,...N(-1.10,.28,-.18,24,1.35,1.0,34)],[LAY+.3,...N(.06,.35,-.20,30,1.75,1.15)],[Q-.3,...N(.06,.38,-.20,30,1.75,1.25)],[LIT,...N(.06,.32,.02,26,1.5,1.15)],[SIT,...N(0,.25,.05,25,1.25,1.0)],[YW+3,...N(0,.25,.05,24,1.15,.95)],[LIE+2,...BED],[FALL-.5,...N(-.02,.55,-.30,26,1.9,1.45)],[LAND+.2,...N(-.05,.35,-.15,32,1.5,1.05)],[HUG+.5,...BED],[CLOSE-1.2,...BED],[CLOSE+1.6,...WIDE],[EXIT+.4,...WIDE],[EXIT+2.4,...DOOR],[END-.9,...DOOR]];
  const cam=t=>{ let i=0; while(i<SHOT.length-1&&t>=SHOT[i+1][0]) i++; const A=SHOT[i], Z=SHOT[min(i+1,SHOT.length-1)], u=Z===A?0:E(A[0],Z[0],t), L=(a,b)=>a+(b-a)*u; return {at:V(...A[1].map((v,j)=>L(v,Z[1][j]))),yaw:L(A[2],Z[2]),el:L(A[3],Z[3]),w:L(A[4],Z[4]),h:L(A[5],Z[5])}; };
  const bump=t=>{ const u=t-HIT; if(u<0) return 0; return .21*exp(-u*.55)*(u<1.25?sin(PI*u/1.25):abs(sin(PI*u/1.25))); };   // 天王星被撞開，盪回來敲一下

  return { livePos:true, hold:H0, holds:[H0], t0:0, seconds:END, entryBlend:.4, cam:1.25, mateCam:1.3, camF:1.45, leanMax:.34, jupKeep:true, soft:true, squatStyle:'B', stanceFeet:true, marks:{IN0,OPEN,ARR,M1,E1,J1,S1,mS,HIT,LAUGH,H0,GR,LAY,U1,U2,Q,LIT,SIT,C,RING,FUN,YS,YW,LIE,SL,FALL,LAND,HUG,WAKE,START,HA,FIN,CLOSE,DAWN,EXIT,END},
    move, look, face, fx, hands, nod, lean, squat, twist, tilt, sway, spin,
    run:(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.30,b-.45,b-.05,t); return 0; },
    stance:(k,t)=>IN(H0-.6,H0-.1,W6-.4,W6,t), sky:t=>IN(.8,IN0+.3,DAWN,DAWN+2.6,t),
    hop:(k,t)=>ground(k,t)+.085*IN(SIT,SIT+.34,SIT+.36,SIT+.74,t)-.0*t,
    toe:(k,t)=>k==='a'?.045*IN(J1+1.3,J1+1.8,J1+3.6,J1+4.1,t)*(1):0,
    sitK:(k,t)=>bagIn(t), sitSink:{m:.02,a:.02},
    build(S,H){ const P={}, lot=H.lot, G=lot.getObjectByName('星象館'), lotY=S.worldToLocal(lot.localToWorld(V(ASTRO_AT[0],FLOOR,ASTRO_AT[1]))).y; P.fl=lotY; if(!G) return P; lot.updateMatrixWorld(true); S.updateMatrixWorld(true);
      P.G=G; P.dome=G.getObjectByName('天文台圓頂'); P.tube=G.getObjectByName('大望遠鏡'); P.door=visitDoorFor(G); P.entry=G.getObjectByName('Visitor entrance');
      /* 室內：全部放在星象館群組裡（同一個座標） */
      const IN_=P.room=new THREE.Group(); G.add(IN_); IN_.visible=false; const paint=new THREE.MeshBasicMaterial({map:pic('wall.jpg'),side:THREE.BackSide});   /* 絨布：完全不反光 */
      const uv=(g,f)=>{ const p=g.attributes.position, u=g.attributes.uv; for(let i=0;i<p.count;i++){ const a=Math.atan2(p.getX(i),-p.getZ(i)); u.setXY(i,.5-a/PI*1,f(p.getY(i))); } };
      const wall=new THREE.CylinderGeometry(RI,RI,.86,64,1,true,PI/2,PI); uv(wall,y=>.004+(y+.43)/.86*.331); put(IN_,wall,paint,0,.66,0); const cap=new THREE.SphereGeometry(RI,64,24,PI,PI,0,PI/2); uv(cap,y=>.335+.665*Math.asin(min(1,y/RI))/(PI/2)); const cm=put(IN_,cap,paint,0,1.08,0); cm.scale.y=.82;
      const cp=pic('carpet.jpg'), fm=mk('#a8917a',{map:cp,roughness:1,envMapIntensity:0,emissive:'#ffffff',emissiveMap:cp,emissiveIntensity:.42}), fo=put(IN_,new THREE.CircleGeometry(R+.02,64),fm,0,FLOOR-.006,0); fo.rotation.x=-PI/2; fo.castShadow=false;
      /* 切開的邊收一圈白邊 */
      const trim=mk('#4a4248',{roughness:1}), arch=put(IN_,new THREE.TorusGeometry(R-.02,.045,8,56,PI),trim,0,1.08,0); arch.scale.y=.82; for(const s of [-1,1]) put(IN_,new THREE.BoxGeometry(.09,.86,.09),trim,s*(R-.02),.66,0);
      for(const o of IN_.children) o.castShadow=false; SPOT_L.value.set(-.5,.72,.62).normalize().applyQuaternion(G.getWorldQuaternion(new THREE.Quaternion()));
      const rail=put(IN_,new THREE.TorusGeometry(1.38,.009,8,96),mk('#8a6f45',{roughness:.8,metalness:.2}),0,1.90,0); rail.rotation.x=PI/2; rail.castShadow=false;
      const line=new THREE.LineBasicMaterial({color:'#a99a80',transparent:true,opacity:.5}); P.planets={};
      for(const q of PLAN){ const o=planet(q), [n,x,z]=q, r=hypot(x,z), hang=new THREE.Group(), top=r>1.2||z>.3?[x*1.38/r,1.90,z*1.38/r]:[x,1.08+.82*sqrt(max(.01,RI*RI-r*r)),z]; hang.position.set(...top); IN_.add(hang); o.g.position.set(x-top[0],FLOOR+P0[n].y-top[1],z-top[2]); hang.add(o.g); o.str=new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(),o.g.position.clone().add(V(0,q[4]*1.12,0))]),line); hang.add(o.str); o.hang=hang; P.planets[n]=o; }
      /* 外殼切成：後半（留著）、正面（沉下去）、圓頂左右兩片（轉到後面） */
      const skip=o=>{ if(o) o.userData.__skipCarve=1; }; skip(P.dome); skip(P.entry); skip(IN_);
      const base=carve(G,G,(c,n)=>c.y<.262?'floor':(abs(n.y)>.9&&hypot(c.x,c.z)<R-.15&&c.z<1.3&&c.y<1.3)?null:c.z>0?'front':'rear'); [P.dome,P.entry,IN_].forEach(o=>{ if(o) delete o.userData.__skipCarve; });
      skip(P.tube); const dm=P.dome?carve(P.dome,G,c=>hypot(c.x,c.z)<.30&&c.y>2?'rear':c.z<=0?'rear':c.x<0?'left':'right'):{}; if(P.tube) delete P.tube.userData.__skipCarve;
      const X=P.shell=new THREE.Group(); X.visible=false; G.add(X); P.front=base.front||new THREE.Group(); P.left=dm.left||new THREE.Group(); P.right=dm.right||new THREE.Group(); P.mats=[]; for(const g of [P.left,P.right]) g.traverse(o=>{ if(o.isMesh){ o.material=o.material.clone(); o.material.side=THREE.DoubleSide; P.mats.push(o.material); } }); for(const g of [base.floor,base.rear,dm.rear,P.front,P.left,P.right]) if(g) X.add(g);
      P.solid=G.children.filter(o=>o!==X&&o!==IN_&&o!==P.entry&&o!==P.dome); P.vis=P.solid.map(o=>o.visible); P.kids=P.dome?P.dome.children.filter(o=>o!==P.tube):[];
      /* 睡袋、枕頭、露營燈、木星抱枕：放在舞台上 */
      P.tex={m:quilt('#5f7299','#e9d9ae'),a:quilt('#c98d9c','#fbeed2')}; P.roll={m:fold(P.tex.m,'#d9c08a'),a:fold(P.tex.a,'#efd9c0')}; P.rack=rack(); P.rack.position.set(-1.385,P.fl,.03); S.add(P.rack); P.bed={m:bed(P.tex.m),a:bed(P.tex.a)}; P.lamp=lantern(); S.add(P.roll.m,P.roll.a,P.bed.m.g,P.bed.a.g,P.lamp.g); for(const k of KS) P.bed[k].g.position.set(BX[k],P.fl,0);
      P.pillow=put(S,new THREE.SphereGeometry(1,36,24),new THREE.MeshStandardMaterial({map:pic('jupiter.jpg'),roughness:1,emissive:'#ffffff',emissiveMap:pic('jupiter.jpg'),emissiveIntensity:.25})); P.pillow.visible=false; P.ball=V();
      P.hint=makeHint({rect:[-1.53,-1.24,-.31,.37],rad:.05,wide:.10,map:(x,z)=>[x,P.fl+.012,z]}); S.add(P.hint.g); globalThis.__astroOpen=lot.uuid; return P; },
    /* 坐進睡袋、躺下：屁股留在原地，上半身往後倒，腿往前伸平 */
    pose(k,t,A,{body,legs,knees,ankles}){ const sp=spinning(k,t); if(sp>.01){ const c=(t-S1)*2*PI*1.25; for(const i of [0,1]){ const u=max(0,sin(c+(i?PI:0)))*sp; legs[i].rotation.x-=.38*u; knees[i].rotation.x+=.72*u; } body.position.y+=.008*abs(sin(c))*sp; }
      const b=bagIn(t); if(b<=.001) return; const th=-.06-1.20*lieOf(k,t), q=new THREE.Quaternion().setFromEuler(new THREE.Euler(th,yawOf(k,t),0,'YXZ')); q.multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),rollOf(k,t)*lieOf(k,t)));
      if(k==='m'&&t>RING&&t<RING+3.4){ const w=IN(RING+.3,RING+.8,RING+2.6,RING+3.2,t), c=(t-RING)*2.6; q.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.15*sin(c)*w,0,.17*cos(c)*w))); }
      if(k==='a'){ const w=IN(WAKE+.3,WAKE+1.0,START,START+.6,t); q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),.34*w)); }
      if(k==='m') q.premultiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),.05*shake(t)));
      const q0=body.quaternion.clone().slerp(q,b), hip=V(0,.085,0), pos=hip.sub(V(0,.26,0).applyQuaternion(q0)); body.position.lerp(pos,b); body.quaternion.copy(q0); const inv=q0.clone().invert();
      for(const i of [0,1]){ const want=inv.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-PI/2+.02,0,(i?-1:1)*.04))); legs[i].quaternion.slerp(want,b); knees[i].rotation.x*=1-b; ankles[i].rotation.x=ankles[i].rotation.x*(1-b)+.15*b; } },
    late(k,t,A,{head,body}){ const b=bagIn(t); if(k==='m'){ const h=E(HIT,HIT+.12,t)*(1-E(FIX+.7,FIX+1.5,t)), h2=E(BACK,BACK+.12,t)*(1-E(FIX+.7,FIX+1.5,t)), hat=hatOf(A); if(hat){ hat.rotation.z=hat.userData.z0+.20*h+.14*h2; hat.rotation.x=hat.userData.x0+.05*h; } }
      if(b<=.001) return; const L=lieOf(k,t), s=k==='m'?1:-1;
      const yaw=s*(.34*IN(C-.4,C+.4,YS-.4,YS+.3,t)+.30*IN(YW+.9,YW+1.5,LIE,LIE+.6,t)+.30*(k==='a'?IN(WAKE-.2,WAKE+.6,FIN+.2,FIN+1,t):IN(START+.9,START+1.5,FIN,FIN+.8,t))+(k==='a'?.50*IN(LAND,LAND+.3,WAKE-.5,WAKE,t):0)+.30*E(FIN+1.4,FIN+2.6,t)-.0)+(k==='a'?.30*IN(SL+.8,SL+1.5,SL+2.5,SL+3.1,t)*-1+.30*IN(SL+2.9,SL+3.6,SL+4.6,SL+5.3,t):0);
      let p=.06-.0*L+.30*L; p+=-.30*IN(YS+(k==='a'?.6:0),YS+1+(k==='a'?.6:0),YS+2.3+(k==='a'?.6:0),YS+3+(k==='a'?.6:0),t); const y=YW+(k==='m'?1.4:0); p+=-.24*IN(y-.1,y+.5,y+1.0,y+1.5,t); p+=.14*IN(LIE-.7,LIE-.45,LIE-.43,LIE-.15,t); if(k==='a') p+=-.10*IN(C+1,C+1.6,C+3,C+3.5,t); p+=.10*IN(HUG+1.2,HUG+1.6,HUG+4.2,HUG+5,t)*(k==='m'?sin((t-HUG)*3.6):0); p+=(t>HA&&t<HA+2.4||t>FUN&&t<FUN+2.2?.04*sin(t*16):0);
      const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(p,yaw,0,'YXZ')); head.quaternion.slerp(q,b); },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter){ aside(A.out,E(0,.9,t)); const z=max(1-E(SIT-.9,SIT-.3,t),E(EXIT+1,EXIT+1.8,t)); A.out.jupiter.jup.scale.setScalar(max(.001,z)); A.out.jupiter.orbit.root.visible=z>.5; } if(HH()?.props?.door&&(t<ARR||t>EXIT-.6)) approachVisitDoor(HH().props.door,A.out.obj.position); },
    actorEnd(k,A){ A.out.obj.userData.actExit=[]; const hat=hatOf(A); if(hat&&k==='m'){ hat.rotation.z=hat.userData.z0; hat.rotation.x=hat.userData.x0; } },
    props(t,H,K,P){ if(!P.G) return; const o=open(t), T=H.t; if(t>FIN+3) P.slept=1; if(P.rack) P.rack.visible=o>.02;
      /* 打開：大望遠鏡先收進圓頂，正面沉到地下，圓頂左右兩片往後轉 */
      const on=o>0; if(P.on!==on){ P.on=on; P.shell.visible=P.room.visible=on; P.solid.forEach((q,i)=>q.visible=on?false:P.vis[i]); P.kids.forEach(q=>q.visible=!on); }
      const tuck=max(E(OPEN-1.0,OPEN-.1,t)*(1-E(CLOSE+3.0,CLOSE+3.9,t)),0); if(P.tube){ P.tube.scale.setScalar(max(.001,1-tuck)); P.tube.visible=tuck<.995; }
      const dn_=-LIFT*E(.0,.72,o); P.front.position.y=dn_; if(P.entry){ P.y0??=P.entry.position.y; P.entry.position.y=P.y0+dn_; P.entry.visible=dn_>-LIFT+.02; } P.front.visible=dn_>-LIFT+.02; const a=E(.18,1,o)*PI/2, s=1+.045*E(.18,.35,o); P.left.rotation.y=-a; P.right.rotation.y=a; P.left.scale.set(s,1+.02*(s>1),s); P.right.scale.copy(P.left.scale); P.left.visible=P.right.visible=o<.998;
      /* 行星：慢慢自轉；靠近時輕輕晃 */
      for(const n in P.planets){ const q=P.planets[n]; q.b.rotation.y=T*(n==='木星'?.16:.11)+(n==='木星'?2.2:n==='地球'?2.9:n==='火星'?2.4:n==='海王星'?2.2:0); if(q.cloud) q.cloud.rotation.y=T*.16; for(const [m,d,s,a] of q.moons){ const c=T*s+a; m.position.set(cos(c)*d,sin(c)*d*.10,sin(c)*d); } q.hang.rotation.set(.012*sin(T*.8+q.hang.position.x*3),0,.016*sin(T*.9+q.hang.position.z*3)); }
      P.planets['水星'].hang.rotation.z+=.07*sin((t-M1)*3.2)*IN(M1+.8,M1+1.3,M1+3.2,M1+4.2,t); const ur=P.planets['天王星'].hang, sw=bump(t); ur.rotation.z+=sw*.45; ur.rotation.x-=sw*.85;
      P.planets['土星'].ring.material.uniforms.glow.value=.55*IN(S1+.3,S1+1.2,HIT,HIT+1,t)*(.75+.25*sin(t*4));
      /* 睡袋：捲著 → 抱起來 → 放下、往前滾開 */
      const lit=E(LIT-.15,LIT+.25,t)*(1-E(CLOSE+3,CLOSE+3.2,t)), dim=1-.45*E(LIE,LIE+2,t)-.25*E(FIN+1.5,FIN+4,t);
      const have=E(GR+.75,GR+1.0,t), drop=E(LAY+.25,LAY+.95,t);
      for(const k of KS){ const g=P.roll[k], j=k==='m'?0:1, U=j?U2:U1, u=E(U,U+1.5,t), b=P.bed[k]; g.visible=u<.995&&o>.02; const p=V(ROLL[k][0],P.fl+.040+RACK,ROLL[k][1]); let yaw=PI/2; if(have>0){ const c=H.front('m',0,.275+j*.20,.285,T); p.lerp(c,have); yaw=PI/2+(H.pos('m',T).yaw-PI/2+PI-PI)*have; if(abs(yaw)>9) yaw=0; } if(drop>0){ p.lerp(V(BX[k],P.fl+.040,HEADZ+.03),drop); p.y+=.05*sin(PI*drop); yaw*=1-drop; }
        const r=1-.72*u; p.z+=u*b.L; if(u>0) p.y=P.fl+.040*r+.012; g.position.copy(p); g.rotation.set(0,yaw,0); g.scale.set(1,r,r); g.userData.pillow.visible=u<.004; b.sheet.scale.z=max(.001,u*b.L); b.g.visible=u>.002&&o>.02; b.pil.visible=u>=.004; b.pil.position.y=.040+.062*(1-E(U,U+.45,t));
        const inb=E(SIT+.45,SIT+1.15,t), L=max(0,lieOf(k,t)), Lz=.285+.085*min(1,L), br=.5-.5*cos((t-SL)*2*PI/3.4), belly=(k==='m'?.13:.06)*br*E(SL,SL+1,t)*(1-IN(START-.1,START+.2,FIN+1.5,FIN+3,t)), _=0; b.cov.visible=inb>.01; b.cov.scale.set((.55+.45*inb)*(k==='a'?.96:1),max(.02,inb)*(1+belly)*(.84+.16*min(1,L)),Lz*inb+.001); b.cuff.position.z=-1; b.cuff.scale.z=.155/Lz; b.cov.rotation.y=.03*shake(t)*(k==='m'?1:0); }
      /* 露營燈 */
      { const up=E(GR+.8,GR+1.05,t), down=E(Q+.55,Q+1.0,t), p=V(LAMP0[0],P.fl,LAMP0[1]); if(up>0&&PP().a?.on) p.lerp(H.palm('a',0).add(V(0,-.108,0)),up); if(down>0) p.lerp(V(LAMP1[0],P.fl,LAMP1[1]),down); P.lamp.g.position.copy(p); P.lamp.g.rotation.z=.16*sin(t*5)*up*(1-down)*IN(W7,W7+.5,aw-.4,aw+.2,t); P.lamp.g.visible=o>.02; const f=lit*dim*(1+.05*sin(t*7)+.03*sin(t*11.3)); P.lamp.glass.emissiveIntensity=2.2*f; P.lamp.halo.material.opacity=.34*f; P.lamp.pool.material.opacity=.62*f; P.lamp.pool.visible=P.lamp.halo.visible=f>.01; }
      /* 燈亮以後室內暗一點 */
      P.room.children[0].material.color.setScalar(1-.28*lit-.12*lit*E(FIN+1.5,FIN+4,t));
      /* 木星：掉下來，邊掉邊變小，彈一下，變成抱枕 */
      { const J=P0['木星'], big=P.planets['木星'], out=t>=FALL&&t<CLOSE+3.2; big.g.visible=big.str.visible=!out; P.pillow.visible=out; if(out){ const u=min(1,(t-FALL)/(LAND-FALL)), r=J.r+(BALL-J.r)*E(0,1,u), q=V(J.x+(-.52-J.x)*u,P.fl+J.y+(BALL-J.y)*u*u,J.z+(-.12-J.z)*u), b=t-LAND; if(b>0){ const y=b<.55?.17*4*(b/.55)*(1-b/.55):b<.9?.05*4*((b-.55)/.35)*(1-(b-.55)/.35):0; q.y+=max(0,y); }
          const own=k=>{ const A=PP()[k]; return A?.on?H.S.worldToLocal(A.body.localToWorld(V(0,.315,.265))):q; }; const h=E(HUG-.5,HUG+.35,t); if(h>0){ const c=own('m'); q.lerp(c,h); q.y+=.05*sin(PI*h); } const mid=E(FIN+.6,FIN+2.0,t); if(mid>0) q.lerp(V(-.02,P.fl+.20,-.075),mid); P.ball.copy(q); P.pillow.position.copy(q); P.pillow.scale.setScalar(r); P.pillow.rotation.set(-.45+(1-E(0,1.1,t-LAND+.9))*-5,T*.0+.6,.15); } }
      /* 捲起來的睡袋：等小朋友點 */
      { const wait=H.holding&&!(H.goN>0), w=wait?E(.1,1.2,H.hT||0):0, u=H.goN>0?(t-H0)/.55:0; hintAt(P.hint,H.goN>0?1-E(H0,H0+.35,t):w,H.hT||0,u); }
      const c=globalThis.__actClose??={k:0,at:V()}, q=cam(t), f=H.S.localToWorld(V(0,0,1)).sub(H.S.localToWorld(V())); c.cine=1; c.front=1; c.k=E(0,1.2,t)*(1-E(END-.9,END-.05,t)); c.at=H.S.localToWorld(q.at); c.yaw=Math.atan2(f.x,f.z)+q.yaw*D2; c.el=q.el*D2; c.w=q.w; c.h=q.h; },
    end(H){ const P=H.props; if(P?.slept) globalThis.__wcAfterStayover?.();   /* 第一次夜宿結束 → 行星換班提示卡（planet.js） */ globalThis.__astroOpen=null; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } if(!P?.G) return; P.solid.forEach((q,i)=>q.visible=P.vis[i]); P.kids.forEach(q=>q.visible=true); if(P.tube){ P.tube.scale.setScalar(1); P.tube.visible=true; } if(P.entry){ P.entry.position.y=P.y0??P.entry.position.y; P.entry.visible=true; }
      for(const g of [P.room,P.shell]){ g.removeFromParent(); g.traverse(o=>{ o.geometry?.dispose(); }); } P.mats.forEach(m=>m.dispose()); P.room.traverse(o=>{ const m=o.material; m?.dispose?.();   /* 行星、牆的貼圖留著，下次不用重抓 */ }); } };
}
/* 市長頭上的帽子（整組歪一下再扶正） */
function hatOf(A){ if(A._hat!==undefined) return A._hat; let h=A.headwear?.isObject3D?A.headwear:null; A.head.traverse(o=>{ if(!h&&/帽|hat|headwear/i.test(o.name||'')) h=o; }); if(h){ h.userData.z0=h.rotation.z; h.userData.x0=h.rotation.x; } return A._hat=h; }
/* 等小朋友點睡袋 */
export function nightTap(ray,lot,say=(run)=>run()){ const h=xmasShow(); if(h?.act!=='xPlanetNight'||!h.holding||h.goN>0||!h.S) return false; const box=new THREE.Box3(), c=h.S.localToWorld(V(-1.38,(h.props.fl||.1)+.12,.03)); box.setFromCenterAndSize(c,V(.66,.50,.90)); if(!ray.intersectsBox(box)) return false; say(()=>actGo()); return true; }
export const PLANETNIGHT={xPlanetNight:make};
