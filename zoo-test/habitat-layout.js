import * as THREE from 'three';
import * as L from '../city-v1.3/lib.js';

export const yardGround = .092;
export const shelterCenter = -.02;
export const stations = [
  {zone:'west', kind:'feed', x:-3.43, z:.95, height:.17},
  {zone:'west', kind:'water',x:-2.53, z:.95, height:.13},
  {zone:'east', kind:'feed', x: 3.14, z:1.30, height:.258},
  {zone:'east', kind:'water',x: 4.14, z:1.30, height:.12},
];

export function buildShelter(site) {
  const shed = new THREE.Group();
  shed.name = '動物休息棚';
  shed.position.set(shelterCenter, yardGround, -1.21);
  site.add(shed);

  const beam = '#906143', panel = '#bf946b', dark = '#624b36';
  const roof = L.mat('#506d61', {roughness:.88});
  const stone = '#ad9f82';
  L.rbox(3.78,.035,1.48,'#bbab87',0,0,0,.035,shed);
  L.rbox(3.50,.022,.53,'#cfbc8c',0,.035,.19,.021,shed);
  for (const x of [-1.77,1.77]) {
    for (const z of [-.58,.61]) {
      L.rbox(.23,.13,.23,stone,x,0,z,.019,shed);
      L.rbox(.12,2.07,.13,beam,x,.10,z,.016,shed);
    }
    L.rbox(.094,.92,1.18,panel,x,.06,-.02,.014,shed);
    L.rbox(.10,.066,1.20,beam,x,.98,-.02,.013,shed);
    for (const z of [-.47,-.17,.13,.43]) {
      L.rbox(.104,.99,.051,dark,x,.06,z,.01,shed);
    }
  }
  L.rbox(3.55,1.92,.082,panel,0,.055,-.65,.014,shed);
  for (const x of [-1.20,.94]) {
    const width = x < 0 ? .56 : 1.47;
    L.rbox(width,1.83,.077,'#a77c55',x,.05,-.17,.012,shed);
    L.rbox(width+.03,.076,.096,beam,x,1.86,-.17,.012,shed);
    for (let j=-2;j<=2;j++) {
      L.rbox(.016,1.76,.014,beam,x+j*width/6,.07,-.124,.002,shed);
    }
  }
  for (const z of [-.61,.61]) {
    L.rbox(3.80,.17,.155,beam,0,1.98,z,.016,shed);
  }
  for (const x of [-1.53,-.76,0,.76,1.53]) {
    L.rbox(.077,.091,1.40,beam,x,2.10,0,.009,shed);
  }
  L.hip(4.04,1.65,.31,roof,0,2.19,0,shed);
  L.rbox(4.04,.071,.092,'#3f5952',0,2.15,.79,.012,shed);
  L.rbox(4.04,.071,.092,'#3f5952',0,2.15,-.79,.012,shed);
  for(const x of [-1.43,1.30]) {
    L.rbox(.33,.028,.39,'#d2ae63',x,.049,.2,.014,shed);
    for (let j=0;j<5;j++) {
      L.rbox(.29,.008,.018,j%2?'#c29750':'#e9ca77',x,.077,.07+j*.068,.002,shed);
    }
  }
}

export function buildRain(scene,center) {
  const count = 270;
  const data = new Float32Array(count * 6);
  const drops = [];
  const random = (index, salt) => {
    const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
    return value - Math.floor(value);
  };
  let i = 0;
  while(drops.length < count) {
    const x = (random(i,1)-.5)*(center+3.63)*2;
    const z = (random(i,2)-.5)*8.2;
    const local = Math.min(Math.abs(x-center),Math.abs(x+center));
    const inside = (Math.abs(x)<.83 && Math.abs(z)<2.08) ||
      (local<3.62 && Math.abs(z)<4.2-local*.58);
    if(inside) drops.push({x,z,phase:random(i,3),speed:2.6+random(i,4),length:.13+random(i,5)*.16});
    i++;
  }
  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(data,3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position',positions);
  const material = new THREE.LineBasicMaterial({color:'#cbe9fa',transparent:true,opacity:.67,depthWrite:false});
  const lines = new THREE.LineSegments(geometry,material);
  lines.frustumCulled = false;
  lines.visible = false;
  scene.add(lines);
  return (time,raining) => {
    lines.visible = raining;
    if(!raining) return;
    drops.forEach(({x,z,phase,speed,length}, index) => {
      const underRoof = Math.abs(x-shelterCenter)<2.04 && z>-2.04 && z<-.38;
      const base = underRoof ? 2.53 : .12;
      const height = 5.6-base;
      const fall = ((phase-time*speed/height)%1+1)%1*height;
      const y = base+fall;
      positions.setXYZ(index*2,x-y*.10,y,z);
      positions.setXYZ(index*2+1,x-(y+length)*.10,y+length,z-.025);
    });
    positions.needsUpdate = true;
  };
}
