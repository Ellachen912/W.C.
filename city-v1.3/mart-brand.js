export const MART_GREEN='#296c58', MART_MINT='#81bda4', MART_CREAM='#fff1d9', MART_CORAL='#e68c70';
export function martOrbit(g,x,y,r){
  g.save();
  g.translate(x,y);
  g.rotate(-.35);
  g.fillStyle=MART_CREAM;
  g.beginPath(); g.arc(0,0,r*.73,0,Math.PI*2); g.fill();
  g.strokeStyle=MART_CORAL; g.lineWidth=r*.20;
  g.beginPath(); g.ellipse(0,0,r*1.08,r*.43,0,0,Math.PI*2); g.stroke();
  g.fillStyle=MART_CREAM;
  g.beginPath(); g.arc(r*1.13,-r*.52,r*.11,0,Math.PI*2); g.fill();
  g.restore();
}
export function drawMartPylon(g,w,h){
  g.fillStyle=MART_GREEN; g.fillRect(0,0,w,h);
  g.fillStyle=MART_CORAL; g.fillRect(0,h-17,w,17);
  martOrbit(g,w/2,h*.32,54);
  g.fillStyle=MART_CREAM; g.textAlign='center'; g.textBaseline='middle';
  g.font='bold 34px Arial,sans-serif'; g.fillText('JUPITER',w/2,h*.66);
  g.font='bold 28px Arial,sans-serif'; g.fillText('MART',w/2,h*.81);
}
