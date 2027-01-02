/* 12-25 美食組的食物（家長 12:52 從平面圖選的；平面圖在 food-props.html）。
   原點＝手握的地方，+y 往上、+z 是正面。尺寸是人物自己的比例（人高約 .99）。每種食物有好幾個樣子：完整、咬一口、越吃越少…最後吃光（家長 12-25 15:58：星星出來前一定要吃完）。edge＝每個樣子要咬的那一邊有多高。
   同一種樣子合併成一個模型（頂點上色），手機只多畫一次。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const {sin,cos,PI,sqrt}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), MAT=()=>MAT.m??=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62});
const rnd=i=>{ const x=sin(i*127.1+11.7)*43758.5453; return x-Math.floor(x); };
/* 上色、統一格式，才能合併 */
const paint=(g,c,m)=>{ if(m) g.applyMatrix4(m); g=g.index?g.toNonIndexed():g; g.deleteAttribute('uv'); const C=new THREE.Color(c), n=g.attributes.position.count, a=new Float32Array(n*3); for(let i=0;i<n;i++) a.set([C.r,C.g,C.b],i*3); g.setAttribute('color',new THREE.BufferAttribute(a,3)); return g; };
const at=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),Array.isArray(s)?V(...s):V(s,s,s));
const mesh=(p,L)=>{ const o=new THREE.Mesh(mergeGeometries(L),MAT()); L.forEach(g=>g.dispose()); o.castShadow=true; p.add(o); return o; };
/* 把球面上落在咬口裡的點往球心推，推到咬口的邊上 → 凹進去一塊；咬口裡面的顏色淡一點 */
const inside=(p,b)=>b&&p.distanceTo(b.c)<b.r;
function dent(g,c,b,inner){ if(!b) return g; const P=g.attributes.position, K=g.attributes.color, C=new THREE.Color(inner), p=V(), d=V(); for(let i=0;i<P.count;i++){ p.fromBufferAttribute(P,i); if(!inside(p,b)) continue; d.copy(c).sub(p).normalize(); const q=p.clone().sub(b.c), h=q.dot(d), t=-h+sqrt(Math.max(0,h*h-q.lengthSq()+b.r*b.r)); p.addScaledVector(d,t); P.setXYZ(i,p.x,p.y,p.z); K.setXYZ(i,C.r,C.g,C.b); } g.computeVertexNormals(); return g; }
/* 往外指的小東西（糖粒、糖霜）：躺在球面上 */
const onBall=(c,r,a,b,geo,col,spin)=>{ const n=V(sin(b)*cos(a),cos(b),sin(b)*sin(a)), q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),n).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),spin)); return {p:c.clone().addScaledVector(n,r),g:()=>paint(geo(),col,new THREE.Matrix4().compose(c.clone().addScaledVector(n,r),q,V(1,1,1)))}; };
const rod=()=>{ const g=new THREE.CapsuleGeometry(.0030,.0085,3,6); g.rotateZ(PI/2); return g; }, dot=()=>new THREE.SphereGeometry(.0030,7,5);
const SPRINK=['#e5604f','#5b9bd0','#ffd84f','#62b56b','#ffffff','#a07bd0'];

