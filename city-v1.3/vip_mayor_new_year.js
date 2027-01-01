import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, add } from './people.js';

function texture(size, draw){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  draw(canvas.getContext('2d'),size);
  return new THREE.CanvasTexture(canvas);
}

const fabricCache=new Map();
export function newYearFabric(kind){
  if(fabricCache.has(kind)) return fabricCache.get(kind);
  const white=kind==='linen', sleeve=kind==='sleeve';
  const weave=texture(96,(ctx,n)=>{
    ctx.fillStyle=white?'#e8e8e8':'#c2c2c2';
    ctx.fillRect(0,0,n,n);
    for(let y=0;y<n;y+=8)for(let x=0;x<n;x+=8){
      ctx.fillStyle=white?'#d1d1d1':'#909090';
      const px=(x+(y%16?4:0))%n;
      ctx.fillRect(px,y,4,5);
      ctx.fillStyle=white?'#fff':'#ddd';
      ctx.fillRect(px,y,4,2);
    }
  });
  weave.wrapS=weave.wrapT=THREE.RepeatWrapping;
  weave.anisotropy=4;
  weave.repeat.set(white?4:sleeve?5:10,white?4:sleeve?2:3);
  const material=new THREE.MeshStandardMaterial({
    color:white?'#fff0d5':'#a34c59', map:weave,
    bumpMap:weave,bumpScale:white?.00065:.0014,roughness:.95
  });
  fabricCache.set(kind,material);
  return material;
}

export function newYearLanternPrint(){
  const print=texture(256,(g)=>{
    g.lineCap='round'; g.lineJoin='round';
    g.strokeStyle='#f8ca6a'; g.fillStyle='#eeb24e'; g.lineWidth=8;
    g.beginPath();g.ellipse(111,109,69,58,0,0,2*Math.PI);g.stroke();
    for(const width of [25,48]){
      g.beginPath();g.ellipse(111,109,width,58,0,0,2*Math.PI);g.stroke();
    }
    g.beginPath();g.arc(111,33,11,0,2*Math.PI);g.stroke();
    for(const [x,y,w,h] of [[87,45,48,9],[84,167,54,9],[101,178,20,8]])g.fillRect(x,y,w,h);
    for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(111+3*i,187);g.lineTo(111+8*i,225);g.stroke();}
    g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,r=i%2?8:23;
      const x=201+Math.cos(a)*r,y=45+Math.sin(a)*r;
      i?g.lineTo(x,y):g.moveTo(x,y);}
    g.closePath();g.fill();
    g.fillStyle='#fff0a8';
    for(let i=0;i<35;i++){const a=i*Math.PI*2/35;g.fillRect(111+69*Math.cos(a),109+58*Math.sin(a),2,2);}
  });
  print.colorSpace=THREE.SRGBColorSpace;
  return print;
}

export function addNewYearCollar(body, shirtRadius){
  const group=new THREE.Group();
  group.name='奶油白翻領';
  body.add(group);
  const linen=newYearFabric('linen').clone();
  linen.side=THREE.DoubleSide;

  // A narrow standing band forms the shirt neck under the folded leaves.
  const stand=new THREE.Mesh(new THREE.CylinderGeometry(.050,.054,.016,32,1,true),linen);
  stand.position.y=.529;
  stand.scale.z=.82;
  stand.name='襯衫領座';
  group.add(stand);

  for(const side of [-1,1]){
    // Draw each pointed collar leaf in the shirt's curved surface coordinates.
    // Project every vertex outward so the shirt cannot cut across a flat panel.
    const outline=[[.60,.536],[1.20,.535],[1.30,.514],[.83,.478],[.46,.505]];
    const center=[.85,.515];
    const positions=[], uv=[], indices=[];
    const point=(angle,y)=>{
      const radius=shirtRadius(y)+.012+.006*Math.max(0,1-Math.abs(angle-.85)*2);
      return [side*Math.sin(angle)*radius,y,Math.cos(angle)*radius*.8];
    };
    const vertex=(angle,y)=>{
      positions.push(...point(angle,y));
      uv.push(angle,(y-.46)/.09);
      return positions.length/3-1;
    };
    const steps=9;
    for(let section=0;section<outline.length;section++){
      const a=outline[section], b=outline[(section+1)%outline.length], rows=[];
      for(let row=0;row<=steps;row++){
        const strip=[];
        const t=row/steps;
        for(let column=0;column<=row;column++){
          const k=row?column/row:0;
          strip.push(vertex(
            THREE.MathUtils.lerp(center[0],THREE.MathUtils.lerp(a[0],b[0],k),t),
            THREE.MathUtils.lerp(center[1],THREE.MathUtils.lerp(a[1],b[1],k),t)
          ));
          if(row&&column) indices.push(rows[row-1][column-1],strip[column-1],strip[column]);
          if(row>1&&column>1) indices.push(rows[row-1][column-2],strip[column-1],rows[row-1][column-1]);
        }
        rows.push(strip);
      }
    }
    if(side<0)for(let i=0;i<indices.length;i+=3) [indices[i],indices[i+1]]=[indices[i+1],indices[i]];
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const leaf=add(group,geometry,linen);
    leaf.receiveShadow=false;
    const hem=[];
    for(let i=0;i<outline.length;i++){
      const a=outline[i],b=outline[(i+1)%outline.length];
      for(let j=0;j<7;j++)hem.push(point(THREE.MathUtils.lerp(a[0],b[0],j/7),THREE.MathUtils.lerp(a[1],b[1],j/7)));
    }
    hem.push(hem[0]);
    pipe(group,hem,.0016,M('#ead4af'),64);
  }
}

