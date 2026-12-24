/* 12-24 跨年倒數、升旗用的效果：頭上的倒數數字、居民的彩帶、高空煙火、2027 數字煙火。 */
import * as THREE from 'three';
const {sin,cos,PI,min,max,abs,sqrt,exp,floor}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), cl=x=>min(1,max(0,x)), sm=x=>{ x=cl(x); return x*x*(3-2*x); };
const rnd=(i,n)=>{ const x=sin(i*127.1+n*311.7)*43758.5453; return x-floor(x); }, FONT='Huninn,"PingFang TC","Arial Rounded MT Bold",Arial,sans-serif';
const canvas=(w,h,f)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; f(c.getContext('2d'),w,h); return c; };
const tex=c=>{ const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; };

/* ---------- 頭上的倒數數字：12 種樣子（家長選） ---------- */
const txt=(g,s,size,x=128,y=134,sx=1)=>{ g.font=`900 ${size}px ${FONT}`; g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round'; g.lineCap='round'; };
const big=(g,s,{size=190,fill='#d2303c',edge='#fffaf0',ew=30,out=null,ow=44,y=136}={})=>{ if(s.length>1) size*=.80; txt(g,s,size); if(out){ g.lineWidth=ow; g.strokeStyle=out; g.strokeText(s,128,y); } if(edge){ g.lineWidth=ew; g.strokeStyle=edge; g.strokeText(s,128,y); } g.fillStyle=fill; g.fillText(s,128,y); return size; };
const grad=(g,a,y0=50,y1=210)=>{ const q=g.createLinearGradient(0,y0,0,y1); a.forEach((c,i)=>q.addColorStop(i/(a.length-1),c)); return q; };
const star=(g,x,y,r,k=.5,n=5,a0=-PI/2)=>{ g.beginPath(); for(let i=0;i<n*2;i++){ const q=i%2?r*k:r, a=a0+i*PI/n; g.lineTo(x+q*cos(a),y+q*sin(a)); } g.closePath(); };
/* 金色氣球字（家長選的）：頭上的數字和水晶雪球裡的數字都用這一個 */
export function goldText(g,s,x,y,z){ g.save(); txt(g,s,z); const k=z/190, q=g.createLinearGradient(0,y-z*.42,0,y+z*.42); q.addColorStop(0,'#fff1a8'); q.addColorStop(.5,'#f7c331'); q.addColorStop(1,'#d98d12'); g.lineWidth=22*k; g.strokeStyle='#b06a0a'; g.strokeText(s,x,y); g.fillStyle=q; g.fillText(s,x,y); g.globalCompositeOperation='source-atop'; g.lineWidth=7*k; g.strokeStyle='rgba(255,255,255,.85)'; g.setLineDash([26*k,300]); g.strokeText(s,x-6*k,y-7*k); g.restore(); }
export const DIGITS=[
  {name:'紅字白邊',draw(g,s){ big(g,s,{ew:34}); }},
  {name:'金色氣球',draw(g,s){ goldText(g,s,128,136,s.length>1?152:190); }},
  {name:'木星球',draw(g,s){ g.save(); g.beginPath(); g.arc(128,128,112,0,7); g.clip(); ['#f1dcc0','#dba869','#f4e6cf','#cf9159','#ecc79c','#c08150','#f0d9b8'].forEach((c,i)=>{ g.fillStyle=c; g.fillRect(0,16+i*32,256,33); }); g.fillStyle='#c4573a'; g.beginPath(); g.ellipse(190,176,24,14,0,0,7); g.fill(); g.restore(); g.lineWidth=8; g.strokeStyle='#a9743f'; g.beginPath(); g.arc(128,128,110,0,7); g.stroke(); big(g,s,{size:150,fill:'#fff',edge:'#7a3a1c',ew:22}); }},
  {name:'煙火光點',draw(g,s){ const z=s.length>1?150:190, c=canvas(256,256,q=>{ txt(q,s,z); q.fillText(s,128,136); }), d=c.getContext('2d').getImageData(0,0,256,256).data; const cs=['#ffd23f','#ff7aa8','#ff9f3d','#fff3b0']; let n=0; for(let y=8;y<256;y+=13) for(let x=8;x<256;x+=13) if(d[(y*256+x)*4+3]>120){ g.fillStyle='#5a2140'; g.beginPath(); g.arc(x,y,7.6,0,7); g.fill(); } for(let y=8;y<256;y+=13) for(let x=8;x<256;x+=13) if(d[(y*256+x)*4+3]>120){ g.fillStyle=cs[n++%4]; g.beginPath(); g.arc(x,y,5.6,0,7); g.fill(); } }},
  {name:'霓虹燈管',draw(g,s){ const z=s.length>1?150:186; txt(g,s,z); g.shadowColor='#ff3d9a'; g.shadowBlur=26; g.lineWidth=16; g.strokeStyle='#ff4fa3'; g.strokeText(s,128,136); g.strokeText(s,128,136); g.shadowBlur=0; g.lineWidth=5; g.strokeStyle='#fff'; g.strokeText(s,128,136); }},
  {name:'彩虹',draw(g,s){ big(g,s,{fill:grad(g,['#ff5d5d','#ffb03a','#ffe45c','#5fd07a','#4bb4f2','#a77bf0'],62,206),edge:'#fff',ew:26,out:'#6a5a8c',ow:38}); }},
  {name:'薑餅糖霜',draw(g,s){ big(g,s,{fill:'#c07a3c',edge:'#c07a3c',ew:44,out:'#8a4f20',ow:56}); const z=s.length>1?152:190; txt(g,s,z); g.lineWidth=9; g.strokeStyle='#fffaf0'; g.setLineDash([.1,17]); g.lineWidth=11; g.strokeText(s,128,136); }},
  {name:'冰晶',draw(g,s){ big(g,s,{fill:grad(g,['#ffffff','#bfe8ff','#5db7f0']),edge:'#fff',ew:26,out:'#3b86c4',ow:38}); for(const [x,y,r] of [[36,60,20],[222,70,16],[216,214,20]]){ g.strokeStyle='#3b86c4'; for(const w of [9,4]){ g.lineWidth=w; if(w===4) g.strokeStyle='#fff'; for(let i=0;i<3;i++){ const a=i*PI/3+PI/6; g.beginPath(); g.moveTo(x-r*cos(a),y-r*sin(a)); g.lineTo(x+r*cos(a),y+r*sin(a)); g.stroke(); } } } }},
  {name:'對話泡泡',draw(g,s){ g.beginPath(); g.roundRect(18,14,220,190,60); g.moveTo(104,198); g.lineTo(128,246); g.lineTo(154,198); g.fillStyle='#fff'; g.strokeStyle='#4a3f5c'; g.lineWidth=14; g.lineJoin='round'; g.stroke(); g.fill(); big(g,s,{size:160,fill:'#ef6c4a',edge:null,y:114}); }},
  {name:'大星星',draw(g,s){ star(g,128,138,118,.62); g.lineJoin='round'; g.lineWidth=26; g.strokeStyle='#d98d12'; g.stroke(); g.lineWidth=14; g.strokeStyle='#ffd23f'; g.stroke(); g.fillStyle='#ffd23f'; g.fill(); big(g,s,{size:140,fill:'#c2303a',edge:'#fffaf0',ew:20,y:146}); }},
  {name:'聖誕球',draw(g,s){ g.fillStyle='#e9b949'; g.beginPath(); g.roundRect(104,4,48,34,8); g.fill(); const q=g.createRadialGradient(90,96,10,128,142,108); q.addColorStop(0,'#ff8a86'); q.addColorStop(.35,'#dc3a44'); q.addColorStop(1,'#96182a'); g.fillStyle=q; g.beginPath(); g.arc(128,142,106,0,7); g.fill(); big(g,s,{size:150,fill:'#fff3c4',edge:'#96182a',ew:16,y:150}); }},
  {name:'翻頁鐘',draw(g,s){ g.fillStyle='#2f2a3d'; g.beginPath(); g.roundRect(20,22,216,212,30); g.fill(); g.fillStyle='#453d59'; g.beginPath(); g.roundRect(32,34,192,92,18); g.fill(); big(g,s,{size:176,fill:'#ffe08a',edge:null,y:138}); g.fillStyle='#2f2a3d'; g.fillRect(20,125,216,7); g.fillStyle='#c9a24b'; for(const x of [14,226]){ g.beginPath(); g.roundRect(x,112,16,32,6); g.fill(); } }},
];
const digitTex=new Map(); export const digitCanvas=(k,s)=>canvas(256,256,g=>DIGITS[k].draw(g,String(s))); export function digit(k,s){ const id=k+'|'+s; if(!digitTex.has(id)) digitTex.set(id,tex(digitCanvas(k,s))); return digitTex.get(id); }
export function headDigit(){ const o=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,toneMapped:false,fog:false})); o.renderOrder=20; o.visible=false; o.raycast=()=>{}; return o; }

