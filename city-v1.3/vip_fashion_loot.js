/* Winston City — independent shopping loot prototypes. Three.js r159-compatible. */
import * as T from 'three';
const M=new Map(), V=T.Vector3;
function mat(c,r=.8){let k=c+':'+r;if(!M.has(k)) M.set(k,new T.MeshStandardMaterial({color:c,roughness:r,side:T.DoubleSide}));return M.get(k)}
function mesh(g,geo,c,p=[0,0,0],r=.8){const m=new T.Mesh(geo,mat(c,r));m.position.set(...p);g.add(m);return m}
function ball(g,c,p,s){const m=mesh(g,new T.SphereGeometry(1,16,12),c,p);m.scale.set(...s);return m}
function line(g,c,pts,r=.023){const curve=new T.CatmullRomCurve3(pts.map(p=>new V(...p)));return mesh(g,new T.TubeGeometry(curve,Math.max(8,pts.length*4),r,7,false),c)}
function ring(g,c,p,rx,rz,r=.04){let pts=[];for(let i=0;i<=32;i++){let a=i*Math.PI/16;pts.push([p[0]+rx*Math.cos(a),p[1],p[2]+rz*Math.sin(a)])}return line(g,c,pts,r)}
function loft(g,c,rows,axis='y',n=36){let p=[],ind=[];for(let j=0;j<rows.length;j++){const [a,x,b,rx,rb]=rows[j];for(let i=0;i<n;i++){let t=i*2*Math.PI/n;let xx=x+rx*Math.cos(t), bb=b+rb*Math.sin(t);p.push(...(axis==='y'?[xx,a,bb]:[xx,bb,a]));if(j){let k=j*n+i,l=j*n+(i+1)%n;ind.push(k-n,l-n,k,k,l-n,l)}}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ind);geo.computeVertexNormals();return mesh(g,geo,c)}
function patch(g,c,pts,p,rot=0,depth=.022){const s=new T.Shape();pts.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));s.closePath();let o=mesh(g,new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.012,bevelThickness:.009,bevelSegments:2,steps:1}),c,p);o.rotation.y=rot;return o}
function star(g,c,p,r,rot=0,n=5){let pts=[];for(let i=0;i<n*2;i++){let a=Math.PI/2+i*Math.PI/n,k=i%2?r*.45:r;pts.push([k*Math.cos(a),k*Math.sin(a)])}return patch(g,c,pts,p,rot)}
function heart(g,c,p,r,rot=0){let pts=[];for(let i=0;i<40;i++){let t=i*Math.PI/20;pts.push([r*Math.pow(Math.sin(t),3),r*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16])}return patch(g,c,pts,p,rot)}
function daisy(g,p,r,rot=0){let h=new T.Group();h.position.set(...p);h.rotation.y=rot;g.add(h);for(let i=0;i<8;i++){let a=i*Math.PI/4;let b=ball(h,'#fff8e9',[r*.57*Math.cos(a),r*.57*Math.sin(a),0],[r*.54,r*.25,.031]);b.rotation.z=a}ball(h,'#edc55c',[0,0,.026],[r*.33,r*.33,.035]);return h}
function bow(g,p,c,r,rot=0){let h=new T.Group();g.add(h);h.position.set(...p);h.rotation.y=rot;for(let s of [-1,1]){let b=ball(h,c,[s*r*.48,.02,0],[r*.55,r*.33,r*.16]);b.rotation.z=s*.35;patch(h,c,[[0,0],[s*r*.1,-r*.7],[s*r*.58,-r*.83],[s*r*.4,-r*.1]],[0,0,-.01])}ball(h,c,[0,0,.03],[r*.22,r*.26,r*.22]);return h}
function snow(g,p,r,rot=0){let h=new T.Group();g.add(h);h.position.set(...p);h.rotation.y=rot;for(let i=0;i<6;i++){let a=i*Math.PI/3;let x=Math.cos(a),y=Math.sin(a);line(h,'#fffcf5',[[0,0,0],[r*x,r*y,0]],.018);for(let s of [-1,1])line(h,'#fffcf5',[[r*.68*x,r*.68*y,0],[r*.68*x-r*.25*x+s*r*.2*y,r*.68*y-r*.25*y-s*r*.2*x,0]],.014)}}
const ivory='#fff4da',white='#fffcf2',brown='#613720',gold='#f9b932',pink='#ff91ad',pi=Math.PI;
function group(g,x=0,y=0,z=0){let o=new T.Group();g.add(o);o.position.set(x,y,z);return o}
function panel(g,c,x,y,z,w,h,r=.045,d=.035){let a=w/2,b=h/2;r=Math.min(a,b,r);let q=new T.Shape();q.moveTo(-a+r,-b);q.lineTo(a-r,-b);q.quadraticCurveTo(a,-b,a,-b+r);q.lineTo(a,b-r);q.quadraticCurveTo(a,b,a-r,b);q.lineTo(-a+r,b);q.quadraticCurveTo(-a,b,-a,b-r);q.lineTo(-a,-b+r);q.quadraticCurveTo(-a,-b,-a+r,-b);return mesh(g,new T.ExtrudeGeometry(q,{depth:d,bevelThickness:.012,bevelSize:.012,bevelSegments:3,curveSegments:5}),c,[x,y,z])}
const pow=(a,k)=>Math.sign(a)*Math.abs(a)**k;
function shell(g,c,rows,k=.72,warp=null){
 let p=[],ix=[],N=56;
 rows.forEach(([y,w,f,b,x=0],j)=>{for(let i=0;i<N;i++){let a=i*2*pi/N,u=pow(Math.sin(a),k),v=pow(Math.cos(a),k),z=(f+b+(f-b)*v)/2;
 p.push(x+w*u,y+(warp?warp(u,v,z,j):0),z);let l=j*N+i,m=j*N+(i+1)%N;if(j)ix.push(l-N,m-N,l,l,m-N,m)}})
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();return mesh(g,geo,c)}
function section(rows,y){let j=1;while(j<rows.length-1&&rows[j][0]<y)j++;let a=rows[j-1],b=rows[j];return a.map((v,k)=>v+(b[k]-v)*(y-a[0])/(b[0]-a[0]))}
function shoeOne(i){
 let g=new T.Group(),[c,edge,base,lining,H]=[
 ['#d58832','#6b3823','#48261e','#86421f',1.57],['#fff1d5','#378460','#c08146','#cda47c',1.09],['#285baf','#183d87','#fff6df','#1d3973',1.55],['#f66c9f','#9b63ce','#995ec5','#bb548a',1.2],['#b789ea','#8756bf','#683b91','#e8a162',.88],['#f3d4ab','#fff8e5','#ae6838','#c29166',1.65]][i];
 let mary=i===4,boot=i===5,sole=mary?.19:i===3?.38:.295;
 const lift=(u,v,z)=>.095*Math.max(0,(z-.52)/.56)**2+.033*Math.max(0,-z-.63)*2;
 function rubber(color,y,t,w){let row=(h,a)=>[h,w*a,1.09*a,-1.01*a];shell(g,color,[row(y,.001),row(y,.91),row(y+.018,.974),row(y+t*.32,1),row(y+t*.77,1),row(y+t*.94,.989),row(y+t,.96),row(y+t,.002)],.71,lift)}
 rubber(base,.022,sole*.49,.544);rubber(i===0?'#94532a':mary?'#9560c5':ivory,sole*.43,sole*.61,.54);
 if(i===2)rubber('#dc4251',.124,.043,.551);
 if(i===0||i===3)for(let j=-4;j<=4;j++) {let z=j*.214;let m=panel(g,base,0,.043+lift(0,0,z),z-.068,.99-.32*(j/4)**4,.079,.036,.125);m.rotation.x=-.13*z}
 if(mary)rubber('#693988',-.045,.094,.515);
 let a=sole,rows=[[a-.025,.505,1.03,-.974],[a+.105,.514,1.04,-.979],[a+.215,.51,1.009,-.978],[a+.304,.495,.951,-.963],[a+.37,.477,.845,-.956],[a+.415,.463,.685,-.946]];
 let l=a+.415;
 if(mary)rows.push([.66,.452,.47,-.933],[.73,.445,.31,-.925],[.81,.432,.22,-.922],[H,.412,.187,-.908]);
 else for(let [t,f] of [[.08,.53],[.24,.386],[.49,.265],[.78,.171],[1,.112]])rows.push([l+(H-l)*t,.463-.035*t,f,-.946+.023*t]);
 if(mary){
 const dip=v=>.40-.30*Math.max(0,-v)**1.95-.092*Math.max(0,v)**3;
 const shape=[[.165,.505,1.03,-.974],[.29,.514,1.041,-.978],[.415,.505,1.006,-.969],[.501,.485,.936,-.957],[.565,.458,.837,-.944],[.602,.434,.718,-.937],[.619,.408,.581,-.922],[.63,.393,.496,-.91]];
 const raise=v=>.28-dip(v);
 shell(g,c,shape,.84,(u,v,z,j)=>raise(v)*[0,.13,.38,.59,.77,.92,.98,1][j]);
 const rim=(y,r)=>[y,.393+r,.496+r,-.91-r];
 shell(g,'#e3befd',[rim(.598,-.001),rim(.612,.022),rim(.64,.021),rim(.657,.006),rim(.661,-.021),rim(.643,-.043),rim(.602,-.042)],.84,(u,v)=>raise(v));
 shell(g,'#c98365',[rim(.61,-.04),rim(.491,-.048),rim(.341,-.058),rim(.284,-.068)],.84,(u,v,z,j)=>raise(v)*[1,.66,.22,0][j]);
 shell(g,'#f4bd88',[rim(.284,-.068),rim(.277,-.087),[.274,.001,-.206,-.208]],.84);
 }else shell(g,c,rows,.77);
 const front=(y,x=0)=>{let [,w,f,b]=section(rows,y);return (f+b+(f-b)*Math.max(0,1-(Math.abs(x)/w)**(2/.77))**(.77/2))/2};
 let [,w,f,b]=rows.at(-1),z=(f+b)/2,d=(f-b)/2;
 let lip=boot?.15:mary?.041:.085, rim=(y,r)=>[y,w+r,z+d+r,z-d-r];
 if(!mary)shell(g,boot?white:i===1?'#efdab8':mary?'#e3befd':edge,[rim(H-lip*1.4,-.02),rim(H-lip,.04),rim(H-.02,.055),rim(H+.04,.04),rim(H+.065,-.012),rim(H+.056,-.072),rim(H+.018,-.108),rim(H-.05,-.118)],.84);
 if(!mary)shell(g,lining,[rim(H-.04,-.115),rim(H-.22,-.14),rim(H-.245,-.19),[H-.25,.001,z+.001,z-.001]],.84);
 if(boot){for(let j=0;j<26;j++){let a=j*pi/13;ball(g,white,[(w-.02)*pow(Math.sin(a),.84),H-.054,z+(d-.02)*pow(Math.cos(a),.84)],[.121,.149+.009*Math.sin(5*a),.132])}
 bow(g,[.46,1.095,-.37],'#f27b91',.316,pi/2);snow(g,[0,1.073,front(1.073)+.022],.201);g.children.at(-1).rotation.x=-.39;for(let s of [-1,1])line(g,'#e5b789',[[s*.38,.65,.53],[s*.32,.84,.27],[s*.30,1.1,.11],[s*.32,1.42,.02]],.018)}
 if(i===0||i===2||i===3){
 let toe=i===0?'#92512c':i===2?white:'#ffacc9';
 leather(toe,0,1.135,(t,u)=>a+.41-.34*Math.abs(u)**4+.016*t);
 }
 function leather(color,angle,span,height){
 let vertices=[],faces=[];
 for(let k=0;k<=14;k++)for(let j=0;j<=36;j++){
 let u=j/18-1,theta=angle+u*span,y=a+.009+(height(k/14,u)-a-.009)*k/14;
 let [,w,f,b]=section(rows,y),x=(w+.009)*pow(Math.sin(theta),.77),z=(f+b)/2+((f-b)/2+.011)*pow(Math.cos(theta),.77);
 vertices.push(x,y,z);let n=k*37+j;if(j&&k)faces.push(n-38,n-37,n,n-38,n,n-1)}
 let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setIndex(faces);geom.computeVertexNormals();mesh(g,geom,color)
 }
 if(!mary)leather([ '#ab5826','#43926a','#214d97','#a066cb','#9e69cb','#dfb887'][i],pi,1.15,(t,u)=>a+(H-a)*(.66-.38*u*u));
 function conform(obj,offset=0){
 obj.updateMatrix();let inv=obj.matrix.clone().invert(),pos=obj.geometry.attributes.position;
 for(let j=0;j<pos.count;j++){let p=new V().fromBufferAttribute(pos,j).applyMatrix4(obj.matrix);let [,w,f,b]=section(rows,p.y);let xx=w*Math.max(0,1-Math.abs((2*p.z-f-b)/(f-b))**(2/.77))**(.77/2);p.x+=xx-obj.position.x+.012+offset;p.applyMatrix4(inv);pos.setXYZ(j,p.x,p.y,p.z)}
 obj.geometry.computeVertexNormals()}
 if(mary){line(g,c,[[-.44,.431,-.144],[-.39,.624,-.144],[0,.805,-.144],[.39,.624,-.144],[.44,.431,-.144]],.061);
 let h=group(g,.452,.526,-.15);h.rotation.y=pi/2;panel(h,gold,0,0,0,.24,.185);panel(h,edge,0,0,.04,.157,.108);bow(g,[0,.636,.627],'#ffaaca',.305).rotation.x=-.61;daisy(g,[0,.561,.847],.128).rotation.x=-.76}
 if(i<4){
 let low=l+.047,high=H-.105,lace=i===0?'#ffc143':white;
 for(let s of [-1,1]){let a=[];for(let j=0;j<=10;j++){let y=low+(high-low)*j/10,x=s*(.308-.049*j/10);a.push([x,y,front(y,x)+.008])}line(g,i===0?'#b36121':i===1?'#edd6b5':edge,a,.051)}
 let N=i===0?5:i===2?4:3;
 for(let j=0;j<N;j++){let y=low+(high-low)*(i===2?.53:1)*j/(N-1),x=.306-.045*j/N;
 for(let s of [-1,1])ball(g,i===0?brown:edge,[s*x,y,front(y,x)+.045],[.052,.05,.044]);
 for(let s of [-1,1]){let pts=[];for(let k=-4;k<=4;k++){let u=x*k/4,v=y+s*k*(i===0?.017:.011);pts.push([u,v,front(v,u)+.072+s*.012])}line(g,lace,pts,.034)}}
 if(i===2)for(let y of [1.228,1.435]){let a=[];for(let j=-6;j<=6;j++){let x=.062*j;a.push([x,y,front(y,x)+.086])}line(g,white,a,.087)}
 }
 if(i===0)conform(patch(g,ivory,[[-.29,-.106],[-.08,.155],[.006,.041],[.118,.178],[.308,-.106],[.18,-.106],[.115,.021],[.014,-.103],[-.083,.014],[-.174,-.106]],[.456,.665,-.252],pi/2));
 if(i===1)for(let j=0;j<2;j++)line(g,edge,[[.50,.338,.31-j*.285],[.493,.54,.20-j*.285],[.451,.768,.016-j*.285],[.43,.864,-.067-j*.285]],.074);
 if(i===2)star(g,gold,[.443,.819,-.365],.261,pi/2);
 if(i===3){conform(heart(g,white,[.463,.757,-.239],.231,pi/2));conform(heart(g,'#ff80b1',[.49,.757,-.239],.162,pi/2),.036)}
 return g}