const sphereGeometry=new THREE.SphereGeometry(1,14,10);
const gold=M('#e9a94e',{roughness:.42,metalness:.28});
const deepRed=M('#a62527',{roughness:.8});
const wool=M('#fff2d9',{roughness:1});
const face=M('#f4c5a5',{roughness:.92});
const hoof=M('#80543b');
const ink=M('#39231c');
const oval=(root,material,position,scale)=>add(root,sphereGeometry,material,position,[0,0,0],scale);
const pipe=(root,points,radius,material,segments=Math.max(12,points.length*2))=>add(root,new THREE.TubeGeometry(
  new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),
  segments,radius,6,false
),material);

function lamb(){
  const group=new THREE.Group();
  oval(group,wool,[0,.032,0],[.049,.050,.036]);
  oval(group,wool,[0,.089,.005],[.064,.061,.048]);
  oval(group,face,[0,.085,.045],[.045,.042,.017]);
  for(const s of [-1,1]){
    const ear=oval(group,face,[s*.057,.083,.010],[.025,.013,.018]);
    ear.rotation.z=s*-.35;
    oval(group,wool,[s*.051,.111,.024],[.021,.024,.022]);
    oval(group,ink,[s*.016,.087,.059],[.0048,.0065,.003]);
    oval(group,wool,[s*.017-.001,.089,.062],[.0018,.0018,.001]);
    oval(group,M('#df8e82'),[s*.027,.079,.056],[.007,.004,.0025]);
    oval(group,hoof,[s*.025,-.010,.012],[.014,.012,.015]);
    oval(group,hoof,[s*.045,.025,.016],[.014,.016,.011]);
    const horn=[];
    for(let i=0;i<=21;i++){
      const t=i/21, a=.35+t*Math.PI*1.68, r=.022*(1-.78*t);
      horn.push([s*(.049+r*Math.cos(a)),.12+r*Math.sin(a),.019+t*.010]);
    }
    pipe(group,horn,.008,gold);
  }
  for(const [x,y,z] of [[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]]){
    oval(group,wool,[x,y,z],[.018,.018,.016]);
  }
  oval(group,deepRed,[0,.028,.015],[.046,.032,.030]);
  pipe(group,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,gold);
  for(const y of [.023,.039]){
    oval(group,gold,[0,y,.046],[.0055,.003,.0026]);
    for(const s of [-1,1]){
      const loop=oval(group,gold,[s*.009,y,.045],[.006,.0028,.002]);
      loop.rotation.z=.35*s;
    }
  }
  oval(group,ink,[0,.077,.061],[.0032,.0023,.002]);
  pipe(group,[[-.008,.072,.060],[-.004,.070,.061],[0,.075,.062],[.004,.070,.061],[.008,.072,.060]],.0014,ink);
  return group;
}