/* ---------- 居民的彩帶：每個人往上丟一把，長長的捲彩帶＋小紙片，慢慢飄下來 ---------- */
const RIB=[0xff5d6c,0xffc93c,0x4bb4f2,0x5fd07a,0xf58fc4,0xffffff,0xa77bf0].map(c=>new THREE.Color(c));
export function streamers(parent,people,volleys){ const SEG=11,LONG=3,BIT=13, N=people*volleys*(LONG*SEG+BIT), geo=new THREE.PlaneGeometry(1,1), o=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({side:THREE.DoubleSide,toneMapped:false}),N); o.frustumCulled=false; o.castShadow=false; parent.add(o); const Z=new THREE.Matrix4().makeScale(0,0,0); for(let i=0;i<N;i++){ o.setMatrixAt(i,Z); o.setColorAt(i,RIB[(i/SEG|0)%7]); }
  const shots=[], M=new THREE.Matrix4(), Q=new THREE.Quaternion(), E=new THREE.Euler(), S=V(), p=V(), q2=V(), d=V(), up=V(0,1,0); let used=0;
  const path=(s,j,u,out)=>{ const a=rnd(s.id*7+j,1)*2*PI, w=.10+.20*rnd(s.id*7+j,2), vy=1.55+.55*rnd(s.id*7+j,3), dr=2.4, e=(1-exp(-dr*u))/dr, y=s.p.y+vy*e-.17*max(0,u-.15)*min(1,u*1.2); out.set(s.p.x+cos(a)*w*e*2.4+.035*sin(u*5+j*2+s.id),max(.012,y),s.p.z+sin(a)*w*e*2.4+.02*cos(u*4+j)); return out; };
  return { o, fire(list,t){ list.forEach((x,i)=>{ if(used<people*volleys) shots.push({p:x.clone(),t:t+i*.09,id:used++}); }); },
    tick(t){ let any=false; for(const s of shots){ const b=s.id*(LONG*SEG+BIT), u0=t-s.t; if(s.off) continue; any=true; const life=5.2, fade=sm((life-u0)/.7);
        for(let j=0;j<LONG;j++) for(let k=0;k<SEG;k++){ const i=b+j*SEG+k, u=u0-k*.040; if(u<=0){ o.setMatrixAt(i,Z); continue; } path(s,j,u,p); path(s,j,max(0,u-.045),q2); /* 捲捲的：繞著路徑轉 */ const r=.020*min(1,u*3), a=k*1.05+u*2.4+j; p.x+=r*cos(a); p.z+=r*sin(a); q2.x+=r*cos(a-1.05); q2.z+=r*sin(a-1.05); d.copy(p).sub(q2); const L=max(.018,min(.055,d.length()*1.12)); Q.setFromUnitVectors(up,d.lengthSq()>1e-9?d.normalize():up); o.setMatrixAt(i,M.compose(p,Q,S.set(.015*fade,L*fade,1))); o.setColorAt(i,RIB[(s.id*3+j)%7]); }
        for(let k=0;k<BIT;k++){ const i=b+LONG*SEG+k; if(u0<=0){ o.setMatrixAt(i,Z); continue; } path(s,k+9,u0,p); E.set(u0*(3+4*rnd(k,5)),u0*3+k,u0*(2+3*rnd(k,6))); const z=(.018+.010*rnd(k,7))*fade; o.setMatrixAt(i,M.compose(p,Q.setFromEuler(E),S.set(z,z*1.3,1))); o.setColorAt(i,RIB[(s.id+k)%7]); }
        if(u0>life) s.off=true; }
      if(any){ o.instanceMatrix.needsUpdate=true; o.instanceColor.needsUpdate=true; } } }; }

