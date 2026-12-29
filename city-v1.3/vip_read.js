import * as T from 'three';
const {PI,sin,cos}=Math;
const ease=(a,b,t)=>{const u=T.MathUtils.clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};

function build(S,three){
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
 const stage=group(S),items=[0,1,2].map(()=>group(stage)),[a,b,c]=items;
 let jaw,head,tail;
 if(!three){
  for(const [i,p] of items.entries()){
   const r=[.094,.075,.073][i];
   ball(p,[0xe7aa74,0x62e0e6,0xebbb67][i],0,0,0,r);
   for(let j=-3;j<=3;j++){
    const y=j*.022;
    mesh(p,new T.CylinderGeometry(Math.sqrt(r*r-(y+.005)**2)+.0006,Math.sqrt(r*r-(y-.005)**2)+.0006,.01,48),[j%2?0xffdfa8:0xb96c46,0x94eef0,0xffdf91][i],0,y,0);
   }
   if(i===0)ball(p,0xb2412b,0,-.023,.089,.025,.012,.005);
   else for(let j=0;j<(i===1?1:3);j++){
    const ring=mesh(p,new T.RingGeometry((i===1?.115:.095)+j*.018,(i===1?.115:.095)+j*.018+(i===1?.007:.015),64),i===1?0x287e9e:[0xffdf91,0xda9753,0xffedbe][j],0,0,0);
    ring.rotation.x=PI/2;ring.material.side=T.DoubleSide;
   }
   p.rotation.order="YXZ";p.rotation.z=[.11,1.19,-.36][i];p.rotation.x=.27;
  }
 }else{
  box(a,cream,0,-.032,0,.16,.10,.08);
  for(const x of [-.078,0,.078]){
   const h=x?.117:.17;
   box(a,0xffcd91,x,h/2-.08,0,.055,h,.064);
   mesh(a,new T.ConeGeometry(.047,.073,8),x?pink:blue,x,h-.044,0);
   box(a,blue,x,h-.11,.033,.015,.026,.003);
  }
  ball(a,0x845046,0,-.063,.042,.021,.034,.004);
  const green=0x5bc799;
  ball(b,green,0,-.025,0,.062,.071,.051);
  ball(b,cream,.012,-.032,.032,.041,.054,.022);
  head=group(b,.027,.053,.014);tail=group(b,-.037,-.042,0);
  ball(tail,green,-.044,.01,0,.065,.018,.019).rotation.z=-.38;
  ball(head,green,0,0,0,.068,.055,.058);
  jaw=group(head,0,-.022,.039);
  ball(jaw,green,.021,-.015,.018,.045,.013,.036);
  ball(jaw,pink,.021,-.008,.018,.04,.008,.032);
  for(const s of [-1,1]){
   ball(head,0x303342,.013+s*.028,.011,.052,.007,.011,.007);
   ball(b,green,s*.036,-.084,.022,.028,.018,.038);
   ball(b,green,s*.052,-.012,.034,.016,.016,.026);
   ball(head,0xff9a81,s*.044,-.009,.047,.012,.005,.004);
   ball(c,0xf0faff,s*.1,-.053,0,.048,.029,.035);
  }
  for(let j=0;j<3;j++)mesh(head,new T.ConeGeometry(.015,.026,6),gold,-.044+j*.028,.056,0);
  [0xff6064,0xff9e46,gold,0x65ca95,0x55bffe,0x9265d8].forEach((col,i)=>mesh(c,new T.TorusGeometry(.121-i*.013,.007,8,40,PI),col,0,-.05,0));
 }
 const stars=Array.from({length:14},()=>mesh(stage,new T.OctahedronGeometry(.008),gold,0,0,0));
 return {book,stage,items,stars,head,tail,jaw,page,cover};
}
export function reading(lv,closeCam){
 const pop=lv===3,first=pop?'a':'m',second=pop?'m':'a',pass=pop?30:27,end=pop?46:39;
 const move={},hands={},face={},look={},lean={},fx={},nod={};
 const focus=()=>globalThis.__xshow().show.props.stage.position.clone();
 const turns=pop?[16,33]:[15,21,29];
 for(const k of ['m','a']){
  const s=k==='m'?-1:1, x=s*.19, takes=k===first;
  const rack=pop?[takes?.19:-.21,-.427,PI-.2]:[takes?-.29:.19,takes?-.985:-.91,-2.15];
  const home=[x,0,-s*.53],come=[x,.15,s*PI];
  move[k]=[come,[.25,3,...rack],[takes?6:5.6,8,...home],[pass-1,pass,x*.78,0,-s*1.03],[pass+1,pass+2,...home],[end+1,end+3,...(takes?[...rack]:pop?[-.21,-.427,PI-.2]:[-.46,-.81,-2.2])],[end+4.4,end+7.8,...come.slice(0,2),0]];
  const path=(t0,t1,curve,yaw)=>({t0,t1,curve,steady:true,yaw});
  const via=pop?[]:[[takes?.27:.61,-.49]];
  move[k][1]=path(.25,3.85,[come,...via,rack],rack[2]);
  move[k][2]=path(takes?5.9:5.6,8.65,[rack,...via,home],home[2]);
  const dock=pop?rack:takes?[-.21,-.085,-2.95]:[-.29,-.985,-2.15];
  const back=pop||takes?[]:[[.27,-.49]];
  move[k][5]=path(end+1,end+3.55,[home,...back,dock],dock[2]);
  move[k][6]=path(end+4.45,end+7.75,[dock,...back,come],0);
  const inner=k==='m'?0:1;
  hands[k]=[0,1].map(i=>{
   const d=i?-1:1,hold=[d*.105,.35,.181],share=i===inner?[d*.15,.36,.152]:[d*.04,.36,.18];
   const a=takes?[[4,5,[d*.065,pop?.46:.394,.192]],[5.2,6,hold]]:[[8,8.6,[d*.235,.42,.092]],[9.25,10,null]];
   for(const t of turns.filter(t=>takes?t<pass:t>pass))if(i===0)a.push([t-.45,t,[.116,.398,.189]],[t,t+.55,[.012,.416,.185]],[t+.55,t+1,hold]);
   a.push([pass-1,pass,share],[pass+1,pass+2,takes?null:hold]);
   if(!takes)a.push([end+2.8,end+3.6,[d*.071,pop?.46:.416,.187]],[end+4,end+4.5,null]);
   return a;
  });
  look[k]=[[0,null],[7.8,'mate'],[10,focus],[pass-1,'mate'],[pass+1,focus],[end-3,'mate'],[end+1,null],[end+7.8,'mate']];
  face[k]=[[0,'normal'],[7.9,takes?'smile':'singOpen'],[10,'normal'],[pop?11:16,'smile'],...(pop?[[23,'singOpen'],[25,'laugh'],[28,'smile']]:[[22,'smile'],[30,'singOpen']]),[end-4,'laugh'],[end,'smile']];
  fx[k]=[...(!takes?[[8,'exclaim',[]]]:[]),...(pop?[[11,'star'],[23,'startle',[]],[26,'laugh'],[36,'star']]:[[16,'star'],[22,'star'],[30,'exclaim',[]],[35,'laugh']])];
  lean[k]=[[3,4,5,6,.07],...(pop?[[23,23.4,24,25,-.115]]:[])];
  nod[k]=[[end+7.8,end+8.1,end+8.2,end+8.6,.13]];
 }
 return {seconds:end+9,slow:pop?[[0,3.85,.95],[5.5,8.65,.68],[end+.95,end+1.6,.69],[end+4.4,end+5.1,.7]]:[[0,3.85,.47],[5.6,8.65,.39],[end+1,end+3.55,.42],[end+4.45,end+7.75,.49]],move,hands,face,look,lean,nod,fx,afterShare:true,jupBack:end+6,
 build:S=>build(S,pop),
 end(H){const c=globalThis.__actClose;if(c)c.k=c.front=c.cine=0;H.S.traverse(o=>o.material?.dispose())},
 props(t,H,K,P){
  const E=(a,b)=>ease(a,b,t),pulse=(a,b,c,d)=>E(a,b)-E(c,d);
  const {book,page,cover,stage,items,stars}=P;
  const u=E(pass,pass+1),open=pulse(10,11,end,end+1);
  book.position.copy(H.palms(first)).lerp(H.palms(second),u);
  book.position.y+=.018;book.position.z+=.016*pulse(7,8,end,end+1);
  book.scale.setScalar(.0001+(.63+.19*pulse(8,8.65,9.3,10)+.18*open)*pulse(4.93,5.32,end+3.65,end+4));
  book.rotation.set(.27+.99*(1-open),0,0);
  cover.rotation.z=-PI*(1-open);cover.position.y=.024*(1-open);
  book.position.x-=.028*(1-open);
  const start=turns.find(a=>t>=a&&t<a+1);
  page.visible=start!==undefined;page.position.y=.009;if(page.visible)page.rotation.z=PI*E(start,start+1);
  stage.position.copy(book.position);stage.position.x*=.035;stage.position.y+=(pop?.181:.158)+.009*sin(t*3);stage.position.z+=.067;
  const windows=pop?[[10.8,12,15.2,16],[17,18,32,33],[34,35.6,42,44]]:[[16,17,20,21],[22,23,26,27],[30,31,38,39]];
  let power=0;
  items.forEach((p,i)=>{const w=pulse(...windows[i]);power+=w;p.visible=w>0;p.scale.setScalar(.001+w*(pop?.88:.79));p.position.y=-.206*(1-w);p.rotation.y=i===0&&!pop?1.05*sin((t-18)*.8):.21*sin(t*2);if(pop&&i===2)p.scale.x*=Math.max(.001,w)});
  if(pop){P.head.rotation.y=.35*sin(4*t);P.tail.rotation.z=.39*sin(5*t);P.jaw.rotation.x=.82*pulse(23,23.4,24.3,25)}
  stars.forEach((m,i)=>{const a=i*2.4+t*.55;m.position.set(.146*cos(a),.115*sin(a),.03*sin(i));m.scale.set(.64,1.45,.64).multiplyScalar(power*(.6+.4*sin(i+t*5)))});
  closeCam(t,H,P,{ZA:[0,0.1,0,0.1],ZM:[0,.1,0,.1],ZB:[7.4,9,end,end+1.5],W:.83,H:.8,ZOFF:.09});
 }};
}
