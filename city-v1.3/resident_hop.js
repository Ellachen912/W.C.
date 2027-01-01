// Bind once per resident. Call after the scene sets its normal pose each frame.
// Position, facing, scale and the timing of each resident belong to the scene.
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
export function residentHop(p,{enter,leave=Infinity,height=.165}){
 const {obj,d}=p,base=obj.scale.clone(),legs=[d.legL,d.legR];
 return (t,exitAt=leave)=>{
  const a=t-enter,b=t-exitAt;
  obj.visible=a>=0&&b<.76;
  obj.scale.copy(base);
  if(!obj.visible)return;
  let lift=0,bend=0;
  if(b>=0){
   // Crouch, launch at full scale, shrink only after the apex.
   bend=ease(b/.18)*(1-ease((b-.18)/.13));
   const u=Math.max(0,(b-.23)/.30);
   lift=height*(u<=1?u*(2-u):1-.33*(u-1)**2);
   obj.scale.multiplyScalar(1-ease((b-.53)/.23));
  }else if(a<.92){
   const u=Math.min(1,a/.64);
   obj.scale.multiplyScalar(ease(a/.27));
   lift=height*4*u*(1-u);
   bend=ease((a-.56)/.12)*(1-ease((a-.68)/.24));
  }else return;
  obj.position.y+=lift;
  for(const leg of legs){
   leg.rotation.x-=.46*bend;
   leg.userData.knee.rotation.x+=.92*bend;
  }
  d.hips.position.y-=.013*bend;
 };
}