function shoe(i){let g=new T.Group();for(let s of [-1,1]){let o=shoeOne(i);o.position.set(s*.603,0,s*.07);o.scale.x=s;o.rotation.y=.042*s;g.add(o)}return g}
function clothModel(i){
 let g=new T.Group(),[c,t,shade]=[['#245aa9','#fff1da','#143b78'],['#ffae31','#915024','#c16b19'],['#fff1d1','#47743c','#deba89'],['#e6adb9','#fff4dc','#b87a8b'],['#b796e4','#fffae9','#9563bc'],['#ffebc6','#d78f9f','#e4bd88']][i];
 let coat=i===3||i===4,H=1.64,B=coat?.897:i===1?.784:.742;
 let body=[[.03,B-.056,.30,-.3],[.056,B-.009,.34,-.34],[.119,B,.36,-.36],[.24,B-.008,.37,-.37],[.63,coat?.771:.715,.382,-.382],[1.07,.677,.37,-.37],[1.294,.69,.349,-.349],[1.42,.661,.326,-.326],[1.526,.55,.297,-.297],[1.595,.414,.263,-.263],[H,.316,.217,-.217]];
 shell(g,c,body,.67);shell(g,shade,[[.029,B-.055,.3,-.3],[.056,B-.09,.26,-.26],[.099,.001,.001,-.001]]);
 let face=(x,y)=>{let [,w,d]=section(body,y);return d*Math.max(0,1-(Math.abs(x)/w)**3)**.334};
 function neckline(color,w,d,y,h){let row=(y,a)=>[y,w*a,d*a,-d*a];shell(g,color,[row(y-h,.88),row(y-h*.65,1),row(y,1.018),row(y+.052,.966),row(y+.065,.82),row(y+.022,.73),row(y-.068,.721)],.86);shell(g,shade,[row(y-.067,.722),row(y-.194,.69),row(y-.219,.01)],.86)}
 neckline(i===2?t:i===5?t:i===0?c:shade,.37,.254,H,.132);
 function band(color,y,h,w,d){shell(g,color,[[y,w-.034,d-.02,-d+.02],[y+.024,w,d,-d],[y+h-.018,w,d,-d],[y+h,w-.027,d-.015,-d+.015]],.67)}
 if(i===2||i===5)for(let j=-13;j<=13;j++){let x=j*.052,z=.377*Math.pow(1-Math.abs(x/(B+.01))**3,1/3);line(g,i===2?"#5e894b":"#edc995",[[x,.026,z],[x,.151,z]],.009)}
 if(!coat){band(i===2?t:c,0,.175,B+.009,.375);if(!i)band(white,.061,.052,B+.021,.386)}
 if(i===4)for(let j=0;j<38;j++){let a=j*pi/19;ball(g,t,[.846*pow(Math.sin(a),.67),.045,.316*pow(Math.cos(a),.67)],[.081,.059,.054])}
 if(coat)band(i===4?t:shade,.026,.068,B+.002,.35);
 for(let s of [-1,1]){
 let arm=group(g,s*.58,1.353,0);arm.rotation.z=s*(coat?.54:.447);let L=coat?1.01:1.225;
 let r=(y,w)=>[y,w,w*.99,-w*.99];
 shell(arm,i===0?t:c,[r(-L+.08,.19),r(-L+.129,.248),r(-L+.22,.269),r(-.58,.253),r(-.239,.242),r(-.04,.234),r(.06,.211),r(.13,.163),r(.17,.084),r(.18,.001)],.86);
 function cuff(color,y,h,w){shell(arm,color,[r(y,.001),r(y,w-.032),r(y+.025,w),r(y+h-.024,w+.004),r(y+h,w-.016),r(y+h,.01)],.87)}
 cuff(i===0?c:i===5?'#ffe0af':t,-L,.184,.253);
 if(i===0)cuff(white,-L+.062,.055,.261);
 if(i===2)for(let y of [-.73,-.492])cuff(t,y,.115,.266);
 if(i===5)for(let j=-1;j<2;j++){let o=ball(arm,'#de9fac',[j*.094,-.71+(j?0:.104),.25],[.052,.102,.024]);o.rotation.z=-j*.67}
 if(coat)for(let j=0;j<16;j++){let a=j*pi/8;ball(arm,t,[.218*Math.cos(a),-L+.025,.218*Math.sin(a)],[.053,.061,.053])}
 if(i===0||i===2||i===5)for(let j=-5;j<=5;j++){let x=j*.038;line(arm,i===0?'#326bc2':i===2?'#588049':'#f7ce97',[[x,-L+.025,.252*Math.sqrt(1-(x/.26)**2)],[x,-L+.146,.253*Math.sqrt(1-(x/.26)**2)]],.008)}
 }
 if(i===0){
 patch(g,t,[[-.193,.02],[.193,.02],[.071,1.39],[.193,1.519],[-.193,1.519],[-.071,1.39]],[0,0,.382]);
 for(let s of [-1,1]){line(g,shade,[[s*.205,.04,.392],[s*.146,.75,.403],[s*.09,1.36,.382],[s*.263,1.54,.264],[s*.299,1.64,.156]],.031);
 line(g,white,[[s*.125,1.389,.385],[s*.296,1.55,.287],[s*.334,1.65,.136]],.028);
 panel(g,white,s*.467,.518,.342,.072,.318).rotation.z=s*.64}
 line(g,white,[[.225,1.23,.392],[.301,.977,.396],[.398,1.191,.397],[.482,.977,.379],[.553,1.23,.349]],.043)
 }
 if(i===1||i===3){
 let y=1.528,C=i===1?c:t;
 shell(g,C,[[1.29,.417,.055,-.378],[1.46,.59,.106,-.481],[1.712,.602,.168,-.474],[1.858,.509,.161,-.418],[1.934,.30,.047,-.349],[1.956,.01,-.135,-.155]],.82);
 ball(g,i===1?'#66351e':'#b26a81',[0,1.673,.169],[.486,.226,.112]);
 for(let s of [-1,1]){let pts=[[s*.043,1.363,.409],[s*.161,1.49,.38],[s*.461,1.638,.268],[s*.481,1.787,.148],[s*.323,1.89,.079],[0,1.922,.06]];line(g,C,pts,i===1?.1:.137);
 if(i===3){let path=new T.CatmullRomCurve3(pts.map(a=>new V(...a)));for(let j=0;j<9;j++){let p=path.getPoint(j/9);ball(g,C,p.toArray(),[.158,.148,.155])}}
 }}
 if(i===1){
 line(g,t,[[0,.037,.394],[0,.78,.408],[0,1.429,.404]],.043);panel(g,brown,0,1.257,.441,.052,.129);
 for(let s of [-1,1]){line(g,'#60351d',[[s*.659,.59,.277],[s*.611,1.19,.29],[s*.515,1.46,.187],[s*.484,1.54,-.132],[s*.45,1.32,-.344],[s*.432,.44,-.401]],.092);
 panel(g,'#cb8a48',s*.607,1.127,.364,.159,.18);panel(g,brown,s*.607,1.127,.406,.097,.089);
 panel(g,t,s*.386,.49,.345,.365,.462,.062);panel(g,'#a5632b',s*.386,.651,.399,.38,.13);ball(g,brown,[s*.386,.639,.466],[.035,.035,.017])}
 patch(g,white,[[-.17,-.064],[-.05,.083],[.005,.015],[.081,.139],[.181,-.064],[.077,.012],[.015,-.067],[-.048,-.007]],[.316,1.08,.379])
 }
 if(i===2){for(let j=-1;j<=1;j++){let x=j*.406;let o=group(g,x,.878,face(x,.878)+.011);o.rotation.y=j*.20;patch(o,t,[[0,.245],[-.13,.058],[-.073,.058],[-.17,-.114],[-.046,-.114],[-.046,-.201],[.046,-.201],[.046,-.114],[.17,-.114],[.073,.058],[.13,.058]],[0,0,0])}}
 if(coat||i===5){
 panel(g,i===3?'#ecc8c2':i===4?'#d1b3f2':'#ffe3b6',0,.718,.386,i===5?.189:.115,1.33);
 for(let s of [-1,1]){
 if(i===4){let o=ball(g,t,[s*.211,1.51,.268],[.239,.141,.142]);o.rotation.z=s*.325;for(let j=0;j<5;j++)ball(g,t,[s*(.09+.082*j),1.399+.014*j*j,.343-.032*j],[.086,.081,.066]);daisy(g,[s*.471,.376,.365],.178)}
 if(coat){let x=i===3?.411:.199;line(g,t,[[s*x,1.438,.459],[s*(x+.026),1.243,.467],[s*(x+.043),1.06,.481]],.017);ball(g,i===3?'#efd6ce':t,[s*(x+.043),1.052,.492],[.105,.11,.104])}
 if(i===3){let o=panel(g,t,s*.484,.396,.333,.391,.342,.103);o.rotation.y=s*.19;heart(g,'#d48396',[s*.484,.401,.397],.139,s*.19)}
 }
 if(i===3)for(let y of [.723,1.119]){for(let s of [-1,1])ball(g,'#98563a',[s*.208,y,.436],[.094,.085,.062]);panel(g,ivory,0,y,.502,.398,.079,.038)}
 if(i===5){
 for(let y of [.348,.691,1.033])ball(g,'#b56c34',[0,y,.458],[.071,.071,.037]);
 for(let s of [-1,1])for(let j=0;j<2;j++)for(let u of [-1,1]){let pts=[];for(let k=0;k<=36;k++){let x=s*(.294+j*.229)+u*.067*Math.sin(k*pi/9),y=.187+k*.032;pts.push([x,y,face(x,y)+.009+u*.012*Math.cos(k*pi/9)])}line(g,'#f5d6a2',pts,.023)}
 let fall=group(g,.32,1.432,.422);fall.rotation.z=.123;panel(fall,t,0,-.394,0,.432,.795,.045);
 for(let j=0;j<6;j++)line(fall,t,[[-.174+j*.07,-.78,0],[-.174+j*.07,-.923,.028]],.027);
 for(let j=0;j<4;j++)panel(fall,'#e8bbc3',0,-.117-j*.194,.047,.409,.023,.009,.006);
 for(let x of [-.122,.116])panel(fall,'#e6b8c0',x,-.4,.066,.021,.746,.008,.005);
 neckline(t,.636,.478,1.69,.344);
 for(let y of [1.447,1.603])band('#e9bbc5',y,.047,.65,.49);
 for(let j=-3;j<=3;j++){let x=j*.168;line(g,'#f2cdd3',[[x,1.424,.484*Math.sqrt(1-(x/.652)**2)],[x,1.684,.48*Math.sqrt(1-(x/.652)**2)]],.018)}
 daisy(g,[.405,1.514,.472],.201)
 }}
 return g}
