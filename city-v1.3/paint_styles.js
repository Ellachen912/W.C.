/* 12-23 畫市民廣場（油畫）、畫八大行星（水彩）的畫法。平面圖 art-options.html 和之後的畫布共用同一份。 */
const {sin,cos,PI,min,max,abs,hypot,floor}=Math;
export function rng(seed){ let a=seed>>>0; return ()=>{ a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const mk=(w,h)=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; return c.getContext('2d',{willReadFrequently:true}); };
const hill=(x,base,amp,ph)=>base-amp*max(0,sin((x/660)*PI*1.2+ph));
/* 油畫的底稿：和原本彩色鉛筆那張同樣的構圖（真正的市民廣場） */
export function plazaRef({tower=true,beds=true}={}){ const c=mk(660,900), E=(x,y,a,b,f,r=0)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(x,y,a,b,r,0,2*PI); c.fill(); };
  let g=c.createLinearGradient(0,0,0,560); g.addColorStop(0,'#5fa6dc'); g.addColorStop(.6,'#a4d2ee'); g.addColorStop(1,'#f3ead0'); c.fillStyle=g; c.fillRect(0,0,660,900);
  for(const [x,y,a] of [[120,120,70],[175,140,60],[90,150,60],[500,300,64],[560,316,56],[590,72,40]]) E(x,y,a,a*.38,'#fbf6ea');
  E(560,120,44,44,'#ffe9a0'); E(560,120,33,33,'#ffcf57');
  const land=(base,amp,ph,f)=>{ c.fillStyle=f; c.beginPath(); c.moveTo(0,900); for(let x=0;x<=660;x+=10) c.lineTo(x,hill(x,base,amp,ph)); c.lineTo(660,900); c.fill(); }; land(520,150,.2,'#8fc479'); land(580,120,1.6,'#5fa362');
  c.fillStyle='#e6d3ae'; c.beginPath(); c.moveTo(0,606); c.quadraticCurveTo(330,584,660,606); c.lineTo(660,900); c.lineTo(0,900); c.fill();
  for(const [a,b,f] of [[310,104,'#cda878'],[270,88,'#eadbb9'],[214,70,'#d3b486'],[172,56,'#f0e4c8'],[118,38,'#cda878'],[86,27,'#efe3c7']]) E(330,668,a,b,f);
  if(tower){ E(360,640,92,15,'#b59f7c'); c.fillStyle='#f7f3e6'; c.beginPath(); c.moveTo(300,632); c.lineTo(315,262); c.lineTo(330,200); c.lineTo(345,262); c.lineTo(360,632); c.fill(); c.fillStyle='#a9b6c4'; c.beginPath(); c.moveTo(334,632); c.lineTo(332,204); c.lineTo(345,262); c.lineTo(360,632); c.fill(); E(330,632,56,13,'#f1ecdc'); }
  if(beds) for(const x0 of [56,424]){ c.fillStyle='#6fae5c'; c.fillRect(x0,716,180,34); c.fillStyle='#efe8d8'; c.fillRect(x0-6,744,192,40); c.fillStyle='#c9bfa6'; c.fillRect(x0-6,776,192,10); for(let k=0;k<6;k++){ const x=x0+16+k*30, y=694+(k%2)*12, f=['#ef8f9a','#ffd76a','#fff6ec','#f4a7c6'][(k+(x0>100?1:0))%4]; c.strokeStyle='#4f8f4a'; c.lineWidth=5; c.beginPath(); c.moveTo(x,730); c.lineTo(x,y); c.stroke(); for(let p=0;p<5;p++) E(x+9*cos(p*1.257),y+9*sin(p*1.257),8,8,f); E(x,y,5,5,'#e99a2f'); } }
  return c; }