/* ---------- 冰淇淋：格紋甜筒＋兩球 ---------- */
let coneMat; const waffle=()=>{ if(coneMat) return coneMat; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'); g.fillStyle='#e0ac66'; g.fillRect(0,0,64,64); g.strokeStyle='#bd8443'; g.lineWidth=5; for(const s of [-1,1]) for(const o of [-64,0,64]){ g.beginPath(); g.moveTo(s>0?o:64-o,0); g.lineTo(s>0?o+64:-o,64); g.stroke(); } const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(7,4); return coneMat=new THREE.MeshStandardMaterial({map:t,roughness:.75}); };
function scoop(c,r,col,seed,bite,inner){ const g=paint(new THREE.SphereGeometry(r,40,28),col), P=g.attributes.position, p=V(); for(let i=0;i<P.count;i++){ p.fromBufferAttribute(P,i); const f=1+.018*sin(9*p.x/r+seed)*cos(8*p.z/r-3*p.y/r); p.multiplyScalar(f).add(c); P.setXYZ(i,p.x,p.y,p.z); }
  const lip=paint(new THREE.TorusGeometry(r*.88,r*.20,10,52),col), Q=lip.attributes.position; for(let i=0;i<Q.count;i++){ const a=Math.atan2(Q.getY(i),Q.getX(i)), w=.5+.5*sin(a*6+seed*2)*cos(a*2+seed); p.set(Q.getX(i),-Q.getZ(i)-(Q.getZ(i)>0?w*r*.30:0),Q.getY(i)); p.y+=-r*.52; p.add(c); Q.setXYZ(i,p.x,p.y,p.z); }
  g.computeVertexNormals(); lip.computeVertexNormals(); return [dent(g,c,bite,inner),dent(lip,c,bite,inner)]; }
function iceCream({cols,inner,dots,extra}){ const g=new THREE.Group(), y0=.052, a=V(0,y0+.026,0), b=V(0,y0+.075,0), ra=.041, rb=.033;
  const cone=(p,top,h)=>{ const o=new THREE.Mesh(new THREE.CylinderGeometry(.004+.032*(top-y0+.118)/.118,.004,h,24,1),waffle()); o.position.y=top-h/2; o.castShadow=true; p.add(o); };
  const bite={c:V(.014,y0+.108,.022),r:.036}, make=(B,one)=>{ const q0=new THREE.Group(); g.add(q0); cone(q0,y0,.118); const L=[paint(new THREE.TorusGeometry(.0365,.0052,8,28),'#d69c55',at(0,y0-.002,0,PI/2)),...scoop(a,ra,cols[0],1,B,inner),...(one?[]:scoop(b,rb,cols[1],2.4,B,inner))];
      for(let i=0;i<46;i++){ const up=i<24; if(one&&up) continue; const c=up?b:a, r=(up?rb:ra)*1.015, q=onBall(c,r,i*2.39996,up?.15+1.15*sqrt((i+.5)/24):.95+.62*rnd(i),dots?dot:rod,dots?'#ffffff':SPRINK[i%6],i*1.7); if(!inside(q.p,B)&&(one||q.p.distanceTo(b)>rb*.99)) L.push(q.g()); }
      if(!one) L.push(...extra(B,b,rb)); mesh(q0,L); return q0; };
  /* 只剩甜筒：上面一點點冰淇淋，邊邊咬得一口一口的 */
  const stub=(top,h)=>{ const q0=new THREE.Group(); g.add(q0); cone(q0,top,h); const r=.004+.032*(top-y0+.118)/.118, L=[paint(new THREE.SphereGeometry(1,20,12),cols[0],at(0,top,0,0,0,0,[r*.93,r*.42,r*.93]))]; for(let i=0;i<7;i++){ const w=i/7*2*PI; L.push(paint(new THREE.SphereGeometry(r*.24,8,6),'#d69c55',at(r*.92*cos(w),top+(i%2?.002:-.002),r*.92*sin(w)))); } mesh(q0,L); return q0; };
  return {g,stages:[make(null),make(bite),make({c:V(.020,y0+.066,.024),r:.030},true),stub(y0,.118),stub(y0-.052,.066)],edge:[.146,.126,.106,.050,-.004],eat:.150,up:.004}; }
const cherry=(B,b,r)=>B?[]:[paint(new THREE.SphereGeometry(.0115,16,12),'#d63f45',at(0,b.y+r+.008,0)),paint(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(0,b.y+r+.017,0),V(.002,b.y+r+.032,0),V(.014,b.y+r+.038,0)),8,.0015,6),'#7a5233')];
const sprig=(B,b)=>{ const L=[paint(new THREE.CylinderGeometry(.0018,.0018,.06,6),'#7a9a68',at(-.036,b.y+.012,-.014,0,0,.42))]; for(let i=0;i<6;i++) for(const s of [-1,1]){ const u=.018+i*.0085; L.push(paint(new THREE.SphereGeometry(1,8,6),i%2?'#9a7cc8':'#8567b5',at(-.036-u*sin(.42)+s*.0042,b.y+.012+u*cos(.42)+s*.001,-.014+(i%2?.003:-.003),0,0,.42,[.0052,.0066,.0052]))); } return L; };

/* ---------- 甜甜圈：立起來拿，洞朝正面 ---------- */
function donut(ic,top){ const g=new THREE.Group(), R=.049, r=.0265, cy=.072, a0=PI*.5+.35;   // 缺口在上面偏旁邊
  const make=gap=>{ const B=gap>0, arc=B?2*PI-2*gap:2*PI, s=B?a0+gap:0, L=[paint(new THREE.TorusGeometry(R,r,16,56,arc),'#e2ac6c',at(0,cy,0,0,0,s))];
    const gl=paint(new THREE.TorusGeometry(R,r*1.06,ic==='#ffd995'?40:16,ic==='#ffd995'?144:96,arc),ic), P=gl.attributes.position, p=V(), keep=[]; for(let i=0;i<P.count;i++){ p.fromBufferAttribute(P,i); const a=Math.atan2(p.y,p.x)+s, w=.0035*sin(a*7+1)+.002*sin(a*4); if(p.z<.003+w) p.z=.003+w-.0035; P.setXYZ(i,p.x,p.y,p.z); }
    gl.applyMatrix4(at(0,cy,0,0,0,s)); gl.computeVertexNormals(); L.push(gl);
    if(B) for(const e of [a0+gap,a0-gap]){ const x=R*cos(e), y=R*sin(e); L.push(paint(new THREE.SphereGeometry(r*.985,18,14),'#f7dfae',at(x,cy+y,0,0,0,e,[1,.36,1]))); for(let j=0;j<3;j++) L.push(paint(new THREE.SphereGeometry(r*.34,10,8),'#fbeac6',at(x+(j-1)*r*.55*cos(e),cy+y+(j-1)*r*.55*sin(e),(j%2?.4:-.3)*r,0,0,e,[1,.75,1]))); }
    const off=a=>B&&Math.abs(((a-a0+PI)%(2*PI)+2*PI)%(2*PI)-PI)<gap+.12; L.push(...top(R,r,cy,off,gl)); return mesh(g,L); };
  return {g,stages:[make(0),make(.62),make(1.45),make(2.30)],edge:[.122,.108,.078,.040],eat:cy+R,up:.004,hole:cy}; }
