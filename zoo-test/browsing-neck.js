// Coordinates in the native forward/height plane, as fractions of the model height.
const profiles={
  doe:{root:[.135,.567], atlas:[.353,.827], reach:1.45, lean:.09, dip:.127},
  stag:{root:[.116,.488], atlas:[.251,.633], reach:1.44, lean:.08, dip:.150},
  giraffe:{root:[-.105,.501], atlas:[.155,.810], reach:1.47, lean:.065, dip:.096},
};

const smooth=t=>{const k=Math.max(0,Math.min(1,t));return k*k*(3-2*k);};

export function buildBrowsingNeckPose(id,amount){
  const profile=profiles[id];
  if(!profile) return null;
  const {root:[x0,y0],atlas:[x1,y1]}=profile;
  const dx=x1-x0,dy=y1-y0;
  const length=dx*dx+dy*dy;
  const front=(x,h)=>smooth((x+.32)/.45)*smooth((h-.07)/.40);
  const body=(x,h)=>{
    const influence=front(x,h)*amount;
    return [x+(h-.46)*profile.lean*influence,h-profile.dip*influence];
  };
  const samples=24;
  const center=[body(x0,y0)];
  for(let i=1;i<=samples;i++){
    const u=(i-.5)/samples;
    const angle=amount*(profile.lean+profile.reach*smooth(u/.67));
    const c=Math.cos(angle),s=Math.sin(angle), prev=center[i-1];
    center.push([prev[0]+(dx*c+dy*s)/samples,prev[1]+(-dx*s+dy*c)/samples]);
  }
  return (x,h)=>{
    const projected=((x-x0)*dx+(h-y0)*dy)/length;
    const u=Math.max(0,Math.min(1,projected));
    const sample=Math.min(samples-1,Math.floor(u*samples));
    const mix=u*samples-sample;
    const [fromX,fromY]=center[sample], [toX,toY]=center[sample+1];
    const normalX=x-(x0+dx*u),normalY=h-(y0+dy*u);
    const angle=amount*(profile.lean+profile.reach*smooth(u/.67));
    const c=Math.cos(angle),s=Math.sin(angle);
    const neckX=fromX+(toX-fromX)*mix+normalX*c+normalY*s;
    const neckY=fromY+(toY-fromY)*mix-normalX*s+normalY*c;
    const [bodyX,bodyY]=body(x,h);
    const neckWeight=smooth((projected+.04)/.38)*smooth((x-x0+.088)/.15);
    return {x:bodyX+(neckX-bodyX)*neckWeight,y:bodyY+(neckY-bodyY)*neckWeight};
  };
}