/* 慢慢畫出來：從中間往外一圈一圈露出來 */
function topClip(c,f){ c.save(); c.beginPath(); c.arc(330,188,270*f,0,2*PI); c.clip(); c.__clip=1; return c; }
/* 尖塔最上面的行星雕塑：細節多，用小筆觸 */
export function plazaTop(c,f=1){ if(f<=0) return; c=f<1?topClip(c,f):c; const E=(x,y,a,b,f,r=0)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(x,y,a,b,r,0,2*PI); c.fill(); }, ring=(x,y,a,b,r,f,w)=>{ c.strokeStyle=f; c.lineWidth=w; c.beginPath(); c.ellipse(x,y,a,b,r,0,2*PI); c.stroke(); };
  const ball=(x,y,r,a,b)=>{ E(x,y,r,r,b); E(x-r*.12,y-r*.12,r*.84,r*.84,a); E(x-r*.36,y-r*.38,r*.26,r*.18,'#fffaf0',-.6); }, cx=330, cy=172;
  const h=c.createRadialGradient(cx,cy,10,cx,cy,100); h.addColorStop(0,'#fffbe9ee'); h.addColorStop(1,'#fffbe900'); c.globalAlpha=c.__soft?.03:1; E(cx,cy,100,100,h); c.globalAlpha=1; ring(330,190,250,58,0,'#f2f6fa',3); ring(330,190,176,40,0,'#e1e9f2',3);
  ball(418,108,19,'#dcb581','#9a7444'); ring(418,108,29,8,-.3,'#5a4636',3.4); ball(540,146,10,'#7cc0c8','#3b7680'); ball(cx,cy,26,'#f6e6cb','#cda478'); for(const [y,f] of [[-13,'#dba775'],[-2,'#e8c398'],[9,'#d39a68']]){ c.save(); c.beginPath(); c.arc(cx,cy,25,0,7); c.clip(); c.fillStyle=f; c.fillRect(cx-26,cy+y,52,5); c.restore(); } E(cx-8,cy+12,7,4,'#b9593f');
  for(const [r,b] of [[.35,18],[-.6,22],[1.3,16]]) ring(cx,cy,48,b,r,'#d3a14a',4.4); for(const [x,y] of [[375,189],[292,199],[317,126]]) E(x,y,5.5,5.5,'#4b5560');
  ball(238,216,22,'#5b9fd8','#2b5f92'); ring(238,216,32,8,.15,'#39475a',3); ball(424,268,26,'#dd8353','#9a4727'); ring(424,268,36,10,-.25,'#47352c',3.4); if(c.__clip){ c.restore(); c.__clip=0; } }
/* 油畫筆觸：一筆＝好幾根毛刷，一側亮、一側暗，看起來厚厚的 */
function dab(c,x,y,a,l,w,col,r,thick){ const [R,G,B]=col, n=max(3,floor(w/2.1)), dx=cos(a), dy=sin(a), bow=(r()-.5)*l*.22; c.lineCap='round';
  for(let k=0;k<n;k++){ const o=(k/(n-1)-.5)*w, j=(r()-.5)*26+(k<n*.28?16*thick:k>n*.74?-20*thick:0), s=.86+.2*r(); c.strokeStyle=`rgb(${R+j|0},${G+j|0},${B+j|0})`; c.lineWidth=w/n*1.7; c.beginPath(); c.moveTo(x-dx*l/2*s-dy*o,y-dy*l/2*s+dx*o); c.quadraticCurveTo(x-dy*(o+bow),y+dx*(o+bow),x+dx*l/2*s-dy*o,y+dy*l/2*s+dx*o); c.stroke(); } }
export const OILS={ short:{sizes:[[30,34],[16,20],[9,12]],thick:1,jit:.5}, soft:{sizes:[[30,92],[15,56],[8,26]],thick:.45,jit:.18}, dots:{sizes:[[26,26],[15,15],[9,9]],thick:.75,jit:3.1,sat:1.12}, knife:{sizes:[[46,64],[26,40],[13,20]],thick:1.25,jit:.9,flat:1} };
export function oil(ref,kind,out,seed=3){ const o=OILS[kind], w=ref.canvas.width, h=ref.canvas.height, im=ref.getImageData(0,0,w,h).data, r=rng(seed), P=(x,y)=>{ x=min(w-1,max(0,x|0)); y=min(h-1,max(0,y|0)); const i=(y*w+x)*4; return [im[i],im[i+1],im[i+2]]; }, L=(x,y)=>{ const p=P(x,y); return p[0]*.3+p[1]*.59+p[2]*.11; };
  out.fillStyle='#d9c49a'; out.fillRect(0,0,w,h);
  o.sizes.forEach(([bw,bl],n)=>{ const step=bw*.62, pts=[]; for(let y=0;y<h+step;y+=step) for(let x=0;x<w+step;x+=step) pts.push([x+(r()-.5)*step,y+(r()-.5)*step,r()]); pts.sort((a,b)=>a[2]-b[2]);
    for(const [x,y] of pts){ const e=bw*.8, gx=L(x+e,y)-L(x-e,y), gy=L(x,y+e)-L(x,y-e), g=hypot(gx,gy); if(n&&g<(n===1?16:30)) continue; let a=g>10?Math.atan2(gx,-gy):y<560?-.12+.35*sin(x*.006+y*.004):.05; a+=(r()-.5)*o.jit; const q=P(x,y).map(v=>o.sat?max(0,min(255,128+(v-128)*o.sat)):v); dab(out,x,y,a,bl*(.75+.5*r()),bw,q,r,o.thick); } });
  return out; }
