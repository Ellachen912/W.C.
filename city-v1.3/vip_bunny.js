/* 12-22 Avery 玩兔子布偶（家長同意的分鏡；Avery 單人，一般動作，40 秒，不用場景）
   0～6 坐下、抱起兔子互看 → 6～13.6 兔子在腿上跳舞 → 13.7～21 靈光乍現、餵小紅蘿蔔、摸摸頭 → 21～27 低頭聽悄悄話、大笑 → 27～35 抱在胸前、閉眼搖搖哄睡 → 35～40 拉兔子小手揮一揮、站起來、收起來。
   兔子是自己設計的：白色長耳朵、薰衣草色蝴蝶結、格子補丁。 */
import * as THREE from 'three';
import { createSkirt } from './vip_skirt.js?v=all1224j';
import { faceAt, playFx, fxTables } from './vip_act_fx.js?v=all1224j';
import { placeBody, sitLegs, sitDrop, keep } from './vip_pose.js?v=x1';
const {sin,cos,PI,abs,max,min}=Math, V=(...p)=>new THREE.Vector3(...p), lerp=THREE.MathUtils.lerp, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), SC=.448;
export const BUNNY_SECONDS=40;
const FACES=[[0,'normal'],[.9,'smile'],[2.0,'normal'],[3.3,'smile'],[4.6,'talk'],[5.6,'smile'],[7.6,'singOpen'],[8.9,'smile'],[9.6,'laugh'],[11.3,'smile'],[12.6,'singOpen'],[13.4,'smile'],[14.2,'singOpen'],[15.5,'smile'],[16.4,'normal'],[17.2,'smile'],[18.9,'talk'],[19.8,'smile'],[21.4,'normal'],[22.8,'smile'],[23.5,'normal'],[24.35,'laugh'],[26.3,'smile'],[27.6,'normal'],[28.5,'calm'],[34.2,'normal'],[34.8,'smile'],[35.5,'talk'],[36.6,'smile'],[39.3,'normal']];
const FX=fxTables.bunny=[[4.0,'flower',null,3],[9.7,'laugh'],[13.7,'idea',[1]],[18.0,'yummy'],[22.0,'flower',null,3],[24.45,'laugh'],[35.3,'joystar','only']];   // 12-23 家長：最後超開心只要星星特效
/* 揮小手那一段多坐 1.3 秒，星星結束才站起來 */
const WAIT=36.6, bunnyT=T=>T<WAIT?T:T<WAIT+1.3?WAIT:T-1.3;
export const bunnyFace=t=>faceAt(FACES,bunnyT(t)), bunnyFx=(out,t)=>playFx(out,FX,t);

