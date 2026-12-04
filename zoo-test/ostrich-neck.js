import * as THREE from 'three';

export const ostrichPoseSamples=6;

const rest=[
  [.243,.640],[.271,.686],[.275,.740],[.250,.790],
  [.239,.840],[.229,.887],[.214,.925],
].map(([x,y])=>new THREE.Vector2(x,y));
const shoulder=rest[0], upper=rest.at(-1);
const pivot=new THREE.Vector2(-.025,.49);
const smooth=t=>THREE.MathUtils.smoothstep(t,0,1);
const rotate=(point,angle)=>point.rotateAround(new THREE.Vector2(),-angle);

function centerAt(h){
  const next=rest.findIndex(point=>point.y>=h);
  if(next<=0) return (next===0?shoulder:upper).clone();
  const previous=rest[next-1];
  return previous.clone().lerp(rest[next],(h-previous.y)/(rest[next].y-previous.y));
}

export function buildOstrichNeckPose(amount){
  const pitch=.29*amount, kneeBend=.135*amount;
  const torso=(point,weight)=>rotate(point.clone().sub(pivot),pitch*weight)
    .add(pivot).add(new THREE.Vector2(0,-kneeBend*weight));
  const angle=(u)=>pitch+2.28*amount*smooth(u/.60);
  const samples=32;
  const bent=[torso(shoulder,1)], straight=[shoulder];
  for(let i=1;i<=samples;i++){
    const current=centerAt(THREE.MathUtils.lerp(shoulder.y,upper.y,i/samples));
    const mid=(i-.5)/samples;
    const delta=rotate(current.clone().sub(straight[i-1]),angle(mid));
    straight.push(current);
    bent.push(bent[i-1].clone().add(delta));
  }
  return (long,h)=>{
    const point=new THREE.Vector2(long,h);
    const body=torso(point,smooth((h-.08)/.34));
    if(h<=shoulder.y) return body;
    const u=Math.min(1,(h-shoulder.y)/(upper.y-shoulder.y));
    const index=Math.min(samples-1,Math.floor(u*samples));
    const frac=u*samples-index;
    const origin=straight[index].clone().lerp(straight[index+1],frac);
    const center=bent[index].clone().lerp(bent[index+1],frac);
    // Uncurl at the atlas so the beak stays pointed down into the dish.
    const headAngle=angle(u)-1.15*amount*smooth((u-.72)/.28);
    const neck=rotate(point.clone().sub(origin),headAngle).add(center);
    return body.lerp(neck,smooth((h-.64)/.075));
  };
}