export function createNewYearHeadband(){
  const group=new THREE.Group();
  group.name='紅衣雙羊髮箍';
  const p=a=>new THREE.Vector3(.245*Math.cos(a),.038+.218*Math.sin(a),.074+.012*Math.sin(a));
  const arc=Array.from({length:37},(_,i)=>p(-.2+i*(Math.PI+.4)/36).toArray());
  pipe(group,arc,.015,newYearFabric('sleeve'));
  const pivots=[];
  for(const s of [-1,1]){
    const anchor=p(s<0?2.17:.97);
    const pivot=new THREE.Group();
    pivot.position.copy(anchor);
    pivot.userData.keep=1;
    group.add(pivot);
    const coil=[];
    for(let i=0;i<=28;i++){
      const t=i/28, a=t*7*Math.PI;
      coil.push([.011*Math.cos(a)+s*.027*t,.054*t,.011*Math.sin(a)]);
    }
    pipe(pivot,coil,.0031,gold);
    const sheep=lamb();
    sheep.position.set(s*.028,.071,0);
    pivot.add(sheep);
    const coinAt=p(s<0?2.87:.27);
    const coin=add(group,new THREE.CylinderGeometry(.016,.016,.005,14),gold,
      [coinAt.x,coinAt.y-.014,coinAt.z+.018],[Math.PI/2,0,0]);
    add(coin,new RoundedBoxGeometry(.009,.009,.001,1,.0003),deepRed,[0,.003,0],[Math.PI/2,0,0]);
    pivots.push({pivot,s});
  }
  group.userData.animate=(t,walking)=>{
    pivots.forEach(({pivot,s})=>{
      pivot.rotation.z=-s*.19+Math.sin(t*(walking?9:3.4)+s*.8)*(walking?.14:.038);
      pivot.rotation.x=Math.sin(t*4+s)*.047;
    });
  };
  return group;
}

function lightTexture(type,tone){   // tone=[亮色,深色]：換班的行星用自己的顏色（沒給＝木星的金色）
  const result=texture(96,(g,n)=>{
    const c=n/2;
    if(type==='halo'){
      const gradient=g.createRadialGradient(c,c,8,c,c,c);
      const rgba=(hex,a)=>`rgba(${[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(',')},${a})`;
      gradient.addColorStop(0,tone?rgba(tone[1],.53):'rgba(255,201,111,.53)');
      gradient.addColorStop(.42,tone?rgba(tone[1],.29):'rgba(255,177,80,.29)');
      gradient.addColorStop(1,tone?rgba(tone[1],0):'rgba(255,151,47,0)');
      g.fillStyle=gradient;g.fillRect(0,0,n,n);
      return;
    }
    g.fillStyle=tone?tone[0]:'#ffe5a0';
    if(type==='plum'){
      for(let i=0;i<5;i++){
        const a=i*Math.PI*2/5-Math.PI/2;
        g.beginPath();g.ellipse(c+17*Math.cos(a),c+17*Math.sin(a),17,12,a,0,Math.PI*2);g.fill();
      }
      g.fillStyle=tone?tone[1]:'#cb7236';g.beginPath();g.arc(c,c,8,0,Math.PI*2);g.fill();
    }else{
      g.beginPath();
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4,r=i%2?7:34;
        const x=c+Math.cos(a)*r,y=c+Math.sin(a)*r;
        i?g.lineTo(x,y):g.moveTo(x,y);
      }
      g.closePath();g.fill();
    }
  });
  result.colorSpace=THREE.SRGBColorSpace;
  return result;
}

