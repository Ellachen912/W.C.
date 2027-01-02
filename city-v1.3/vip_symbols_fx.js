/* 12-23 06:03 家長：新符號不要每個都「很多小的一起冒出來」→ 一個符號一種演法（位置都是頭的座標：頭的中心在 0，半徑 .23，+z 是臉的方向）。
   彩虹＝一道大的，從左畫到右；咦＝一個大問號盪進來；拉炮＝頭兩邊真的拉炮，砰！碎片往外噴、翻轉著飄下來。
   都不從臉前面經過。呼叫：fx=symbolFx(頭,是不是Avery); fx(代號,開始後幾秒)；代號不是新符號就全部收起來。 */
import * as T from 'three';
import { faceCam } from './vip_face_cam.js?v=x1';
import { drawNew, isNew } from './vip_symbols_new.js?v=m1224x';
import { isSay, drawSay, SAY_SYMBOLS, SAY_LEN, SAY_TIP } from './vip_symbols_say.js?v=astro0102w';
export const NEW_LEN={celebration:14,rainbow:3.0,ask:1.5,cheer:3.0,heart:2.8,sun:2.6,joystar:2.6,...Object.fromEntries(SAY_SYMBOLS.map(s=>[s.k,SAY_LEN]))};
const PI=Math.PI, TAU=PI*2, cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), sm=x=>{ x=cl(x); return x*x*(3-2*x); }, back=x=>{ x=cl(x)-1; return 1+2.7*x*x*x+1.7*x*x; };
const cache=new Map();
function tex(key,w,h,draw){ if(cache.has(key)) return cache.get(key); const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d')); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; cache.set(key,t); return t; }
const big=k=>tex('big-'+k,256,256,g=>{ g.translate(128,128); g.scale(2,2); drawNew(k,g); });
const stroke=(g,w,c,f)=>{ g.lineWidth=w; g.strokeStyle=c; g.lineCap='round'; g.lineJoin='round'; g.beginPath(); f(); g.stroke(); }, dot=(g,x,y,r,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); };
const twinkle=()=>tex('tw',64,64,g=>{ g.translate(32,32); const p=r=>{ g.beginPath(); for(let i=0;i<8;i++){ const a=i*PI/4, q=i%2?r*.34:r; g.lineTo(q*Math.sin(a),-q*Math.cos(a)); } g.closePath(); g.fill(); }; g.lineJoin='round'; g.fillStyle='#ed9419'; p(30); g.fillStyle='#ffe95e'; p(22); });
/* 大彩虹：分 18 張，從左邊一路畫到右邊 */
const ARC=18, arc=n=>tex('arc'+n,512,280,g=>{ g.translate(256,262); const end=PI+PI*(n+1)/ARC, L=[['#ff7f88',222,13],['#ffae57',209,13],['#ffe262',196,13],['#86d595',183,13],['#79bdf3',170,13]]; g.lineCap='butt'; for(const [c,r,w] of L){ g.strokeStyle=c; g.lineWidth=c==='#fff6e2'?82:w+1; g.beginPath(); g.arc(0,0,c==='#fff6e2'?196:r,PI,end); g.stroke(); } });
const cloud=()=>tex('cloud',192,128,g=>{ const P=[[58,78,32],[96,58,40],[136,78,32],[96,84,34]]; for(const [x,y,r] of P) dot(g,x,y,r+7,'#8cc4ea'); for(const [x,y,r] of P) dot(g,x,y,r,'#ffffff'); });
/* 咦？（12-23 08:07 家長從平面圖選第 11 個「方方的」）：一大一小兩個，直角轉彎、點也是方的，黃＋橘邊，和驚嘆號同一組線條 */
export const askT=()=>tex('askT',256,360,g=>{ g.translate(128,196); g.scale(1.55,1.55); const p=new Path2D('M-60 -108 L56 -108 L56 -6 L17 -6 L17 42 L-17 42 L-17 -36 L22 -36 L22 -76 L-26 -76 L-26 -62 L-60 -62Z M-17 63 L17 63 L13.6 97 L-13.6 97Z'); g.lineJoin='round'; g.lineWidth=20; g.strokeStyle='#ec8233'; g.stroke(p); g.lineWidth=3; g.strokeStyle=g.fillStyle='#fbd64f'; g.stroke(p); g.fill(p); });
/* 拉炮（12-23 08:26 家長：原本太廉價、顏色不可愛，要粉色系）：粉紅紙筒、奶油色圓點、開口一圈荷葉邊、中間綁蝴蝶結、尾巴一條小拉繩。開口在上、尾巴在下 */
const popper=()=>tex('popper',224,320,g=>{ g.translate(112,0); g.lineJoin=g.lineCap='round'; const cone=()=>{ g.beginPath(); g.moveTo(-60,74); g.lineTo(60,74); g.quadraticCurveTo(44,160,14,236); g.quadraticCurveTo(0,254,-14,236); g.quadraticCurveTo(-44,160,-60,74); g.closePath(); };
  stroke(g,7,'#c98a97',()=>{ g.moveTo(0,244); g.bezierCurveTo(18,262,-18,274,2,294); }); dot(g,2,300,9,'#e8b9a2');
  cone(); g.lineWidth=9; g.strokeStyle='#c77f8e'; g.stroke(); g.save(); cone(); g.clip(); g.fillStyle='#f2b3c0'; g.fillRect(-80,60,160,200); g.fillStyle='rgba(214,132,150,.38)'; g.beginPath(); g.moveTo(26,60); g.lineTo(80,60); g.lineTo(40,250); g.lineTo(0,250); g.closePath(); g.fill();
  for(const [x,y,r] of [[-34,104,8.5],[2,110,8.5],[38,102,8.5],[-17,134,7.5],[20,136,7.5],[-6,206,5.5],[8,222,4]]) dot(g,x,y,r,'#fff4ea'); g.restore();
  /* 開口：兩層荷葉邊 */ for(const [y,r,c,e,n] of [[60,17,'#f8dfe3','#d99aa7',5],[74,13,'#fff6ee','#d99aa7',6]]){ const w=n*r*1.62/2, P=[]; for(let k=0;k<n;k++) P.push(-w+(k+.5)*2*w/n); for(const x of P) dot(g,x,y,r+3.5,e); for(const x of P) dot(g,x,y,r,c); g.fillStyle=c; g.fillRect(-w+4,y-r*.8,2*w-8,r*1.2); }
  /* 蝴蝶結 */ g.save(); g.translate(0,172); for(const s of [-1,1]){ g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(s*10,-26,s*46,-30,s*44,-4); g.bezierCurveTo(s*46,24,s*12,22,0,0); g.closePath(); g.lineWidth=8; g.strokeStyle='#b9687b'; g.stroke(); g.fillStyle='#e58ea2'; g.fill(); stroke(g,4,'#c9728a',()=>{ g.moveTo(s*10,-3); g.lineTo(s*24,-6); }); } dot(g,0,0,13,'#b9687b'); dot(g,0,0,9.5,'#f0a5b5'); g.restore(); });
