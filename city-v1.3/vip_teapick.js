/* 12-30 採茶 xPickTea（家長同意的分鏡，參考圖：閉眼、抬頭、雙手打開）：茶園 Lv1、Lv2。
   小跑步 → 跳一下換上斗笠、頭巾、竹簍，互看點頭 → 市長大動作示範：摘、高舉、放進竹簍 → 兩人左右手輪流採，身體跟著擺
   → 雙手捧一大把聞 → 放回去，閉眼、抬頭、雙手往兩側打開享受茶香 → 一起把竹簍捧向鏡頭 → 跳一下換回來。
   舞台原點＝茶樹後面的小路，+z 朝茶樹和鏡頭。服裝在 vip_tea_outfit.js，站位在 visits/tea.js。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { teaOutfit, teaLeaf } from './vip_tea_outfit.js?v=harvest1241';
import { cam, camOff } from './vip_pumpkin.js?v=harvest1241';
const {E,IN,secs,IN_SPD,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), OUT={m:-1,a:1}, SC={m:.56,a:.448};
const START={m:[-.93,.0],a:[-.60,.0]}, AT={m:[-.225,.0],a:[.225,.025]}, RUN={m:.45,a:.12};
const ARR=RUN.m+secs([START.m,AT.m],IN_SPD), HOPA=ARR+.75, DRESS=HOPA+.62, SEE=HOPA+1.55, DEMO=SEE+1.9, PLUCK=DEMO+.75, HIGH=PLUCK+.75, DOWN=HIGH+.75, PUT=DOWN+.75, GO=PUT+.75;
const PER=.98, N=8, DONE=GO+PER*N+.9, SCOOP=DONE+.75, NOSE=SCOOP+.95, BACK=NOSE+1.5, RET=BACK+.85, OPEN=RET+.95, WAKE=OPEN+3.6, SHOW=WAKE+1.5, STAR=SHOW+.7, HOPE=STAR+4.2, SEC=HOPE+1.6;
/* 每一次摘：誰的哪隻手、第幾秒、摘哪裡 */
const PICKS={m:[],a:[]}; for(let c=0;c<N;c++) for(const k of ['m','a']) PICKS[k].push({t:GO+c*PER+(k==='a'?.12:0),i:(c+(k==='m'?1:0))%2,x:((c*5)%4-1.5)*.022,c});
const plantAt=(k,i,x)=>V(AT[k][0]+(i?-1:1)*(k==='m'?.062:.050)+x,k==='m'?.176:.170,k==='m'?.160:.155);
/* 竹簍：平常在腰前；最後兩手捧到胸前給鏡頭看 */
const lift=t=>E(WAKE+.55,SHOW,t);
const bask=(k,t)=>{ const O=PP()[k]?.teaOutfit; const h=O?.home||(k==='m'?V(0,.224,.19):V(0,.264,.172)); return h.clone().lerp(V(0,.330+.012*sin((t-STAR)*4.2)*IN(STAR,STAR+.4,HOPE-1.4,HOPE-1,t),.205),lift(t)); };
const rim=(k,t,x,y=0)=>{ const b=bask(k,t); return [b.x+x,b.y+.088+y,b.z+.004]; };