/* ---------- 坐著吃的（12-25 16:14 家長：和前面拿的不一樣、可以插脆迪酥、草莓、香蕉片；不可以有巧克力和巧克力色） ---------- */
const put=(L,m)=>L.map(g=>(g.applyMatrix4(m),g));
const berry=(s=1)=>{ const b=new THREE.SphereGeometry(.0165*s,18,14), P=b.attributes.position; for(let i=0;i<P.count;i++){ const y=P.getY(i)/(.0165*s), k=y<0?1+.42*y:1; P.setXYZ(i,P.getX(i)*k,P.getY(i)*(y<0?1.25:.85),P.getZ(i)*k); } b.computeVertexNormals(); const L=[paint(b,'#ea4760')]; for(let i=0;i<14;i++){ const y=.75-1.5*(i+.5)/14, a=i*2.39996, r=sqrt(1-y*y)*(y<0?1+.42*y:1); L.push(paint(new THREE.SphereGeometry(.0013*s,5,4),'#ffe08a',at(r*.0166*s*cos(a),y*(y<0?1.25:.85)*.0166*s,r*.0166*s*sin(a)))); } for(let i=0;i<5;i++) L.push(paint(new THREE.SphereGeometry(1,8,5),'#69b35d',at(.008*s*cos(i*1.257),.0135*s,.008*s*sin(i*1.257),0,-i*1.257,0,[.0078*s,.0022*s,.0036*s]))); return L; };
const wafer=(len=.085)=>{ const L=[paint(new THREE.CylinderGeometry(.0062,.0062,len,12),'#f3c97e'),paint(new THREE.CylinderGeometry(.0034,.0034,len+.0006,10),'#fff1cf')]; for(let i=0;i<8;i++) L.push(paint(new THREE.TorusGeometry(.0061,.0011,5,14),'#e3a650',at(0,(i/7-.5)*len*.92,0,PI/2+.45,0,0))); return L; };
const banana=()=>[paint(new THREE.CylinderGeometry(.0138,.0138,.0055,20),'#fff3c4'),paint(new THREE.TorusGeometry(.0138,.0016,6,22),'#f7d667',at(0,0,0,PI/2)),...[0,1,2].map(i=>paint(new THREE.SphereGeometry(.0013,5,4),'#dcb85a',at(.0038*cos(i*2.09),.0028,.0038*sin(i*2.09))))];
const blue=(x,y,z)=>paint(new THREE.SphereGeometry(.0075,12,9),'#6f86d6',at(x,y,z));
const lathe=(pts,col,n=32)=>paint(new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),n),col);
const kids=(g,fs)=>fs.map(f=>{ const q=new THREE.Group(); g.add(q); const L=f(); if(L.length) mesh(q,L); return q; });
/* Avery：草莓水果聖代（玻璃杯） */
function sundae(){ const g=new THREE.Group(), glass=new THREE.Mesh(new THREE.LatheGeometry([[.030,-.040],[.030,-.036],[.007,-.031],[.006,-.016],[.022,-.006],[.034,.020],[.043,.066],[.0455,.070],[.0435,.0705]].map(p=>new THREE.Vector2(...p)),32),new THREE.MeshStandardMaterial({color:'#e9f6fb',transparent:true,opacity:.42,roughness:.12,side:THREE.DoubleSide,depthWrite:false})); glass.renderOrder=3; g.add(glass);
  const fill=h=>[lathe([[0,-.004],[.019,-.003],[.028,.014],[0,.014]],'#f28aa5'),...(h>.02?[lathe([[0,.014],[.028,.014],[.0335,.034],[0,.034]],'#fff4df')]:[]),...(h>.05?[lathe([[0,.034],[.0335,.034],[.0405,.062],[0,.064]],'#f9bccb')]:[])];
  const A=V(-.017,.074,.008), B=V(.019,.076,.004), C=V(0,.112,.002);
  const low=()=>[...scoop(A,.030,'#f7a9bb',1,null,''),...scoop(B,.029,'#ffe49a',3,null,'')], fruit=()=>[...put(banana(),at(-.030,.082,.030,1.15,0,.25)),...put(banana(),at(.004,.079,.037,1.25,0,-.05)),...put(banana(),at(.034,.084,.027,1.10,0,-.35)),blue(-.012,.090,.036),blue(.021,.092,.033)], roll=(x,r)=>put(wafer(),at(x,.140,-.016,-.10,0,r));
  const stages=kids(g,[()=>[...fill(.06),...low(),...fruit(),...scoop(C,.027,'#fffaf0',5,null,''),...put(berry(1.15),at(0,.152,.004)),...roll(.034,-.32),...roll(-.034,.32),blue(.020,.128,.018),blue(-.021,.127,.017)],
    ()=>[...fill(.06),...low(),...fruit(),...scoop(C,.027,'#fffaf0',5,{c:V(.006,.142,.014),r:.022},'#fff'),...roll(-.034,.32)],
    ()=>[...fill(.06),...scoop(A,.030,'#f7a9bb',1,{c:V(-.006,.104,.024),r:.022},'#fcd6df'),...scoop(B,.029,'#ffe49a',3,null,''),...put(banana(),at(.030,.086,.028,1.10,0,-.35))],
    ()=>[...fill(.03),...scoop(V(0,.040,.002),.026,'#ffe49a',3,null,'')], ()=>[lathe([[0,-.004],[.019,-.003],[.021,.001],[0,.000]],'#f7a9bb')]]);
  return {g,stages,edge:[.10],eat:.150,up:.010,cup:[.100,.090,.075,.050,.04],foot:-.040,spoon:true}; }
