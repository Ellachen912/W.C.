import * as T from 'three';
import {faceCam} from './vip_face_cam.js?v=x1';
const PI=Math.PI;
// From relay-awards-0101 / city-v1.3/vip_symbols_fx.js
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