function patchTex(){ const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'); g.fillStyle='#d9ccf6'; g.fillRect(0,0,64,64); g.fillStyle='rgba(255,255,255,.55)'; for(let i=0;i<4;i++){ g.fillRect(i*16,0,8,64); g.fillRect(0,i*16,64,8); } const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
export function makeBunny(){
  const g=new THREE.Group(), glow=[], M=(c,o={})=>{ const m=new THREE.MeshStandardMaterial({color:c,roughness:.95,emissive:new THREE.Color(c),emissiveIntensity:0,...o}); glow.push(m); return m; };
  const fur=M('#fffaf4'), pink=M('#f7b7c6'), ink=M('#3a2f3c',{roughness:.35}), bow=M('#b79ae6',{roughness:.7}), nose=M('#ef8ea6'), patch=M('#ffffff',{map:patchTex()});
  const geo=new THREE.SphereGeometry(1,28,20), put=(p,m,x,y,z,a,b=a,c=a,r=[0,0,0])=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.scale.set(a,b,c); o.rotation.set(...r); p.add(o); return o; };
  const grp=(p,x,y,z)=>{ const q=new THREE.Group(); q.position.set(x,y,z); p.add(q); return q; };
  put(g,fur,0,.041,0,.037,.042,.033); put(g,patch,.012,.040,.0265,.014,.015,.008,[0,.35,0]); put(g,fur,0,.030,-.034,.014);
  const feet=[1,-1].map(s=>{ const f=grp(g,s*.021,.012,.012); put(f,fur,0,0,.008,.015,.012,.022); put(f,pink,0,0,.027,.008,.007,.004); return f; });
  const arms=[1,-1].map(s=>{ const a=grp(g,s*.031,.064,.004); put(a,fur,s*.012,-.012,.004,.0115,.021,.0115,[0,0,s*.55]); return a; });
  const head=grp(g,0,.079,0); put(head,fur,0,.029,0,.042,.037,.038); for(const s of [1,-1]){ put(head,fur,s*.017,.018,.026,.018,.014,.014); put(head,ink,s*.0165,.035,.0345,.0042,.0055,.003); put(head,pink,s*.029,.022,.029,.007,.0045,.003); } put(head,nose,0,.025,.0395,.0046,.0034,.003);
  const ears=[1,-1].map(s=>{ const e=grp(head,s*.019,.056,-.004), tip=grp(e,0,.036,0); put(e,fur,0,.018,0,.0125,.026,.0075); put(e,pink,0,.020,.0052,.0068,.020,.0036); put(tip,fur,0,.016,0,.0122,.026,.0072); put(tip,pink,0,.013,.0050,.0066,.019,.0034); return {e,tip,s}; });
  const b=grp(g,0,.078,.029); for(const s of [1,-1]) put(b,bow,s*.014,0,0,.0135,.0085,.0055,[0,0,s*.32]); put(b,bow,0,0,.002,.0058);
  keep(g); return {g,glow,head,arms,feet,ears}; }
function makeCarrot(){ const g=new THREE.Group(), o=new THREE.MeshStandardMaterial({color:'#ff7f1f',roughness:.55,emissive:'#ff6a00',emissiveIntensity:.12}), l=new THREE.MeshStandardMaterial({color:'#4fae3a',roughness:.8});
  const pts=[[0,-.034],[.003,-.031],[.0085,-.012],[.0118,.006],[.0085,.012],[0,.013]].map(p=>new THREE.Vector2(...p)), c=new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(20),20),o); g.add(c); g.body=c;
  for(let i=0;i<4;i++){ const q=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),l), a=i*1.57; q.scale.set(.0038,.0145,.0038); q.position.set(.006*cos(a),.023,.006*sin(a)); q.rotation.set(.45*sin(a),0,-.45*cos(a)); g.add(q); } keep(g); return g; }

