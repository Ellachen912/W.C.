import * as T from 'three';
const {sin,cos,PI}=Math;
function star(point){
 for(let i=0;i<10;i++){
  const a=PI*.2*i-PI/2,r=i%2?.54:1;
  point(i,r*cos(a),r*sin(a));
 }
}
export function ribbonMap(length){
 const canvas=document.createElement('canvas'),count=Math.round(length/.053);
 canvas.width=64*count;canvas.height=42;
 const c=canvas.getContext('2d');c.fillStyle='#ff4565';c.fillRect(0,0,canvas.width,42);
 c.fillStyle='#fff9df';
 for(let n=0;n<count;n++){
  c.beginPath();star((i,x,y)=>c[i?'lineTo':'moveTo'](32+64*n+14*x,21+14*y));c.closePath();c.fill();
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return map;
}
