import * as T from 'three'
import low from './garden_low.js?v=farm1230'
const V=(...v)=>new T.Vector3(...v), cache=new Map()
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.67,side:T.DoubleSide})
export const GARDEN_BACK=.24   // Lv2 後排往後移多少（s1_farm.js 共用）
function model(key,build){
 if(!cache.has(key)){
  const vertices=[],colors=[],indices=[]
  let back=0
  function part(g,color,p=V(),scale=V(1,1,1),q=new T.Quaternion()){
   const off=vertices.length/3,c=new T.Color(color),v=V()
   for(let i=0;i<g.attributes.position.count;i++){
    v.fromBufferAttribute(g.attributes.position,i).multiply(scale).applyQuaternion(q).add(p)
    vertices.push(v.x,v.y,v.z-back);colors.push(c.r,c.g,c.b)
   }
   for(const i of g.index.array)indices.push(off+i)
  }
  function fruit(t,p,r){
   for(const [kind,c,v,f] of low)if(kind===t){
    const g=new T.BufferGeometry().setIndex(f).setAttribute('position',new T.Float32BufferAttribute(v,3))
    part(g,'#'+c,p,V(r,r,r))
   }
  }
  const rod=new T.CylinderGeometry(1,1,1,5,1,true),leaf=new T.SphereGeometry(1,6,4)
  function stem(a,b,r=.005){
   const d=b.clone().sub(a)
   part(rod,0x528032,a.clone().lerp(b,.5),V(r,d.length(),r),new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()))
  }
  function leaves(p,sign=1){
   for(const i of [-1,1])part(leaf,i===1?0x67ac39:0x458733,p.clone().add(V(.043*i,.012,.02*sign)),V(.067,.012,.032),new T.Quaternion().setFromEuler(new T.Euler(.2,-sign*i*.5,i*.24)))
  }
  function squashLeaf(p,size,angle,shade){
   const g=new T.BufferGeometry(),v=[0,.19,0],f=[]
   for(let i=0;i<15;i++){
    const a=i*Math.PI*2/15,rad=(i%3===0?1:.74)*(1+.19*Math.cos(a))
    v.push(rad*Math.cos(a),.04*Math.cos(5*a),rad*Math.sin(a)*.84)
    f.push(0,(i+1)%15+1,i+1)
   }
   g.setIndex(f).setAttribute('position',new T.Float32BufferAttribute(v,3))
   part(g,shade,p,V(size,size,size),new T.Quaternion().setFromEuler(new T.Euler(.21*Math.sin(angle),angle,.18*Math.cos(angle))))
  }
  build(fruit,stem,leaves,squashLeaf,z=>{back=z})
  const g=new T.BufferGeometry().setIndex(indices).setAttribute('position',new T.Float32BufferAttribute(vertices,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.computeVertexNormals();cache.set(key,g)
 }
 const m=new T.Mesh(cache.get(key),material);m.castShadow=m.receiveShadow=true;return m
}
export function plantGarden(root,lv){
 const tip=lv<2
 /* 12-30 家長同意：最靠走道那條藤（i=0）和中間那顆南瓜分開做，才能拔起來（vip_pumpkin.js）；位置、大小、樣子都不變 */
 const plot=sel=>(fruit,stem,leaves,squashLeaf,setBack)=>{
  for(let i=0;i<6;i++){
   if(sel==='pick2'?i!==1:sel!=='bed'&&i) continue
   if(!tip&&i>4) continue   // 01-01 家長：Lv2 菜圃右邊收短
   setBack(GARDEN_BACK)   // 番茄跟著土畦往後，南瓜不動（12-31 Lv1 同 Lv2）
   const x=-.34+i*2.6/6,h=.424+.022*Math.sin(i*4),top=V(x,h,.545)
   if(sel==='bed'||sel==='truss'){
   if(sel==='bed'){ stem(V(x,.14,.55),top,.009);leaves(top);leaves(V(x,.228,.55),-1) }
   for(const side of [-1,1]){
    if((sel==='truss')!==(i===0&&side===1)) continue   // 12-31：最左邊那棵右前方的一串番茄（往走道移 .05，手才摘得到）分開做，才能一顆一顆摘（vip_pick.js）；樣子不變
    const fork=V(x+side*.092,h-.036,.62)
    stem(top,sel==='truss'?fork.setZ(.67):fork);leaves(fork)
    const bend=V(x+side*.086,.347+.008*Math.cos(i),sel==='truss'?.745:.695)
    stem(fork,bend)
    for(const [dx,dy,z] of [[.035,.306,.682],[-.03,.252,.672],[0,.247,.755]]){
     const p=V(x+side*(.07+dx),dy+(z===.755?0:.009*Math.cos(i)),z)
     if(sel==='truss') p.z+=.05
     stem(bend,p.clone().add(V(0,.027,0)),.003)
     if(sel==='bed') fruit(1,p,.028)
    }
   }
   if(sel==='truss') continue
   // A shorter truss behind the stem, alternating sides along the bed.
   const sign=i%2?1:-1
   const fork=V(x+sign*.059,h-.055,.433)
   stem(V(x,h-.025,.55),fork,.005);leaves(fork,-1)
   for(let k=0;k<2+(i%3===1?1:0);k++){
    const p=V(x+sign*(.108-.069*k),fork.y-.086+.019*Math.cos(i+2*k),.385+.016*k)
    stem(fork,p.clone().add(V(0,.026,0)),.003)
    fruit(1,p,.028)
   }
   const rear=V(x-sign*.092,.317+.017*Math.sin(i),.494)
   stem(V(x,.27,.55),rear,.005);leaves(rear,-1)
   }
   if(!tip&&i<3&&(sel==='pick2'||(i===0)===(sel!=='bed'))){
    setBack(0)
    const vines=[
     [[-.121,1.165],[.046,1.008],[.123,1.297]],
     [[-.095,1.353],[-.042,1.012],[.138,1.252]],
     [[.109,1.092],[-.096,1.185],[-.07,1.376]]
    ]
    let prev=V(x-.14,.165,1.044)
    for(const [j,[dx,z]] of vines[i].entries()){
     const a=V(x+dx+(dx>0?-.068:.065),.169,z+(j===2?-.05:.04))
     const p=V(x+dx,.16+.054*.67067,z)
     const mid=prev.clone().lerp(a,.47);mid.x+=.032*Math.sin(i*4+j)
     if(sel!=='pick'&&sel!=='pick2'){ stem(prev,mid,.005);stem(mid,a,.005) }
     prev=a
     if(sel==='bed'?!(i===1&&j===1):(j===1)===(sel==='pick'||sel==='pick2')){   // 12-31：中間那棵靠走道的一顆也分開做，兩人可以同時各摘一顆
      stem(a,p.clone().add(V(0,.04,0)),.004)
     fruit(0,p,.054) }
    }
    if(sel==='pick'||sel==='pick2') continue
    const patches=[
     [[-.105,1.046,.069],[.14,1.133,.081],[-.036,1.255,.096],[-.145,1.339,.053],[.018,1.371,.064]],
     [[-.178,1.218,.082],[.073,1.048,.07],[.039,1.322,.066],[.153,1.37,.051],[-.083,1.037,.054],[.044,1.204,.047]],
     [[-.133,1.046,.078],[.021,1.146,.057],[.118,1.275,.104],[-.173,1.278,.059]]
    ]
    for(const [j,[dx,z,r]] of patches[i].entries()){
     const theta=2.4*j+1.33*i,p=V(x+dx,.189+.019*Math.sin(theta)**2,z)
     const [u,v]=vines[i].reduce((best,t)=>Math.hypot(dx-t[0],z-t[1])<Math.hypot(dx-best[0],z-best[1])?t:best)
     stem(V(x+u,.171,v),p,.004)
     squashLeaf(p,r,theta,[0x4d8736,0x77a743,0x498043,0x69993b][(i+j)%4])
    }
   }
  }
 }
 const bed=model(tip?'red':'gold',plot('bed'))
 bed.name='GardenRow';root.add(bed)
 { // 12-31 家長：Lv1 的番茄和 Lv2 一樣，可以摘
  const Q=new T.Group(),twig=model('goldTruss',plot('truss')),picks=[[-.235,.311,.492],[-.30,.257,.482],[-.27,.252,.565]].map(p=>{const o=model('oneTomato',fruit=>fruit(1,V(),.028));o.position.set(...p);Q.add(o);return o})
  Q.name='採番茄';Q.userData.moving=true;Q.userData.twig=twig;Q.userData.picks=picks;Q.add(twig);root.add(Q)
 }
 if(!tip){
  const G=new T.Group(),vine=model('goldVine',plot('vine')),pick=model('goldPick',plot('pick'))
  G.name='拔南瓜';G.userData.moving=true;G.add(vine,pick);G.userData.vine=vine;G.userData.pick=pick;G.userData.at=[-.294,.196,1.008];const pick2=model('goldPick2',plot('pick2'));G.add(pick2);G.userData.each=[pick,pick2];G.userData.eachAt=[[-.294,.196,1.008],[.051,.196,1.012]]
  G.userData.reset=()=>G.userData.each.forEach(o=>{o.visible=true;o.scale.setScalar(1);o.position.set(0,0,0);o.quaternion.identity()});root.add(G)
 }

}

export function cartCrop(root,name,x,z,y){
 const t=+(name==='Tomato'),r=t?.028:.054
 const obj=model('cart'+name,fruit=>fruit(t,V(),r))
 obj.position.set(x,y+r*(t?.88837:.67067),z);root.add(obj)
}