export function installBunny(ctx){
  const {out,body,head,legs,rigs,dress,poseHand,hopS}=ctx, rest=legs.map(l=>l.position.clone()); let root=null, B=null, carrot=null, skirt=null;
  function build(){ root=new THREE.Group(); root.scale.setScalar(SC); out.obj.add(root); B=makeBunny(); carrot=makeCarrot(); root.add(B.g,carrot); B.g.rotation.order='YXZ'; root.userData.noMerge=1; if(dress) skirt=createSkirt(dress); }
  function pose(T){ const t=bunnyT(T);
    if(!root) build(); const E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d);
    const sit=W(.12,1.10,37.35,38.45), calm=W(28.0,29.2,33.8,34.6), laugh=W(24.4,24.7,26.0,26.5)+.8*W(9.6,9.9,11.0,11.4), dance=W(6.4,7.0,13.0,13.6), ph=(t-6.5)*PI*1.74;
    /* 兔子的位置（腳底）、方向 */
    const lap=V(0,.146,.150), up=V(0,.212,.222), hug=V(0,.182,.164), ear=V(-.030,.172,.212), gnd=V(0,.002,.222);
    let p=hug.clone();   /* 12-23 一開始就抱在懷裡（人跳起來時出現） */ p.y+=.186*(1-sit); const go=(q,a,b)=>p.lerp(q,E(a,b));
    go(up,2.35,3.25); go(lap,5.7,6.4); go(ear,20.95,21.8); go(lap,24.0,24.5); go(hug,26.9,27.8); go(lap,34.4,35.1); go(hug,36.95,37.5); if(t>36.6) p.y+=.186*(1-sit);
    let yaw=PI*(E(2.2,3.0)-E(5.6,6.3)), roll=0, pitch=0; yaw+=-.75*W(15.2,15.8,18.4,18.9)+(-.9)*W(21.0,21.7,24.0,24.5)-.45*W(27.0,27.8,34.4,35.0);
    if(dance>0){ p.x+=.042*sin(ph)*dance; p.y+=.030*abs(sin(ph))*dance; roll+=-.26*sin(ph)*dance; yaw+=.42*sin(ph*.5)*dance; }
    p.y+=.006*sin(t*2.6)*W(3.3,3.8,5.4,5.7); roll+=.20*sin((t-3.4)*PI*.95)*W(3.4,3.8,5.3,5.7);
    const munch=W(16.35,16.6,18.2,18.5), hush=W(21.9,22.2,23.7,24.0); pitch+=.05*munch*sin(t*19)+.05*hush*sin(t*15);
    if(laugh>0) p.y+=.004*laugh*abs(sin(t*12));
    /* 身體 */
    const swayA=.085*sin((t-28)*PI*.62)*calm, pick=0, beat=.055*sin(ph)*dance;
    const lean=.07*sit+.58*pick+.20*sin(PI*sit)*(t<2||t>37?1:0)+.10*W(21.0,21.8,24.0,24.5)-.05*laugh+.05*calm;
    const local=placeBody(body,{lean,roll:swayA-beat,yaw:.10*sin(ph*.5)*dance,drop:sitDrop(sit)-.004*abs(sin(ph))*dance});
    sitLegs(ctx,sit,rest);
    if(calm>0||W(26.9,27.8,34.4,35.1)>0){ const k=W(26.9,27.8,34.4,35.1); p.x+=-swayA*.22*k; roll+=swayA*k; }   // 抱著時跟著身體搖
    /* 頭 */
    const h=head.rotation; h.set(.20*W(3.0,3.6,5.6,6.2)+.24*W(6.2,6.8,20.6,21.2)+.10*munch*0+.30*W(21.1,21.9,23.9,24.35)+.10*calm+.18*W(34.6,35.1,36.7,37.3)-.17*laugh-lean*.35,-.30*W(21.1,21.9,23.9,24.35)-.12*W(15.3,15.9,20.4,21.0),0);
    h.z=.17*(W(3.5,3.9,4.4,4.8)-W(4.7,5.1,5.4,5.8))-.10*sin(ph)*dance+.26*W(21.1,21.9,23.9,24.35)+.04*laugh*sin(t*12)-swayA*.5+.13*calm; h.x+=.02*sin(t*1.9);
    /* 手 */
    const g0=B.g; g0.position.copy(p); g0.rotation.set(pitch,yaw,roll);
    const side=(s,y=.050,o=.071,z=.0)=>V(p.x+s*o*cos(roll),p.y+y+s*o*sin(roll),p.z+z), lapHand=s=>V(s*.105,.150,.125);
    const hugK=1-E(2.0,2.8)+W(27.0,27.9,34.3,34.9)+E(37.0,37.55), rFree=W(13.55,13.95,20.7,21.25), waveK=W(35.0,35.35,36.75,37.0), act=hopS.arm;
    for(const [i,r] of rigs.entries()){ const s=i?-1:1; let q=lapHand(s).lerp(side(s,.050,.071),1);
      q.lerp(V(s*.046+p.x,p.y+.050-(i?.010:-.010),p.z+.052),hugK);
      if(!i) q.lerp(side(1,.046,.070),0);
      if(i&&rFree>0){   // 右手：拿紅蘿蔔 → 餵 → 摸頭
        const fetch=V(-.185,.205,.080), feed=V(p.x-.075,p.y+.085,p.z+.082), pet=V(p.x-.004,p.y+.150,p.z+.012+.026*sin((t-19)*PI*1.7)); let f=fetch.lerp(feed,E(15.75,16.35)); f.y+=.004*sin(t*19)*munch; f.lerp(V(-.10,.245,.16),E(18.25,18.6)); f.lerp(pet,E(18.6,19.05)); q.lerp(f,rFree); }
      if(i&&waveK>0) q.lerp(V(p.x-.066+.012*sin(T*13),p.y+.090+.010*cos(T*13),p.z+.022),waveK);   // 拉著兔子的小手揮
      const stand=1-E(37.5,38.4)*0; poseHand(r,local(q),act*stand,true,V(s*.75,-.75,-.25)); }
    skirt?.drape({body,legs,knees:ctx.knees,sit,t,things:[]});
    /* 兔子：耳朵慢半拍、手腳 */
    const pop=hopS.pop; g0.scale.setScalar(max(.001,pop)); root.visible=pop>.002; root.position.y=hopS.y;   /* 12-23 Avery 抱著兔子一起跳，跳起來時出現、不見 */
    const lag=dance*sin(ph-.9), wind=.10*sin(t*2.3);
    for(const {e,tip,s} of B.ears){ e.rotation.set(.16+.12*wind-.18*abs(lag)+.35*W(2.35,2.7,3.0,3.5)+.55*hugK+.30*hush,0,-s*(.20+.25*hugK)-.38*lag); tip.rotation.set(.20+.16*wind+.45*hugK+.55*W(2.4,2.8,3.1,3.7)+.25*hush*(1+sin(t*15)),0,-s*.10-.55*dance*sin(ph-1.5)); }
    B.head.rotation.set(.10*munch*abs(sin(t*9.5))-.12*W(18.9,19.3,20.4,20.8)-.30*W(3.3,3.7,5.3,5.7)+.10*calm,0,-.18*dance*sin(ph-.35)+.24*(W(4.3,4.6,5.0,5.3)));
    B.arms.forEach((a,i)=>{ const s=i?-1:1; a.rotation.z=s*(.25+1.0*dance*(.5+.5*sin(ph*2+i*PI)))+(i?-1:0)*waveK*(1.55+.40*sin(T*13)); a.rotation.x=-.5*munch*(i?1:.6); });
    B.feet.forEach((f,i)=>{ f.rotation.x=-.45*dance*max(0,sin(ph+(i?PI:0))); });
    const glow=0; for(const m of B.glow) m.emissiveIntensity=.45*glow;
    /* 紅蘿蔔：拿出來 → 咬三口 */
    const cs=W(15.45,15.75,18.25,18.5); carrot.visible=cs>.01;
    if(carrot.visible){ const r=rigs[1], w=r.palm.position.clone().applyQuaternion(r.arm.quaternion).add(r.arm.position).applyQuaternion(body.quaternion).add(body.position), eaten=.27*(E(16.7,16.8)+E(17.3,17.4)+E(17.9,18.0));
      const m=B.head.localToWorld(V(0,.017,.046)); root.worldToLocal(m); const dir=m.clone().sub(w).normalize(), k=E(16.0,16.35); dir.lerp(V(.15,1,.35).normalize(),1-k).normalize(); carrot.quaternion.setFromUnitVectors(V(0,-1,0),dir); carrot.position.copy(w).addScaledVector(dir,.046); carrot.scale.setScalar(cs*2.05); carrot.body.scale.set(1,max(.12,1-eaten),1); carrot.body.position.y=.010*eaten; }
  }
  function end(){ if(!root) return; root.visible=false; skirt?.restore(); body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach((l,i)=>{ l.position.copy(rest[i]); l.rotation.set(0,0,0); }); }
  return {pose,end,debug:{get skirt(){return skirt},get B(){return B},get root(){return root}}}; }
