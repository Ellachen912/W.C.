import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93});
const rust='#a76136', gold='#bf7946', cream='#edce9c', dark='#39251f';
let bodyGeometry,tailGeometry;

function body(){
  const parts=[];
  function oval(tone,x,y,z,sx,sy,sz,tilt=0,segments=7,rings=5){
    const indexed=new THREE.SphereGeometry(1,segments,rings);
    const shape=indexed.toNonIndexed();
    indexed.dispose();
    shape.deleteAttribute('uv');
    shape.scale(sx,sy,sz);
    shape.rotateZ(tilt);
    shape.translate(x,y,z);
    const color=new THREE.Color(tone), rgb=[];
    for(let i=0;i<shape.attributes.position.count;i++)rgb.push(color.r,color.g,color.b);
    shape.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
    parts.push(shape);
  }
  oval(rust,-.022,.089,0,.084,.093,.063,.18);
  oval(cream,.022,.096,0,.043,.067,.045,-.24);
  oval(gold,.058,.170,0,.063,.056,.052,.04,8,6);
  oval('#ddb17f',.101,.145,0,.035,.028,.034,-.22);
  oval(dark,.133,.153,0,.010,.009,.012,0,6,4);
  for(const side of [-1,1]){
    oval(rust,-.040,.057,side*.039,.059,.050,.036,-.20);
    oval('#78452d',.013,.014,side*.048,.040,.014,.022);
    oval(gold,.064,.089,side*.027,.020,.039,.014,.73,6,4);
    oval('#e2a773',.086,.068,side*.028,.016,.014,.013,0,6,4);
    oval(rust,.035,.221,side*.032,.020,.032,.015,.26,7,5);
    oval('#db9b82',.045,.224,side*.038,.011,.020,.008,.26,6,4);
    oval(dark,.084,.184,side*.044,.014,.014,.008,0,7,5);
    oval('#fff1d9',.088,.188,side*.049,.004,.004,.003,0,5,3);
  }
  const mesh=mergeGeometries(parts);
  for(const part of parts)part.dispose();
  return mesh;
}

function tail(){
  // Swept cross-sections taper to a single curled tip, with an uneven fur silhouette.
  const rings=[
    [0,0,.018,.020],[-.036,.012,.027,.025],[-.083,.035,.048,.036],
    [-.116,.076,.064,.054],[-.122,.133,.062,.050],[-.112,.195,.058,.044],
    [-.086,.245,.049,.039],[-.055,.272,.032,.030],[-.023,.276,.016,.016],
    [-.004,.264,.001,.001],
  ];
  const positions=[],indices=[],colors=[];
  const base=new THREE.Color('#75412a'),middle=new THREE.Color('#b77644'),tip=new THREE.Color('#70412e');
  const n=9;
  rings.forEach(([x,y,w,d],i)=>{
    const previous=rings[Math.max(i-1,0)], next=rings[Math.min(i+1,rings.length-1)];
    const dx=next[0]-previous[0],dy=next[1]-previous[1],length=Math.hypot(dx,dy);
    const tone=i<5?base.clone().lerp(middle,i/4):middle.clone().lerp(tip,(i-4)/5);
    for(let j=0;j<n;j++){
      const angle=j/n*Math.PI*2, ridge=1+.075*Math.sin(i*2+j*3);
      const width=Math.cos(angle)*w*ridge;
      positions.push(x-dy/length*width,y+dx/length*width,Math.sin(angle)*d*ridge);
      const shade=.93+.16*Math.max(0,Math.cos(angle-.4));
      colors.push(tone.r*shade,tone.g*shade,tone.b*shade);
      if(i){
        const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;
        indices.push(a,b,a+n,b,b+n,a+n);
      }
    }
  });
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function makeParkSquirrel(){
  bodyGeometry??=body();tailGeometry??=tail();
  const group=new THREE.Group();
  group.name='Park squirrel';
  const torso=new THREE.Mesh(bodyGeometry,material);
  const plume=new THREE.Mesh(tailGeometry,material);
  plume.name='Park squirrel tail';
  plume.position.set(-.070,.055,0);
  group.add(torso,plume);
  return {group,plume};
}