const flash=()=>tex('flash',128,128,g=>{ g.translate(64,112); for(const [a,l] of [[-.85,52],[-.42,78],[0,94],[.42,78],[.85,52]]){ g.save(); g.rotate(a); stroke(g,14,'#dd8fa0',()=>{ g.moveTo(0,-26); g.lineTo(0,-l); }); stroke(g,7,'#fff0dc',()=>{ g.moveTo(0,-26); g.lineTo(0,-l); }); g.restore(); } });
const glit=n=>tex('glit'+n,96,96,g=>{ g.translate(48,48); const gr=g.createRadialGradient(0,0,0,0,0,46), c=n?'255,170,195':'255,214,110'; gr.addColorStop(0,`rgba(${c},.95)`); gr.addColorStop(1,`rgba(${c},0)`); g.fillStyle=gr; g.fillRect(-48,-48,96,96); g.fillStyle='#fffdf4'; g.beginPath(); for(let i=0;i<8;i++){ const a=i*PI/4, q=i%2?8:42; g.lineTo(q*Math.sin(a),-q*Math.cos(a)); } g.closePath(); g.fill(); });
const dust=n=>tex('dust'+n,32,32,g=>{ dot(g,16,16,14,['#ffd873','#ffb0c4','#fffaf0'][n]); dot(g,12,12,5,'#ffffff'); });
const ring=()=>tex('ring',128,128,g=>{ g.translate(64,64); g.scale(.98,.98); const p=()=>{ g.moveTo(0,46); g.bezierCurveTo(-62,4,-48,-46,-20,-42); g.bezierCurveTo(-6,-40,0,-28,0,-22); g.bezierCurveTo(0,-28,6,-40,20,-42); g.bezierCurveTo(48,-46,62,4,0,46); }; stroke(g,6,'#ff8fb0',p); });
const rays=()=>tex('rays',256,256,g=>{ g.translate(128,128); for(let i=0;i<12;i++){ g.save(); g.rotate(i*TAU/12); const l=i%2?100:116; stroke(g,24,'#ed9419',()=>{ g.moveTo(0,-84); g.lineTo(0,-l+4); }); stroke(g,12,'#ffe259',()=>{ g.moveTo(0,-84); g.lineTo(0,-l+4); }); g.restore(); } });
const sunface=()=>tex('sunface',256,256,g=>{ g.translate(128,128); dot(g,0,0,112,'#ed9419'); dot(g,0,0,97,'#ffe259'); for(const x of [-33,33]) stroke(g,10,'#51352B',()=>g.arc(x,-8,13,PI*1.12,PI*1.88)); stroke(g,10,'#51352B',()=>g.arc(0,10,27,.3,PI-.3)); g.fillStyle='rgba(255,120,120,.55)'; for(const x of [-60,60]){ g.beginPath(); g.ellipse(x,20,15,10,0,0,TAU); g.fill(); } });
const puffT=()=>tex('puffT',128,96,g=>{ const P=[[40,54,22],[66,44,27],[92,56,20]]; for(const [x,y,r] of P) dot(g,x,y,r+5,'#9ccbe8'); for(const [x,y,r] of P) dot(g,x,y,r,'#fff'); });
const boxT=()=>tex('boxT',256,256,g=>{ g.fillStyle='#a92a35'; g.beginPath(); g.roundRect(46,86,164,140,16); g.fill(); g.fillStyle='#ef5a63'; g.fillRect(58,98,140,116); g.fillStyle='#ffe259'; g.fillRect(110,98,36,116); });
const lidT=()=>tex('lidT',256,160,g=>{ g.fillStyle='#a92a35'; g.beginPath(); g.roundRect(32,88,192,56,14); g.fill(); g.fillStyle='#ff8088'; g.fillRect(43,98,170,36); g.fillStyle='#ffe259'; g.fillRect(108,98,40,36); for(const s of [-1,1]){ g.save(); g.translate(128,88); g.rotate(s*.62); stroke(g,34,'#d18b12',()=>g.ellipse(s*34,-14,27,15,0,0,TAU)); stroke(g,16,'#ffe259',()=>g.ellipse(s*34,-14,27,15,0,0,TAU)); g.restore(); } dot(g,128,86,21,'#d18b12'); dot(g,128,86,12,'#ffe259'); });
const CONF=[0xe87f98,0xf5a9ba,0xf0cb6a,0x93cdb2,0xf2a582,0xb79bdc], NC=96, rnd=(i,k)=>{ const x=Math.sin(i*127.1+k*311.7)*43758.5453; return x-Math.floor(x); };

