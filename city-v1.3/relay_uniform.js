import * as T from 'three';
import {M,add} from './people.js';
const white='#fffdf4',mint='#82e5c3',purple='#532f76',lilac='#bc91e7',ink='#1f222b',yellow='#ffcb28',pi=Math.PI;
const ball=(g,c,x,y,z,a,b,d)=>add(g,new T.SphereGeometry(1,28,18),M(c),[x,y,z],[0,0,0],[a,b,d]);
function lat(g,c,pts,x=0,z=1){return add(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),48),typeof c=='string'?M(c):c,[x,0,0],[0,0,0],[1,1,z])}
function jersey(index,n){
 let c=document.createElement('canvas');c.width=1536;c.height=512;let ctx=c.getContext('2d');
 ctx.fillStyle=index?yellow:mint;ctx.fillRect(0,0,1536,512);
 for(let x of [0,768,1536]){
 ctx.save();ctx.translate(x,256);
 if(!index){ctx.fillStyle=white;ctx.rotate(.7);ctx.fillRect(-61,-550,122,1100);ctx.rotate(-.7)}
 ctx.textAlign='center';ctx.font='1000 156px Arial';ctx.lineWidth=15;ctx.strokeStyle=white;ctx.strokeText(n,0,92);ctx.fillStyle=index?ink:purple;ctx.fillText(n,0,92);
 ctx.translate(92,-87);ctx.beginPath();for(let j=0;j<10;j++){let r=j%2?15:32;ctx.lineTo(r*Math.sin(pi*j/5),-r*Math.cos(pi*j/5))}ctx.closePath();ctx.lineWidth=9;ctx.strokeStyle=index?ink:purple;ctx.stroke();ctx.fillStyle=index?white:yellow;ctx.fill();ctx.restore()}
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return M('white',{map:t})
}

function band(g,i,j,accent,pant){
const kid=!!i;
 const b=new T.Group();g.add(b);if(kid)b.scale.setScalar(.70);
 let r=kid?.265:j?.276:.255;
 lat(b,accent,[[.211,.079],[r-.004,.079],[r,.084],[r-.014,.129],[r-.02,.133],[.194,.133]],0,.97);
 lat(b,white,[[r-.002,.094],[r-.004,.102]],0,.971);
 lat(b,white,[[r-.008,.114],[r-.010,.121]],0,.971);
 const star=new T.Shape();for(let k=0;k<10;k++){let a=k*pi/5,d=k%2?.016:.032;star.lineTo(d*Math.sin(a),d*Math.cos(a))}star.closePath();
 for(let k=0;k<2;k++){let badge=add(b,new T.ExtrudeGeometry(star,{depth:.002,bevelEnabled:false}),M(k?yellow:pant),[0,.106,(r-.002)*.97+k*.003]);badge.scale.setScalar(k?.79:1.06)}

return b}
export function kit(A,small){
 const {body,head,legs,knees,ankles,rigs,headwear}=A;
 const roots=[],hidden=[],stash=o=>{if(o&&o.visible){hidden.push(o);o.visible=false}};
 const layer=p=>{const g=new T.Group();p.add(g);roots.push(g);return g};
 stash(headwear);
 for(const o of body.children)if(o!==head&&!legs.includes(o)&&!rigs.some(r=>r.arm===o))stash(o);
 const g=layer(body);
 const shirt=lat(g,jersey(0,small?'02':'01'),[[.135,.286],[.137,.309],[.13,.44],[.12,.48],[.094,.514],[.061,.533]],0,.82);
 const {uv,position}=shirt.geometry.attributes;for(let k=0;k<uv.count;k++)uv.setY(k,(position.getY(k)-.286)/.247);
 lat(g,purple,[[.084,.518],[.067,.535],[0,.535]],0,.88);
 lat(g,purple,[[0,.208],[.103,.208],[.133,.24],[.132,.299]],0,.8);
 A.out.fitTorso(g.children);
 band(layer(head),0,small,lilac,purple);
 for(let i=0;i<2;i++){
 const {arm,upper,forearm}=rigs[i];
 for(const o of arm.children)if(o.isMesh&&o!==upper&&o!==forearm&&o.geometry.type!=='BufferGeometry')stash(o);
 // Follow the solved elbow and wrist even when the shared dynamic mesh is culled.
 const bridge=layer(forearm);
 ball(bridge,small?'#f2c4a2':'#f6c9ab',0,0,0,.031,.092,.031);
 let a=layer(arm);
 lat(a,mint,[[0,-.092],[.055,-.092],[.052,.003],[.044,.025],[.029,.04],[0,.045]]);
 lat(a,lilac,[[.056,-.092],[.0555,-.072]]);
 legs[i].traverse(o=>{if(o.isMesh)stash(o)});
 let leg=layer(legs[i]);
 lat(leg,purple,[[0,-.095],[.071,-.095],[.067,-.026],[.065,.01],[0,.028]],0,1.07);
 lat(leg,mint,[[.0716,-.09],[.0713,-.081]],0,1.08);
 ball(leg,small?'#f2c4a2':'#f6c9ab',0,-.107,0,.045,.055,.044);
 let knee=layer(knees[i]);
 lat(knee,white,[[.042,-.09],[.048,-.009],[0,-.009]]);
 lat(knee,lilac,[[.0478,-.03],[.048,-.023]]);
 let foot=layer(ankles[i]);foot.position.y=-.057;
 ball(foot,white,0,.027,.024,.06,.026,.092);ball(foot,lilac,0,.052,.021,.059,.036,.089);
 ball(foot,white,0,.066,.044,.042,.023,.042);
 for(let y of [.039,.059])ball(foot,purple,0,.087-(y-.039)*.4,y,.029,.004,.005);
 for(let v of [-1,1])ball(foot,mint,v*.054,.052,.018,.007,.013,.042).rotation.x=-.37;

 }
 return ()=>{hidden.forEach(o=>o.visible=true);for(const g of roots){g.removeFromParent();g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})}};
}
export function resident(p,i,j){
 const d=p.d, c=i===1?'#ec3a32':'#1e70ed';
 band(d.head,i,j,c,ink);
 
 for(const o of d.body.children)if(o.isMesh)o.visible=false;
 const shirt=lat(d.body,jersey(i,String(i*2+j+1).padStart(2,'0')),[[.139,.138],[.14,.162],[.129,.248],[.11,.30],[.055,.35],[0,.35]]);
 const {uv,position}=shirt.geometry.attributes;for(let k=0;k<uv.count;k++)uv.setY(k,(position.getY(k)-.138)/.212);
 lat(d.body,ink,[[0,.048],[.12,.048],[.137,.076],[.135,.15]]);
 for(const r of d.armRigs){
 r.sleeve.material=M(yellow);r.forearm.material=r.hand.material;
 ball(r.arm,yellow,0,-.008,0,.039,.04,.039);
 }
 for(const l of d.legsN){
 l.traverse(o=>{if(o.isMesh)o.visible=false});
 lat(l,ink,[[0,-.068],[.064,-.068],[.069,.022],[0,.041]],0,1.22);
 lat(l,yellow,[[.065,-.065],[.0655,-.057]],0,1.24);
 const k=l.userData.knee;
 ball(k,white,0,-.031,0,.044,.069,.045);
 ball(k,ink,0,-.081,.017,.052,.034,.071);
 ball(k,c,0,-.091,.017,.053,.02,.072);
 }
}