const def=()=>{ const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={}, tilt={}, twist={};
  for(const k of ['m','a']){ const o=OUT[k], m=k==='m', r1=RUN[k]+secs([START[k],AT[k]],IN_SPD), cp=()=>HH().front(k,0,.70,1.5), plants=()=>V(AT[k][0],.17,.2), high=()=>HH().front('m',.13,.66,.17), Y=AT[k];
    move[k]=[[...START[k],PI/2],{t0:RUN[k],t1:r1,curve:[START[k],Y],yaw:PI/2,steady:true},[r1-.05,r1+1.35,...Y,-o*.25],[SEE-.5,SEE+.3,...Y,-o*.75],
      [DEMO-.5,DEMO+.1,...Y,m?.10:-.55],...(m?[]:[[PUT-.1,PUT+.6,...Y,-.06]]),[DONE-.2,DONE+.4,...Y,0],[WAKE+.1,WAKE+.8,...Y,-o*.55],[SHOW-.55,SHOW+.15,...Y,-o*.05],[HOPE-1.1,HOPE-.35,...Y,-o*.55]];
    look[k]=[[0,null],[r1-.2,plants],[HOPA+.2,'mate'],...(m?[[DEMO-.2,plants],[PLUCK+.25,high],[HIGH+.15,'mate'],[DOWN+.05,()=>HH().front('m',0,.30,.22)],[PUT+.2,plants]]:[[DEMO-.1,()=>plantAt('m',0,0)],[PLUCK+.25,high],[DOWN+.1,'mate'],[PUT+.2,plants]]),
      [GO+PER*3.2,'mate'],[GO+PER*4.5,plants],[DONE+.1,()=>HH().front(k,0,.30,.25)],[SCOOP+.25,()=>HH().front(k,0,.50,.45)],[BACK+.1,()=>HH().front(k,0,.32,.30)],[RET+.1,()=>HH().front(k,0,1.7,1.1)],[WAKE-.1,'mate'],[SHOW-.4,cp],[HOPE-1.2,'mate']];
    nod[k]=[[SEE+.55,SEE+.8,SEE+.85,SEE+1.15,.12],...(m?[[HIGH+.35,HIGH+.55,HIGH+.6,HIGH+.8,.08]]:[[DOWN-.1,DOWN+.15,DOWN+.2,DOWN+.5,.13]]),[HOPE-.75,HOPE-.55,HOPE-.5,HOPE-.25,.10]];
    lean[k]=[[NOSE-.2,NOSE+.5,NOSE+.9,BACK+.2,-.05],[RET+.1,OPEN+.2,WAKE-.3,WAKE+.4,-.11],[DONE,SCOOP-.1,SCOOP+.1,SCOOP+.7,.10],[BACK,BACK+.6,BACK+.75,RET+.3,.06]]; squat[k]=[]; tilt[k]=[]; twist[k]=[];
    const reach=(t0,i)=>{ const g=i?-1:1; lean[k].push([t0,t0+.50,t0+.62,t0+1.05,m?.36:.32]); squat[k].push([t0,t0+.50,t0+.62,t0+1.05,m?.22:.10]); tilt[k].push([t0+.7,t0+1.0,t0+1.1,t0+1.5,g*.055]); twist[k].push([t0+.7,t0+1.0,t0+1.1,t0+1.5,g*.16]); };
    face[k]=[[0,'smile'],[DEMO,m?'focus':'smile'],[HIGH-.2,'smile'],[GO,'smile'],[GO+PER*3.2,'laugh'],[GO+PER*4.6,'smile'],[NOSE,'calm'],[BACK,'smile'],[RET+.2,'calm'],[WAKE,'smile'],[STAR-.1,'laugh'],[HOPE-1.4,'smile']];
    fx[k]=[[OPEN+.1,'flower',null,3],[STAR,'star']];
    /* 手：摘 → 往外往上舉高 → 放進竹簍 */
    const H=[[],[]], swing=(i,t0,big,at)=>{ const g=i?-1:1; H[i].push([t0,t0+.52,()=>at.clone()],[t0+.64,t0+1.12,[g*.215,big?.640:.560,.120]],[t0+1.14,t0+1.60,rim(k,0,g*.030,.030)]); };
    if(m){ reach(DEMO,0); H[0].push([DEMO+.05,PLUCK-.05,()=>plantAt('m',0,0)],[PLUCK+.05,HIGH,[.13,.660,.170]],[DOWN,PUT-.05,rim('m',0,.030,.030)],[PUT+.05,PUT+.6,null]); }
    for(const p of PICKS[k]){ reach(p.t,p.i); swing(p.i,p.t,p.c>=5,plantAt(k,p.i,p.x)); }
    for(const i of [0,1]){ const g=i?-1:1; H[i].push([DONE,SCOOP-.05,rim(k,0,g*.030,.004)],[SCOOP+.1,NOSE,[g*.052,.555,.205]],[BACK,RET-.1,rim(k,0,g*.030,.010)],[RET+.05,OPEN,[g*.285,.375,-.035]],
        [WAKE+.05,WAKE+.65,t=>{ const b=bask(k,t); return PP()[k].body.localToWorld(V(b.x+g*(m?.090:.084),b.y+.050,b.z-.018)).applyMatrix4(HH().S.matrixWorld.clone().invert()); }],[HOPE+.35,HOPE+.8,null]); }
    hands[k]=H; }
  return { jupKeep:true, cam:1.3, mateCam:1.2, camF:1.6, leanMax:.46, seconds:SEC, hops:[HOPA], hopEnd:HOPE, move, look, face, fx, hands, nod, lean, squat, tilt, twist,
    gaze:(k,t)=>.5*IN(DEMO,DEMO+.4,RET-.4,RET,t), run:(k,t)=>t<RUN[k]+secs([START[k],AT[k]],IN_SPD)?E(RUN[k]+.05,RUN[k]+.4,t):0,
    elbowPole:(k,t,i)=>t>RET&&t<WAKE+.3?V((i?-1:1)*.6,-.6,-.6):null,
    build(S,H){ const P={sprig:{},bunch:{},hop:[],mist:[]}, leaf=(g,x,y,z,ry,rz,s)=>{ const o=new THREE.Mesh(new THREE.SphereGeometry(1,7,5),teaLeaf); o.position.set(x,y,z); o.rotation.set(.25,ry,rz); o.scale.set(.0058*s,.023*s,.0032*s); o.castShadow=true; g.add(o); };
      for(const k of ['m','a']){ P.sprig[k]=[0,1].map(()=>{ const g=new THREE.Group(); leaf(g,0,.020,0,0,0,1); leaf(g,.012,.012,0,.4,-.75,1); leaf(g,-.012,.012,0,-.4,.75,1); g.visible=false; S.add(g); return g; });
        const b=new THREE.Group(); for(let i=0;i<15;i++){ const a=i*2.4, r=.024*Math.sqrt(i/15); leaf(b,cos(a)*r,.010+.010*(1-i/15),sin(a)*r,a,-cos(a)*.9,1.05); } b.visible=false; S.add(b); P.bunch[k]=b; }
      for(let i=0;i<12;i++){ const g=new THREE.Group(); leaf(g,0,0,0,0,0,.8); g.visible=false; S.add(g); P.hop.push(g); }
      /* 茶香：三條淡綠色的細煙，慢慢往旁邊飄 */
      for(let j=0;j<4;j++){ const pts=[]; for(let i=0;i<=8;i++) pts.push(V(i*.045-.18,.030*sin(i*1.15+j*1.7),.018*cos(i*.9+j))); const o=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.0055,6),new THREE.MeshBasicMaterial({color:'#bfe6a0',transparent:true,opacity:0,depthWrite:false})); o.visible=false; S.add(o); P.mist.push(o); } return P; },
    actor(k,t,A){ const O=teaOutfit(A,k), on=t>=DRESS&&t<HOPE+.62; O.show(on); if(on){ const n=PICKS[k].filter(p=>t>p.t+1.58).length; O.fill(min(1,(n+(k==='m'&&t>PUT?1:0))/N)*(1-.12*IN(SCOOP,SCOOP+.2,RET-.2,RET,t))); O.basket.position.copy(bask(k,t)); }
      if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.5,t))); },
    actorEnd(k,A){ A.teaOutfit?.show(false); },
    props(t,H,K,P){ let h=0; const plucks=[];
      for(const k of ['m','a']){ if(!PP()[k]?.on) continue; const L=[...PICKS[k].map(p=>({i:p.i,a:p.t+.55,b:p.t+1.58,at:plantAt(k,p.i,p.x)}))]; if(k==='m') L.push({i:0,a:PLUCK,b:PUT-.02,at:plantAt('m',0,0)}); const yaw=H.pos(k,t).yaw;
        P.sprig[k].forEach((g,i)=>{ const q=L.find(q=>q.i===i&&t>=q.a&&t<q.b); g.visible=!!q; if(q){ const s=1.35*E(q.a,q.a+.12,t)*(1-E(q.b-.10,q.b,t))+1e-3; g.position.copy(H.palm(k,i)).add(V(sin(yaw)*.010,.008,cos(yaw)*.010)); g.rotation.set(0,yaw,(i?-1:1)*-.25); g.scale.setScalar(s); } });
        for(const q of L) if(t>=q.a&&t<q.a+.6) plucks.push([q.at,t-q.a]);
        const b=P.bunch[k], s=E(SCOOP,SCOOP+.25,t)*(1-E(RET-.25,RET-.02,t)); b.visible=s>.02; if(b.visible){ b.position.copy(H.palms(k)).add(V(sin(yaw)*.012,.004,cos(yaw)*.012)); b.rotation.y=yaw; b.scale.setScalar(s*(k==='m'?1.15:1)); } }
      /* 摘下來那一刻，茶樹上的小葉子跳一下 */
      P.hop.forEach(g=>g.visible=false); for(const [at,u] of plucks) for(let j=0;j<3&&h<P.hop.length;j++){ const g=P.hop[h++], v=u/.6, a=j*2.1+at.x*40; g.visible=true; g.position.set(at.x+cos(a)*(.02+.035*v),at.y+.012+.075*4*v*(1-v)*(.7+.15*j)-.02*v,at.z+.02+sin(a)*(.015+.03*v)); g.rotation.set(v*5,a,v*4); g.scale.setScalar(1-.3*v); }
      P.mist.forEach((o,j)=>{ const u=(t-OPEN+.1-j*.42)/2.9; o.visible=u>0&&u<1; if(!o.visible) return; o.material.opacity=.62*IN(0,.25,.65,1,u); o.position.set((j%2?.20:-.20)+(-.10+.26*u)*(j%2?-1:1),.235+.075*j*.7+.10*u,.155+.02*(j%2)); o.rotation.z=.25*sin(u*3+j); });
      cam(H,IN(SHOW+.05,SHOW+.7,HOPE-1.5,HOPE-.7,t),V(0,.335,.02),1.04,.82,17); },
    end(){ camOff(); }
  }; };
def.soft=true;
export const TEAPICK={xPickTea:def};
export const TEAPICK_T={ARR,HOPA,DRESS,SEE,DEMO,PLUCK,HIGH,DOWN,PUT,GO,DONE,SCOOP,NOSE,BACK,RET,OPEN,WAKE,SHOW,STAR,HOPE,SEC};