/* 油畫照順序一筆一筆畫（畫市民廣場用）：回傳一串筆觸，part 0 天空 1 山丘 2 地磚 3 尖塔 4 左花台 5 右花台。家長 12-23 選 A2「長長柔柔」 */
export function oilPlan(kind='soft'){ const o=OILS[kind], w=660,h=900, r=rng(3), data=q=>plazaRef(q).getImageData(0,0,w,h).data, D0=data({tower:false,beds:false}), D1=data({beds:false}), D2=data({}), out=[[],[],[],[],[],[]];
  const P=(im,x,y)=>{ const i=(min(h-1,max(0,y|0))*w+min(w-1,max(0,x|0)))*4; return [im[i],im[i+1],im[i+2]]; }, L=(im,x,y)=>{ const p=P(im,x,y); return p[0]*.3+p[1]*.59+p[2]*.11; }, dif=(a,b,x,y)=>{ const p=P(a,x,y),q=P(b,x,y); return abs(p[0]-q[0])+abs(p[1]-q[1])+abs(p[2]-q[2])>14; };
  const land=x=>min(hill(x,520,150,.2),hill(x,580,120,1.6)), base=(x,y)=>y<land(x)-4?0:y<604?1:2;
  const pass=(im,sizes,want,first)=>sizes.forEach(([bw,bl],n)=>{ const step=bw*.62; for(let y=0;y<h+step;y+=step) for(let x=0;x<w+step;x+=step){ const X=x+(r()-.5)*step,Y=y+(r()-.5)*step, part=want(X,Y); if(part<0){ r(); continue; }
    const e=bw*.8, gx=L(im,X+e,Y)-L(im,X-e,Y), gy=L(im,X,Y+e)-L(im,X,Y-e), g=hypot(gx,gy); if(first&&n&&g<(n===1?16:30)) continue; let a=g>10?Math.atan2(gx,-gy):Y<560?-.12+.35*sin(X*.006+Y*.004):.05; if(!first&&part===3) a=PI/2; a+=(r()-.5)*o.jit;
    out[part].push({x:X,y:Y,a,l:bl*(.75+.5*r()),w:bw,c:P(im,X,Y),k:n*10+(part===3?Y/h*6:part>3?X/w*6:Y/h*5)+r()*1.2}); } });
  pass(D0,o.sizes,base,true);
  pass(D1,[[12,34],[7,20]],(x,y)=>dif(D0,D1,x,y)?3:-1,false);
  pass(D2,[[13,30],[8,15],[5,9]],(x,y)=>dif(D1,D2,x,y)?(x<330?4:5):-1,false);
  out.forEach(a=>a.sort((p,q)=>p.k-q.k)); return {parts:out,draw(c,s){ dab(c,s.x,s.y,s.a,s.l,s.w,s.c,r,o.thick); }}; }
