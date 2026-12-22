/* 12-23 表情符號推薦（家長：風格跟目前一致）。這裡只有「推薦」的新符號，還沒有放進任何動作；家長選好以後，在動作的符號表寫代號就能用（和 flower 一樣一次三個）。
   共同規則：128 格畫布、粗外框、扁平色塊、圓角、最多三種顏色；看縮圖也認得出來。全部自己畫的。
   tags＝適合哪一類動作（review-list.js 的 tags 對得上就會自動列出來）。 */
const TAU=Math.PI*2;
const dot=(g,x,y,r,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); };
const line=(g,w,c,f)=>{ g.lineWidth=w; g.strokeStyle=c; g.lineCap='round'; g.lineJoin='round'; g.beginPath(); f(); g.stroke(); };
const smile=(g,y=0,s=1,c='#51352B')=>{ dot(g,-13*s,y-4*s,4.6*s,c); dot(g,13*s,y-4*s,4.6*s,c); line(g,4.6*s,c,()=>g.arc(0,y+4*s,9*s,.3,Math.PI-.3)); g.fillStyle='rgba(255,120,120,.55)'; for(const x of [-24,24]){ g.beginPath(); g.ellipse(x*s,y+6*s,6*s,4*s,0,0,TAU); g.fill(); } };
const DRAW={
  joyjup(g){ dot(g,0,0,54,'#a65f35'); g.save(); g.beginPath(); g.arc(0,0,48,0,TAU); g.clip(); g.fillStyle='#ffdfad'; g.fillRect(-50,-50,100,100); for(const [y,h,c] of [[-40,11,'#e0a06a'],[-22,8,'#f3c48c'],[22,10,'#e0a06a'],[38,8,'#c98352']]){ g.fillStyle=c; g.fillRect(-50,y,100,h); } g.fillStyle='#c4573d'; g.beginPath(); g.ellipse(27,27,10,6,0,0,TAU); g.fill(); g.restore(); smile(g,2,1.12); },
  heart(g){ const p=()=>{ g.moveTo(0,46); g.bezierCurveTo(-62,4,-48,-46,-20,-42); g.bezierCurveTo(-6,-40,0,-28,0,-22); g.bezierCurveTo(0,-28,6,-40,20,-42); g.bezierCurveTo(48,-46,62,4,0,46); }; line(g,14,'#e0476f',p); g.fillStyle='#ff7fa3'; g.beginPath(); p(); g.fill(); g.fillStyle='#ffd3df'; g.beginPath(); g.ellipse(-22,-20,9,6,-.6,0,TAU); g.fill(); },
  note(g){ const p=()=>{ g.moveTo(-20,34); g.lineTo(-20,-36); g.lineTo(32,-46); g.lineTo(32,24); }; line(g,20,'#e08a12',p); line(g,20,'#e08a12',()=>{ g.moveTo(-20,-22); g.lineTo(32,-32); }); for(const [x,y] of [[-33,36],[19,26]]){ g.save(); g.translate(x,y); g.rotate(-.35); g.fillStyle='#e08a12'; g.beginPath(); g.ellipse(0,0,22,17,0,0,TAU); g.fill(); g.fillStyle='#ffd23f'; g.beginPath(); g.ellipse(0,0,15.5,10.5,0,0,TAU); g.fill(); g.restore(); } line(g,9,'#ffd23f',p); line(g,9,'#ffd23f',()=>{ g.moveTo(-20,-22); g.lineTo(32,-32); }); },
  rainbow(g){ const L=[['#fff6e2',58],['#ff7d7d',50],['#ffb347',41],['#ffe259',32],['#7fd18b',23],['#6fb7f0',14]]; for(const [c,r] of L){ g.fillStyle=c; g.beginPath(); g.arc(0,20,r,Math.PI,TAU); g.closePath(); g.fill(); } g.save(); g.globalCompositeOperation='destination-out'; g.beginPath(); g.arc(0,21,6,0,TAU); g.fill(); g.restore(); for(const s of [-1,1]){ for(const [x,y,r,c] of [[36,26,18,'#8cc4ea'],[22,30,14,'#8cc4ea'],[50,30,13,'#8cc4ea'],[36,26,13.5,'#fff'],[22,30,9.5,'#fff'],[50,30,8.5,'#fff'],[36,33,9,'#fff']]) dot(g,s*x,y,r,c); } },
  sun(g){ for(let i=0;i<8;i++){ g.save(); g.rotate(i*TAU/8); line(g,17,'#ed9419',()=>{ g.moveTo(0,-43); g.lineTo(0,-49); }); line(g,9,'#ffe259',()=>{ g.moveTo(0,-43); g.lineTo(0,-49); }); g.restore(); } dot(g,0,0,36,'#ed9419'); dot(g,0,0,30,'#ffe259'); smile(g,1,.82); },
  ask(g){ const p=()=>{ g.arc(0,-20,21,Math.PI*1.02,Math.PI*.42+TAU); g.quadraticCurveTo(0,8,0,16); }; line(g,25,'#2f7fc4',p); dot(g,0,44,14.5,'#2f7fc4'); line(g,12.5,'#8fd3ff',p); dot(g,0,44,8.5,'#8fd3ff'); },
  phew(g){ const p=()=>{ g.moveTo(0,-50); g.bezierCurveTo(14,-20,34,-2,34,18); g.bezierCurveTo(34,58,-34,58,-34,18); g.bezierCurveTo(-34,-2,-14,-20,0,-50); }; line(g,12,'#3a92d6',p); g.fillStyle='#9ddcff'; g.beginPath(); p(); g.fill(); g.fillStyle='#fff'; g.beginPath(); g.ellipse(-14,14,6,12,.35,0,TAU); g.fill(); },
  paw(g){ const P=[[-34,-10,13],[-13,-33,14],[13,-33,14],[34,-10,13]]; const big=(k,c)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(0,-8-k); g.bezierCurveTo(22+k,-8-k,36+k,20,29+k,34); g.bezierCurveTo(22+k,46+k,10,38+k,0,38+k); g.bezierCurveTo(-10,38+k,-22-k,46+k,-29-k,34); g.bezierCurveTo(-36-k,20,-22-k,-8-k,0,-8-k); g.fill(); }; P.forEach(([x,y,r])=>dot(g,x,y,r+6,'#8a4f2a')); big(6,'#8a4f2a'); P.forEach(([x,y,r])=>dot(g,x,y,r,'#e9a566')); big(0,'#e9a566'); },
  gift(g){ g.lineJoin='round'; g.fillStyle='#a92a35'; g.beginPath(); g.roundRect(-47,-22,94,74,10); g.fill(); g.fillStyle='#ef5a63'; g.fillRect(-40,0,80,45); g.fillStyle='#ff8088'; g.fillRect(-41,-16,82,18); g.fillStyle='#ffe259'; g.fillRect(-9,-16,18,61); for(const s of [-1,1]){ g.save(); g.translate(0,-22); g.rotate(s*.62); line(g,17,'#d18b12',()=>g.ellipse(s*17,-8,14,8,0,0,TAU)); line(g,8,'#ffe259',()=>g.ellipse(s*17,-8,14,8,0,0,TAU)); g.restore(); } dot(g,0,-22,11,'#d18b12'); dot(g,0,-22,6.5,'#ffe259'); },
  cheer(g){ for(const [a,c] of [[-1.1,'#ff82ad'],[-.55,'#ffda24'],[0,'#6fc7f0'],[.55,'#7fd18b'],[1.1,'#ff902b']]){ g.save(); g.translate(0,34); g.rotate(a); line(g,17,'#fff6e2',()=>{ g.moveTo(0,-40); g.lineTo(0,-70); }); line(g,11,c,()=>{ g.moveTo(0,-40); g.lineTo(0,-70); }); dot(g,0,-86,7.5,c); g.restore(); } g.fillStyle='#c8691a'; g.beginPath(); g.moveTo(-29,20); g.lineTo(29,20); g.lineTo(6,60); g.lineTo(-6,60); g.closePath(); g.fill(); g.fillStyle='#ffb347'; g.beginPath(); g.moveTo(-20,26); g.lineTo(20,26); g.lineTo(2,54); g.lineTo(-2,54); g.closePath(); g.fill(); },
};
export const NEW_SYMBOLS=[
  {k:'joyjup',label:'開心木星',why:'市長專屬感最強，可以代替一部分小花',tags:['木星','慶祝','完成']},
  {k:'heart',label:'愛心',why:'抱抱、牽手、送禮物、摸動物時用',tags:['送禮','牽手','動物','親近']},
  {k:'note',label:'音符',why:'唱歌、跳舞、哼歌時從頭旁邊跳出來',tags:['唱歌','跳舞']},
  {k:'rainbow',label:'彩虹',why:'泡泡、水花、許願成功的那一刻',tags:['泡泡','水','許願']},
  {k:'sun',label:'小太陽',why:'心情很好、伸懶腰、野餐坐好時',tags:['休息','戶外','吃東西']},
  {k:'ask',label:'咦？',why:'想一想、猜猜看、忘記要說什麼時（補「小嚇一跳」和「靈光乍現」中間的空缺）',tags:['想一想','猜']},
  {k:'phew',label:'呼～',why:'跑完、搬重的東西、用力以後鬆一口氣',tags:['運動','用力']},
  {k:'paw',label:'腳印',why:'小狗、麋鹿、兔子、小鳥出現時（小狗動作做好後最常用）',tags:['動物']},
  {k:'gift',label:'禮物',why:'拿出禮物、打開禮物的那一刻',tags:['送禮']},
  {k:'cheer',label:'拉炮',why:'成功、完成、全壘打、表演結束，比小花更熱鬧',tags:['完成','慶祝','表演']},
];
export const isNew=k=>!!DRAW[k];
export const drawNew=(k,g)=>DRAW[k](g);