const items=[['M-S01','市長','鞋款','金棕登山靴'],['M-S02','市長','鞋款','奶油綠條紋球鞋'],['M-S03','市長','鞋款','藍白星星高筒鞋'],['A-S01','Avery','鞋款','粉紫愛心球鞋'],['A-S02','Avery','鞋款','淡紫蝴蝶結瑪莉珍'],['A-S03','Avery','鞋款','奶油雪花短靴'],['M-C01','市長','服飾','藍白 W 棒球外套'],['M-C02','市長','服飾','金棕探險連帽外套'],['M-C03','市長','服飾','森林松樹毛衣'],['A-C01','Avery','服飾','粉紅牛角扣大衣'],['A-C02','Avery','服飾','淡紫花朵毛呢大衣'],['A-C03','Avery','服飾','奶油針織外套與粉格圍巾']].map(([id,owner,type,name])=>({id,owner,type,name}));
function makeLoot(id,scale=1){let n=items.findIndex(v=>v.id===id);if(n<0)throw Error('Unknown loot '+id);let g=n<6?shoe(n):clothModel(n-6);g.name=id;let b=new T.Box3().setFromObject(g),sz=b.getSize(new V()),center=b.getCenter(new V());g.position.sub(center);let root=new T.Group();root.add(g);root.scale.setScalar(scale/Math.max(sz.x,sz.y,sz.z));root.name=id;root.userData={...items[n],kind:'shopping-loot'};return root}

export function fashionItem(name){
 const g=new T.Group(), shoe=name[2]==='S', model=makeLoot(name,shoe?.121:.153);
 model.rotation.set(shoe?.31:0,shoe?-.48:0,0);
 g.add(model);g.userData.item=name;
 const box=new T.Box3().setFromObject(g);
 return {g,name,up:-box.min.y+.003};
}
