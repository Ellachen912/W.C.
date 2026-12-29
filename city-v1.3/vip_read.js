import {makeStory} from './paper/stories.js';
import * as T from 'three';
const {PI,sin,cos}=Math;
const ease=(a,b,t)=>{const u=T.MathUtils.clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};

function build(S,three,alt){
 const group=(parent,x=0,y=0,z=0)=>{const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
 const mesh=(p,geo,color,x,y,z)=>{const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.64}));m.position.set(x,y,z);p.add(m);return m};
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z);
 const ball=(p,c,x,y,z,r,h=r,d=r)=>{const m=mesh(p,new T.SphereGeometry(1,24,16),c,x,y,z);m.scale.set(r,h,d);return m};
 const gold=0xffc453,cream=0xfff4d9,blue=0x305992,pink=0xcf5079;
 const book=group(S),cover=group(book),page=group(book);
 for(const s of [-1,1]){
  const p=s<0?cover:book;
  box(p,three?pink:blue,s*.047,-.009,0,.096,.007,.134);
  box(p,cream,s*.046,0,0,.09,.012,.126);
  for(let i=0;i<4;i++)box(p,i?0x9fbabe:gold,s*.046,.0066,-.043+i*.012,.065,.001,.004);
  ball(p,three?0x6cc9af:0xe88453,s*.046,.007,.025,.022,.001,.022);
 }
 box(page,0xfffcf0,.046,0,0,.09,.002,.125);
 ball(cover,gold,-.047,-.014,0,.026,.002,.026);
 const stage=group(S);
 // A pair of paper-light trails runs from the spine to the island.
 const ribbons=[0xffde87,0x91e7fe].map(color=>{
  const g=new T.BufferGeometry(),idx=[];
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(41*6),3));
  for(let i=0;i<80;i+=2)idx.push(i,i+1,i+2,i+2,i+1,i+3);
  g.setIndex(idx);
  const m=new T.Mesh(g,new T.MeshBasicMaterial({color,transparent:true,opacity:.74,side:T.DoubleSide,depthWrite:false}));
  m.frustumCulled=false;stage.add(m);return m;
 });

 const names=three?['index','forest','whale',alt?'rex':'trike']:['solar','liberty','lotus',alt?'wreck':'liner'];
 const surface={value:0},water={value:0};
 const items=names.map(name=>{
  const item=makeStory(name);item.name=name;
  if(name==='solar')item.scene.rotation.x=.38;
  item.scene.visible=false;stage.add(item.scene);
  item.scene.scale.setScalar(({solar:.043,liberty:.052,lotus:.054,index:.055,whale:.058})[name]||.061);
  item.scene.traverse(m=>{
   if(!m.isMesh)return;
   m.castShadow=m.receiveShadow=false;
   const level=m.userData.ship?water:surface;
   m.material.onBeforeCompile=shader=>{
    shader.uniforms.paperY=level;
    shader.vertexShader='varying float storyY;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n storyY=(modelMatrix*vec4(transformed,1.)).y;');
    shader.fragmentShader='varying float storyY;uniform float paperY;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(storyY<paperY)discard;');
   };
  });
  return item;
 });
 const stars=Array.from({length:18},(_,i)=>mesh(stage,new T.OctahedronGeometry(.006),i%2?gold:cream,0,0,0));
 return {reader:three?"a":"m",ribbons,stage,book,page,cover,names,items,stars,surface,water};
}
export function reading(lv,closeCam){
 // The scheduler needs stable arrival points and duration, without drawing.
 const def=plan(lv,closeCam,false,false);
 def.build=(S,H)=>{
  const avery=Math.random()<.5,alt=Math.random()<.5;
  const live=plan(lv,closeCam,avery,alt);
  Object.assign(def,live);
  return live.build(S,H);
 };
 return def;
}
function plan(lv,closeCam,pop,alt){
 const cart=lv===3,reader=pop?'a':'m',wreck=!pop&&alt;
 // Spread the spare time over the first pages when the last page is shorter.
 const starts=wreck?[10.6,14.6,18.6,22.6]:[10.6,15.8,21,26.2];
 const ends=[...starts.slice(1).map(v=>v-.7),31.12];
 const end=ends[3]+.3;
 const move={},hands={},face={},look={},lean={},fx={},nod={};
 const focus=t=>{
  const P=globalThis.__xshow().show.props;
  const target=P.book.position.clone();
  for(let i=0;i<4;i++){
   const up=ease(starts[i]-.08,starts[i]+.46,t)-ease(ends[i]-.18,ends[i]+.27,t);
   target.x*=1-up;target.y+=.16*up;
  }
  return target;
 };
 for(const k of ['m','a']){
  const s=k==='m'?-1:1,takes=k===reader,x=s*.255;
  // Stand on the outward normal of the foremost shelf lip, in stage space.
  // Library model scale 1.3, bookmobile scale .72. Keep clear of the visor.
  const yaw=cart?-.2:.3,along=cart?(s<0?-.434:.016):s*.216;
  const lip=cart?.463*1.3*.72:.213*1.3;
  const depth=lip+(s<0?.245:.202);
  const rack=[(cart?.395:-.79)+along*cos(yaw)+depth*sin(yaw),
              (cart?-.895:-1.115)-along*sin(yaw)+depth*cos(yaw),yaw+PI];
  const home=[x,cart?.13:0,-s*(takes?1.02:.79)],come=[x,.15,s*PI];
  const path=(t0,t1,curve,yaw)=>({t0,t1,curve,steady:true,yaw});
  // Approach from the aisle without sweeping around the side panel.
  const via=cart?[]:[k==='m'?[-.71,-.19]:[-.083,-.41]];
  move[k]=[come,path(.25,3.85,[come,...via,rack],rack[2]),path(5.9,8.65,[rack,...via,home],home[2]),
   path(end+1,end+3.55,[home,...via,rack],rack[2]),path(end+4.45,end+7.75,[rack,...via,come],0)];
  hands[k]=[0,1].map(i=>{
   if(!takes)return [];
   const d=i?-1:1,hold=[d*.135,.35,.214],reach=[d*.065,cart?.446:.398,.221];
   const h=[[4,5,reach],[5.2,6,hold]];
   if(!i)for(const t of starts.slice(1))h.push([t-.48,t-.35,[.132,.376,.221]],[t-.35,t-.13,[-.023,.44,.214]],[t-.13,t+.12,hold]);
   h.push([end+2.8,end+3.6,reach],[end+4,end+4.5,null]);return h;
  });
  look[k]=[[0,null],[8.35,focus],[end+.65,null],[end+7.8,'mate']];
  face[k]=[[0,'normal'],...starts.flatMap((t,i)=>[[t,'singOpen'],[wreck&&i===3?t+2:ends[i],'normal']])];
  lean[k]=[];nod[k]=[];fx[k]=[];
 }
 // Match the shop entry velocity and phase. Stagger only the shorter
 // lane; neither character has to slide or walk slowly to wait for a cue.
 const rate=cart?3.1:1.55,slow=[];
 const speed=.36;
 for(let i=1;i<=4;i++){
  const paths=[move.m[i],move.a[i]], {t0,t1}=paths[0];
  const lengths=paths.map(p=>new T.CatmullRomCurve3(p.curve.map(([x,z])=>new T.Vector3(x,0,z))).getLength());
  const longest=Math.max(...lengths);
  const factor=Math.min(1,(t1-t0)*.88*speed/(longest*rate));
  slow.push([t0,t1,factor]);
  paths.forEach((p,j)=>{
   const offset=(t1-t0)*(1-lengths[j]/longest)*.5;
   p.t0+=offset; p.t1-=offset;
  });
 }
 const rest=1/rate;
 for(const [lo,hi] of [[3.8,5.95],[8.6,end+1.05],[end+3.5,end+4.5],[end+7.7,end+9]])slow.push([lo,hi,rest]);
 return {seconds:end+9,rate,slow,
 run:(k,t)=>{const leg=move[k].find(p=>p.curve&&t>p.t0&&t<p.t1);return leg?ease(leg.t0,leg.t0+.35,t):0},
 move,hands,face,look,lean,nod,fx,afterShare:true,jupBack:end+6,
 build(S){
  const P=build(S,pop,alt),last=P.names[3];
  const symbols=pop?['star','flower','sun',last==='rex'?'star':'flower']:['star','sun','flower',last==='wreck'?null:'star'];
  for(const k of ['m','a']){
   fx[k]=symbols.flatMap((sym,i)=>sym?[[starts[i]+.35,sym,'only',sym==='flower'?3:0]]:[]);
   if(last==='wreck'){
    // Ship meets the iceberg 2 s into the scene, then pitches down.
    fx[k].push([starts[3]+2.36,'startle',[]]);
    face[k].push([starts[3]+2,'oh'],[ends[3],'normal']);
   }
  }
  return P;
 },
 end(H){const c=globalThis.__actClose;if(c)c.k=c.front=c.cine=0;H.S.traverse(o=>o.material?.dispose())},
 props(t,H,K,P){
  const E=(a,b)=>ease(a,b,t),pulse=(a,b,c,d)=>E(a,b)-E(c,d);
  const {book,page,cover,stage,items,stars}=P;
  const open=pulse(9.4,10.59,end,end+1);
  book.position.copy(H.palms(reader));
  const turn=starts.slice(1).find(a=>t>=a-.48&&t<a+.12);
  if(turn!==undefined){
   const anchor=H.palm(reader,1).add(new T.Vector3(.135*(pop?.448:.56),0,0).applyAxisAngle(new T.Vector3(0,1,0),H.pos(reader,t).yaw));
   book.position.lerp(anchor,pulse(turn-.48,turn-.36,turn-.02,turn+.12));
  }
  // Slide the volume out from the display to meet the hands. No arm scaling.
  const dock=pulse(4.74,4.96,5.01,5.44)+pulse(end+3.25,end+3.78,end+4,end+4.22);
  if(dock>0){
   const [x,z,rot]=move[reader][1].curve.at(-1);
   const reach=pop?.171:.215;
   book.position.x+=(x+sin(rot)*reach-book.position.x)*dock;
   book.position.z+=(z+cos(rot)*reach-book.position.z)*dock;
  }
  book.position.y+=.018;book.position.z+=.023*pulse(7,8,end,end+1);
  book.scale.setScalar(.0001+(.63+.34*open)*pulse(4.93,5.32,end+3.65,end+4));
  book.rotation.set(.27+.99*(1-open),H.pos(reader,t).yaw,0,'YXZ');
  cover.rotation.z=-PI*(1-open);cover.position.y=.024*(1-open);
  page.visible=turn!==undefined&&t>=turn-.43&&t<turn;page.position.y=.009;if(page.visible)page.rotation.z=PI*E(turn-.43,turn);
  stage.position.copy(book.position);stage.position.z+=.059;stage.position.x*=.04;
  let power=0;
  items.forEach(({scene,animate,name},i)=>{
   const u=t-starts[i],w=pulse(starts[i],starts[i]+.25,ends[i],ends[i]+.25);
   scene.visible=w>0;if(!scene.visible)return;
   power=w;scene.position.x=book.position.x*(1-w);scene.position.y=.105-.43*(1-w)+.003*sin(t*3);
   animate(name==='whale'?u*1.76:u);
   P.surface.value=H.S.localToWorld(book.position.clone()).y;
   P.water.value=Math.max(P.surface.value,scene.getWorldPosition(new T.Vector3()).y);
  });
  P.ribbons.forEach((m,j)=>{
   m.visible=power>.01;if(!m.visible)return;
   const p=m.geometry.attributes.position;
   for(let i=0;i<=40;i++){
    const u=i/40,a=6*u+t*1.7+PI*j,r=.087*u*u*power;
    const x=(book.position.x-stage.position.x)*(1-u)+r*cos(a);
    const z=-.059*(1-u)+r*sin(a),y=.012+.088*u*power;
    const h=.0022*sin(PI*u);
    p.setXYZ(i*2,x,y-h,z);p.setXYZ(i*2+1,x,y+h,z);
   }
   p.needsUpdate=true;
  });
  stars.forEach((m,i)=>{const a=i*2.4+t*.55;m.visible=power>0;m.position.set(.142*cos(a),.141+.11*sin(a),.03*sin(i));m.scale.set(.64,1.45,.64).multiplyScalar(power*(.65+.35*sin(i+t*5)))});
  closeCam(t,H,P,{ZA:[0,.1,0,.1],ZM:[0,.1,0,.1],ZB:[7.4,9,end,end+1.5],W:.89+(wreck?.12*pulse(starts[3]+1.18,starts[3]+1.96,starts[3]+3.65,starts[3]+4.45):0),H:.8,ZOFF:cart?.22:.09});
 }};
}