/* 市長：香蕉船 */
function boat(){ const g=new THREE.Group(), dish=new THREE.Group(); g.add(dish); mesh(dish,[paint(new THREE.SphereGeometry(1,36,12,0,2*PI,PI/2,PI/2),'#bfe0ee',at(0,.030,0,0,0,0,[.092,.034,.048])),paint(new THREE.TorusGeometry(1,.045,8,44),'#eaf6fb',at(0,.030,0,PI/2,0,0,[.092,.048,.070])),paint(new THREE.CylinderGeometry(.022,.028,.008,20),'#a9d3e4',at(0,-.004,0))]); dish.children[0].material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.4,side:THREE.DoubleSide});
  const ban=(z,x0=-1,x1=1)=>{ const P=[]; for(let i=0;i<=10;i++){ const u=x0+(x1-x0)*i/10; P.push(V(u*.082,.030+.020*u*u,z)); } return [paint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),24,.0135,10),'#fbe184'),...[P[0],P.at(-1)].map(p=>paint(new THREE.SphereGeometry(.0134,12,9),'#f3cf63',at(p.x,p.y,p.z)))]; };
  const S=[V(-.046,.050,0),V(0,.054,0),V(.046,.050,0)], col=['#ffc963','#a9dfc0','#f7a9bb'], sc=(i,b)=>scoop(S[i],.0285,col[i],i*2+1,b,'#fff7ea'), cream=(x,y)=>[[0,.014],[.009,.0105],[.0165,.006]].map(([h,r])=>paint(new THREE.SphereGeometry(r,14,10),'#fffaf0',at(x,y+h,0,0,0,0,[1,.72,1])));
  const kiwi=()=>[paint(new THREE.CylinderGeometry(.0165,.0165,.005,22),'#a6d46a'),paint(new THREE.CylinderGeometry(.006,.006,.0056,14),'#f3f7d2'),...[...Array(9)].map((_,i)=>paint(new THREE.SphereGeometry(.0011,5,4),'#4f6b3a',at(.0095*cos(i*.698),.0027,.0095*sin(i*.698))))];
  const top=()=>[...cream(0,.082),...Array.from({length:13},(_,i)=>{
 const u=(i-6)*.157,t=.53+.24*sin(i*2.4);
 return paint(new THREE.SphereGeometry(.0018,8,6),['#f54f75','#24bca1','#9562df'][(i*2)%3],at(.082*u,.030+.020*u*u+.0135*cos(t),.032+.0135*sin(t),t,i*2.39,0,[1.58,.63,.85]))
 }),...[
 [-.057,.083,.004],[-.035,.086,.009],[0,.103,.003],[.035,.086,.009],[.057,.083,.004],
 [-.063,.065,.026],[-.039,.067,.030],[-.013,.072,.030],[.013,.072,.030],[.039,.067,.030],[.063,.065,.026]
 ].flatMap(([x,y,z],i)=>put([...banana(),...Array.from({length:4},(_,j)=>{
 const a=j*PI/2+i*2.39+.12*sin(i+j),d=.009+.0013*cos(4*i+j),r=.00162+.00032*sin(j*3.7+i)**2;
 return paint(new THREE.SphereGeometry(r,8,6),['#f54f75','#24bca1','#9562df','#ff7296'][(i+j)%4],at(d*cos(a),.003,d*sin(a),0,a*2.45+i,0,[1.52,.65,.84]))
})],at(x,y,z,i<5?.76:1.02,0,x*6)))], roll=x=>put(wafer(.080),at(x,.098,-.016,-.16,0,x<0?.34:-.34));
  const stages=kids(g,[()=>[...ban(.032),...ban(-.032),...sc(0),...sc(1),...sc(2),...top(),...roll(-.026),...roll(.026)],
    ()=>[...ban(.032),...ban(-.032),...sc(0),...sc(1,{c:V(.004,.088,.010),r:.020}),...sc(2),...put(banana(),at(-.047,.074,.021,1.0,0,.1)),...roll(-.026)],
    ()=>[...ban(.032),...ban(-.032),...sc(0),...sc(1,{c:V(.010,.084,.006),r:.028})], ()=>[...ban(.030,-1,.25),...scoop(V(-.030,.044,-.006),.022,col[0],1,null,'')], ()=>[paint(new THREE.SphereGeometry(1,16,8),'#ffe7ae',at(-.012,.004,.004,0,0,0,[.020,.0025,.010]))]]);
  return {g,stages,edge:[.10],eat:.10,up:.014,cup:[.090,.082,.074,.056,.04],foot:-.008,spoon:true}; }
