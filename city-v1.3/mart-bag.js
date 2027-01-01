import * as T from 'three';
import {drawMartPylon} from './mart-brand.js?v=mart0101c';

// White grocery T-shirt carrier: open top, gusset, wide integral handles.
// The face uses the exact same artwork function as the store's roadside sign.
let printed, plain;
function materials(){
 if(printed)return;
 const c=document.createElement('canvas');c.width=512;c.height=512;
 const g=c.getContext('2d');g.fillStyle='#fffefa';g.fillRect(0,0,512,512);
 g.save();g.translate(142,142);g.scale(228/256,228/256);drawMartPylon(g,256,256);g.restore();
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 plain=new T.MeshStandardMaterial({color:'#fffefa',emissive:0xffffff,emissiveIntensity:.42,roughness:.48,metalness:0,side:T.DoubleSide});
 printed=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.42,color:'#ffffff',roughness:.46,side:T.DoubleSide});
}
const rows=[[-.218,.063,.012],[-.210,.079,.025],[-.178,.083,.035],[-.135,.084,.038],[-.090,.077,.031],[-.050,.065,.018]];
function surface(g,sign){
 const vertices=[],uv=[],indices=[],N=16;
 for(let j=0;j<rows.length;j++){
  const [y,w,d]=rows[j];
  for(let i=0;i<=N;i++){
   const u=i/N,x=2*u-1;
   // A broad, gently puffed middle and creased outer edges. The print remains readable.
   const z=d*(.62+.38*Math.cos(x*Math.PI/2))+.0025*Math.sin(x*16+j*.8)*Math.pow(Math.abs(x),1.7);
   vertices.push(x*w,y+(j===0?.005*x*x:0),sign*z);
   uv.push(sign===1?u:1-u,j/(rows.length-1));
   if(j>0&&i>0){const a=j*(N+1)+i;indices.push(a-N-2,a-N-1,a,a-N-2,a,a-1)}
  }
 }
 if(sign<0)for(let i=0;i<indices.length;i+=3)[indices[i+1],indices[i+2]]=[indices[i+2],indices[i+1]];
 mesh(g,vertices,indices,printed,uv);return vertices;
}
function mesh(g,verts,idx,mat,uv){
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));if(uv)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();const o=new T.Mesh(geo,mat);o.castShadow=true;g.add(o);return o;
}
function handle(g,side){
 // A continuous flat film strap from front to back, gathered where the palm grips it.
 const path=new T.CatmullRomCurve3([[side*.046,-.054,.020],[side*.027,-.024,.016],[side*.006,.001,.003],[side*.013,-.021,-.015],[side*.046,-.054,-.020]].map(p=>new T.Vector3(...p)));
 const v=[],idx=[],N=20;
 for(let i=0;i<=N;i++){const t=i/N,p=path.getPoint(t),w=.010+.003*Math.cos(2*Math.PI*t);v.push(p.x-w,p.y,p.z,p.x+w,p.y,p.z);if(i){let a=i*2;idx.push(a-2,a-1,a+1,a-2,a+1,a);}}
 mesh(g,v,idx,plain);
}
export function makeMartBag(parent){
 materials();const g=new T.Group();g.name='JUPITER MART white plastic carrier';parent.add(g);
 const a=surface(g,1),b=surface(g,-1),N=16;
 // Folded side panels and sealed bottom, with a genuine open mouth at the top.
 for(const side of [0,N]){const v=[],idx=[];for(let j=0;j<rows.length;j++){const i=3*(j*(N+1)+side),p=a.slice(i,i+3),q=b.slice(i,i+3);v.push(...p,(p[0]+q[0])*.5*.90,p[1],0,...q);if(j){const k=j*3;idx.push(k-3,k-2,k+1,k-3,k+1,k,k-2,k-1,k+2,k-2,k+2,k+1)}}mesh(g,v,idx,plain)}
 {const v=[],idx=[];for(let i=0;i<=N;i++){v.push(...a.slice(i*3,i*3+3),...b.slice(i*3,i*3+3));if(i){let k=i*2;idx.push(k-2,k-1,k+1,k-2,k+1,k)}}mesh(g,v,idx,plain)}
 handle(g,-1);handle(g,1);return {g,kind:'martPlastic',top:.050,strap:null,setStrap(){}};
}