/* ---------- 高空煙火：發光的小點，往外飛、留下尾巴、慢慢往下掉 ---------- */
const glowTex=()=>glowTex.t??=tex(canvas(64,64,g=>{ const r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,'#fff'); r.addColorStop(.30,'rgba(255,255,255,.95)'); r.addColorStop(.55,'rgba(255,255,255,.35)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); }));
const VS=`attribute float size; attribute vec3 tint; attribute float fade; varying vec3 vC; varying float vA; uniform float px; uniform float k; void main(){ vC=tint; vA=fade; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=max(1.5,size*k*px*projectionMatrix[1][1]/-m.z); }`;
const FS=`uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map,gl_PointCoord); if(vA*t.a<.02) discard; vec3 c=mix(vC,vec3(1.),smoothstep(.72,1.,t.a)*.55); gl_FragColor=vec4(c,t.a*vA); }`;
export function pointCloud(parent,n){ const g=new THREE.BufferGeometry(), P=new Float32Array(n*3), C=new Float32Array(n*3), Z=new Float32Array(n), F=new Float32Array(n); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('tint',new THREE.BufferAttribute(C,3)); g.setAttribute('size',new THREE.BufferAttribute(Z,1)); g.setAttribute('fade',new THREE.BufferAttribute(F,1));
  const o=new THREE.Points(g,new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{map:{value:glowTex()},px:{value:400},k:{value:1}},transparent:true,depthWrite:false})); o.frustumCulled=false; o.renderOrder=12; const sz=new THREE.Vector4(); o.onBeforeRender=r=>{ o.material.uniforms.px.value=r.getCurrentViewport(sz).w*.5; }; parent.add(o); let i=0;
  let Zk=1; return { o, scale(k){ Zk=k; }, start(){ i=0; }, add(x,y,z,c,s,f){ if(i>=n||f<=.01) return; P[i*3]=x; P[i*3+1]=y; P[i*3+2]=z; C[i*3]=c[0]; C[i*3+1]=c[1]; C[i*3+2]=c[2]; Z[i]=s*Zk; F[i++]=f; }, end(){ g.setDrawRange(0,i); o.visible=i>0; for(const k in g.attributes) g.attributes[k].needsUpdate=true; } }; }
const rgb=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];
/* 一朵：{t 升空, x,y,z, R 大小, c 顏色們, kind:'ball' 圓球／'willow' 垂柳／'ring' 圓環／'jupiter' 放射木星} */
const JDOTS=()=>JDOTS.d??=(()=>{ const D=[], q=.104, col=y=>rgb(abs(y)>.80?0xf0a030:y>.26&&y<.62?0xff7a1e:y<-.04&&y>-.44?0xf04a1c:0xffdc8c); for(let y=-.98;y<=.98;y+=q){ const w=sqrt(max(0,1-y*y)); for(let x=-floor(w/q)*q;x<=w+1e-6;x+=q){ if(hypot2(x-.40,y+.30)<.052) continue; D.push([x,y,col(y),0]); } } for(let i=0;i<20;i++){ const a=i*2.39996, r=sqrt((i+.5)/20); D.push([.40+.20*r*cos(a),-.30+.13*r*sin(a),rgb(0xe02030),1]); } return D; })();
const hypot2=(a,b)=>(a/1.25)**2+b*b;
export const RISE=1.15, LIFE={ball:2.6,ring:2.4,willow:3.6,jupiter:7.6};
export function drawShell(pc,s,t){ const a=t-s.t; if(a<0) return; const cs=s.rgb??=s.c.map(rgb);
  if(a<RISE){ for(let n=0;n<11;n++){ const u=(a-n*.035)/RISE; if(u<=0) continue; const e=1-(1-u)*(1-u); pc.add(s.x*(.75+.25*e)+.03*sin(u*22),.6+(s.y-.6)*e,s.z,n?cs[0]:[1,1,.9],(.20-.013*n),1-n/12); } return; }
  const v=a-RISE, L=LIFE[s.kind||'ball']; if(v>L) return; const out=1-exp(-(s.kind==='willow'?1.9:3.4)*v), g=(s.kind==='willow'?.42:.16)*v*v*s.R, die=sm((L-v)/(L*.45));
  if(v<.22) pc.add(s.x,s.y,s.z,[1,.98,.88],s.R*2.1*(1-v/.22)+.2,.8);
  /* 點點木星（家長選煙 1）：亮點排成一條一條的木星，右下角一顆大紅斑；停在天上很久，最後才散開 */
  if(s.kind==='jupiter'){ const D=JDOTS(), e=1-exp(-4*v)*cos(v*4.5), end=sm((L-v)/1.5); for(let i=0;i<D.length;i++){ const [x,y,c,spot]=D[i], tw=.86+.14*sin(t*(4+i%5)+i*1.9); pc.add(s.x+x*s.R*e,s.y+y*s.R*e-(1-end)*(.5+.6*rnd(i,3)),s.z+(spot?.06:0),c,(spot?.20:.165)*s.R/2.75,end*tw*(spot?sm((v-.05)/.3):1)); } return; }
  const n=s.kind==='ring'?40:s.kind==='willow'?46:78, tail=s.kind==='willow'?7:4; for(let i=0;i<n;i++){ let dx,dy,dz,k=1; if(s.kind==='ring'){ const an=i/n*2*PI; dx=cos(an); dy=sin(an)*.92; dz=0; if(i%4===0) k=.45; } else { const y=1-2*(i+.5)/n, r=sqrt(1-y*y), an=i*2.39996; dx=r*cos(an); dy=y; dz=r*sin(an); k=i%3?1:.6; }
    const c=cs[i%cs.length], tw=.72+.28*sin(t*18+i*2.1); for(let q=0;q<tail;q++){ const u=max(0,v-q*.055), e=(1-exp(-(s.kind==='willow'?1.9:3.4)*u))*s.R*k; pc.add(s.x+dx*e,s.y+dy*e-(s.kind==='willow'?.42:.16)*u*u*s.R,s.z+dz*e,q?c:[min(1,c[0]+.15),min(1,c[1]+.15),min(1,c[2]+.15)],(q?.105-.012*q:.15)*(.7+.3*s.R),die*(q?.75-.11*q:tw)); } } }