function variant(flavor='banana'){ const g=new THREE.Group(), dish=new THREE.Group(); g.add(dish); mesh(dish,[paint(new THREE.SphereGeometry(1,36,12,0,2*PI,PI/2,PI/2),'#bfe0ee',at(0,.030,0,0,0,0,[.092,.034,.048])),paint(new THREE.TorusGeometry(1,.045,8,44),'#eaf6fb',at(0,.030,0,PI/2,0,0,[.092,.048,.070])),paint(new THREE.CylinderGeometry(.022,.028,.008,20),'#a9d3e4',at(0,-.004,0))]); dish.children[0].material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.4,side:THREE.DoubleSide});
  const ban=(z,x0=-1,x1=1)=>{ const P=[]; for(let i=0;i<=10;i++){ const u=x0+(x1-x0)*i/10; P.push(V(u*.082,.030+.020*u*u,z)); } return [paint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),24,.0135,10),'#fbe184'),...[P[0],P.at(-1)].map(p=>paint(new THREE.SphereGeometry(.0134,12,9),'#f3cf63',at(p.x,p.y,p.z)))]; };
  const S=[V(-.046,.050,0),V(0,.054,0),V(.046,.050,0)], col=({berry:['#f59db2','#fff2d4','#ed718e'],mango:['#ffba36','#fff1af','#ffa42d'],blue:['#9a95df','#efe6ff','#827acb']})[flavor]||['#ffc963','#a9dfc0','#f7a9bb'], sc=(i,b)=>scoop(S[i],.0285,col[i],i*2+1,b,'#fff7ea'), cream=(x,y)=>[[0,.014],[.009,.0105],[.0165,.006]].map(([h,r])=>paint(new THREE.SphereGeometry(r,14,10),'#fffaf0',at(x,y+h,0,0,0,0,[1,.72,1])));
  const kiwi=()=>[paint(new THREE.CylinderGeometry(.0165,.0165,.005,22),'#a6d46a'),paint(new THREE.CylinderGeometry(.006,.006,.0056,14),'#f3f7d2'),...[...Array(9)].map((_,i)=>paint(new THREE.SphereGeometry(.0011,5,4),'#4f6b3a',at(.0095*cos(i*.698),.0027,.0095*sin(i*.698))))];
  function sauce(c,i){
 const geo=new THREE.SphereGeometry(.0296,40,12,0,2*PI,0,1),p=geo.attributes.position;
 for(let j=0;j<p.count;j++){
 const a=2*PI*(j%41)/40, u=Math.floor(j/41)/12;
 const t=u*(.99+.14*cos(3*a+i)+.68*Math.pow((1+sin(7*a+i))*.5,6)),r=.0298+.0008*u**6;
 p.setXYZ(j,c.x-r*cos(a)*sin(t),c.y+r*cos(t),c.z+r*sin(a)*sin(t));
 }geo.computeVertexNormals();return paint(geo,'#ff8a05')
}
const scatter=()=>S.flatMap((c,i)=>[[-.015,.012],[.014,.013],[0,.026],...(i===1?[]:[[0,-.006]])].flatMap(([x,z],j)=>{
const y=Math.sqrt(.035**2-x*x-z*z),X=c.x+x,Y=c.y+y;
return [paint(new THREE.SphereGeometry(.0087,14,10),['#494690','#6365b8','#4957aa','#384083'][j],at(X,Y,z)),paint(new THREE.SphereGeometry(.003,8,6),'#302d67',at(X,Y+.005,z+.006,.68,0,0,[1,.45,1]))]}));
const crown=()=>flavor==='blue'?[...scatter(),blue(0,.108,0)]:flavor==='mango'?[...S.map(sauce),...mangoFruit(.109),...put(mangoFruit(.087),at(-.045,0,0)),...put(mangoFruit(.087),at(.045,0,0))]:put(berry(1.05),at(0,.112,0));
  const top=()=>flavor==='berry'?[...cream(0,.082),...crown(),...[
 [-.049,.088,0],[.049,.088,0],[-.025,.08,.022],[.025,.08,.022],[-.061,.063,.025],[0,.065,.031],[.061,.063,.025]
 ].flatMap(([x,y,z],i)=>put(berry(i<2?.96:.83),at(x,y,z,.16,i,-x*7)))]:[...cream(0,.082),...crown(),...(flavor==='blue'?[]:[...put(banana(),at(-.047,.074,.021,1.0,0,.1)),...put(kiwi(),at(.048,.074,.021,1.0,0,-.1)),blue(-.024,.072,.026),blue(.024,.073,.026)])], roll=x=>put(wafer(.080),at(x,.098,-.016,-.16,0,x<0?.34:-.34));
  const stages=kids(g,[()=>[...ban(.032),...ban(-.032),...sc(0),...sc(1),...sc(2),...top(),...roll(-.026),...roll(.026)],
    ()=>[...ban(.032),...ban(-.032),...sc(0),...sc(1,{c:V(.004,.088,.010),r:.020}),...sc(2),...put(banana(),at(-.047,.074,.021,1.0,0,.1)),...roll(-.026)],
    ()=>[...ban(.032),...ban(-.032),...sc(0),...sc(1,{c:V(.010,.084,.006),r:.028})], ()=>[...ban(.030,-1,.25),...scoop(V(-.030,.044,-.006),.022,col[0],1,null,'')], ()=>[paint(new THREE.SphereGeometry(1,16,8),'#ffe7ae',at(-.012,.004,.004,0,0,0,[.020,.0025,.010]))]]);
  return {g,stages,edge:[.10],eat:.10,up:.014,cup:[.090,.082,.074,.056,.04],foot:-.008,spoon:true}; }