/* 水彩：一塊顏色＝很多層半透明、邊緣歪歪的形狀疊起來，邊緣深一點 */
function blob(c,x,y,rad,col,r,{layers=16,rough=.10,a=.06,edge=.35,sy=1}={}){ const shape=(k,n=44)=>{ const ph=[r()*7,r()*7,r()*7]; return Array.from({length:n},(_,i)=>{ const t=i/n*2*PI, q=rad*k*(1+rough*(.55*sin(2*t+ph[0])+.40*sin(3*t+ph[1])+.30*sin(7*t+ph[2]))*(.5+.5*r()*.3)); return [x+q*cos(t),y+q*sin(t)*sy]; }); };
  const draw=p=>{ c.beginPath(); p.forEach(([X,Y],i)=>{ const n=p[(i+1)%p.length], mx=(X+n[0])/2, my=(Y+n[1])/2; i?c.quadraticCurveTo(X,Y,mx,my):c.moveTo(mx,my); }); c.closePath(); };
  c.save(); c.fillStyle=col; for(let i=0;i<layers;i++){ c.globalAlpha=a; draw(shape(.90+.14*r())); c.fill(); } if(edge){ c.globalAlpha=edge*.5; c.strokeStyle=col; c.lineWidth=max(1.2,rad*.045); draw(shape(.985)); c.stroke(); } c.restore(); }
/* 大片暈染：先畫在很小的畫布再放大，邊緣自然柔開（iPad 的瀏覽器沒有模糊濾鏡） */
function wash(c,w,h,cols,r,a=.05){ const q=mk(w/30,h/30); q.scale(1/30,1/30); for(const [x,y,R,col] of cols) blob(q,x,y,R*.92,col,r,{layers:20,rough:.34,a,edge:0,sy:.8}); const m=mk(w/6,h/6); m.imageSmoothingQuality='high'; m.drawImage(q.canvas,0,0,w/6,h/6); c.save(); c.imageSmoothingQuality='high'; c.drawImage(m.canvas,0,0,w,h); c.restore();
  for(const [x,y,R,col] of cols) blob(c,x+R*.25*(r()-.5),y+R*.2*(r()-.5),R*.62,col,r,{layers:3,rough:.55,a:a*.45,edge:.10,sy:.62}); }