export function createClassicOrbit(root,jupiter){
  const holder=new THREE.Group();
  holder.name='一般木星光尾';
  root.add(holder);
  const N=23;
  const ribbon=(color,offset,width)=>{
    const geometry=new THREE.BufferGeometry(), positions=new Float32Array((N+1)*6);
    const uv=[],indices=[];
    for(let i=0;i<=N;i++){
      uv.push(i/N,0,i/N,1);
      if(i<N){const a=i*2;indices.push(a,a+2,a+1,a+2,a+3,a+1);}
    }
    const attribute=new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('position',attribute);
    geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geometry.setIndex(indices);
    const material=new THREE.ShaderMaterial({
      side:THREE.DoubleSide,transparent:true,depthWrite:false,
      uniforms:{tint:{value:new THREE.Color(color)}},
      vertexShader:'varying vec2 trailUV; void main(){trailUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 trailUV; uniform vec3 tint; void main(){
        float edge=1.-abs(2.*trailUV.y-1.);
        float alpha=pow(edge,1.5)*pow(1.-trailUV.x,1.45)*smoothstep(0.,.09,trailUV.x);
        gl_FragColor=vec4(tint,alpha);
        #include <colorspace_fragment>
      }`
    });
    const mesh=new THREE.Mesh(geometry,material);
    mesh.frustumCulled=false;
    holder.add(mesh);
    return {attribute,offset,width,tint:material.uniforms.tint.value,gold:color};
  };
  const ribbons=[ribbon('#ffe3a0',.003,.014),ribbon('#df6948',-.013,.019)];
  const makeSprite=(texture,parent=holder)=>{
    const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false}));
    parent.add(sprite);
    return sprite;
  };
  const halo=makeSprite(lightTexture('halo'),jupiter);
  halo.scale.setScalar(.29);
  const star=lightTexture('star');
  const flickers=[makeSprite(star),makeSprite(star),makeSprite(star)];
  const plum=makeSprite(lightTexture('plum'));
  const petals=Array.from({length:5},()=>makeSprite(star));
  const glows=[[halo,'halo'],[plum,'plum'],...[...flickers,...petals].map(s=>[s,'star'])].map(([s,type])=>({s,type,gold:s.material.map})), toned={};
  const recolor=tone=>{ ribbons.forEach((r,i)=>r.tint.set(tone?tone[i]:r.gold));
    for(const {s,type,gold} of glows) s.material.map=tone?(toned[type+tone[1]]??=lightTexture(type,tone)):gold; };
  return {root:holder,halo,recolor,tick(angle,time,point){
    for(const {attribute,offset,width} of ribbons){
      for(let i=0;i<=N;i++){
        const k=i/N,a=angle-.84*k;
        const [x,y,z]=point(a,time-.35*k);
        const spread=width*(1-.87*k);
        attribute.setXYZ(i*2,x+Math.cos(a)*spread,y+offset+spread*.4,z+Math.sin(a)*spread);
        attribute.setXYZ(i*2+1,x-Math.cos(a)*spread,y+offset-spread*.4,z-Math.sin(a)*spread);
      }
      attribute.needsUpdate=true;
    }
    flickers.forEach((sprite,i)=>{
      const [x,y,z]=point(angle-.22-i*.22,time-.13*i);
      sprite.position.set(x,y+.039*Math.sin(time*3+i),z);
      sprite.scale.setScalar(.026-.004*i);
      sprite.material.opacity=.4+.22*Math.sin(time*4+i*1.8);
    });
    const age=(time+1.1)%6.8;
    const burst=age<.83;
    plum.visible=burst;
    for(const sprite of petals)sprite.visible=burst;
    if(!burst)return;
    const [x,y,z]=point(angle-.47,time-.22);
    const fade=Math.sin(Math.PI*age/.83);
    plum.position.set(x,y+.052+age*.033,z);
    plum.scale.setScalar(.051+age*.026);
    plum.material.opacity=.87*fade;
    petals.forEach((sprite,i)=>{
      const a=i*Math.PI*2/5, radius=.026+age*.082;
      sprite.position.set(x+radius*Math.cos(a),y+.053+radius*Math.sin(a),z+.012);
      sprite.scale.setScalar(.013);
      sprite.material.opacity=.52*fade;
    });
  }};
}


export function createJupiterLantern({suspension=true}={}){
  const group=new THREE.Group();
  group.name='木星下的小紅燈籠';
  group.position.y=-.066;
  const lantern=new THREE.Group();
  group.add(lantern);
  const lanternRed=M('#e84229',{roughness:.62,emissive:'#9c2412',emissiveIntensity:.32});
  if(suspension) pipe(group,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,gold);
  lantern.position.y=-.024;
  oval(lantern,lanternRed,[0,-.028,0],[.029,.025,.029]);
  for(const y of [-.008,-.048]){
    add(lantern,new THREE.CylinderGeometry(.015,.015,.006,16),gold,[0,y,0]);
  }
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4, line=[];
    for(let j=0;j<=10;j++){
      const p=.21*Math.PI+j*.58*Math.PI/10;
      const r=.0295*Math.sin(p);
      line.push([r*Math.cos(angle),-.028+.025*Math.cos(p),r*Math.sin(angle)]);
    }
    pipe(lantern,line,.00135,gold);
  }
  oval(lantern,gold,[0,-.054,0],[.006,.005,.006]);
  for(let i=0;i<5;i++){
    const angle=i/5*Math.PI*2;
    pipe(lantern,[[.003*Math.cos(angle),-.055,.003*Math.sin(angle)],
      [.005*Math.cos(angle),-.067,.005*Math.sin(angle)]],.0012,gold);
  }
  return group;
}