export function makeSpoon(parent){ const g=new THREE.Group(); parent.add(g); const o=mesh(g,[paint(new THREE.CapsuleGeometry(.0034,.078,4,8),'#c9d3dc',at(0,-.048,0)),paint(new THREE.SphereGeometry(1,16,10),'#dbe3ea',at(0,.004,0,0,0,0,[.0115,.0165,.0042]))]); o.material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.25}); const b=new THREE.Group(); g.add(b); mesh(b,[paint(new THREE.SphereGeometry(1,16,12),'#ffd9e0',at(0,.006,.006,0,0,0,[.0125,.0135,.0105]))]); g.visible=false; return {g,b}; }
/* 甜甜圈的糖霜上放東西：角度 a、離中線 u（-1 內圈～1 外圈） */
const onRing=(R,r,cy,a,u=0)=>{ const q=R+r*sin(u), z=r*1.07*cos(u); return [q*cos(a),cy+q*sin(a),z]; };
const starGeo=(r)=>{ const s=new THREE.Shape(); for(let i=0;i<10;i++){ const a=PI/2+i*PI/5, q=i%2?r*.50:r; s[i?'lineTo':'moveTo'](q*cos(a),q*sin(a)); } s.closePath(); return new THREE.ExtrudeGeometry(s,{depth:.0032,bevelEnabled:true,bevelThickness:.0014,bevelSize:.0014,bevelSegments:2}); };

