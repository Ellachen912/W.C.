import * as T from 'three'
function rng(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function leafMap(){
 const rand=rng(41),canvas=document.createElement('canvas');canvas.width=canvas.height=512
 const g=canvas.getContext('2d');g.fillStyle='#37683c';g.fillRect(0,0,512,512)
 const palette=['#57873d','#487838','#548d3f','#6aa348','#6b9e40','#78ab4b','#85b34a','#679838']
 for(let i=0;i<860;i++){
  const x=rand()*512,y=rand()*512,a=rand()*6.28,r=13+rand()*14,w=r*(.33+.15*rand()),color=palette[Math.floor(rand()*palette.length)]
  for(let u of [-512,0,512])for(let v of [-512,0,512]){
   if(x+u < -30||y+v < -30||x+u>542||y+v>542)continue
   g.save();g.translate(x+u,y+v);g.rotate(a)
   g.beginPath();g.moveTo(-r,0);g.bezierCurveTo(-.48*r,-w*1.45,.61*r,-w*1.23,r,0);g.bezierCurveTo(.6*r,w*1.25,-.45*r,w*1.45,-r,0)
   g.shadowColor='#153f23a8';g.shadowBlur=3;g.shadowOffsetY=3;g.fillStyle=color;g.fill();g.shadowColor='transparent'
   g.clip();g.fillStyle='#dff78936';g.fillRect(-r,-2*w,2*r,2*w)
   g.strokeStyle='#e2f4976b';g.lineWidth=.9;g.beginPath();g.moveTo(-r,0);g.lineTo(r*.84,0);g.stroke();g.restore()
  }
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
 return tex
}
const surface=new T.MeshStandardMaterial({map:leafMap(),vertexColors:true,roughness:.86,side:T.DoubleSide})
const V=(...a)=>new T.Vector3(...a)
export function teaField(points,parent){
 const rand=rng(94),rows=[]
 for(const p of points){
  const q=rows.at(-1)?.at(-1)
  if(!q||!p[3]||Math.hypot(p[0]-q[0],p[2]-q[2])>.29)rows.push([])
  rows.at(-1).push(p)
 }
 const positions=[],colors=[],uv=[],index=[]
 function vertex(p,b,u,v){
  positions.push(...p.toArray());colors.push(b,b,b*.88);uv.push(u,v);return positions.length/3-1
 }
 for(const row of rows){
  const scale=row[0][4]===1?1:.61,axis=row.map(([x,y,z])=>V(x,y,z)),n=axis.length
  const contour=[[-.095,.017],[-.151,.077],[-.15,.144],[-.113,.19],[0,.206],[.113,.19],[.15,.144],[.151,.077],[.095,.017]]
  let last
  for(let j=-1;j<=n;j++){
   const k=Math.min(n-1,Math.max(0,j)),tip=k!==j
   const dir=n===1?V(1,0,0):axis[Math.min(n-1,k+1)].clone().sub(axis[Math.max(k-1,0)]).normalize()
   const front=V(-dir.z,0,dir.x),center=axis[k].clone()
   if(tip)center.addScaledVector(dir,Math.sign(j)*.113*scale)
   const base=positions.length/3,top=scale*(tip?.84:.976+rand()*.052),shift=rand()*.013
   for(let i=0;i<contour.length;i++){
    const [d,h]=contour[i],p=center.clone().addScaledVector(front,scale*(d*(tip?.57:1)+shift))
    p.y+=h*top
    const s=vertex(p,.23+4.85*h,j*.41,i*.135)
    if(last!==undefined&&i)index.push(s-1,s,last+i-1,last+i-1,s,last+i)
   }
   if(tip){
    const tipPoint=center.clone().addScaledVector(dir,Math.sign(j)*.046*scale)
    tipPoint.y+=.079*scale
    const apex=vertex(tipPoint,.78,j*.41+Math.sign(j)*.153,.54)
    for(let i=0;i<8;i++)index.push(apex,base+i,base+i+1)
   }
   last=base
   if(tip)continue
   // Small overlapping leaves soften the silhouette, with new growth across the crown.
   for(let m=0;m<(scale===1?9:5);m++){
    const side=m%2?1:-1,dist=m<4?.118+rand()*.025:rand()*.105
    const o=center.clone().addScaledVector(dir,(rand()-.5)*.204).addScaledVector(front,scale*(side*dist+shift))
    o.y+=(dist>.118?.166:.201-dist*.105)*top
    const len=scale*(.043+rand()*.029),along=dir.clone().multiplyScalar((rand()-.5)*2).addScaledVector(front,side*.7).normalize()
    along.y=dist>.118?-.25+rand()*.55:.14+rand()*.28
    const width=V(-along.z,0,along.x).multiplyScalar(len*.264)
    width.y=(rand()-.5)*.014
    const a=positions.length/3,tone=dist>.118?.88:1.52
    for(const [l,w] of [[-.16,0],[.23,1],[.74,.77],[1,0],[.74,-.77],[.23,-1]]){
     const p=o.clone().addScaledVector(along,len*l).addScaledVector(width,w)
     p.y+=Math.sin(l*3.14)*.009*scale
     vertex(p,tone*(.82+l*.48),.22+l*.003,.18+w*.002)
    }
    index.push(a,a+1,a+5,a+1,a+2,a+5,a+5,a+2,a+4,a+2,a+3,a+4)
   }
  }
 }
 const g=new T.BufferGeometry().setIndex(index)
 for(const [key,buf,num] of [['position',positions,3],['color',colors,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(buf,num))
 g.computeVertexNormals()
 const mesh=new T.Mesh(g,surface);mesh.name='TeaHedge';mesh.userData.noBake=true;mesh.receiveShadow=true;mesh.castShadow=true;parent.add(mesh)
}
