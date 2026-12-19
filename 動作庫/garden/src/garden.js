import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {makeMayor} from './vip_mayor.js'
import {makeAvery} from './vip_avery.js'
const $=s=>document.querySelector(s),main=$('main'),scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,40),gl=new T.WebGLRenderer({antialias:true,precision:'highp'}),ctl=new OrbitControls(cam,gl.domElement)
main.append(gl.domElement);gl.setPixelRatio(Math.min(2,devicePixelRatio));ctl.enablePan=false;ctl.maxPolarAngle=1.54;ctl.minZoom=.6;ctl.maxZoom=4
const {sin,cos,PI}=Math,V=(...p)=>new T.Vector3(...p),ease=(a,b,t)=>T.MathUtils.smoothstep(t,a,b),light=new T.DirectionalLight(0xfff0d5,2.1)
light.position.set(-3,6,4);scene.add(light,new T.HemisphereLight(0xfffbfe,0xffebd3,1.65));scene.background=new T.Color(0xb9e6ee);scene.fog=new T.FogExp2(0xcdebea,.105)
function group(p,x=0,y=0,z=0){let g=new T.Group;p.add(g);g.position.set(x,y,z);return g}
const sphere=new T.SphereGeometry(1,16,12),mats=new Map
function oval(p,c,x,y,z,a,b=a,d=a,geo=sphere){if(!mats.has(c))mats.set(c,c.isMaterial?c:new T.MeshStandardMaterial({color:c}));let o=new T.Mesh(geo,mats.get(c));o.scale.set(a,b,d);o.position.set(x,y,z);p.add(o);return o}
const leaf=[0x74b780,0x519974,0x9acc79],pink=[0xff8666,0xfff8df,0xffb5a6]
oval(scene,0xb6d88c,0,-.15,0,25,.15,25)
function flower(p,x,y,z,s,c){let g=group(p,x,y,z);for(let j=0;j<5;j++){let a=j*1.257;oval(g,c,s*sin(a),s*cos(a),0,s*.78,s,s*.54).rotation.z=-a}oval(g,0xffc34b,0,0,s*.4,s*.68);return g}
for(let i=0;i<36;i++){let a=i*PI/18,x=1.4*sin(a),z=1.4*cos(a);oval(scene,leaf[i%3],x,0,z,.28,.19+.09*sin(i*7),.28);if(i%3===0 && z<-.6){oval(scene,0x956b49,x,.29,z,.055,.54,.055);oval(scene,leaf[(i+1)%3],x,.82+.14*sin(i),z,.37,.46,.37)}
oval(scene,0x588951,1.12*sin(a),.017,1.12*cos(a),.005,.036,.005);let f=flower(scene,1.12*sin(a),.045,1.12*cos(a),.027,pink[i%3]);f.rotation.y=a+PI;f.rotation.x=-.5}
for(let i=0;i<16;i++){let a=i*2.4;oval(scene,0x9bc775,.47*sin(a),0,.47*cos(a),.048,.004,.019).rotation.y=a}
const textures=new Map()
await Promise.all('dress cotton waist legs print glow256 glow64 orbit twill glow128'.split(' ').map(async k=>{
const img=new Image();img.src='./'+k+'.png';try{await img.decode();textures.set(k,img)}catch{}}))
window.preTex=(k,canvas)=>{
const tex=new T.Texture(textures.get(k)||canvas);tex.needsUpdate=true;tex.anisotropy=1;return tex}
const opt={christmas:false,newYear:false,countdown:false},A=makeAvery(opt),M=makeMayor(opt)
for(let p of [A,M]){
scene.add(p.obj);let r=p.r,g=r.hula=group(r.body),sk=r.sk=group(g,0,.36,0)
r.costume=[]
p.obj.traverse(o=>{
 const m=o.material
 if(o.userData.averySleeve){const alt=m.clone();alt.color.set(0xff7048);r.costume.push([o,m,alt]);return}
 if(!m?.map||!m.map.image?.src)return
 const tag=m.map.image.src.split('/').pop().split('.')[0]
 if(!['dress','cotton','print','legs','waist'].includes(tag))return
 const holiday=m.clone();holiday.bumpMap=null
 if(tag==='print')holiday.visible=false
 else if(tag==='legs'||tag==='waist'){holiday.map=null;holiday.color.set(0xe6bc7c)}
 else{holiday.map=null;holiday.color.set(p===A?0xff7048:0x28a8a0)}
 r.costume.push([o,m,holiday])
})
r.fronds=[];for(let i=0;i<32;i++){let a=i*PI/16,k=group(sk,.136*sin(a),0,.136*cos(a));k.rotation.y=a;let l=group(k);r.fronds.push(l);oval(l,[0x388460,0x75bd65,0x4ca359,0xb7d958][i%4],0,-.115,0,.032,.134,.012)}
oval(sk,0xfdb949,0,0,0,.158,.028,.158)
for(let i=0;i<9;i++){const a=(i-4)*.345,x=.067*sin(a),y=.502-.088*cos(a),radius=(p===A?.108:.113)+.018*cos(a);flower(g,x,y,Math.sqrt(radius*radius-x*x)*(p===A?1:.8)+.008,.0115,pink[i%3]).rotation.y=.46*sin(a)}
flower(sk,.09,0,.134,.024,0xff7456)
}
let shadow=oval(scene,0x92ba77,0,.0005,0,.123,.002,.073)
const palm=A.r.rigs[1].palm,hand=group(palm),feed=group(hand),skin=A.r.skin
const sparks=group(M.r.body)
for(let i=0;i<9;i++)oval(sparks,i%2?0xffbd37:0xfff5ad,0,0,0,.011,.028,.011,new T.OctahedronGeometry(1))
const grains=Array.from({length:6},(_,i)=>oval(feed,0xffc821,.014*cos(i*2.4),.043,.002+.012*sin(i*2.4),.008,.006,.009))
const bird=group(scene),chest=group(bird,0,.04,0),head=group(chest,0,.022,.025),wings=[]
oval(chest,0x478bbe,0,0,0,.034,.033,.052);oval(chest,0xffe6a3,0,-.006,.014,.031,.029,.04)
oval(head,0x539dcc,0,0,0,.034,.033,.034);oval(head,0xffeed0,0,-.009,.012,.032,.023,.026)
oval(head,0xf79c30,0,-.005,.041,.009,.022,.009,new T.ConeGeometry(1,1,10)).rotation.x=PI/2
for(let s of [-1,1]){
oval(head,0x202c42,.022*s,.003,.025,.006);oval(head,0xffffff,.024*s,.005,.029,.002)
oval(chest,0x255985,s*.009,.006,-.052,.012,.008,.044).rotation.x=.24
let wing=group(chest,.027*s,.009,-.006);wings.push(wing);oval(wing,0x276e9e,.033*s,0,0,.045,.009,.025)
for(let i=0;i<3;i++)oval(wing,0x529dce,.061*s,0,-.02+i*.015,.03,.006,.009)
oval(bird,0xe99838,s*.012,.012,0,.003,.013,.003);oval(bird,0xe99838,s*.012,.003,.003,.004,.003,.012)}
bird.scale.setScalar(.58);const bat=group(M.r.body)
const barrel=new T.LatheGeometry([[0,-.1],[.023,-.1],[.024,-.09],[.015,-.085],[.015,.087],[.018,.14],[.032,.26],[.036,.36],[.036,.421],[.032,.43],[0,.432]].map(v=>new T.Vector2(...v)),24)
oval(bat,0xe5a75c,0,0,0,1,1,1,barrel)
function band(y,r,len,color){oval(bat,color,0,y,0,1,1,1,new T.CylinderGeometry(r,r,len,20))}
band(-.004,.016,.16,0x244c57);band(.354,.0369,.026,0xb84032);band(.382,.037,.012,0xffefcb);band(-.094,.025,.014,0x234758)
const up=V(0,1,0)
function baseball(t){
const {body,head,legs,knees,ankles,rigs,poseHand}=M.r
const E=(a,b)=>ease(a,b,t),out=E(.12,1.06)-E(11.16,11.92),grip=E(2.38,2.96)-E(9.39,10.1),ready=E(2.85,3.7)-E(8.25,9.32),load=E(4.03,4.86)-E(5.1,5.58),step=E(4.6,5.23)-E(8.05,8.85),lift=E(4.29,4.81)-E(4.88,5.21)+E(7.96,8.21)-E(8.33,8.85)
const hip=E(5.09,5.69)-E(7.1,8.26),turn=E(5.24,5.94)-E(7,8.3),finish=E(5.77,6.43)-E(6.94,8.42),yaw=-.39*ready-.21*load+1.49*turn
body.rotation.y=yaw;body.position.x=-.035*load+.042*hip;body.position.y=-.035*grip-.011*load+.009*finish
head.rotation.y=1.05*ready-yaw*.88;head.rotation.x=.07*ready;head.rotation.z=0
legs.forEach((leg,i)=>{
 const side=i?-1:1,shift=.064*side,ang=-.17*ready+.91*hip
 const hx=shift*cos(ang),hz=-shift*sin(ang)
 leg.position.set(hx*cos(yaw)-hz*sin(yaw),.26,hx*sin(yaw)+hz*cos(yaw))
 const dx=side*(.064+.026*grip)+(i?0:.05*step)-hx-body.position.x,dy=-.203-body.position.y+(i?.014*hip:.046*lift),dz=-hz
 const vec=V(dx,dy,dz),d=vec.length(),axis=vec.normalize(),fwd=V(sin(ang),0,cos(ang))
 fwd.addScaledVector(axis,-axis.dot(fwd)).normalize()
 const a=T.MathUtils.clamp((d*d+.12**2-.083**2)/(2*d),0,.12),thigh=axis.clone().multiplyScalar(a).addScaledVector(fwd,Math.sqrt(.12**2-a*a)),lower=axis.multiplyScalar(d).sub(thigh),down=V(0,-1,0)
 const world=new T.Quaternion().setFromUnitVectors(down,thigh.normalize()),shin=new T.Quaternion().setFromUnitVectors(down,lower.normalize())
 leg.quaternion.copy(body.quaternion).invert().multiply(world);knees[i].quaternion.copy(world).invert().multiply(shin)
 ankles[i].quaternion.copy(shin).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(i?.31*hip:0,i?.94*hip:.38*step,0,'YXZ')))
})
const u=t>9.32?Math.max(.2,2.95-(t-9.32)*1.08):t
const points=[
[0,-.184,.429,.17,-.31,.94,.12],
[1.08,-.184,.429,.17,-.31,.94,.12],
[1.65,-.198,.454,.176,-.49,.84,.21],
[2.17,-.179,.395,.18,-.92,.35,.24],
[2.95,0,.411,.142,-.74,.28,.68],
[3.7,-.026,.476,.156,-.79,.573,.23],
[4.91,-.035,.49,.143,-.77,.59,.24],
[5.23,-.035,.487,.145,-.82,.52,.22],
[5.48,-.024,.442,.152,-.946,.23,.31],
[5.72,0,.404,.155,-.58,-.145,.80],
[5.92,.024,.423,.156,.04,-.06,1],
[6.4,.021,.487,.151,.79,.48,.29],
[6.95,.021,.487,.151,.79,.48,.29],
[7.68,.01,.407,.15,.14,.18,.97],
[8.38,0,.39,.149,-.57,.09,.82],
[9.32,0,.411,.142,-.74,.28,.68]]
let j=points.findIndex(v=>v[0]>=u);j=Math.max(1,j)
let a=points[j-1],z=points[j],mix=(u-a[0])/(z[0]-a[0])
let arr=a.map((v,k)=>{const h=z[0]-a[0],prev=points[j-2]||a,nxt=points[j+1]||z
return v+(z[k]-v)*mix*mix*(3-2*mix)+h*mix*(1-mix)*((1-mix)*(z[k]-prev[k])/(z[0]-prev[0])-mix*(nxt[k]-v)/(nxt[0]-a[0]))})
let center=V(...arr.slice(1,4)),axis=V(...arr.slice(4)).normalize()
const appear=E(1.24,1.52)-E(10.55,10.83)
bat.visible=appear>0;bat.scale.setScalar(appear)
sparks.visible=appear>0&&appear<1
sparks.children.forEach((o,i)=>{let a=i*2.4,r=.045+.095*appear;o.position.set(r*cos(a),r*sin(a),.045);o.rotation.z=a;o.scale.set(.012,.027,.012).multiplyScalar(sin(PI*appear))})
bat.quaternion.setFromUnitVectors(up,axis)
// Keep both grips on a single handle within both reach spheres.
if(grip>.001){
 let goal=center.clone()
 for(let n=0;n<6;n++)for(let i=0;i<2;i++){
  const base=rigs[i].arm.position.clone().addScaledVector(axis,i?-.035:.035)
  goal.sub(base).clampLength(0,.215).add(base)
 }
 center.lerp(goal,grip)
}
const top=center.clone().addScaledVector(axis,.035),bottom=center.clone().addScaledVector(axis,-.035)
poseHand(rigs[1],top,out,true);poseHand(rigs[0],bottom,grip,true)
const actual=body.worldToLocal(rigs[1].palm.getWorldPosition(V()))
sparks.position.copy(actual);bat.position.copy(actual).addScaledVector(axis,-.035*appear)
$('#phase').textContent=t<1.22?'伸手空抓':t<2.1?'變出球棒':t<4?'握棒站穩':t<5.2?'蓄力跨步':t<5.94?'轉髖揮棒':t<7.15?'順勢收棒':t<9.5?'回到預備姿勢':'收棒放鬆'
}

