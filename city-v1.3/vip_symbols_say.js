/* 12-23 12:25 家長選：對話框＝「胖胖圓」，手畫漫畫感的奶茶色粗細線、小尖尾巴，沒有影子。裡面放 13 種圖。
   代號 say-xxx（例如 say-gift 禮物、say-sleep 睡覺），用 out.reaction(代號, 開始後幾秒)。放進動作要家長先同意。
   市長的框在畫面左上、Avery 的在右上，尾巴都指著自己的頭（flip＝Avery，框左右相反，圖不反）。聖誕老公公那段原本的泡泡不動。 */
import { drawLop } from './vip_xmas_toy.js?v=x1';
const path=(g,f,fill,st,w=6)=>{ g.lineJoin=g.lineCap='round'; g.beginPath(); f(); if(fill){g.fillStyle=fill;g.fill();} if(st){g.strokeStyle=st;g.lineWidth=w;g.stroke();} };
const star=(g,R,r)=>{ for(let i=0;i<10;i++){ const a=i*Math.PI/5,q=i%2?r:R; g.lineTo(q*Math.sin(a),-q*Math.cos(a)); } g.closePath(); };
const INK='#b07d5c'   /* 12-23 12:55 家長：不要黑色 → 暖暖的奶茶色 */, TAU=Math.PI*2;
/* 形狀：k(t) 是每個角度的胖瘦；尾巴從角度 t1～t2 之間伸到 tip */
const shape=(o)=>{ const {cx=160,cy=132,a=120,b=86,k=()=>1,t1=.90,t2=1.36,tip=[232,272],bend=[8,-6],rot=0}=o,P=[],pt=t=>{const r=k(t),x=a*r*Math.cos(t),y=b*r*Math.sin(t);return [cx+x*Math.cos(rot)-y*Math.sin(rot),cy+x*Math.sin(rot)+y*Math.cos(rot)];}; const q=(A,C,B)=>{for(let i=1;i<=16;i++){const u=i/16,v=1-u;P.push([v*v*A[0]+2*u*v*C[0]+u*u*B[0],v*v*A[1]+2*u*v*C[1]+u*u*B[1]]);}};
  for(let i=0;i<=200;i++) P.push(pt(t2+(TAU-(t2-t1))*i/200)); const s=pt(t1),e=pt(t2),m=(u,v)=>[(u[0]+v[0])/2+bend[0],(u[1]+v[1])/2+bend[1]]; q(s,m(s,tip),tip); q(tip,m(tip,e),e); P.body=pt; return P; };