/* 手繪愛心（12-23 07:09 家長參考圖的感覺，自己畫的）：紅色蠟筆塗滿、左右不完全一樣、12-23 10:45 家長：白色沒塗滿的地方全部塗滿（只留同色系的淡淡筆觸）；12-23 08:26 家長：不要白邊、不要太亮 → 沒有外框、西瓜紅（09:20 家長從 12 色選）。三種筆觸輪流用 */
export const handHeart=n=>tex('hand'+n,256,256,g=>{ g.translate(128,132); g.scale(2.05,2.05); const w=[0,3,-3][n], p=()=>{ g.moveTo(1+w,45); g.bezierCurveTo(-26,24,-51,2,-45,-23); g.bezierCurveTo(-40,-44,-13,-42,-3,-17); g.bezierCurveTo(5,-45,33,-51,43,-31); g.bezierCurveTo(52,-9,24,24,1+w,45); g.closePath(); };
  stroke(g,7,'#d65d66',p); g.fillStyle='#ea6a72'; g.beginPath(); p(); g.fill(); g.save(); g.beginPath(); p(); g.clip();
  for(let i=0;i<9;i++) stroke(g,3.4,i%2?'#e7646d':'#e0626b',()=>{ const x=-46+i*11+w; g.moveTo(x,-44+(i%3)*4); g.quadraticCurveTo(x+7,-6,x+19,42); });
  g.restore(); });