function changeClothes(p,on){
 p.r.hula.visible=on
 for(const [o,base,alt] of p.r.costume)o.material=on?alt:base
}
let mode=0,t=0,paused=false,slow=false
function resize(){let w=main.clientWidth,h=main.clientHeight,v=Math.max(mode===3?.42:mode===2?.45:mode===1?.4:.35,(mode===3?.39:.31)*h/w);cam.top=v;cam.bottom=-v;cam.right=v*w/h;cam.left=-cam.right;cam.updateProjectionMatrix();gl.setSize(w,h)}
new ResizeObserver(resize).observe(main)
function reset(){let y=mode===2?.36:mode===1?.302:mode===3?.31:.26;ctl.target.set(0,y,0);cam.position.set(mode===3?-.22:mode?-.11:.26,y+(mode?.14:.19),.68);cam.zoom=1;ctl.update();resize()}
function pose(dt){
const p=mode>=2?M:A,{body,head:h,legs,knees,ankles,poseHand,rigs,sk,fronds,dress}=p.r
const E=(a,b)=>ease(a,b,t),dance=mode===1||mode===2,active=dance?E(1.47,2.1)-E(9.18,9.64):E(.25,1.55)-E(10.35,11.8),open=E(.24,1.55)-E(10.32,11.68),q=(t-1)*PI*(mode===2?1.22:1.48),s=sin(q),c=cos(q),j=t<6?t:t-9.55,air=dance&&j>.53&&j<1.17?sin(PI*(j-.53)/.64):0,
 bend=dance?.46*(ease(.09,.41,j)-ease(.41,.57,j))+.32*(ease(1.1,1.23,j)-ease(1.23,1.46,j)):0,
 b=bend+active*(mode?.35+.14*cos(2*q):0)
 p.obj.position.y=.085*air;shadow.scale.x=.123-.042*air;shadow.scale.z=.073-.027*air
p.anim(dt,{ph:t,walk:false,face:mode&&mode!==3?'smile':'normal'})
body.position.set(0,-.203*(1-cos(b)),0);body.rotation.set(0,0,0)
let sway=mode?active*s*.21:0
body.position.x=.203*sin(sway)*cos(b);body.position.y-=.203*(1-cos(sway))*cos(b)
legs.forEach((leg,i)=>{leg.rotation.set(-b,0,-sway,'ZXY');knees[i].rotation.set(2*b,0,0);ankles[i].rotation.set(-b,0,sway)})
if(dress){dress.scale.z=1;dress.morphTargetInfluences[0]=0}
changeClothes(p,dance&&t>=.85&&t<10.4);bat.visible=sparks.visible=false;if(mode===3){baseball(t<9.32?t:t-BAT_LOOP);return}   /* 12-19 10:03 家長：揮兩次再收棒（2.95～9.32 秒那一輪做兩次） */
h.rotation.set(mode?.065*c*active:.34*open,mode?.3*s*active:-.45*open,mode?-.14*s*active:.075*open)
if(mode){
sk.rotation.y=.26*c*active;sk.rotation.z=.12*s*active;fronds.forEach((l,i)=>l.rotation.x=-.57-.09*sin(q+i*.3)*active)
for(let i=0;i<2;i++){let d=i?-1:1,w=q+i*.55,y=mode===2?.48+.094*sin(w*.5):.45+.078*cos(w),x=.14*d+.135*sin(w),z=.163+.018*cos(w);poseHand(rigs[i],air?V(d*.286,.42,.085):V(x,y,z),Math.max(active,air*air),true)}
$('#phase').textContent=t<.53?'屈膝準備':t<1.47?'跳起換舞衣':t<9.18?(mode===1?'左右擺臀・雙手畫浪':'踏拍擺臀・抬手迎風'):t<10.08?'收勢':t<11.05?'跳起換回日常服':'完成'
return}
poseHand(rigs[1],V(-.198,.405,.173),open,true)
hand.visible=open>.001;hand.scale.setScalar(open)
feed.scale.setScalar(E(1.66,2.09))
h.rotation.x=.47*open
let land=E(2.15,4.2),leave=E(8.25,10.15),fly=1-land+leave
let wrist=palm.getWorldPosition(V()),along=wrist.clone().sub(rigs[1].forearm.getWorldPosition(V())).normalize()
const unit=palm.getWorldScale(V()).x
let goal=wrist.clone().addScaledVector(along,-.083*unit)
goal.y+=.032*unit
const target=feed.localToWorld(V(0,.043,.002)).sub(goal)
const yaw=Math.atan2(target.x,target.z)
bird.position.copy(goal).add(V(-.86*(1-land)-.96*leave,.39*fly+.075*sin(PI*fly),.19*fly))
bird.rotation.y=yaw+.8*(1-land)-1.65*E(8.25,8.96);bird.visible=t>2&&t<10.3
let flap=1-E(4.05,4.55)+E(7.95,8.36)
wings.forEach((w,i)=>w.rotation.set(0,(i?1:-1)*1.48*(1-flap),(i?1:-1)*(-.17*(1-flap)+flap*sin(t*35)*.97),'YXZ'))
let dip=0;grains.forEach((g,i)=>{let u=t-4.8-i*.49;dip+=ease(0,.2,u)-ease(.22,.42,u);g.visible=u<.21})
const d=Math.hypot(target.x,target.z)/.58,drop=.04-target.y/.58

chest.rotation.x=.44*dip
const pitch=Math.asin(T.MathUtils.clamp((drop+.022*cos(.44)-.025*sin(.44))/.0632,-1,1))
head.rotation.x=(pitch-.44-.079)*dip+.09*sin(6*t)*(1-dip)
chest.position.z=dip*(d-.025*cos(.44)-.022*sin(.44)-.0632*cos(pitch))
$('#phase').textContent=t<1?'Avery 伸手':t<2.15?'準備小米':t<4.3?'小鳥飛來':t<8.25?'啄食小米':t<10?'小鳥飛走':'收手'
}
function pause(v){paused=v;$('#play').textContent=v?'繼續':'暫停'}
function select(i){mode=i;t=0;pause(false);A.obj.visible=i<2;M.obj.visible=i>=2;bird.visible=hand.visible=false;palm.rotation.x=0;palm.children[0].rotation.z=0;palm.children[0].scale.set(.036,.044,.04);document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('on',i===j));reset()}
document.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>select(i))
const BAT_LOOP=9.32-2.95,dur=()=>mode===3?12+BAT_LOOP:12   // 12-19：揮棒 18.4 秒，其他 12 秒
$('#reset').onclick=reset;$('#again').onclick=()=>{t=0;pause(false)};$('#play').onclick=()=>pause(!paused);$('#slow').onclick=()=>$('#slow').classList.toggle('on',slow=!slow)
$('input').oninput=e=>{pause(true);t=+e.target.value};select(0)
let clock=new T.Clock
gl.setAnimationLoop(()=>{let dt=Math.min(.07,clock.getDelta())*(slow?.35:1);if(!paused)t=(t+dt)%dur();pose(paused?0:dt);if(mode>=2)M.fit();$('input').max=dur();$('input').value=t;$('time').textContent=t.toFixed(1)+' / '+(+dur().toFixed(1))+' s';gl.render(scene,cam)})
