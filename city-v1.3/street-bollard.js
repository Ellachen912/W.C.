import * as THREE from 'three';
import { add, canvasTex, cyl, texMat } from './lib.js';

const granite=texMat('granite-bollard',canvasTex((g,s)=>{
  g.fillStyle='#b8b5ae'; g.fillRect(0,0,s,s);
  let seed=19;
  const sample=()=>((seed=seed*16807%2147483647)/2147483647)*s;
  for(let i=0;i<720;i++){
    g.fillStyle=['#96958e','#cecac1','#aba79e'][i%3];
    g.fillRect(sample(),sample(),i%5===0?2:1,1);
  }
},128),1,1);

const ballGeometry=new THREE.SphereGeometry(.14,10,7);
export function stoneBollard(x,z,y=.105){
  cyl(.14,.16,.036,granite,x,y,z,10);
  const ball=add(new THREE.Mesh(ballGeometry,granite));
  ball.position.set(x,y+.145,z);
  ball.scale.y=.94;
}