function mangoFruit(y){return [[-.009,0,.004],[.009,0,.005],[0,.013,0]].map(([x,h,z],i)=>paint(new THREE.BoxGeometry(.016,.015,.016),['#ffb414','#ff9714','#ffca29'][i],at(x,y+h,z,.22,.32,i*.2-.18)))}
function specialRing(kind){
 const planet=kind==='jupiter', bear=kind==='bear';
 const tint=planet?'#ffd995':bear?'#dfa265':kind==='cat'?'#fff3de':'#86ba50';
 return donut(tint,(R,r,cy,off,gl)=>{
   const L=[];
   function dot(x,y,z,w,h,d,color,angle=0){
     if(!off(Math.atan2(y,x))) L.push(paint(new THREE.SphereGeometry(1,16,10),color,at(x,cy+y,z,0,0,angle,[w,h,d])));
   }
   if(planet){
     const p=gl.attributes.position, colors=gl.attributes.color;
     const bands=['#cb7542','#ffe4af','#ffb15e','#fff6d7','#e98842','#ffc272','#fff2cc','#d98651','#ffe2a0','#fff6d7','#ea9045','#ffda91'].map(c=>new THREE.Color(c));
     for(let i=0;i<p.count;i++){
       const x=p.getX(i),y=p.getY(i)-cy;
       const t=(y+.079+.16*x+.003*sin(100*x+40*y)+.001*sin(240*x+50*y))*73;
       const j=Math.max(0,Math.min(11,Math.floor(t))),c=bands[j].clone().lerp(bands[Math.min(j+1,11)],THREE.MathUtils.smoothstep(t-j,.53,1));
       colors.setXYZ(i,c.r,c.g,c.b);
     }
     dot(.039,-.032,.026,.021,.012,.005,'#fff0bd',-.18);
     dot(.039,-.032,.030,.016,.008,.004,'#ea5035',-.18);
     dot(.041,-.032,.033,.009,.004,.002,'#bc3830',-.18);
     for(const a of [.55,2.42,3.7,4.53])if(!off(a)) L.push(paint(starGeo(.009),'#ffce26',at(R*cos(a),cy+R*sin(a),.027,0,0,a)));
   }else if(kind==='matcha'){
     for(let j=0;j<14;j++){
       const a=j*PI/7,points=[];
       for(let k=0;k<=16;k++){
         const u=-1.35+k*2.7/16,b=a+.17*sin(u);
         if(!off(b))points.push(V(...onRing(R,r*1.012,cy,b,u)));
       }
       if(points.length>2)L.push(paint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),16,.0029,6),'#fff7d9'));
     }
   }else{
     for(const s of [-1,1]){
       if(bear){
         dot(s*.048,.052,.006,.021,.021,.012,tint);
         dot(s*.048,.052,.017,.013,.013,.005,'#ffbdab');
       }else if(!off(Math.atan2(.052,s*.048))){
         for(const [w,h,z,c] of [[.022,.039,.006,tint],[.013,.025,.017,'#ffa5ac']]){
           const tri=new THREE.Shape();tri.moveTo(-w,0);tri.lineTo(w,0);tri.lineTo(0,h);tri.closePath();
           L.push(paint(new THREE.ExtrudeGeometry(tri,{depth:.005,bevelSegments:3,bevelThickness:.002,bevelSize:.003}),c,at(s*.047,cy+.043,z,0,0,-s*.24)));
         }
       }
       dot(s*.036,-.023,.028,.006,.008,.004,'#55302f');
       dot(s*.035,-.020,.032,.002,.002,.001,'#ffffff');
       dot(s*.046,-.034,.026,.008,.004,.003,'#ff998f');
       if(!bear)for(const j of [-1,1])dot(s*.051,-.021+j*.005,.028,.010,.0013,.0014,'#865446',s*j*.22);
       dot(s*.007,-.049,.029,.011,.009,.004,bear?'#ffedc9':'#ffe6d5');
       dot(s*.004,-.050,.034,.005,.0013,.0013,'#673638',s*.45);
     }
     dot(0,-.042,.033,.006,.004,.003,bear?'#583229':'#f3738b');
   }
   return L;
 });
}
const FOOD={
  jupiterDonut:()=>specialRing('jupiter'),
  matchaDonut:()=>specialRing('matcha'),
  bearDonut:()=>specialRing('bear'),
  catDonut:()=>specialRing('cat'),

  berryBoat:()=>variant('berry'),mangoBoat:()=>variant('mango'),blueBoat:()=>variant('blue'),
  mangoCone:()=>iceCream({cols:['#ffab28','#ffd252'],inner:'#fff0b0',dots:true,extra:(B,b,r)=>B?[]:mangoFruit(b.y+r+.003)}),
  teaCone:()=>iceCream({cols:['#85ad53','#b1d473'],inner:'#d8e9ac',dots:true,extra:(B,b,r)=>B?[]:[-1,1].map(j=>paint(new THREE.SphereGeometry(1,12,8),'#458938',at(j*.012,b.y+r+.007,0,0,0,j*.63,[.019,.008,.006])))}),
  sundae, boat,
  bunnyDonut:()=>donut('#fff1f4',(R,r,cy,off)=>{ const L=[]; for(const s of [-1,1]){ const a=PI/2+s*.42; if(!off(a)){ L.push(paint(new THREE.SphereGeometry(1,18,14),'#fff1f4',at((R+r+.018)*cos(a),cy+(R+r+.020)*sin(a),.004,0,0,-s*-.22,[.0135,.036,.0095])),paint(new THREE.SphereGeometry(1,16,12),'#f79fb6',at((R+r+.018)*cos(a),cy+(R+r+.020)*sin(a),.0105,0,0,-s*-.22,[.0070,.025,.0042]))); }
      const e=PI/2-s*1.28; if(!off(e)){ const [x,y,z]=onRing(R,r,cy,e); L.push(paint(new THREE.SphereGeometry(.0080,14,12),'#4d4352',at(x,y,z)),paint(new THREE.SphereGeometry(.0026,8,6),'#ffffff',at(x-.0020,y+.0028,z+.0070))); }
      const c=PI/2-s*1.86; if(!off(c)){ const [x,y,z]=onRing(R,r,cy,c,.15); L.push(paint(new THREE.SphereGeometry(1,14,10),'#f99db4',at(x,y,z-.0006,0,0,0,[.0098,.0062,.0024]))); } }
    { const [x,y,z]=onRing(R,r,cy,-PI/2,-.35); L.push(paint(new THREE.SphereGeometry(1,12,9),'#f27fa3',at(x,y,z,0,0,0,[.0082,.0058,.0044]))); for(const s of [-1,1]) L.push(paint(new THREE.TorusGeometry(.0064,.0016,6,12,PI),'#4d4352',at(x+s*.0064,y-.0078,z+.0012,.25,0,PI))); } return L; }),
  starDonut:()=>donut('#a5d2f2',(R,r,cy,off)=>{ const L=[]; for(let i=0;i<7;i++){ const a=i/7*2*PI+.35, u=(i%2?.38:-.30); if(off(a)) continue; const [x,y,z]=onRing(R,r,cy,a,u); L.push(paint(starGeo(i%2?.0112:.0138),i%3===2?'#ffffff':'#ffdb57',at(x,y,z-.0016,-sin(a)*u*.8,cos(a)*u*.8,i*.9))); } for(let i=0;i<20;i++){ const a=i*2.39996+.2, u=(rnd(i+40)-.5)*2.0; if(off(a)) continue; const [x,y,z]=onRing(R,r,cy,a,u); L.push(paint(new THREE.SphereGeometry(.0027,8,6),i%3?'#ffffff':'#f9b4c9',at(x,y,z))); } return L; }),
  berryCone:()=>iceCream({cols:['#f4a7b9','#f8c6d0'],inner:'#fbdbe2',dots:false,extra:cherry}),
  lavCone:()=>iceCream({cols:['#a78dcf','#c9b6e6'],inner:'#e2d6f3',dots:true,extra:sprig}),
  berryDonut:()=>donut('#f4a9bf',(R,r,cy,off)=>{ const L=[]; for(let i=0;i<30;i++){ const a=i*2.39996, u=(rnd(i)-.5)*1.7, q=R+r*1.05*sin(u), z=r*1.075*cos(u); if(off(a)) continue; L.push(paint(rod(),SPRINK[i%6],at(q*cos(a),cy+q*sin(a),z,0,0,i*1.9))); } return L; }),
  marshDonut:()=>donut('#fff3dc',(R,r,cy,off)=>{ const L=[]; for(let i=0;i<8;i++){ const a=i/8*2*PI+.2, x=R*cos(a), y=cy+R*sin(a), t=(rnd(i)-.5)*.9; if(off(a)) continue; const c=new THREE.CapsuleGeometry(.0102,.005,5,14); c.rotateX(PI/2); L.push(paint(c,'#f27fa3',at(x,y,r+.0065,t*.5,t*.6,0,[1.12,1.12,.95]))); L.push(paint(new THREE.SphereGeometry(.0102,14,10),'#f8a9c0',at(x,y,r+.0135,t*.5,t*.6,0,[1.06,1.06,.55]))); } return L; }),
};
export const FOODS_ALL=Object.keys(FOOD);
export function makeFood(n){ const o=FOOD[n](); o.name=n; o.bite=b=>o.stages.forEach((x,i)=>{ x.visible=i===b; }); o.bite(0); return o; }