/* 2027 數字煙火：四顆一起升空 → 一個字一個字打開 → 金光閃閃停在天上 */
export function digitsShell(){ const pts=[...'2027'].map((ch,n)=>{ const c=canvas(120,150,g=>{ g.font='900 150px Arial,sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#000'; g.fillText(ch,60,80); }), d=c.getContext('2d').getImageData(0,0,120,150).data, on=(x,y)=>x>=0&&y>=0&&x<120&&y<150&&d[(y*120+x)*4+3]>128, L=[]; for(let y=3;y<150;y+=6) for(let x=3;x<120;x+=6) if(on(x,y)) L.push([(x-60)/150,(75-y)/150,!on(x-7,y)||!on(x+7,y)||!on(x,y-7)||!on(x,y+7)]); return L; });
  const gold=[[1,.80,.22],[1,.90,.48],[1,.66,.14]], hot=[1,.40,.30];
  return (pc,s,t)=>{ const a=t-s.t; if(a<0) return; const out=sm((s.end-t)/1.4); for(let n=0;n<4;n++){ const X=s.x+(n-1.5)*s.h*.66, t0=n*.42;
      if(a<RISE+t0){ for(let q=0;q<13;q++){ const u=(a-q*.03)/(RISE+t0); if(u<=0) continue; const e=1-(1-u)*(1-u); pc.add(X+.04*sin(u*20+n),.6+(s.y-.6)*e,s.z,q?gold[0]:[1,1,.92],.22-.013*q,1-q/14); } continue; }
      const v=a-RISE-t0, e=1+(-exp(-5*v)*cos(v*5.5)); if(v<.25) pc.add(X,s.y,s.z,[1,.98,.88],2.6*(1-v/.25)+.2,.85);
      pts[n].forEach(([x,y,ed],i)=>{ const tw=.80+.20*sin(t*(5+i%5)+i*1.9), sp=rnd(i,n)>.90?.5+.9*abs(sin(t*3+i)):0; pc.add(X+x*s.h*e,s.y+y*s.h*e+.012*sin(t*1.4+i),s.z,ed?hot:gold[i%3],(ed?.085:.115)*(1+sp)*s.h/1.4,out*tw); });
      for(let i=0;i<22;i++){ const cyc=1.8+rnd(i,n+9), u=((v+rnd(i,n)*3)%cyc)/cyc; if(v<.8) continue; const [x,y]=pts[n][(i*37)%pts[n].length]; pc.add(X+x*s.h+.05*sin(u*5+i),s.y+y*s.h-u*u*1.5,s.z,gold[i%3],.075*(1-u),out*(1-u)*.8); } } }; }
