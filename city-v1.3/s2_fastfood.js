/* Winston City 第二階段：漢堡披薩店（美食區，半格，一級，6 顆；家長 11-19 12:02 選 A：漢堡店、披薩店合成一個半格）
   底：Sketchfab「Low poly business buildings pack」（assetfactory，Sketchfab Standard 授權）的 BurgerBuilding、PizzaBuilding，
       各自抽出來放在 models/sk/ff_burger.glb、ff_pizza.glb（貼圖縮 512）。
   加工（家長：增加細緻度、顏色不要刺眼）：貼圖降低彩度；兩棟中間加一段紅磚連接牆＋雙店菜單；
       整塊半格鋪米色石板；門口兩組小圓桌＋陽傘。
   座標同麵包店的半格：建地中心為原點、正門朝 +z。 */
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, tree } from './lib.js';
import { FASTFOOD_LAYOUT as FL } from './fastfood-layout.js';
import { registerVisitDoor } from './visit-doors.js?v=fd5';
import { kit } from './s1_kit.js';

const BRICK='#a9543c', CREAM='#f3e6cc', DARK='#3a3a40', OLIVE='#6f7a4a';
function grp(x,y,z,ry=0,parent){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; (parent||ROOT).add(g); return g; }
function rectTex(w,h,draw){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; t.wrapS=t.wrapT=THREE.RepeatWrapping; return t; }
/* 紅磚地（人字形）、紅磚牆 */
const floorTex=rectTex(256,256,(g,W,H)=>{ g.fillStyle='#b3a58c'; g.fillRect(0,0,W,H); const C=['#d9cdb5','#cfc2a8','#ddd2bc','#c9bca2'];   // 家長 12:16：紅磚地和紅色建築黏在一起 → 改淺灰米色石板
  for(let j=0;j<8;j++) for(let i=0;i<4;i++){ g.fillStyle=C[(i*3+j*5)%4]; const x=i*64+(j%2?32:0), y=j*32; g.fillRect(x+1.5,y+1.5,61,29); g.fillRect(x+1.5-256,y+1.5,61,29); } });
const brickTex=rectTex(256,256,(g,W,H)=>{ g.fillStyle='#d9c7b0'; g.fillRect(0,0,W,H); const C=['#a9543c','#9c4b35','#b45e45','#93452f'];
  for(let j=0;j<16;j++) for(let i=-1;i<9;i++){ g.fillStyle=C[(i*7+j*3+40)%4]; g.fillRect(i*32+(j%2?16:0)+1.5,j*16+1.5,29,13); } });
export function halfPad(inset=.18,y=0,h=.09){ const R=4.2, Hh=Math.sqrt(3)*R, oz=-Hh*.24, s=new THREE.Shape(); const hw=z=>R-(z-oz)/(Hh/2)*(R/2);
  const z0=oz+inset, z1=oz+Hh/2-inset; [[-(hw(z0)-inset),z0],[hw(z0)-inset,z0],[hw(z1)-inset,z1],[-(hw(z1)-inset),z1]].forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z)); s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.02,bevelSize:.03,bevelSegments:2}); g.rotateX(-Math.PI/2);
  const t=floorTex.clone(); t.needsUpdate=true; t.repeat.set(1.4,1.4);
  const m=add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:t,roughness:.85}))); m.position.y=y; m.receiveShadow=true; return m; }
/* 把模型貼圖的彩度、亮度降下來（家長：顏色不要刺眼） */
function soften(o,sat=.62,lum=.9){ o.traverse(m=>{ if(!m.isMesh||!m.material.map) return; const img=m.material.map.image; if(!img) return;
  const c=document.createElement('canvas'); c.width=img.width; c.height=img.height; const g=c.getContext('2d'); g.drawImage(img,0,0); const d=g.getImageData(0,0,c.width,c.height), a=d.data;
  for(let i=0;i<a.length;i+=4){ const y=.3*a[i]+.59*a[i+1]+.11*a[i+2]; for(let k=0;k<3;k++) a[i+k]=Math.min(255,(y+(a[i+k]-y)*sat)*lum); }
  g.putImageData(d,0,0); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.flipY=m.material.map.flipY; t.anisotropy=4;
  m.material=new THREE.MeshStandardMaterial({map:t,roughness:.75}); }); }
