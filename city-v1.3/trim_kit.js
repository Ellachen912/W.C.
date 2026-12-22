/* Winston City 收邊零件（12-22 家長「好你全部改」）：照《建築風格與做法》二之一的收邊原則。
   只加形狀、不換顏色：平屋頂的簷口、門上小雨遮、轉角壁柱、字牌。座標都是目前的 ROOT。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, mat, shade } from './lib.js';

/* 平屋頂收邊：陰影縫 → 往外凸的簷口 → 四邊矮女兒牆＋深一階蓋板；y＝牆頂。回傳屋頂板高度 */
export function flatRoof(cx,cz,w,d,y,c,cap=shade(c,-.14),{out=.09,up=.13}={}){
  rbox(w+.05,.05,d+.05,shade(c,-.25),cx,y,cz,.006);
  rbox(w+out*2,.075,d+out*2,c,cx,y+.05,cz,.006);
  for(const s of [-1,1]){
    rbox(w+out*2-.03,up,.07,c,cx,y+.12,cz+s*(d/2+out-.06),.006); rbox(.07,up,d+out*2-.17,c,cx+s*(w/2+out-.06),y+.12,cz,.006);
    rbox(w+out*2+.02,.035,.1,cap,cx,y+.12+up,cz+s*(d/2+out-.06),.006); rbox(.1,.035,d+out*2-.21,cap,cx+s*(w/2+out-.06),y+.12+up,cz,.006); }
  return y+.125;
}
/* 四個轉角的壁柱：y0 到 y0+h，比牆凸一點 */
export function corners(cx,cz,w,d,y0,h,c,t=.12){
  for(const sx of [-1,1]) for(const sz of [-1,1]) rbox(t,h,t,c,cx+sx*(w/2-t/2+.022),y0,cz+sz*(d/2-t/2+.022),.006);
}
/* 深色牆腳：讓房子站在地上 */
export function plinth(cx,cz,w,d,y,c,h=.1){ rbox(w+.05,h,d+.05,c,cx,y,cz,.006); }
/* 門上小雨遮＋兩支斜撐＋門口一階；rot 0 朝 +z */
export function hood(x,y,z,w,c,rot=0,step='#e2ddd2',depth=.24){
  const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=rot; ROOT.add(g);
  rbox(w+.16,.045,depth,c,0,y,depth/2-.01,.006,g); rbox(w+.18,.03,depth+.03,shade(c,-.1),0,y+.045,depth/2-.01,.006,g);
  for(const s of [-1,1]){ const b=rbox(.025,.2,.025,shade(c,-.1),s*(w/2+.03),y-.17,.06,.005,g); b.rotation.x=.6; }
  if(step) rbox(w+.16,.07,.22,step,0,.05,.13,.006,g);
  return g;
}
/* 窗楣：窗上面的一條小石條 */
export function lintel(x,y,z,w,c,rot=0){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=rot; ROOT.add(g); rbox(w+.16,.05,.07,c,0,0,.02,.006,g); return g; }
/* 字牌（繁體中文） */
const FONT='"PingFang TC","Noto Sans CJK TC","Noto Sans TC",sans-serif';
export function textTexture(txt,W,H,{bg=null,fg='#ffffff',size=.66,space=0}={}){
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H; const g=cv.getContext('2d'); if(bg){ g.fillStyle=bg; g.fillRect(0,0,W,H); }
  const fs=Math.min(H*size,W*.9/(txt.length*(1+space))); g.fillStyle=fg; g.font=`bold ${fs}px ${FONT}`; g.textAlign='center'; g.textBaseline='middle';
  const step=fs*(1+space); [...txt].forEach((ch,i)=>g.fillText(ch,W/2+(i-(txt.length-1)/2)*step,H*.53));
  const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; }
export function wallText(txt,w,h,x,y,z,{rot=0,bg='#ffffff',fg='#333333',frame=null,parent}={}){
  const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=rot; (parent||ROOT).add(g);
  rbox(w+.07,h+.07,.04,frame||shade(bg,-.18),0,-.035,-.012,.006,g);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:textTexture(txt,512,Math.round(512*h/w),{bg,fg}),roughness:.8})); p.position.set(0,h/2,.016); add(p,g); p.castShadow=false; return g; }
/* 屋頂通風機：小圓筒＋帽蓋 */
export function vent(x,y,z,c,r=.08){ cyl(r,r,.14,c,x,y,z,12); cyl(r*1.35,r*1.35,.035,shade(c,-.15),x,y+.14,z,12); }
