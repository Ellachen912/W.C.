import assert from 'node:assert/strict';
import * as T from 'three';
const ctx=new Proxy({},{get(t,k){if(k==='measureText')return ()=>({width:20});if(k==='getImageData')return ()=>({data:new Uint8ClampedArray(4)});return (...args)=>ctx;},set(t,k,v){return true;}});
global.document={createElement:()=>({width:192,height:192,getContext:()=>ctx})};global.location={search:'?festival=none'};global.window=global;
const {makeMayor}=await import('./vip_mayor.js');
const {makeAvery}=await import('./vip_avery.js');
const {PAIR_DUR,pairStart,resetPairStage}=await import('./vip_pair.js?v=pair25');
const acts=process.argv.slice(2);
for(const act of acts){
 const root=new T.Group(),M=makeMayor({}), A=makeAvery({});root.add(M.obj,A.obj);resetPairStage();
 const s=pairStart(act); for(const [p,q] of [[M,s.m],[A,s.a]]){p.obj.position.set(q[0],0,q[1]);p.obj.rotation.y=q[2];}
 const base=PAIR_DUR[act]||40;for(let i=0;i<=Math.ceil((base+1)*30);i++){for(const p of [M,A])p.anim(1/30,{act:i<base*30?act:undefined,walk:false,ph:i/30,sit:act==='benchSnack'});root.updateMatrixWorld(true);root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite),act+' '+i));}
 console.log(act,base,'ok')
}
