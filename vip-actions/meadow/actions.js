import {$,main,scene,cam,gl,ctl,sin,cos,PI,V,ease,group,oval,flower,A,M,box,cyl,ring} from './runtime.js'
const names=['市長唱歌','Avery 唱歌','畫八大行星','一起看書','長凳吃餅乾','草地野餐'],ids=['mayor','avery','paint','read','cookie','picnic'],dur=[14,14,26,16,14,23]
const props=names.map(()=>group(scene)),[solo,duet,art,library,snack,picnic]=props
const cream=0xffedbd,red=0xe9624a,blue=0x247e90,wood=0xad653b,gold=0xffc24a,ink=0x283959
const bar=(g,c,a,b,r)=>{let d=b.clone().sub(a),o=cyl(g,c,0,0,0,r,d.length());o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
const songs=[solo,duet].map((g,j)=>{
 const mic=group(g);cyl(mic,ink,0,0,0,.012,.069);cyl(mic,j?red:blue,0,.023,0,.013,.018)
 oval(mic,0x545067,0,.05,0,.025);cyl(mic,gold,0,.049,0,.026,.004)
 const notes=Array.from({length:5},(_,i)=>{let q=group(g),c=[gold,red,blue][i%3];oval(q,c,0,0,0,.016,.011,.007).rotation.z=.36;box(q,c,.012,.025,0,.006,.054,.005);box(q,c,.021,.048,0,.022,.009,.005).rotation.z=-.4;return q})
 return {mic,notes}
})
const stand=group(art,0,0,-.09),brush=group(art)
for(let d of [-1,1])bar(stand,wood,V(d*.14,0,0),V(d*.035,.56,0),.011)
bar(stand,wood,V(0,0,-.18),V(0,.49,0),.012)
box(stand,wood,0,.347,0,.38,.283,.026)
box(stand,ink,0,.347,.016,.354,.26,.009)
box(stand,0xe59e51,0,.208,.018,.4,.022,.05)
box(stand,gold,0,.482,.026,.066,.025,.012)
for(let i=0;i<25;i++)oval(stand,cream,.16*sin(32*i),.345+.115*cos(i*5),.021,.0019)
const planets=[0xb8a39a,0xeeb562,0x429bff,0xd7643b,0xd99362,0xe4be80,0x79dcd7,0x6169f8].map((c,i)=>{
 let r=[.014,.022,.024,.018,.035,.029,.025,.024][i],g=group(stand,(i%4-1.5)*.084,i<4?.403:.291,.023)
 oval(g,c,0,0,0,r,r,.003)
 if(i===2)for(let a of [-1,1])oval(g,0x80ce70,.009*a,.006*a,.003,.01,.007,.001)
 if(i===4){for(let a of [-1,0,1])oval(g,cream,0,a*.015,.0033,a?.03:.034,.004,.001);oval(g,red,.013,-.01,.004,.008,.004,.001)}
 if(i===5){let q=ring(g,cream,0,0,.005,.038,.003);q.scale.y=.34;q.rotation.z=.32}
 return g
})
cyl(brush,red,0,.064,0,.006,.178);cyl(brush,gold,0,.151,0,.007,.022);oval(brush,cream,0,.169,0,.007,.014,.007)
for(let bench of [library,snack]){
for(let i=0;i<4;i++)box(bench,0xb76b38,0,.093,-.069+.046*i,.77,.019,.041)
for(let i=0;i<3;i++)box(bench,0xd7954e,0,.15+.05*i,-.104,.77,.044,.02)
for(let d of [-1,1]){for(let z of [-.065,.065])box(bench,0x306155,d*.32,.046,z,.034,.092,.032);box(bench,0x306155,d*.32,.17,-.119,.025,.2,.025)}
}
const books=[0,1].map(i=>{
 let g=group(library),page=group(g,0,.006,0)
 for(let d of [-1,1]){
 let leaf=group(g);leaf.rotation.z=.19*d
 box(leaf,i?red:blue,d*.044,0,0,.089,.009,.114)
 box(leaf,cream,d*.044,.007,0,.081,.008,.105)
 oval(leaf,d===1?gold:0x8bcda9,d*.043,.012,.019,.019,.001,.019)
 for(let n=0;n<3;n++)box(leaf,wood,d*.044,.012,-.01-n*.012,.051,.001,.003)
 }
 box(page,0xfff6db,.043,.008,0,.081,.003,.105)
 return {g,page}
})
function biscuit(parent){
 const g=group(parent)
 for(let j=0;j<3;j++){let x=(j-1)*.016
 oval(g,0xeaa44d,x,0,0,.013,j===1?.031:.025,.009)
 for(let i of [-1,1])oval(g,0x753b2b,x,.012*i,.008,.004)}
 return g
}
const mat=group(picnic,0,0,.125)
box(mat,cream,0,.006,0,.86,.01,.5)
for(let i=-4;i<=4;i++)box(mat,0xffb28b,i*.093,.0115,0,.042,.002,.494)
for(let j=-2;j<=2;j++){box(mat,0xffccb0,0,.013,j*.094,.858,.002,.043)
 for(let i=-4;i<=4;i++)box(mat,0xed8266,i*.093,.0145,j*.094,.042,.001,.043)}
const basket=group(mat,-.313,.018,.103)
box(basket,0xc38038,0,.046,0,.169,.094,.119)
for(let i=0;i<5;i++)box(basket,0xe9ae5b,0,.012+.02*i,0,.173,.009,.123)
ring(basket,wood,0,.09,0,.074,.007)
for(let d of [-1,1]){oval(basket,d>0?red:0x9cc55f,.038*d,.101,0,.033);oval(basket,0x528660,.038*d,.135,0,.016,.007,.009)}
for(let i=0;i<2;i++){let g=group(mat,.239+i*.082,.017,.146-i*.035);box(g,i?blue:0xfda934,0,.052,0,.065,.104,.052);box(g,cream,0,.102,0,.066,.007,.054);oval(g,cream,0,.054,.027,.021,.02,.002);oval(g,i?0xff8771:gold,0,.054,.029,.013,.013,.002);cyl(g,0xffffff,.012,.122,0,.003,.043);bar(g,red,V(.012,.142,0),V(.034,.156,0),.003)}
cyl(mat,0xfff7e7,0,.022,.161,.114,.011)
for(let i=0;i<3;i++){let b=biscuit(mat);b.rotation.x=-PI/2;b.position.set(.056*(i-1),.038,.173)}
for(let i of [-1,1]){let q=group(mat,.047*i,.049,.109);for(let j=0;j<3;j++)box(q,[cream,0x83b154,cream][j],0,j*.012,0,.069,.012,.041)}
const cookies=[snack,picnic].map(g=>[biscuit(g),biscuit(g)])
for(let p of [M,A]){p.hips=p.r.legs.map(l=>l.position.clone());scene.add(p.obj);p.sh=oval(scene,0x92b76d,0,.002,0,.12,.002,.067);p.s=p===A?.448:.56}
let mode=0,t=0,paused=false,slow=false,view=0
const range=$('input'),world=o=>o.getWorldPosition(V()),palm=(p,i)=>world(p.r.rigs[i].palm)
function hand(p,i,x,y,z,k){p.r.poseHand(p.r.rigs[i],V(x,y,z),k,true)}
function frame(dt){
const E=(a,b)=>ease(a,b,t),W=(a,b,c,d)=>E(a,b)-E(c,d),D=dur[mode],k=W(0,.55,D-.55,D),w=sin(t*PI*2),phase=(...a)=>{$('b').textContent=a.filter((_,i)=>i%2===0)[a.filter((v,i)=>i%2&&t>v).length]}
for(let [j,p] of [M,A].entries()){
 let {head,body,legs,knees,ankles,dress}=p.r
 p.obj.position.set(j?.188:-.188,0,0);p.obj.rotation.y=(j?-1:1)*.25
 p.r.legs.forEach((leg,i)=>leg.position.copy(p.hips[i]))
 p.anim(dt,{walk:false,ph:t,face:mode<2&&mode===j&&t>1.4&&t<12?(sin(12*t)>.12?'laugh':'normal'):mode===3&&t<11?'normal':k>.3?'smile':'normal'})
 head.rotation.set(0,0,0);body.position.set(0,.004*sin(3*t+j),0);body.rotation.set(0,0,0)
 legs.forEach((l,i)=>{l.rotation.set(0,0,0);knees[i].rotation.set(0,0,0);ankles[i].rotation.set(0,0,0)})
 if(dress){dress.scale.z=1;dress.morphTargetInfluences[0]=0}
}
function jump(p,start){
 const u=ease(start+.32,start+.99,t),air=4*u*(1-u)
 const bend=.62*(W(start,start+.24,start+.24,start+.36)+W(start+.95,start+1.08,start+1.08,start+1.38))
 p.obj.position.y+=air*.103;p.r.body.position.y-=.203*(1-cos(bend))
 p.r.legs.forEach((l,i)=>{l.rotation.x=-bend;p.r.knees[i].rotation.x=2*bend;p.r.ankles[i].rotation.x=-bend})
 for(let i of [0,1])hand(p,i,i?-.28:.28,.49,.05,air)
}
function beat(p,q,f){
 for(let i of [0,1])hand(p,i,(i?-1:1)*(.028+.073*(1+cos(f))),.445+.021*sin(f),.153,q)
 p.r.head.rotation.x+=.093*q*(1-cos(f))
}
function sit(p,s,ground){
 const {body,legs,knees,ankles,dress}=p.r
 body.position.y+=((ground?.051:.115)/p.s-.26)*s
 legs.forEach((l,i)=>{l.rotation.x=-(ground?1.41:1.54)*s;l.rotation.z=(i?-1:1)*(ground?.29:.04)*s;knees[i].rotation.x=(ground?.25:1.48)*s;ankles[i].rotation.x=ground?.22*s:.06*s})
 if(dress){dress.morphTargetInfluences[0]=s;dress.scale.z=1+.18*s}
}
function eat(p,j,u,c){
 const F=(a,b)=>ease(a,b,u),bite=(a)=>F(a,a+.69)-F(a+1.05,a+1.62)
 const lift=bite(1)+bite(3.2)+bite(5.4),grip=F(0,.9)-F(6.6,7.52)
 hand(p,0,.133-.073*lift,.335+.157*lift,.146+.039*lift,grip)
 p.r.head.rotation.x+=.17*lift+.025*sin(14*u)*grip+.245*sin(PI*F(7.14,7.94))+.135*sin(PI*F(7.94,8.62))
 c.position.copy(palm(p,0)).add(V(-.019,.022+.028*lift,.012))
 c.scale.setScalar(F(.36,.86));c.rotation.z=-.45*lift
 c.children.forEach((o,i)=>o.scale.setScalar(1-F(1.85+i*2.2,2.03+i*2.2)))
}
if(mode<2){
 const singer=mode?A:M,partner=mode?M:A,{mic,notes}=songs[mode]
 phase('拿起麥克風',1.4,'唱一段，跟著拍',6.4,'換一段旋律',12,'最後一拍',13,'放下麥克風')
 let play=W(1,1.55,11.82,12.55),f=(t-1.4)*PI*3.4,hold=W(.32,1.39,12.11,13.45)
 let dir=mode?-1:1
 hand(singer,mode,.073*dir,.469+.009*sin(f),.193,hold)
 mic.position.copy(palm(singer,mode));mic.rotation.set(.34*hold,0,dir*.39*hold);mic.scale.setScalar(W(.12,.6,13.26,13.86))
 hand(singer,1-mode,-dir*.275,.452+.098*sin(f/2),.075,play)
 singer.r.body.rotation.z=.059*play*sin(f/4);singer.r.head.rotation.x=-.114*play+.056*sin(f)*play
 partner.r.head.rotation.y=-dir*.69*k;beat(partner,play,f)
 notes.forEach((o,i)=>{let u=((t+i*.49)%2.45)/2.45;o.position.set(singer.obj.position.x+dir*(.14+.14*u),.37+.33*u+(mode?-.072:0),.126+.025*sin(f));o.scale.setScalar(play*sin(PI*u));o.rotation.z=.22*sin(f*.4+i)})
}else if(mode===2){
 const labels=['水星','金星','地球','火星','木星','土星','天王星','海王星']
 let q=Math.max(0,Math.min(8,(t-2.4)/2)),i=Math.min(7,Math.floor(q)),u=q-i
 phase('一起跳起來',.68,'架好畫板',2.4,'畫'+labels[i],18.4,'欣賞八大行星',19,'Avery 拍手',21.6,'市長點頭',23,'跳起收畫架',24.5,'完成')
 stand.scale.setScalar(W(.57,.92,23.55,23.95))
 let work=W(1.48,2.39,18.47,19.36),applause=W(18.84,19.3,21.16,21.62)
 planets.forEach((o,n)=>o.scale.setScalar(ease(n+.08,n+.86,q)))
 let tip=planets[i].position.clone().lerp(planets[Math.min(i+1,7)].position,ease(.85,1,u)).add(V(.02*cos(u*4*PI),.016*sin(u*4*PI),-.077))
 let move=work*(.018+.086*(ease(0,3,q)-ease(3.75,4,q)+ease(4,7,q)))
 M.obj.position.set(-.31+move,0,.107);A.obj.position.x=.328;M.obj.rotation.y=1.33;
 let stride=.23*sin(4*PI*move/.104)
 M.r.legs[0].rotation.x=stride;M.r.legs[1].rotation.x=-stride;A.obj.rotation.y=-.92
 M.r.head.rotation.y=.31*work;A.r.head.rotation.y=-.43*k
 M.r.head.rotation.x=(.16-.11*tip.y)*work+.28*sin(PI*E(21.63,22.64))
 hand(M,0,.081,.47+(tip.y-.31)*.63,.186,work)
 brush.position.copy(palm(M,0));brush.scale.setScalar(W(1.62,2.2,18.63,19.2))
 let line=tip.sub(brush.position)
 brush.quaternion.setFromUnitVectors(V(0,1,0),line.clone().normalize());brush.scale.y*=line.length()/.182
 beat(A,applause,PI*4*(t-19))
 if(t<1.4||t>=23)for(let p of [M,A])jump(p,t<1.4?0:23)
}else{
 const ground=mode===5,read=mode===3
 if(ground){phase('一起跳起來',.64,'鋪好野餐墊',1.56,'走到墊子上',4.6,'坐下',6.4,'一起吃餅乾',14.4,'好好吃',16,'相視而笑',18,'起身',20.5,'跳起收拾',22,'完成')
 mat.scale.setScalar(W(.55,.98,21.04,21.42))}
 else if(read)phase('坐上長凳',2.5,'打開書',4,'一起閱讀',7,'翻一頁',10,'闔上書',11.45,'相視而笑',13.82,'一起起身')
 else phase('坐上長凳',2.25,'拿出餅乾',3.4,'慢慢吃',9.55,'好好吃，點點頭',11.6,'一起起身')
 for(let [j,p] of [M,A].entries()){
 let d=j?-1:1,s=ground?W(4.52,6.18,18,19.85):W(.28,2.2,D-2.28,D-.28)
 p.obj.rotation.y=0;p.obj.position.z=.2-.174*s
 if(ground){
 let go=E(1.5,4.5),stride=sin(go*6*PI)
 p.obj.position.set(-d*(.227-.068*go),.016*go+.014*Math.abs(stride),-.386+.422*go)
 p.r.legs.forEach((l,i)=>{l.rotation.x=(i?-1:1)*stride*.44;p.r.rigs[i].arm.rotation.x=(i?1:-1)*stride*.34})
 if(t<1.4||t>=20.5)jump(p,t<1.4?0:20.5)
 }
 if(s>0)sit(p,s,ground)
 if(read){
 let {g,page}=books[j],held=W(2.2,3.35,10.13,11.25),look=W(11.23,12.04,13.31,13.92)
 p.r.head.rotation.set(.387*held+d*.13*look,d*.94*look+.12*held*sin(t*2.1),.05*d*look)
 for(let r of [0,1])hand(p,r,r?-.152:.152,.395,.186,held)
 g.position.copy(palm(p,0)).lerp(palm(p,1),.5).add(V(0,.018,.008));g.rotation.x=.72;g.scale.setScalar(held)
 page.rotation.z=.19+2.76*E(6.89+j*.3,8.19+j*.3)
 g.children.slice(1).forEach((o,i)=>o.rotation.z=(i?1:-1)*(.19+1.27*(1-held)))
 }else{
 if(ground){let sway=.084*sin(3.28*t+j*.54)*s;p.r.body.rotation.z=sway;p.r.body.position.x=.26*sin(sway);p.r.head.rotation.y=d*.85*W(15.39,16.08,17.5,18)}
 if(!ground||t>5&&t<18)eat(p,j,t-(ground?6.68:2.26)-j*.22,cookies[+ground][j])
 else cookies[1][j].scale.setScalar(0)
 }
 }
}
for(let p of [M,A])p.sh.position.set(p.obj.position.x,.002,p.obj.position.z)
range.value=t;$('time').textContent=t.toFixed(1)+' / '+D+' s';ctl.update();gl.render(scene,cam)}
function resize(){let w=main.clientWidth,h=main.clientHeight,v=Math.max(mode===5?.54:.46,(mode===5?.64:mode===2?.59:.52)*h/w)/(view===2?1.18:1);Object.assign(cam,{left:-v*w/h,right:v*w/h,top:v,bottom:-v});cam.updateProjectionMatrix();gl.setSize(w,h);gl.render(scene,cam)}
ctl.addEventListener('change',()=>{if(paused)gl.render(scene,cam)})
function camera(i){view=i;cam.zoom=1;ctl.target.set(0,.26,0);cam.position.set(0,i===1?2.6:mode===5?1.85:1.12,3);resize();ctl.update();gl.render(scene,cam)}
function pause(v){paused=v;$('#play').textContent=v?'繼續':'暫停'}
function select(i){mode=i;t=0;range.max=dur[i];props.forEach((g,j)=>g.visible=j===i);document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('on',i===j));camera(view);pause(false)}
names.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>select(i);document.querySelectorAll('nav')[i<3?0:1].append(b)})
;['front','topview','near'].forEach((s,i)=>$('#'+s).onclick=()=>camera(i))
$('#play').onclick=()=>t>=dur[mode]?select(mode):pause(!paused);$('#again').onclick=()=>select(mode);$('#slow').onclick=e=>e.target.classList.toggle('on',slow=!slow)
range.oninput=()=>{pause(true);t=+range.value;frame(0)}
new ResizeObserver(resize).observe(main);select(Math.max(0,ids.indexOf(location.hash.slice(1))))
let last=performance.now();function tick(now){let dt=Math.min(.06,(now-last)/1000);last=now;if(!paused){t=Math.min(dur[mode],t+dt*(slow?.43:1));frame(dt);if(t>=dur[mode])pause(true)}else if(ctl.update())gl.render(scene,cam);requestAnimationFrame(tick)}requestAnimationFrame(tick)