function grain(c,w,h,r,k=.05){ const im=c.getImageData(0,0,w,h), d=im.data; for(let i=0;i<d.length;i+=4){ const n=(r()-.5)*255*k; d[i]+=n; d[i+1]+=n; d[i+2]+=n; } c.putImageData(im,0,0); }
/* 八顆行星：大小協調，木星不特別大 */
export const WP=[[84,446,34],[176,312,45],[290,476,47],[384,300,40],[500,458,62],[634,262,50],[742,450,46],[826,170,46]];
const WC=[['#a99fa6','#847780'],['#f0c069','#d89a4a'],['#5f9fdc','#6fb56a'],['#e58259','#b9553a'],['#eebd88','#cc8552'],['#f0d38c','#d9a860'],['#8ed3cf','#5fb0b3'],['#5b83d6','#3b5cae']];
export function planetsWater(kind,out,n=8){ const c=out, w=900, h=660, r=rng(21), night=kind==='night';
  c.fillStyle='#fffdf7'; c.fillRect(0,0,w,h);
  if(kind==='paper'||kind==='ink') wash(c,w,h,[[170,150,190,'#a9cfee'],[470,120,230,'#bcd9f2'],[760,520,220,'#b8cdf0'],[330,560,210,'#cfe0f5'],[640,150,170,'#d5d3f1']],r,.028);
  if(kind==='pastel') wash(c,w,h,[[150,170,230,'#f3b9d2'],[430,140,240,'#c9b6ec'],[760,150,230,'#a9c8f2'],[250,540,240,'#bfd9f5'],[560,560,250,'#f6c9d4'],[800,480,190,'#cdb9ee']],r,.050);
  if(night){ c.fillStyle='#8fa9da'; c.globalAlpha=.55; c.fillRect(0,0,w,h); c.globalAlpha=1; wash(c,w,h,[[120,140,260,'#2f4b93'],[450,90,280,'#27407f'],[800,160,260,'#3a3f8c'],[200,540,280,'#2b4c8f'],[560,600,300,'#3b3a86'],[830,520,240,'#29437f'],[430,330,260,'#4a6bb5']],r,.075); }
  const line=night?'#dfe9ff':'#8ea6cf'; c.strokeStyle=line; c.globalAlpha=night?.35:.45; c.lineWidth=2; for(const R of [220,420,620,820]){ c.beginPath(); c.ellipse(-60,560,R*1.1,R*.62,-.06,-1.5,.35); c.stroke(); } c.globalAlpha=1;
  for(let i=0;i<46;i++){ const x=r()*w,y=r()*h,q=1.5+r()*3.2; if(night){ c.globalAlpha=.75; c.fillStyle='#fffdf2'; } else { c.globalAlpha=.5; c.fillStyle=['#f2c35c','#8fb4e6','#e9a3bd'][i%3]; } c.beginPath(); c.arc(x,y,q,0,7); c.fill(); } c.globalAlpha=1;
  WP.slice(0,n).forEach(([x,y,R],i)=>{ const [a,b]=WC[i]; const ringP=(s,e)=>{ for(const [k,col,lw] of [[1.75,'#d9a860',4],[1.55,'#f0d38c',7]]){ c.save(); c.translate(x,y); c.rotate(-.32); c.strokeStyle=col; c.globalAlpha=.8; c.lineWidth=lw; c.beginPath(); c.ellipse(0,0,R*k,R*k*.27,0,s,e); c.stroke(); c.restore(); } };
    if(i===5) ringP(PI,2*PI);
    c.save(); c.fillStyle='#fffdf7'; c.globalAlpha=night?.96:.8; c.beginPath(); c.arc(x,y,R*.98,0,7); c.fill(); c.restore();
    blob(c,x,y,R*1.28,a,r,{layers:5,rough:.30,a:night?.035:.045,edge:0}); blob(c,x,y,R,a,r,{layers:18,rough:.045,a:.095,edge:.9});
    c.save(); c.beginPath(); c.arc(x,y,R*.98,0,7); c.clip(); blob(c,x+R*.42,y+R*.46,R*.72,b,r,{layers:12,rough:.25,a:.060,edge:0});
    if(i===4||i===5||i===1) for(const [d,t] of [[-.58,.16],[-.14,.22],[.34,.17],[.70,.12]]){ c.globalAlpha=.34; c.fillStyle=b; c.beginPath(); c.moveTo(x-R,y+d*R); c.bezierCurveTo(x-R*.3,y+(d-.09)*R,x+R*.3,y+(d+.11)*R,x+R,y+d*R); c.lineTo(x+R,y+(d+t)*R); c.bezierCurveTo(x+R*.3,y+(d+t+.10)*R,x-R*.3,y+(d+t-.10)*R,x-R,y+(d+t)*R); c.fill(); }
    if(i===4) blob(c,x-R*.34,y+R*.36,R*.17,'#bb5638',r,{layers:9,rough:.1,a:.14,edge:.5,sy:.62}); if(i===2) for(const [p,q,s] of [[-.35,-.25,.36],[.22,.10,.32],[-.1,.55,.26],[.42,-.5,.2]]) blob(c,x+p*R,y+q*R,s*R,'#74b568',r,{layers:9,rough:.35,a:.11,edge:.4}); if(i===0||i===3) for(const [p,q,s] of [[-.3,-.2,.18],[.25,.25,.22],[.1,-.5,.13]]) blob(c,x+p*R,y+q*R,s*R,b,r,{layers:6,rough:.12,a:.10,edge:.5});
    blob(c,x-R*.40,y-R*.44,R*.26,'#ffffff',r,{layers:8,rough:.2,a:.12,edge:0}); c.restore(); if(i===5) ringP(0,PI);
    if(kind==='ink'){ c.strokeStyle='#5a5563'; c.globalAlpha=.85; c.lineWidth=2.6; for(let k=0;k<2;k++){ c.beginPath(); for(let q=0;q<=40;q++){ const t=q/40*2*PI, R2=R*1.0+(r()-.5)*1.6; c.lineTo(x+R2*cos(t),y+R2*sin(t)); } c.stroke(); } if(i===5){ c.save(); c.translate(x,y); c.rotate(-.32); c.lineWidth=2.2; c.beginPath(); c.ellipse(0,0,R*1.86,R*.50,0,.0+.35-.35,PI); c.stroke(); c.restore(); } c.globalAlpha=1; } });
  grain(c,w,h,rng(77),night?.05:.035); return c; }
export const planetInk=WC;