/* ---------- 好冰：圓圓小雪花，一閃一閃（家長選 冰1） ---------- */
const flakeTex={}; function tex(c){ if(flakeTex[c]) return flakeTex[c]; const e=document.createElement('canvas'); e.width=e.height=128; const g=e.getContext('2d'); g.translate(64,64); const draw=(col,k)=>{ g.strokeStyle=g.fillStyle=col; g.lineCap='round'; g.lineWidth=13+k; for(let i=0;i<3;i++){ g.save(); g.rotate(i*PI/3); g.beginPath(); g.moveTo(0,-40); g.lineTo(0,40); g.stroke(); for(const s of [-1,1]){ g.beginPath(); g.arc(0,s*42,11+k/2,0,7); g.fill(); } g.restore(); } }; draw('#ffffff',9); draw(c,0); g.fillStyle='#fff'; g.beginPath(); g.arc(0,0,14,0,7); g.fill(); const t=new THREE.CanvasTexture(e); t.colorSpace=THREE.SRGBColorSpace; return flakeTex[c]=t; }
const SPOTS=[[-.30,.62,.10],[-.21,.98,.05],[.04,1.13,-.02],[.27,.93,.08],[.33,.58,.12],[-.36,.34,.10]];
export function makeFlakes(parent){ const L=SPOTS.map((p,i)=>{ const o=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(i%2?'#a9bcf0':'#8fcdf0'),transparent:true,depthWrite:false,opacity:0})); o.visible=false; o.renderOrder=6; parent.add(o); return {o,p,i}; });
  return (t,w,x,y,z,s)=>{ for(const {o,p,i} of L){ const k=.5+.5*sin(t*4.6+i*1.9); o.visible=w>.01; if(!o.visible) continue; o.position.set(x+p[0]*s,y+(p[1]+.02*sin(t*1.7+i))*s,z+p[2]*s); o.scale.setScalar((.105+.055*k)*s*(.4+.6*w)); o.material.opacity=w*(.45+.55*k); o.material.rotation=.35*sin(t*1.3+i*2); } }; }
