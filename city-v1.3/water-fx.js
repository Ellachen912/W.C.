/* 噴泉的水（家長 12-07：噴出來的水不像真的）
   原本是一根根透明的實心水管＋一顆水珠在上面滑，看起來像玻璃管。
   改成：很淡的細水柱（只當底）＋一串串會往前跑的小水滴（越往下越散開、越淡），
   落水的地方有水花往上彈、一圈圈漣漪往外擴散。
   全部水滴共用一個 Points（一個噴泉只多一次繪製），iPad 也跑得動。 */
import * as THREE from 'three';
import { ROOT, add, anims } from './lib.js';

let dotTex;
function dot(){
  if(dotTex) return dotTex;
  const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d');
  const gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.35,'rgba(235,250,255,.9)'); gr.addColorStop(.7,'rgba(190,235,250,.35)'); gr.addColorStop(1,'rgba(190,235,250,0)');
  g.fillStyle=gr; g.fillRect(0,0,64,64);
  dotTex=new THREE.CanvasTexture(c); dotTex.colorSpace=THREE.SRGBColorSpace; return dotTex;
}
let ringTex;
function ring(){
  if(ringTex) return ringTex;
  const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d');
  const gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,0)'); gr.addColorStop(.62,'rgba(255,255,255,0)'); gr.addColorStop(.8,'rgba(255,255,255,.85)'); gr.addColorStop(.9,'rgba(225,248,255,.4)'); gr.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gr; g.fillRect(0,0,128,128);
  ringTex=new THREE.CanvasTexture(c); ringTex.colorSpace=THREE.SRGBColorSpace; return ringTex;
}

// 一個噴泉：curves 是每一道水的路線（QuadraticBezierCurve3），opt.size 是水滴大小
export function waterJets(curves,{size=.042,per=30,speed=.8,spraySpeed=1.6,spray=5,ripple=true,core=true,width=.009}={}){
  const coreMat=new THREE.MeshBasicMaterial({color:'#e9f9ff',transparent:true,opacity:.38,depthWrite:false});
  if(core) for(const c of curves){ const m=add(new THREE.Mesh(new THREE.TubeGeometry(c,16,width,6),coreMat)); m.userData.noBake=1; m.castShadow=false; }
  const NJ=curves.length, ND=NJ*per, NS=NJ*spray, N=ND+NS;
  const pos=new Float32Array(N*3), alpha=new Float32Array(N), sz=new Float32Array(N);
  const seed=[]; for(let i=0;i<N;i++) seed.push([Math.random(),Math.random()*2-1,Math.random()*2-1,Math.random()]);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setAttribute('alpha',new THREE.BufferAttribute(alpha,1)); geo.setAttribute('sz',new THREE.BufferAttribute(sz,1));
  const mt=new THREE.ShaderMaterial({transparent:true,depthWrite:false,
    uniforms:{map:{value:dot()},scale:{value:600},ortho:{value:0}},
    vertexShader:`attribute float alpha; attribute float sz; varying float vA; uniform float scale; uniform float ortho;
      void main(){ vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=ortho>.5?sz*scale:sz*scale/-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader:`uniform sampler2D map; varying float vA; void main(){ vec4 c=texture2D(map,gl_PointCoord); gl_FragColor=vec4(c.rgb,c.a*vA); }`});
  const pts=new THREE.Points(geo,mt);
  pts.onBeforeRender=(r,_s,cam)=>{ const H=r.getRenderTarget()?.height??r.domElement.height; if(cam.isOrthographicCamera){ mt.uniforms.ortho.value=1; mt.uniforms.scale.value=H*cam.zoom/(cam.top-cam.bottom); } else { mt.uniforms.ortho.value=0; mt.uniforms.scale.value=H/(2*Math.tan(cam.fov*Math.PI/360)); } }; pts.frustumCulled=false; pts.userData.noBake=1; ROOT.add(pts);
  // 落點的漣漪
  const ripples=[];
  if(ripple){ const rm=new THREE.MeshBasicMaterial({map:ring(),transparent:true,depthWrite:false});
    curves.forEach((c,j)=>{ const e=c.getPoint(1); for(let r=0;r<2;r++){ const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),rm.clone()); m.rotation.x=-Math.PI/2; m.position.set(e.x,e.y+.004,e.z); m.userData.noBake=1; ROOT.add(m); ripples.push([m,(j*.37+r*.5)%1]); } }); }
  const tmp=new THREE.Vector3(), side=new THREE.Vector3(), up=new THREE.Vector3(0,1,0);
  const ends=curves.map(c=>c.getPoint(1)), dirs=curves.map(c=>{ const s=c.getPoint(0), e=c.getPoint(1); return new THREE.Vector3(e.x-s.x,0,e.z-s.z).normalize(); });
  anims.push(t=>{
    let i=0;
    for(let j=0;j<NJ;j++){ const c=curves[j];
      side.set(-dirs[j].z,0,dirs[j].x);
      for(let k=0;k<per;k++,i++){ const s=seed[i]; const u=(t*speed+k/per+s[0]*.04)%1;
        c.getPoint(u,tmp); const spread=.012+.03*u*u;   // 越往下越散
        tmp.addScaledVector(side,s[1]*spread); tmp.y+=s[2]*spread*.6;
        pos[i*3]=tmp.x; pos[i*3+1]=tmp.y; pos[i*3+2]=tmp.z;
        alpha[i]=.9*(1-.45*u)*Math.min(1,u*12); sz[i]=size*(1-.35*u)*(.75+.5*s[3]); } }
    // 水花：從落點往上、往外彈一下
    for(let j=0;j<NJ;j++) for(let k=0;k<spray;k++,i++){ const s=seed[i]; const u=(t*spraySpeed+k/spray+s[0])%1, e=ends[j];
      const h=.07*(.6+.6*s[3]); pos[i*3]=e.x+s[1]*.07*u; pos[i*3+2]=e.z+s[2]*.07*u; pos[i*3+1]=e.y+.01+h*4*u*(1-u);
      alpha[i]=.75*(1-u); sz[i]=size*.55; }
    geo.attributes.position.needsUpdate=true; geo.attributes.alpha.needsUpdate=true; geo.attributes.sz.needsUpdate=true;
    for(const [m,o] of ripples){ const k=(t*.7+o)%1, r=.05+.17*k; m.scale.set(r,r,1); m.material.opacity=.7*(1-k)*Math.min(1,k*6); }
  });
  return pts;
}

// 直直往上噴、再落回原地的水柱（美術館那排）
export function waterColumn(x,y,z,h,{size=.05,n=30,speed=.7,spraySpeed=1.6}={}){
  const c=new THREE.QuadraticBezierCurve3(new THREE.Vector3(x,y,z),new THREE.Vector3(x,y+h*2,z),new THREE.Vector3(x+.001,y,z+.001));
  return waterJets([c],{size,per:n,speed,spraySpeed,spray:3,core:false});
}