const poly=(g,P,dx=0,dy=0)=>()=>{P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+dx,p[1]+dy));g.closePath();};
/* 粗細會變的線；open＝兩頭收尖 */
const ink=(g,P,w,open,c=INK,ph=0)=>{ g.fillStyle=g.strokeStyle=c; g.lineCap='round'; const n=P.length-1; for(let i=0;i<n;i++){ const u=i/n,k=(open?Math.min(1,Math.sin(Math.PI*u)*1.9):1)*(n<20?1:1+.30*Math.sin(u*TAU*1.5+ph))*(open||u<.862?1:.62+.38*Math.min(1,Math.abs(u-.93)/.07)); g.lineWidth=Math.max(.8,w*k); g.beginPath(); g.moveTo(...P[i]); g.lineTo(...P[i+1]); g.stroke(); } };
const FRAME=shape({a:108,b:102,cy:134,k:t=>(1+.018*Math.sin(t*2+.6)+.012*Math.sin(t*3+2))*(1+.022*Math.sin(t*5)),t1:.92,t2:1.33,tip:[232,282],bend:[6,-4]});
const PIC={
  bunny:['小兔子',(g,E)=>drawLop(g,E)],
  gift:['禮物',(g,E)=>{ path(g,()=>g.roundRect(-54,-14,108,74,8),'#f3a3b4','#c77f8e'); path(g,()=>g.roundRect(-62,-34,124,30,8),'#f7bcc8','#c77f8e'); g.fillStyle='#fbd98a'; g.fillRect(-11,-31,22,88); for(const s of [-1,1]) path(g,()=>{g.moveTo(0,-36);g.bezierCurveTo(s*12,-76,s*58,-72,s*46,-46);g.bezierCurveTo(s*38,-34,s*14,-34,0,-36);},'#fbd98a','#d9a94e',5); }],
  jupiter:['木星',(g,E)=>{ g.save(); g.beginPath(); g.arc(0,0,60,0,7); g.clip(); ['#f7dcb0','#e9a567','#fbe9c8','#d98a4e','#f9dfb4','#e7b27a','#fff0d2','#dd9558','#f4cf9d'].forEach((q,i)=>{g.fillStyle=q;g.fillRect(-62,-62+i*13.8,124,14.5)}); E(-22,20,17,10,'#d2603c'); E(-22,20,10,5,'#eb8a5e'); g.restore(); path(g,()=>g.arc(0,0,60,0,7),null,'#b9743f'); }],
  star:['星星',(g,E)=>{ path(g,()=>star(g,50,28),'#fbd25c','#e2923a',30); path(g,()=>star(g,50,28),'#fbd25c','#fbd25c',18); }],
  icecream:['冰淇淋',(g,E)=>{ path(g,()=>{g.moveTo(-30,8);g.lineTo(30,8);g.lineTo(0,74);g.closePath();},'#eeb873','#b9803f'); for(const s of [-1,1]) path(g,()=>{g.moveTo(s*14,14);g.lineTo(s*-8,50);},null,'#c98f4c',4); path(g,()=>{g.arc(0,-14,40,Math.PI,0);g.quadraticCurveTo(42,14,26,8);g.quadraticCurveTo(14,20,0,9);g.quadraticCurveTo(-14,20,-26,8);g.quadraticCurveTo(-42,14,-40,-14);},'#f9bccb','#cf8093'); E(0,-60,11,11,'#df5f68'); E(-15,-32,8,5,'#ffe3ea',-.6); }],
  dog:['小狗',(g,E)=>{ E(0,4,54,50,'#a97a4d'); E(0,4,48,44,'#f3dcb8'); for(const s of [-1,1]){ E(s*47,2,18,37,'#a97a4d',s*-.22); E(s*47,2,13,32,'#c9935f',s*-.22); E(s*18,-4,6,7,'#4a3529'); E(s*27,15,8,5,'#f6b3a8'); } E(0,14,10,7,'#4a3529'); path(g,()=>{g.moveTo(-13,25);g.quadraticCurveTo(-6,33,0,24);g.quadraticCurveTo(6,33,13,25);},null,'#4a3529',4.5); }],
  donut:['甜甜圈',(g,E)=>{ E(0,4,62,58,'#b9803f'); E(0,4,56,52,'#eeb873'); path(g,()=>{for(let i=0;i<=80;i++){const a=i*Math.PI/40,r=48+3*Math.sin(a*7);g.lineTo(r*Math.cos(a),2+r*.93*Math.sin(a));}g.closePath();},'#f9bccb'); E(0,2,20,18,'#b9803f'); E(0,2,15,13,'#fff'); [[-33,-14,'#fbd25c',.5],[-10,-34,'#8fcfb0',-.4],[22,-29,'#8fbfe6',.7],[37,-2,'#fbd25c',-.8],[25,26,'#8fcfb0',.3],[-5,35,'#8fbfe6',1],[-34,17,'#df5f68',-.5]].forEach(([x,y,c,r])=>E(x,y,8,3.6,c,r)); }],
  balloon:['氣球',(g,E)=>{ path(g,()=>{g.moveTo(0,42);g.bezierCurveTo(-12,56,14,62,0,78);},null,'#a98b8f',4); path(g,()=>{g.moveTo(0,34);g.lineTo(-9,46);g.lineTo(9,46);g.closePath();},'#ef8e96','#c4626c'); path(g,()=>g.ellipse(0,-14,44,51,0,0,7),'#ef8e96','#c4626c'); E(-17,-34,9,14,'#fbcdd1',.5); }],
  book:['書',(g,E)=>{ path(g,()=>g.roundRect(-64,-38,128,86,8),'#6fa8cf','#46789c'); for(const s of [-1,1]) path(g,()=>{g.moveTo(0,-32);g.quadraticCurveTo(s*28,-50,s*56,-36);g.lineTo(s*56,34);g.quadraticCurveTo(s*28,22,0,38);g.closePath();},'#fffaf0','#46789c',4); for(const y of [-18,-3,12]) path(g,()=>{g.moveTo(16,y);g.lineTo(43,y-3);},null,'#c9bfae',5); g.save();g.translate(-29,-4);path(g,()=>star(g,13,7),'#fbd25c','#fbd25c',6);g.restore(); }],
  soccer:['足球',(g,E)=>{ E(0,2,58,58,'#fff'); g.save(); g.beginPath(); g.arc(0,2,56,0,7); g.clip(); const pent=(x,y,r,a)=>path(g,()=>{for(let i=0;i<5;i++){const q=a+i*Math.PI*.4;g.lineTo(x+r*Math.sin(q),y-r*Math.cos(q));}g.closePath();},'#4d5560','#4d5560',4); pent(0,2,20,0); for(let i=0;i<5;i++){const q=i*Math.PI*.4,s=Math.sin(q),c=Math.cos(q); path(g,()=>{g.moveTo(20*s,2-20*c);g.lineTo(42*s,2-42*c);},null,'#4d5560',4.5); pent(57*s,2-57*c,19,q+Math.PI);} g.restore(); path(g,()=>g.arc(0,2,58,0,7),null,'#4d5560'); }],
  home:['房子',(g,E)=>{ path(g,()=>g.roundRect(-42,-8,84,66,5),'#fbe9c8','#a97a4d'); path(g,()=>{g.moveTo(-58,-4);g.lineTo(0,-56);g.lineTo(58,-4);g.closePath();},'#e58b7c','#b55f53'); path(g,()=>g.roundRect(-13,20,26,38,[13,13,0,0]),'#b9803f','#8f5f2d',4); for(const s of [-1,1]) E(s*28,18,7,7,'#8fbfe6'); }],
  dots:['三個點',(g,E)=>{ for(const x of [-42,0,42]) E(x,4,14,14,'#b59bc0'); }],
  sleep:['睡覺',(g,E)=>{ const R=54,X=-10,Y=8,a0=-1.75,a1=.2; path(g,()=>{g.arc(X,Y,R,a1,a0);g.bezierCurveTo(X-22,Y-18,X+2,Y+34,X+R*Math.cos(a1),Y+R*Math.sin(a1));g.closePath();},'#fbd98a','#d9a94e',6); path(g,()=>{g.arc(-35,16,7,.25,2.7);},null,'#8a6a3a',4.5); path(g,()=>{g.arc(-14,29,6,.25,2.7);},null,'#8a6a3a',4.5); E(-39,32,6,4,'#f6b3a8'); const z=(x,y,k,w)=>path(g,()=>{g.moveTo(x-k,y-k);g.lineTo(x+k,y-k);g.lineTo(x-k,y+k);g.lineTo(x+k,y+k);},null,'#8d8fc9',w); z(14,-10,9,6.5); z(42,-40,14,8.5); }],
};
export const SAY_LEN=3.0, SAY_TIP=[232/320-.5,.5-282/320];   // 尾巴尖端（離圖中心多遠，佔圖寬的比例）
export const isSay=k=>typeof k==='string'&&k.startsWith('say-')&&!!PIC[k.slice(4)];
export const SAY_SYMBOLS=Object.entries(PIC).map(([c,[n]])=>({k:'say-'+c,label:'對話框：'+n}));
/* 畫在 320×320 的畫布座標 */
export function drawSay(k,g,flip,col=INK){ const c=k.slice(4),E=(x,y,a,b,f,r=0)=>{ g.fillStyle=f; g.beginPath(); g.ellipse(x,y,a,b,r,0,7); g.fill(); };
  g.save(); if(flip){ g.translate(320,0); g.scale(-1,1); } path(g,poly(g,FRAME),'#fff'); ink(g,FRAME,9,false,col); g.restore();
  g.save(); g.translate(flip?160:160,135); const q=c==='bunny'?.80:1.02; g.scale(q,q); if(c==='bunny') g.translate(-160,-141); PIC[c][1](g,E); g.restore(); }
