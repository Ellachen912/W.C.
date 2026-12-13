import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ROOT, anims } from './lib.js';
const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.78});
const add=(p,g,c,x,y,z)=>{const m=new THREE.Mesh(g,M(c));m.position.set(x,y,z);p.add(m);return m};
const ball=(p,c,x,y,z,r)=>add(p,new THREE.SphereGeometry(r,8,6),c,x,y,z);
const box=(p,c,x,y,z,w,h,d)=>add(p,new THREE.BoxGeometry(w,h,d),c,x,y,z);
const rod=(p,c,a,b,r)=>{const d=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));const m=add(p,new THREE.CylinderGeometry(r,r,d.length(),7),c,...new THREE.Vector3(...a).addScaledVector(d,.5).toArray());m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m};
export function addChristmasGarden(level){
  const white=0xfff5e5,green=0x265d47,red=0xb5363b,gold=0xe6b64d;
  const wreath=new THREE.Group();ROOT.add(wreath);wreath.position.set(0,.91,.025);
  for(let i=0;i<20;i++){const a=i*Math.PI/10;ball(wreath,i%3?green:0x478057,.15*Math.sin(a),.15*Math.cos(a),0,.042);if(i%5===0)ball(wreath,red,.15*Math.sin(a),.15*Math.cos(a),.035,.022)}
  ball(wreath,red,0,-.16,.04,.048);
  if(level>=3){
    const deerSpot=new THREE.Group();deerSpot.position.set(2.84,.063,2.06);deerSpot.rotation.y=-.55;ROOT.add(deerSpot);
    new GLTFLoader().loadAsync(new URL('./models/xmas/garden-deer.glb?v=1',import.meta.url).href)
      .then(({scene})=>{scene.scale.setScalar(1.25);deerSpot.add(scene);})
      .catch(e=>console.warn('garden deer',e));
    const swing=new THREE.Group();swing.position.set(1.91,.063,1.26);swing.rotation.y=-.22;ROOT.add(swing);
    for(const x of [-.61,.61])for(const z of [-.32,.32])rod(swing,0x976d47,[x,0,z],[x,1.16,0],.031);
    rod(swing,0x976d47,[-.72,1.16,0],[.72,1.16,0],.04);
    for(let i=0;i<23;i++){const x=(i-11)*.061;ball(swing,i%3?green:0x4b8a60,x,1.19,.012,.047)}
    const hanger=new THREE.Group();hanger.name='xmasSwingHanger';hanger.position.y=1.13;swing.add(hanger);
    for(const x of [-.47,.47])for(const z of [-.09,.09])rod(hanger,white,[x,0,z],[x,-.85,z],.008);
    box(hanger,0xa87a53,0,-.865,0,1,.048,.24);
    box(hanger,red,0,-.832,.008,.83,.036,.2);
    anims.push(t=>{hanger.rotation.x=.18*Math.sin(t*1.8)});
  }
  if(level>=4){
    const tea=new THREE.Group();tea.position.set(-1.76,.063,1.935);ROOT.add(tea);
    rod(tea,white,[0,0,0],[0,.305,0],.042);
    add(tea,new THREE.CylinderGeometry(.307,.307,.034,24),white,0,.305,0);
    add(tea,new THREE.TorusGeometry(.303,.006,5,24),gold,0,.326,0).rotation.x=Math.PI/2;
    for(const x of [-.52,.52]){box(tea,white,x,.17,-.065,.29,.035,.26);box(tea,white,x,.29,-.18,.29,.21,.035)}
    for(const x of [-.09,.04,.15]){const g=new THREE.Group();g.position.set(x,.354,.07);tea.add(g);ball(g,0xc47938,0,0,0,.035);for(const [dx,dz] of [[-.047,.02],[.047,.02],[-.025,-.053],[.025,-.053]])ball(g,0xc47938,dx,0,dz,.017);for(const e of [-1,1])ball(g,white,e*.012,.019,.025,.003)}
    for(const x of [-.19,.21]){add(tea,new THREE.CylinderGeometry(.038,.03,.056,10),white,x,.36,-.11);ball(tea,0x67402e,x,.392,-.11,.024)}
  }
}