const red='#bb3027', gold='#ffc149', bun='#ed963b', leaf='#78a838', green='#206147';
function panel(w,h,x,y,z,paint){
  const map=rectTex(512,Math.round(512*h/w),(ctx,W,H)=>{
    ctx.textAlign='center';ctx.textBaseline='middle';paint(ctx,W,H);
  });
  const m=add(new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map,roughness:.72})));
  m.position.set(x,y,z);
}
function label(x,y,z,title,color){
  rbox(1.73,.359,.103,color,x,y-.18,z,.04);
  panel(1.66,.302,x,y,z+.053,(c,w,h)=>{
    c.fillStyle=color;c.fillRect(0,0,w,h);c.fillStyle=CREAM;
    c.font='bold 69px sans-serif';c.fillText(title,w/2,h*.53);
    for(const a of [24,w-24]){c.beginPath();c.arc(a,h/2,7,0,7);c.fill()}
  });
}
/* 店內與原窗洞對位，只有正面的黑色窗片移除。保留門框、屋頂、招牌及桌椅。
   參考早餐店的暖色磁磚、木色櫃台、便利店的天花板燈與貨架；後牆及側牆有實際深度。 */
const warmWall=mat('#e9d5a9',{emissive:0x9a7443,emissiveIntensity:.40,roughness:.83});
const warmTile=mat('#f1e4cc',{emissive:0xaa8660,emissiveIntensity:.17,roughness:.72});
const light=mat('#fff3cf',{emissive:0xffe2a2,emissiveIntensity:.65,roughness:.5});
const interiorMenuTex=rectTex(256,128,(c,w,h)=>{c.fillStyle='#704c37';c.fillRect(0,0,w,h);c.fillStyle='#fff0cb';c.fillRect(6,6,w-12,h-12);c.fillStyle='#ad6544';c.fillRect(12,12,w-24,20);for(let i=0;i<3;i++){const x=43+i*83;c.fillStyle=['#bc7044','#e1b254','#7c925c'][i];c.beginPath();c.arc(x,61,15,0,Math.PI*2);c.fill();c.fillStyle='#a78a65';c.fillRect(x-24,87,48,4);c.fillRect(x-18,99,36,3);}});
const interiorMenuMat=new THREE.MeshStandardMaterial({color:'#fff5e0',map:interiorMenuTex,emissive:0x786048,emissiveIntensity:.24,roughness:.8});
function menuInside(parent,w,h,x,y,z){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),interiorMenuMat);m.position.set(x,y,z);parent.add(m);}
const windowGlass=mat('#c7e7df',{transparent:true,opacity:.12,depthWrite:false,roughness:.26,side:THREE.DoubleSide});
function innerBay(x,z,w,d,floor,pizza,service=false){
  const p=grp(x,0,z);p.name=(pizza?'pizza':'burger')+' interior';
  const B=(w,h,d,c,x,y,z,r=.008)=>rbox(w,h,d,c,x,y,z,r,p);
  const back=-d,ceil=1.37;
  B(w,.045,d,warmTile,0,floor-.045,-d/2);
  B(w,ceil-floor,.035,warmWall,0,floor,back);
  for(const side of [-1,1])B(.038,ceil-floor,d,warmWall,side*(w/2-.019),floor,-d/2);
  B(w,.055,d,warmTile,0,ceil,-d/2);
  B(w*.78,.027,.09,light,0,ceil-.062,-d*.46,.006);
  // 暖色細磚帶，與既有美食區的木色、米白色一致。
  for(let j=0;j<3;j++)B(w-.075,.014,.009,'#d7c3a1',0,.80+j*.145,back+.023,.001);
  const workY=pizza?.58:.54;
  if(!service)menuInside(p,Math.min(.67,w*.72),.20,pizza?0:w*.18,1.075,back+.035);
  // 上方壁櫃讓室內有層次，不影響原來的窗台和人物取餐路線。
  if(!pizza&&!service){B(.25,.025,.13,'#b98e61',-w*.27,1.06,back+.10,.004);for(let j=0;j<3;j++)B(.062,.08,.065,'#f0dcad',-w*.27+(j-1)*.075,1.085,back+.10,.004);}

  B(w-.10,workY-floor,.20,pizza?'#b78b58':'#c97655',0,floor,back+.145,.012);
  B(w-.05,.042,.24,'#f5e8d0',0,workY,back+.15,.005);
  if(pizza){
    // 兩個窗分別看得到烤爐、食材與備餐台。中央走道保持空白。
    if(x<-1.6){B(w*.68,.28,.19,'#b48357',0,workY+.042,back+.15,.022);
      B(w*.53,.13,.017,'#554033',0,workY+.10,back+.252,.01);
      B(w*.40,.022,.025,'#e3ae64',0,workY+.118,back+.264,.003);
      B(w*.50,.025,.17,'#eee1c4',0,workY+.32,back+.15,.004);
    }else{for(let i=0;i<3;i++){const xx=(i-1)*.16;B(.136,.036,.115,'#a8a497',xx,workY+.047,back+.18,.005);for(let j=0;j<3;j++)sphere(.023,['#c65843','#e3b852','#79a65c'][i],xx-.036+j*.036,workY+.105,back+.18,{},p);}
      B(w*.63,.035,.13,'#b78c60',0,.91,back+.11,.004);
      for(let j=0;j<3;j++)B(.11,.12,.10,'#e4cc99',(j-1)*.14, .945,back+.12,.006);
    }
  }else{
    // 大窗是備餐區，小窗是外帶取餐區，窗台保持淨空。
    const machineX=service?0:-w*.22;
    B(.19,.28,.17,'#d8d5c7',machineX,workY+.04,back+.14,.008);
    B(.16,.105,.012,'#6f827d',machineX,workY+.17,back+.232,.004);
    for(let j=0;j<3;j++)B(.029,.046,.022,['#b93e33','#d0a551','#67876b'][j],machineX+(j-1)*.049,workY+.083,back+.235,.004);
    if(!service){for(let j=0;j<3;j++){const xx=w*.12+j*.105;B(.086,.060,.085,'#d9b364',xx,workY+.043,back+.15,.008);B(.092,.012,.09,'#f3d9a5',xx,workY+.104,back+.15,.004);}}
    else {B(.27,.035,.12,'#d8b784',0,.92,back+.105,.005);for(let j=0;j<3;j++)B(.065,.085,.068,'#f4e3ba',(j-1)*.081,.955,back+.10,.005);}
  }
  return p;
}
function addInterior(kind){
 if(kind==='pizza'){
   innerBay(-2.263,-.162,.76,.55,.30,true);innerBay(-.807,-.162,.76,.55,.30,true);
   // 從真正的門看進去：明亮走道、後壁及頂燈，外門內側無額外透明重疊面。
   const p=grp(-1.535,0,-.46);p.name='pizza entry interior';
   rbox(.73,.036,.91,warmTile,0,.265,-.445,.003,p);
   rbox(.73,1.08,.036,warmWall,0,.30,-.90,.003,p);
   for(const side of [-1,1])rbox(.032,1.08,.87,warmWall,side*.365,.30,-.46,.003,p);
   rbox(.73,.045,.87,warmTile,0,1.38,-.46,.003,p);
   rbox(.43,.025,.095,light,0,1.333,-.43,.003,p);
   menuInside(p,.49,.23,0,1.085,-.872);
   for(const y of [.57,.72,.87])rbox(.66,.012,.009,'#c2a77f',0,y,-.878,.001,p);
   for(let j=0;j<5;j++)rbox(.63,.002,.012,'#d2c0a2',0,.301,-.16-j*.14,.0005,p);

 }else{
   innerBay(.958,-.764,1.18,.64,.27,false);innerBay(2.13,-.018,.48,.48,.32,false,true);
 }
}
// Replace the old roof props only on private copies of the two indexed meshes.
function shop(kind,x,z,w,sy,sz,offset=0){
  const pizza=kind==='pizza',base=grp(x,.1,z+offset),root=ROOT;
  const entrance=grp(pizza?-1.535:1.709,0,pizza?-.437:.002,0,root); entrance.name='Visitor entrance'; entrance.userData.doorKind=kind;
  const specs=pizza?[[-1.751,-1.535,-1.75],[-1.535,-1.319,-1.32]]:[], hinges=specs.map(([lo,hi,pivot])=>{const h=grp(pivot-entrance.position.x,0,0,0,entrance);h.userData.moving=true;return h;});
  // 門打開後看見原店的入口深處，而不是穿透空殼看到另一條馬路；屬於正式門洞構造。
  addInterior(kind);
  if(pizza)registerVisitDoor(entrance,p=>hinges.forEach((h,i)=>h.rotation.y=p*(pizza?(i?1:-1):-1)*1.52));
  base.scale.set(1,sy,sz);
  kit('models/sk/ff_'+kind+'.glb',0,0,{parent:base,w,then:o=>{
    soften(o);

    o.traverse(m=>{
      if(!m.isMesh||!m.geometry.index)return;
      const g=m.geometry.clone(),v=g.attributes.position,idx=g.index,ids=[];
      g.computeBoundingBox();
      base.updateWorldMatrix(true,true);
      const local=base.matrixWorld.clone().invert().multiply(m.matrixWorld);
      const point=new THREE.Vector3(),ys=[],zs=[],xs=[],leafIds=specs.map(()=>[]),glassIds=specs.map(()=>[]);
      for(let j=0;j<v.count;j++){
        point.fromBufferAttribute(v,j).applyMatrix4(local);
        ys.push(.1+point.y*sy);zs.push(z+offset+point.z*sz);xs.push(x+point.x);
      }
      for(let i=0;i<idx.count;i+=3){
        const a=idx.getX(i),b=idx.getX(i+1),c=idx.getX(i+2);
        const top=Math.max(ys[a],ys[b],ys[c]);
        if(pizza&&top>1.815)continue;
        if(pizza&&Math.min(ys[a],ys[b],ys[c])>1.635&&Math.min(zs[a],zs[b],zs[c])>.16+offset)continue;
        const vv=[a,b,c], leaf=specs.findIndex(([lo,hi])=>vv.every(j=>xs[j]>=lo-.002&&xs[j]<=hi+.002&&ys[j]>=(pizza?.299:.151)-.002&&ys[j]<=(pizza?1.165:1.209)+.002&&zs[j]>=(pizza?-.455:-.003)&&zs[j]<=(pizza?-.435:.140)));
        const rect=(l,r,b,t,z)=>vv.every(j=>xs[j]>=l-.003&&xs[j]<=r+.003&&ys[j]>=b-.003&&ys[j]<=t+.003&&Math.abs(zs[j]-z)<.004);
        const pane=pizza?(rect(-2.496,-2.031,.597,1.163,-.147)||rect(-1.039,-.574,.597,1.163,-.147)):(rect(.468,1.448,.433,1.152,-.749)||rect(1.947,2.314,.546,1.020,-.003));
        if(pane)continue; // 原烘焙黑色窗片：真正挖空，而不是在外面貼一張圖片。
        if(leaf>=0){const glass=pizza&&((rect(-1.725,-1.56,.372,.663,-.452)||rect(-1.725,-1.56,.712,1.129,-.452)||rect(-1.51,-1.345,.372,.663,-.452)||rect(-1.51,-1.345,.712,1.129,-.452)));(glass?glassIds:leafIds)[leaf].push(a,b,c);continue;}
        ids.push(a,b,c);
      }
      for(let i=0;i<hinges.length;i++){const h=hinges[i];h.updateWorldMatrix(true,false);for(const [ii,material] of [[leafIds[i],m.material],[glassIds[i],windowGlass]]){if(!ii.length)continue;const geo=g.clone().setIndex(ii).toNonIndexed();geo.applyMatrix4(h.matrixWorld.clone().invert().multiply(m.matrixWorld));const leaf=new THREE.Mesh(geo,material);leaf.userData.moving=true;leaf.userData.noRay=true;h.add(leaf);}}
      g.setIndex(ids);m.geometry=g.toNonIndexed();g.dispose();
    });
  }});
}
function pizzaPie(p){
  const mini=p.scale.x<1;
  const disc=(r,h,z,c,x=0,y=0)=>{
    const m=cyl(r,r,h,c,x,0,0,mini?10:24,p);m.rotation.x=Math.PI/2;m.position.set(x,y,z);
  };
  disc(.565,.11,0,bun);disc(.513,.017,.059,red);disc(.484,.018,.072,'#ffcb57');
  const crust=add(new THREE.Mesh(new THREE.TorusGeometry(.526,.052,mini?4:6,mini?14:48),mat('#dc802f')),p);
  crust.position.z=.046;
  if(!mini){
    // 把烤斑和香腸油花畫在同一張貼圖上。
    const tex=rectTex(512,512,c=>{
      let seed=18;
      const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
      function dot(x,y,r,col){
        c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
      }
      dot(256,256,256,'#ffcd60');
      for(let i=0;i<470;i++){
        const x=rnd()*512,y=rnd()*512;
        dot(x,y,2+15*rnd(),i%4?'#fff1a04d':'#d96a224a');
      }
      for(let i=0;i<7;i++){
        const a=i*Math.PI/3+.25,d=i===6?0:168;
        const x=256+d*Math.cos(a),y=256+d*Math.sin(a);
        dot(x,y,49,'#ad361e');dot(x,y,44,'#da4522');
        for(let k=0;k<26;k++){
          const t=rnd()*6.28,b=rnd()*39;
          dot(x+b*Math.cos(t),y+b*Math.sin(t),1+3*rnd(),k%2?'#ffab65aa':'#982c1eb0');
        }
      }
    });
    const face=add(new THREE.Mesh(new THREE.CircleGeometry(.487,40),new THREE.MeshStandardMaterial({map:tex})),p);
    face.position.z=.087;
    const v=crust.geometry.attributes.position;
    for(let i=0;i<v.count;i++){
      const a=Math.atan2(v.getY(i),v.getX(i));
      v.setZ(i,v.getZ(i)*1.28+.011*Math.sin(9*a)+.006*Math.cos(13*a));
    }
    crust.geometry.computeVertexNormals();
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3-.25+Math.PI/6,x=.275*Math.cos(a),y=.275*Math.sin(a);
      const ring=add(new THREE.Mesh(new THREE.TorusGeometry(.041,.014,5,12),mat('#45312b')),p);
      ring.position.set(x,y,.101);
      for(const side of [-1,1]){
        const t=a+side*.10;
        const m=add(new THREE.Mesh(new THREE.SphereGeometry(1,8,4),mat(side>0?'#599530':'#85b735')),p);
        m.scale.set(.056,.026,.014);m.position.set(.391*Math.cos(t),.391*Math.sin(t),.104);
        m.rotation.z=a+side*.61;
      }
    }
  }
  else for(let i=0;i<7;i++){
    const a=i*2.39996,r=.38*Math.sqrt(i/6),x=r*Math.cos(a),y=r*Math.sin(a);
    disc(.088,.023,.087,'#ce3824',x,y);
  }
  if(mini)return;
  for(const [x,h] of [[-.36,.15],[-.28,.225],[.31,.18]]){
    const y=-Math.sqrt(.23-x*x);
    cyl(.046,.017,h,'#ffcc57',x,y-h,.111,7,p);
    sphere(.025,'#ffcc57',x,y-h,.111,{},p);
  }
}
// 屋頂近景用連續曲面，櫥窗、桌面仍使用小模型。
function roofBurger(p){
  function layer(color,profile,shape,n=32){
    const pos=[],idx=[];
    profile.forEach(([r,y],j)=>{
      for(let i=0;i<n;i++){
        const a=i*2*Math.PI/n,[w,h]=shape?shape(a,r,y):[r,y];
        pos.push(w*Math.sin(a),h,w*Math.cos(a));
        if(j){const u=j*n+i,v=j*n+(i+1)%n;idx.push(u-n,v-n,u,u,v-n,v)}
      }
    });
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
    return add(new THREE.Mesh(geo,mat(color,{roughness:.57})),p);
  }
  layer('#ed973e',[[0,0],[.41,0],[.51,.026],[.55,.076],[.55,.135],[.51,.161],[0,.161]]);
  layer('#ffe2a0',[[.48,.124],[.552,.141],[.547,.17],[.46,.18]]);
  layer('#773723',[[0,.154],[.45,.155],[.548,.178],[.58,.229],[.566,.299],[.49,.348],[0,.35]],
    (a,r,y)=>[r*(1+.018*Math.sin(13*a+y*11)+.016*Math.cos(7*a)),y+.012*Math.cos(9*a)]);
  layer('#ffba18',[[0,.323],[.49,.322],[.54,.307],[.566,.318],[.56,.356],[.495,.38],[0,.377]],
    (a,r,y)=>{const tip=Math.pow(.5+.5*Math.cos(4*a-1.35),4);return [r+.098*tip,r>.5?y-.143*tip:y]},48);
  for(const side of [-1,1]){
    const t=layer('#e43d23',[[0,.369],[.32,.37],[.366,.394],[.369,.45],[.336,.478],[0,.479]],null,20);
    t.position.set(.202*side,0,.094);t.scale.z=1.28;t.rotation.z=side*.052;
  }
  layer('#83bb39',[[0,.46],[.43,.447],[.56,.463],[.614,.484],[.618,.51],[.563,.527],[.43,.54],[0,.534]],
    (a,r,y)=>[r+r*.047*Math.sin(9*a),y+Math.pow(r/.62,3)*(.048*Math.sin(10*a)+.025*Math.cos(15*a))],64);
  layer('#fff1bb',[[.4,.494],[.55,.518],[.55,.556],[.4,.57]],(a,r,y)=>[r,y+.019*Math.sin(8*a)]);
  layer('#ee9237',[[0,.522],[.48,.522],[.563,.535],[.596,.582],[.595,.63],[.568,.704],[.49,.787],[.38,.843],[.25,.88],[.11,.898],[0,.903]]);
  const seeds=[];
  for(let i=0;i<32;i++){
    const a=i*2.39996,d=.54*Math.sqrt((i+.5)/32),h=Math.sqrt(1-(d/.60)**2);
    const m=new THREE.Object3D();
    m.position.set(d*Math.sin(a),.602+.304*h,d*Math.cos(a));
    m.scale.set(.017,.012,.039);m.rotation.order='YXZ';m.rotation.set(Math.atan(.5*d/(.60*h)),a,0);m.rotateY(i*1.21);
    m.updateMatrix();seeds.push(new THREE.SphereGeometry(1,6,4).applyMatrix4(m.matrix));
  }
  add(new THREE.Mesh(mergeGeometries(seeds),mat('#fff0b5')),p);
}
function burger(p){
  const c=(a,b,h,y,color)=>cyl(a,b,h,color,0,y,0,12,p);
  c(.532,.475,.14,0,bun);
  c(.549,.55,.143,.14,'#76351d');
  const cheese=rbox(.865,.052,.865,gold,0,.286,0,.02,p);cheese.rotation.y=.36;
  for(const side of [-1,1])rbox(.177,.118,.053,gold,side*.296,.213,side*.52,.02,p).rotation.z=side*.35;
  c(.51,.51,.084,.34,red);
  const salad=c(.562,.54,.1,.424,leaf),v=salad.geometry.attributes.position;
  for(let i=0;i<v.count;i++)v.setY(i,v.getY(i)+.034*Math.sin(11*Math.atan2(v.getX(i),v.getZ(i))));
  salad.geometry.computeVertexNormals();
  const lid=add(new THREE.Mesh(new THREE.SphereGeometry(.56,12,5,0,Math.PI*2,0,Math.PI/2),mat(bun)),p);
  lid.position.y=.507;lid.scale.y=.544;
}
function cafe(x,pizza){
  const z=FL.z,y=FL.tableHeight,sy=FL.chairHeight;
  cyl(.207,.207,.036,CREAM,x,y-.036,z,16);cyl(.024,.024,y-.036-.1,DARK,x,.1,z,6);
  for(const d of [-1,1]){
    cyl(.097,.097,.032,bun,x+d*FL.chairX,sy-.032,z,12);
    cyl(.033,.057,sy-.032-.1,DARK,x+d*FL.chairX,.1,z,7);
  }
  const pole=x+(pizza?.12:-.12);
  cyl(.014,.014,1.28-y,CREAM,pole,y,z-.08,6);
  for(let i=0;i<10;i++){
    const color=i%2?(pizza?CREAM:gold):red;
    const m=add(new THREE.Mesh(new THREE.ConeGeometry(.411,.169,2,1,true,i*Math.PI/5,Math.PI/5),mat(color,{side:THREE.DoubleSide})));
    m.position.set(pole,1.229,z-.08);
  }
  sphere(.028,CREAM,pole,1.324,z-.08);
  const props=grp(0,0,0);props.name='fastfood-table-props-'+(pizza?'pizza':'burger');props.userData.moving=true;
  const dish=grp(x-.042,y+.008,z+.032,0,props);
  if(pizza){dish.rotation.x=-Math.PI/2;dish.scale.setScalar(.186);pizzaPie(dish)}
  else {dish.scale.setScalar(.139);burger(dish)}
  cyl(.039,.028,.112,red,x+.099,y+.002,z+.064,9,props);
  cyl(.041,.041,.012,CREAM,x+.099,y+.114,z+.064,9,props);
  cyl(.006,.006,.048,CREAM,x+.099,y+.126,z+.064,5,props);
  props.traverse(o=>{o.userData.moving=true;});
}
function fastfood(){
  // Align the original rear edges without changing either building depth.
  const pizzaShift=-.3233590045;
  halfPad();
  shop('pizza',-1.535,-.425,2.85,1.38,1.18,pizzaShift);
  shop('burger',1.485,-.714,2.75,1.42,.824);
  const brick=new THREE.MeshStandardMaterial({map:brickTex});
  rbox(.793,1.53,1.376,brick,0,.105,-.598,0);
  rbox(.88,.106,1.474,CREAM,0,1.631,-.58,.016);
  rbox(.945,.065,1.52,green,0,1.73,-.567,.012);
  for(const side of [-1,1]){
    rbox(.068,1.514,.077,CREAM,side*.363,.114,.12,.006);
    rbox(.077,.19,.09,DARK,side*.292,1.141,.142,.006);
    sphere(.068,mat('#fff3bd',{emissive:0xffb052,emissiveIntensity:.62}),side*.292,1.189,.219);
  }
  rbox(.498,.685,.07,'#8b512e',0,.575,.146,.018);
  panel(.443,.621,0,.916,.183,(c,w,h)=>{
    c.fillStyle='#244638';c.fillRect(0,0,w,h);c.strokeStyle=CREAM;c.lineWidth=8;c.strokeRect(18,18,w-36,h-36);
    c.fillStyle=gold;c.font='bold 110px sans-serif';c.fillText('MENU',256,131);
    c.fillStyle=CREAM;c.font='bold 82px sans-serif';
    ['PIZZA','BURGER','FRIES','SODA'].forEach((t,i)=>c.fillText(t,256,285+108*i));
  });
  rbox(.59,.195,.257,'#ad5d38',0,.11,.24,.015);
  for(let i=-2;i<=2;i++){
    sphere(.088,leaf,i*.102,.33,.23);
    sphere(.039,i%2?red:gold,i*.102,.39,.282);
  }
  rbox(.58,.32,.24,DARK,-1.51,1.58,-.52+pizzaShift,.012);
  const pie=grp(-1.51,2.188,-.52+pizzaShift);pie.rotation.x=-.25;pie.userData.foodSign=1;pizzaPie(pie);
  const stack=grp(1.56,2.016,-.794);stack.userData.foodSign=1;roofBurger(stack);
  cyl(.37,.41,.131,red,1.56,1.85,-.794,24);
  cyl(.54,.405,.054,CREAM,1.56,1.98,-.794,24);
  label(-1.535,1.643,.251+pizzaShift,'PIZZERIA',green);label(1.467,1.678,.114,'BURGER',red);
  for(const x of [-2.232,-.838,2.13]){
    const pizza=x<0,z=pizza?.215+pizzaShift:.047,w=pizza?.848:.704;
    rbox(w,.065,.148,CREAM,x,.469,z,.008);
    const tray=grp(x,pizza?.672:.551,z+.054);
    if(pizza){tray.scale.setScalar(.293);tray.rotation.x=-.91;pizzaPie(tray)}
    else{/* 此窗為外帶取餐口，移除展示漢堡。 */}
  }
  rbox(1.13,.334,.36,red,.934,.114,-.215,.01);
  rbox(1.18,.058,.418,CREAM,.934,.448,-.215,.008);
  panel(1.108,.216,.934,.281,-.029,(c,w,h)=>{
    for(let i=0;i<20;i++)for(let j=0;j<4;j++){
      c.fillStyle=(i+j)%2?red:CREAM;c.fillRect(i*w/20,j*h/4,w/20+1,h/4+1);
    }
  });
  for(const x of [.659,1.203]){
    const small=grp(x,.511,-.157);small.scale.setScalar(.292);burger(small);
    rbox(.119,.136,.092,red,x+.185,.506,-.16,.009);
    for(let j=-2;j<=2;j++)rbox(.017,.113+.028*Math.cos(j*4),.024,gold,x+.185+j*.022,.635,-.157,0).rotation.z=-j*.115;
  }
  cafe(-.934,true);cafe(.934,false);
  for(const side of [-1,1])tree(side*3.167,-1.145,.46,'#76ae55');
}
export const FASTFOOD_LV=[['fastfood','漢堡披薩店',fastfood,'half']], FASTFOOD_TOP=[0,2.96];
