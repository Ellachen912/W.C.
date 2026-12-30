/* 12-30 坐著吃的店共用（漢堡、披薩、早餐店；搖晃火鍋、珍奶也用）。家長同意的規則：
   ・所有人都坐定才開始吃；先坐好的人在座位上左右搖晃等，看得出來、但不東倒西歪。
   ・托盤、盒子、蒸籠、杯子留在桌上，鏡頭看不到桌子以後才收。 */
import * as THREE from 'three';
const {sin,cos,PI,min,max}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const E=(a,b,t)=>{const x=min(1,max(0,(t-a)/(b-a)));return x*x*(3-2*x);};
/* 搖晃：上半身左右各約 7 度、頭同方向再多一點，1.6 秒一個來回，慢慢開始、慢慢停 */
export const SWAY=1.6, SWAY_BODY=.125, SWAY_HEAD=.07;
export const swayOf=(t,a,b)=>b-a<.7?0:E(a,a+.5,t)*(1-E(b-.5,b,t))*sin((t-a)*2*PI/SWAY);
/* 坐著時上半身前傾（正）、後仰（負）、左右歪：以屁股為支點，腿和腳留在原位 */
const Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),AX=V(1,0,0),AZ=V(0,0,1);
export function seatTilt({body,legs},pitch,roll=0){
  if(Math.abs(pitch)+Math.abs(roll)<1e-4)return;
  const prev=body.quaternion.clone(),hip=legs[0].position.clone().lerp(legs[1].position,.5),anchor=hip.clone().applyQuaternion(prev).add(body.position);
  body.quaternion.multiply(Q.setFromAxisAngle(AZ,roll)).multiply(Q2.setFromAxisAngle(AX,pitch));
  body.position.copy(anchor.sub(hip.applyQuaternion(body.quaternion)));
  const inv=body.quaternion.clone().invert().multiply(prev);legs.forEach(l=>l.quaternion.premultiply(inv));
}
export const swayHead=(A,s)=>{if(s)A.head.rotation.z+=.7*SWAY_BODY*s+SWAY_HEAD*s;};
/* 熱氣：幾團柔柔的白煙往上飄、變大、變淡。at＝從哪裡冒、w＝濃淡、push＝被吹的方向 */
let tex=null;const steamTex=()=>{if(tex)return tex;const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d'),q=g.createRadialGradient(24,24,0,24,24,24);q.addColorStop(0,'rgba(255,255,255,.85)');q.addColorStop(.5,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,48,48);return tex=new THREE.CanvasTexture(c);};
export function makeSteam(S,n=4){
  const L=Array.from({length:n},()=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map:steamTex(),transparent:true,opacity:0,depthWrite:false}));o.raycast=()=>{};o.visible=false;S.add(o);return o;});
  return {update(t,at,w,{r=.02,h=.10,size=.045,push=null,blow=0}={}){L.forEach((o,i)=>{const u=(t*.42+i/n)%1,k=w*.46*sin(PI*u);o.visible=k>.01;if(!o.visible)return;
    o.position.set(at.x+r*cos(i*2.4)+.008*sin(t*1.7+i*2),at.y+u*h,at.z+r*sin(i*2.4));if(push&&blow>0)o.position.addScaledVector(push,blow*(.02+.09*u));o.scale.setScalar(size*(.6+.9*u));o.material.opacity=k;});}};
}
/* ---------- 留在桌上 ---------- */
const LEFT=new Set();
export function clearLeft(lot){for(const L of [...LEFT])if(!lot||L.lot===lot)L.kill();}
/* objs 直接掛在舞台 S 下；演完搬出來留在桌上。桌子離開畫面（或縮到很小）約 1 秒後才收，桌上原本的擺飾再放回來 */
export function leaveOnTable(H,objs,idle){
  const g=new THREE.Group();g.name='吃完留在桌上';H.S.parent.add(g);g.position.copy(H.S.position);g.quaternion.copy(H.S.quaternion);g.scale.copy(H.S.scale);
  let seen=performance.now(),miss=0,raf=0,eye=null;objs.forEach(o=>{g.add(o);o.traverse(x=>{if(!eye&&x.isMesh)eye=x;});});if(idle)idle.visible=false;
  const p=V(),c=V();if(eye)eye.onBeforeRender=(r,s,cam)=>{p.setFromMatrixPosition(eye.matrixWorld);const h=r.domElement.clientHeight||800,px=cam.isOrthographicCamera?h*cam.zoom/(cam.top-cam.bottom)*.15:h*.15*cam.projectionMatrix.elements[5]/2/max(.1,p.distanceTo(c.setFromMatrixPosition(cam.matrixWorld)));if(px>7){seen=performance.now();miss=0;}};
  const L={lot:H.lot,kill(){if(!LEFT.delete(L))return;clearInterval(L.tm);cancelAnimationFrame(raf);g.removeFromParent();g.traverse(o=>{if(o.isMesh)o.geometry.dispose();});if(idle)idle.visible=true;}};
  const attached=()=>{let o=H.lot;while(o?.parent)o=o.parent;return !!o?.isScene;};
  const tick=()=>{miss++;raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);   // 手機卡一下不能算「看不到」：要連續 20 個畫面都沒畫到才收
  L.tm=setInterval(()=>{if(!attached()||miss>20&&performance.now()-seen>1000)L.kill();},350);LEFT.add(L);return L;
}
globalThis.__mealLeft=LEFT;   // 檢查用