/* x, y, 大小, 歪的角度, 第幾秒出來：頭上一顆最大，其他大大小小散在兩旁，都不在臉上 */
const HEARTS=[[.05,.47,.235,.16,0],[-.27,.41,.150,.34,.12],[.40,.30,.185,-.30,.22],[-.37,.17,.105,-.18,.36],[.55,.08,.110,.24,.46],[-.13,.68,.095,-.22,.56],[.31,.60,.080,.30,.66],[.47,-.17,.085,.28,.76]];
const plump=()=>tex('plump',256,256,g=>{ g.translate(128,134); const p=()=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=i*PI/5, q=i%2?44:82; g.lineTo(q*Math.sin(a),-q*Math.cos(a)); } g.closePath(); }; g.lineJoin='round'; for(const [w,c] of [[54,'#e2923a'],[36,'#fbd25c']]){ p(); g.lineWidth=w; g.strokeStyle=c; g.stroke(); } p(); g.fillStyle='#fbd25c'; g.fill(); stroke(g,13,'#fff3b0',()=>g.arc(-4,-2,50,PI*1.12,PI*1.42)); });
// 慶祝特效：表情與場景共用同一組小花。場景使用地面原點，表情使用頭部原點。
export function createCelebration(parent,owned,{head=null,offsetY=0,offsetZ=0,size=1}={}){
 const flowers=[],{sin,cos}=Math,E=(a,b,t)=>T.MathUtils.smoothstep(t,a,b);
 const pulse=(t,a,b,r)=>E(a,a+r,t)*(1-E(b-r,b,t));
 const tile=document.createElement('canvas');tile.width=tile.height=64;
 const ctx=tile.getContext('2d');
 for(let j=0;j<6;j++){ctx.fillStyle='white';ctx.beginPath();ctx.arc(32+17*cos(j*PI/3),32+17*sin(j*PI/3),13,0,2*PI);ctx.fill()}
 ctx.fillStyle='#ffbb39';ctx.beginPath();ctx.arc(32,32,9,0,2*PI);ctx.fill();
 const tex=new T.CanvasTexture(tile);owned.push(tex);
 for(let i=0;i<40;i++){
  const m=new T.SpriteMaterial({map:tex,color:[0xffa6ce,0xffed96,0xdec0ff,0xffb79a,0xffffff][i%5],depthWrite:false});
  const o=new T.Sprite(m);o.visible=false;if(head)faceCam(o,head);parent.add(o);flowers.push(o);owned.push(m);
 }
 return t=>flowers.forEach((o,i)=>{
  const u=t-i*.022,f=(u/3.05)%1,s=i%2?1:-1;
  o.visible=u>=0&&t<14;
  if(o.visible){
   const x=s*(1.03-(.17+(i*17%39)/43)*f+.08*sin(i+6*f));
   o.position.set(x*size,offsetY+size*(.17+(.48+.37*((i*19)%41)/40)*4*f*(1-f)),offsetZ+.21+i%4*.049);
   o.scale.setScalar(size*(.061+.015*sin(i))*pulse(f,0,1,.13)*(1-E(13,14,t)));
   o.material.rotation=i+u*1.7;
  }
 });
}
export function symbolFx(head,avery){
  let G=null, pool=[], n=0, conf=null; const z=avery?.95:1, side=avery?1:-1, M=new T.Matrix4(), Q=new T.Quaternion(), E=new T.Euler(), P=new T.Vector3(), S=new T.Vector3();
  const make=()=>{ G=new T.Group(); G.name='表情符號（新）'; head.add(G); };
  function sp(map,x,y,zz,w,h=w,rot=0,op=1){ if(op<=.01||w<=1e-4||h<=1e-4) return; let s=pool[n]; if(!s){ s=pool[n]=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false})); s.userData.keep=s.userData.noMerge=1; faceCam(s,head); G.add(s); } n++; s.visible=true; if(s.material.map!==map){ const fresh=!s.material.map; s.material.map=map; if(fresh) s.material.needsUpdate=true; } s.material.opacity=op; s.material.rotation=rot; s.position.set(x*z,y*z,zz); s.scale.set(w*z,h*z,1); s.renderOrder=n; }
  /* 對話框：從尾巴尖端彈出來 → 輕輕晃 → 一下子縮回去。不淡入淡出 */
  const sayT=k=>tex('say'+side+k,512,512,g=>{ g.scale(1.6,1.6); drawSay(k,g,side>0); });
  function say(k,u,L){ const e=L-u, s=.66*(e<.18?cl(e/.18):back(u/.30)), a=.045*Math.sin(u*3.1)+.10*Math.sin(u*22)*Math.exp(-u*7), y=-SAY_TIP[1]*s, tx=side*.165, ty=.215;
    const X=side*SAY_TIP[0]*s, c=Math.cos(a), q=Math.sin(a); if(s>.01) sp(sayT(k),tx+X*c-y*q,ty+X*q+y*c,.10,s,s,a); }
  let flowers;
  const D={
    celebration(u){
      flowers??=createCelebration(G,[],{head,offsetY:-.35,offsetZ:-.53,size:.84*z});
      flowers(u);
    },
    rainbow(u,L){ const out=cl((L-u)*2.6), go=sm((u-.18)/.85), k=Math.min(ARC-1,Math.floor(go*ARC)), rise=.03*sm(u/L), w=1.13, h=w*280/512, y=.045+rise;
      if(u>.18) sp(arc(k),0,y+h/2,-.16,w,h,0,out*.97);
      const c0=back(u/.30), c1=back((u-.95)/.30); if(c0>0) sp(cloud(),-.433,y+.028,-.12,.24*c0,.16*c0,0,out); if(u>.95) sp(cloud(),.433,y+.028+.012*Math.sin(u*4),-.12,.24*c1,.16*c1,0,out);
      for(let i=0;i<4;i++){ const a=PI*(.86-.24*i), v=u-(1.15+i*.22); if(v>0&&v<.8) sp(twinkle(),.53*Math.cos(a),y+.03+.53*Math.sin(a),-.10,.085*Math.sin(PI*v/.8),undefined,v*1.4,out); } },
    ask(u,L){ /* 忽然蹦出來（.1 秒就到最大）→ 抖一下 → 停住 → 一下子縮掉。全程不透明，不淡入淡出。大的先、小的慢 .09 秒 */
      for(const [t0,x0,y0,h0,a0] of [[0,.215,.265,.215,-.30],[.09,.335,.165,.150,-.52]]){ const v=u-t0, e=L-t0*.6-u; if(v<=0||e<=0) continue; const k=v<.10?1.28*(v/.10):v<.20?1.28-.36*(v-.10)/.10:v<.30?.92+.08*(v-.20)/.10:e<.10?e/.10:1, tilt=side*a0+.15*Math.sin(v*38)*Math.exp(-v*5.5), h=h0*k;
        sp(askT(),side*x0-Math.sin(tilt)*h*.5,y0+Math.cos(tilt)*h*.5,.10,h*256/360,h,tilt); } },
    cheer(u,L){ const BANG=.42, out=cl((L-u)*3.2), v=u-BANG;
      for(const s of [-1,1]){ const pop=back(u/.24), pull=u<BANG?.022*sm((u-.2)/.2)+.010*Math.sin(u*46)*sm((u-.2)/.1):-.05*Math.exp(-v*9), gone=cl((1.75-u)*5), tilt=-s*.52, bx=s*.335, by=.25; const w=.150*pop*(u<BANG?1-.10*sm((u-.2)/.2):1+.14*Math.exp(-v*12));
        sp(popper(),bx-s*pull*.5,by-pull,.11,w,.214*pop,tilt,gone); if(v>0&&v<.22) sp(flash(),bx+s*.092,by+.150,.13,.20*(.6+.4*v/.22),undefined,tilt,1-v/.22); }
      /* 12-23 09:05 家長：加亮粉、小星光 → 炮口先閃一下，小星光跟著碎片噴出去，邊飄邊一閃一閃 */
      if(v>0) for(let i=0;i<34;i++){ const s=i%2?1:-1, a=-.25+1.35*rnd(i,31), q=(1-Math.exp(-2.5*v))/2.5, sp0=.85+1.35*rnd(i,32), big1=i%3===0, life=1.5+.9*rnd(i,33); if(v>life) continue; const x=s*(.40+Math.sin(a)*sp0*q), y=.36+Math.cos(a)*sp0*q-(.20+.14*rnd(i,34))*Math.max(0,v-.1), tw=.35+.65*Math.abs(Math.sin(v*(5+4*rnd(i,35))+i*1.7)), w=(big1?.085:.040)*tw*Math.min(1,v*12)*cl((life-v)*3);
        sp(big1?glit((i/3|0)%2):dust(i%3),x,y,.16,w,undefined,v*(i%2?1.2:-1.2)); }
      if(v<=0||v>L-BANG){ conf.visible=false; return; } conf.visible=true;
      for(let i=0;i<NC;i++){ const s=i%2?1:-1, a=-.10+1.15*rnd(i,1), sp0=.95+1.25*rnd(i,2), dr=2.3+.8*rnd(i,3), q=(1-Math.exp(-dr*v))/dr, long=i%5===0;
        const x=s*(.425+Math.sin(a)*sp0*q+.030*Math.sin(v*4+i)), zz=.14+(rnd(i,4)-.62)*.75*q, y=.39+Math.cos(a)*sp0*1.05*q-(.40+.16*rnd(i,5))*Math.max(0,v-.10)*Math.min(1,v*1.4);
        /* 往中間飄的從頭「後面」落下去，被頭擋住，不會落到臉前面，也不會卡在頭上排成一條（12-23 06:59 家長截圖） */
        const mid=rnd(i,6)<.30, X=mid?s*(.425-(.37*rnd(i,7)+.03)*sm(v/.6)):x, Y=y, k=(long?.023:.034)*z*Math.min(1,v*14)*out;
        E.set(v*(5+5*rnd(i,9))+i,v*(3+4*rnd(i,10)),v*(2+3*rnd(i,11))+i*2); Q.setFromEuler(E); M.compose(P.set(X*z,Y*z,mid?-.30-.25*rnd(i,4):zz),Q,S.set(k,k*(long?3.6:1.35),k)); conf.setMatrixAt(i,M); }
      conf.instanceMatrix.needsUpdate=true; },
    heart(u,L){ HEARTS.forEach(([x,y,w,a,t0],i)=>{ const v=u-t0; if(v<=0) return; const out=cl((L-.35+i*.05-u)*4), beat=i?0:[.55,.80,1.45,1.70].reduce((q,b)=>{ const e=u-b; return q+(e>0&&e<.30?.17*Math.sin(PI*e/.30):0); },0), k=back(v/.26)*(1+beat);
      sp(handHeart(i%3),side*x*(1+.05*v),y+.045*v+.010*Math.sin(u*3.4+i*1.9),.09,w*k,undefined,side*(a+.10*Math.sin(u*3.1+i*2.3)),out); }); },
    joystar(u,L){ /* 12-23 09:50 家長從平面圖選 1「頭上一道弧」：五顆星星整齊排成一道弧，從左到右一顆一顆跳出來 → 再像波浪一樣輪流跳兩次 → 從左到右一顆一顆縮掉。不淡入淡出、不亂飛 */
      for(let i=0;i<5;i++){ const v=u-.04-i*.09, e=L-.36+i*.09-u; if(v<=0||e<=0) continue; const a=(-72+36*i)*PI/180, big1=i%2?1:1.12, k=(v<.12?1.25*(v/.12):v<.24?1.25-.25*(v-.12)/.12:1)*Math.min(1,e/.12);
        const hop=[.72,1.42].reduce((q,b)=>{ const p=(u-b-i*.08)/.34; return p>0&&p<1?q+Math.sin(PI*p):q; },0), R=1+.12*hop;
        sp(plump(),.375*Math.sin(a)*R,.055+.425*Math.cos(a)*R,.09,.165*big1*k*(1+.08*hop),undefined,(i%2?-.2:.2)*(1-.8*hop)); } },
    sun(u,L){ const out=cl((L-u)*3), r=back(u/.55), y=.14+.44*r; sp(rays(),0,y,-.20,.52,undefined,u*.7,out*cl(u*4)); sp(sunface(),0,y,-.19,.31*(1+.03*Math.sin(u*7)),undefined,.06*Math.sin(u*3),out); },
  };
  return (k,u)=>{ const on=k&&(isNew(k)||k==='joystar')&&u>=0&&u<NEW_LEN[k]; if(!on){ if(G) G.visible=false; return; } if(!G) make(); G.visible=true; G.userData.kind=k; n=0;
    if(k==='cheer'&&!conf){ conf=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false}),NC); faceCam(conf,head); conf.userData.keep=conf.userData.noMerge=1; conf.raycast=()=>{}; const c=new T.Color(); for(let i=0;i<NC;i++) conf.setColorAt(i,c.set(CONF[i%CONF.length])); G.add(conf); } if(conf) conf.visible=false;
    if(flowers&&k!=='celebration')flowers(-1);
    if(isSay(k)) say(k,u,SAY_LEN); else D[k](u,NEW_LEN[k]); for(let i=n;i<pool.length;i++) pool[i].visible=false; };
}
