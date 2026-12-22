/* 12-23 06:03 家長：新符號不要每個都「很多小的一起冒出來」→ 一個符號一種演法（位置都是頭的座標：頭的中心在 0，半徑 .23，+z 是臉的方向）。
   彩虹＝一道大的，從左畫到右；咦＝一個大問號盪進來；拉炮＝頭兩邊真的拉炮，砰！碎片往外噴、翻轉著飄下來。
   都不從臉前面經過。呼叫：fx=symbolFx(頭,是不是Avery); fx(代號,開始後幾秒)；代號不是新符號就全部收起來。 */
import * as T from 'three';
import { faceCam } from './vip_face_cam.js?v=x1';
import { drawNew, isNew } from './vip_symbols_new.js?v=x1';
export const NEW_LEN={rainbow:3.0,ask:1.5,cheer:3.0,heart:2.8,note:2.4,sun:2.6,phew:1.9,paw:2.2,gift:2.4};
const PI=Math.PI, TAU=PI*2, cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), sm=x=>{ x=cl(x); return x*x*(3-2*x); }, back=x=>{ x=cl(x)-1; return 1+2.7*x*x*x+1.7*x*x; };
const cache=new Map();
function tex(key,w,h,draw){ if(cache.has(key)) return cache.get(key); const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d')); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; cache.set(key,t); return t; }
const big=k=>tex('big-'+k,256,256,g=>{ g.translate(128,128); g.scale(2,2); drawNew(k,g); });
const stroke=(g,w,c,f)=>{ g.lineWidth=w; g.strokeStyle=c; g.lineCap='round'; g.lineJoin='round'; g.beginPath(); f(); g.stroke(); }, dot=(g,x,y,r,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); };
const twinkle=()=>tex('tw',64,64,g=>{ g.translate(32,32); const p=r=>{ g.beginPath(); for(let i=0;i<8;i++){ const a=i*PI/4, q=i%2?r*.34:r; g.lineTo(q*Math.sin(a),-q*Math.cos(a)); } g.closePath(); g.fill(); }; g.lineJoin='round'; g.fillStyle='#ed9419'; p(30); g.fillStyle='#ffe95e'; p(22); });
/* 大彩虹：分 18 張，從左邊一路畫到右邊 */
const ARC=18, arc=n=>tex('arc'+n,512,280,g=>{ g.translate(256,262); const end=PI+PI*(n+1)/ARC, L=[['#fff6e2',226,62],['#ff7f88',222,13],['#ffae57',209,13],['#ffe262',196,13],['#86d595',183,13],['#79bdf3',170,13]]; g.lineCap='butt'; for(const [c,r,w] of L){ g.strokeStyle=c; g.lineWidth=c==='#fff6e2'?82:w+1; g.beginPath(); g.arc(0,0,c==='#fff6e2'?196:r,PI,end); g.stroke(); } });
const cloud=()=>tex('cloud',192,128,g=>{ const P=[[58,78,32],[96,58,40],[136,78,32],[96,84,34]]; for(const [x,y,r] of P) dot(g,x,y,r+7,'#8cc4ea'); for(const [x,y,r] of P) dot(g,x,y,r,'#ffffff'); });
/* 咦？（12-23 07:56 家長：原本的樣子太普通、不要淡入淡出，要像驚嘆號那樣「忽然」蹦出來一個）
   胖胖的彎鉤，頭粗尾細，下面的點是一顆小星星；和驚嘆號、星光同一組黃＋橘邊，但柔和一點 */
const askT=()=>tex('askT',256,320,g=>{ g.translate(128,0); const P=[], C=[128-128,100], N=44; for(let k=0;k<=N;k++){ const v=k/N; let x,y; if(v<.70){ const a=-PI*1.06+v/.70*PI*1.44; x=62*Math.cos(a); y=102+58*Math.sin(a); } else { const w=(v-.70)/.30, x0=62*Math.cos(PI*.38), y0=102+58*Math.sin(PI*.38); x=(1-w)*(1-w)*x0+2*w*(1-w)*-2+w*w*-2; y=(1-w)*(1-w)*y0+2*w*(1-w)*176+w*w*206; } P.push([x,y,(23+9*Math.sin(PI*Math.min(1,v/.75)))*(v<.70?1:1-.38*(v-.70)/.30)]); }
  const blob=(d,c)=>{ for(const [x,y,r] of P) dot(g,x,y,r+d,c); }, st=(d,c)=>{ g.save(); g.translate(0,266); g.beginPath(); for(let i=0;i<10;i++){ const a=i*PI/5+.12, q=i%2?15:29; g.lineTo(q*Math.sin(a),-q*Math.cos(a)); } g.closePath(); g.lineJoin='round'; g.fillStyle=g.strokeStyle=c; g.lineWidth=14+2*d; g.stroke(); g.fill(); g.restore(); };
  for(const [d,c] of [[13,'#fff6e2'],[7,'#d98436']]){ blob(d,c); st(d,c); } blob(-2,'#f8d468'); st(-2,'#f8d468'); stroke(g,9,'#fff0b8',()=>g.arc(0,102,64,PI*1.10,PI*1.42)); });
/* 拉炮筒：尖尾巴在下、開口在上 */
const popper=()=>tex('popper',160,224,g=>{ g.translate(80,0); const body=k=>{ g.beginPath(); g.moveTo(-50-k,40-k); g.lineTo(50+k,40-k); g.lineTo(11+k,190+k); g.lineTo(-11-k,190+k); g.closePath(); }; g.lineJoin='round'; g.fillStyle=g.strokeStyle='#c8691a'; g.lineWidth=8; body(4); g.fill(); g.stroke(); g.save(); body(0); g.clip(); g.fillStyle='#ffcf4d'; g.fillRect(-80,30,160,180); g.fillStyle='#ff7fa3'; for(let i=0;i<4;i++){ g.beginPath(); g.moveTo(-80,72+i*44); g.lineTo(80,40+i*44); g.lineTo(80,58+i*44); g.lineTo(-80,90+i*44); g.fill(); } g.restore(); g.fillStyle='#c8691a'; g.beginPath(); g.ellipse(0,40,56,15,0,0,TAU); g.fill(); g.fillStyle='#fff0c2'; g.beginPath(); g.ellipse(0,39,46,9,0,0,TAU); g.fill(); stroke(g,6,'#c8691a',()=>{ g.moveTo(0,196); g.quadraticCurveTo(14,206,2,218); }); });
const flash=()=>tex('flash',128,128,g=>{ g.translate(64,112); for(const [a,l] of [[-.85,52],[-.42,78],[0,94],[.42,78],[.85,52]]){ g.save(); g.rotate(a); stroke(g,15,'#f07a1c',()=>{ g.moveTo(0,-26); g.lineTo(0,-l); }); stroke(g,7,'#ffe95e',()=>{ g.moveTo(0,-26); g.lineTo(0,-l); }); g.restore(); } });
const ring=()=>tex('ring',128,128,g=>{ g.translate(64,64); g.scale(.98,.98); const p=()=>{ g.moveTo(0,46); g.bezierCurveTo(-62,4,-48,-46,-20,-42); g.bezierCurveTo(-6,-40,0,-28,0,-22); g.bezierCurveTo(0,-28,6,-40,20,-42); g.bezierCurveTo(48,-46,62,4,0,46); }; stroke(g,6,'#ff8fb0',p); });
const rays=()=>tex('rays',256,256,g=>{ g.translate(128,128); for(let i=0;i<12;i++){ g.save(); g.rotate(i*TAU/12); const l=i%2?100:116; stroke(g,24,'#ed9419',()=>{ g.moveTo(0,-84); g.lineTo(0,-l+4); }); stroke(g,12,'#ffe259',()=>{ g.moveTo(0,-84); g.lineTo(0,-l+4); }); g.restore(); } });
const sunface=()=>tex('sunface',256,256,g=>{ g.translate(128,128); dot(g,0,0,112,'#ed9419'); dot(g,0,0,97,'#ffe259'); for(const x of [-33,33]) stroke(g,10,'#51352B',()=>g.arc(x,-8,13,PI*1.12,PI*1.88)); stroke(g,10,'#51352B',()=>g.arc(0,10,27,.3,PI-.3)); g.fillStyle='rgba(255,120,120,.55)'; for(const x of [-60,60]){ g.beginPath(); g.ellipse(x,20,15,10,0,0,TAU); g.fill(); } });
const puffT=()=>tex('puffT',128,96,g=>{ const P=[[40,54,22],[66,44,27],[92,56,20]]; for(const [x,y,r] of P) dot(g,x,y,r+5,'#9ccbe8'); for(const [x,y,r] of P) dot(g,x,y,r,'#fff'); });
const boxT=()=>tex('boxT',256,256,g=>{ g.fillStyle='#a92a35'; g.beginPath(); g.roundRect(46,86,164,140,16); g.fill(); g.fillStyle='#ef5a63'; g.fillRect(58,98,140,116); g.fillStyle='#ffe259'; g.fillRect(110,98,36,116); });
const lidT=()=>tex('lidT',256,160,g=>{ g.fillStyle='#a92a35'; g.beginPath(); g.roundRect(32,88,192,56,14); g.fill(); g.fillStyle='#ff8088'; g.fillRect(43,98,170,36); g.fillStyle='#ffe259'; g.fillRect(108,98,40,36); for(const s of [-1,1]){ g.save(); g.translate(128,88); g.rotate(s*.62); stroke(g,34,'#d18b12',()=>g.ellipse(s*34,-14,27,15,0,0,TAU)); stroke(g,16,'#ffe259',()=>g.ellipse(s*34,-14,27,15,0,0,TAU)); g.restore(); } dot(g,128,86,21,'#d18b12'); dot(g,128,86,12,'#ffe259'); });
const CONF=[0xff5f8f,0xffd23f,0x4fb4f5,0x6fce7d,0xff9a3c,0xb388ff], NC=96, rnd=(i,k)=>{ const x=Math.sin(i*127.1+k*311.7)*43758.5453; return x-Math.floor(x); };

/* 手繪愛心（12-23 07:09 家長參考圖的感覺，自己畫的）：紅色蠟筆塗滿、左右不完全一樣、留幾道沒塗到的白，外面一圈奶油色才看得清楚。三種筆觸輪流用 */
const handHeart=n=>tex('hand'+n,256,256,g=>{ g.translate(128,132); g.scale(2.05,2.05); const w=[0,3,-3][n], p=()=>{ g.moveTo(1+w,45); g.bezierCurveTo(-26,24,-51,2,-45,-23); g.bezierCurveTo(-40,-44,-13,-42,-3,-17); g.bezierCurveTo(5,-45,33,-51,43,-31); g.bezierCurveTo(52,-9,24,24,1+w,45); g.closePath(); };
  stroke(g,17,'#fff6e2',p); stroke(g,6,'#d81f33',p); g.fillStyle='#e8293c'; g.beginPath(); p(); g.fill(); g.save(); g.beginPath(); p(); g.clip();
  for(let i=0;i<9;i++) stroke(g,3.4,i%2?'#f0465a':'#d41c30',()=>{ const x=-46+i*11+w; g.moveTo(x,-44+(i%3)*4); g.quadraticCurveTo(x+7,-6,x+19,42); });
  const S=[[[-34,-24,-29,-6,3.6],[-24,-1,-14,14,3],[27,-34,33,-18,4],[14,8,5,27,2.8]],[[-35,-18,-26,2,4],[22,-36,31,-26,3.2],[27,-12,15,10,3.2]],[[-31,-29,-34,-12,3.4],[-22,6,-8,23,3],[31,-28,24,-4,4]]][n]; for(const [a,b,c,d,k] of S) stroke(g,k,'#fff3ea',()=>{ g.moveTo(a,b); g.quadraticCurveTo((a+c)/2-2,(b+d)/2+2,c,d); }); g.restore(); });
/* x, y, 大小, 歪的角度, 第幾秒出來：頭上一顆最大，其他大大小小散在兩旁，都不在臉上 */
const HEARTS=[[.05,.47,.235,.16,0],[-.27,.41,.150,.34,.12],[.40,.30,.185,-.30,.22],[-.37,.17,.105,-.18,.36],[.55,.08,.110,.24,.46],[-.13,.68,.095,-.22,.56],[.31,.60,.080,.30,.66],[.47,-.17,.085,.28,.76]];
export function symbolFx(head,avery){
  let G=null, pool=[], n=0, conf=null; const z=avery?.95:1, side=avery?1:-1, M=new T.Matrix4(), Q=new T.Quaternion(), E=new T.Euler(), P=new T.Vector3(), S=new T.Vector3();
  const make=()=>{ G=new T.Group(); G.name='表情符號（新）'; head.add(G); };
  function sp(map,x,y,zz,w,h=w,rot=0,op=1){ if(op<=.01||w<=1e-4||h<=1e-4) return; let s=pool[n]; if(!s){ s=pool[n]=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false})); s.userData.keep=s.userData.noMerge=1; faceCam(s,head); G.add(s); } n++; s.visible=true; if(s.material.map!==map){ const fresh=!s.material.map; s.material.map=map; if(fresh) s.material.needsUpdate=true; } s.material.opacity=op; s.material.rotation=rot; s.position.set(x*z,y*z,zz); s.scale.set(w*z,h*z,1); s.renderOrder=n; }
  const D={
    rainbow(u,L){ const out=cl((L-u)*2.6), go=sm((u-.18)/.85), k=Math.min(ARC-1,Math.floor(go*ARC)), rise=.03*sm(u/L), w=1.13, h=w*280/512, y=.045+rise;
      if(u>.18) sp(arc(k),0,y+h/2,-.16,w,h,0,out*.97);
      const c0=back(u/.30), c1=back((u-.95)/.30); if(c0>0) sp(cloud(),-.433,y+.028,-.12,.24*c0,.16*c0,0,out); if(u>.95) sp(cloud(),.433,y+.028+.012*Math.sin(u*4),-.12,.24*c1,.16*c1,0,out);
      for(let i=0;i<4;i++){ const a=PI*(.86-.24*i), v=u-(1.15+i*.22); if(v>0&&v<.8) sp(twinkle(),.53*Math.cos(a),y+.03+.53*Math.sin(a),-.10,.085*Math.sin(PI*v/.8),undefined,v*1.4,out); } },
    ask(u,L){ /* 忽然蹦出來（.1 秒就到最大）→ 抖一下 → 停住 → 一下子縮掉。全程不透明，不淡入淡出 */
      const k=u<.10?1.28*(u/.10):u<.20?1.28-.36*(u-.10)/.10:u<.30?.92+.08*(u-.20)/.10:u>L-.10?Math.max(0,(L-u)/.10):1, sh=.16*Math.sin(u*38)*Math.exp(-u*5.5), tilt=-side*.20+sh, h=.40*k, x=side*.19, y=.275;
      sp(askT(),x-Math.sin(tilt)*h*.5,y+Math.cos(tilt)*h*.5,.10,h*.8,h,tilt); },
    cheer(u,L){ const BANG=.42, out=cl((L-u)*3.2), v=u-BANG;
      for(const s of [-1,1]){ const pop=back(u/.24), pull=u<BANG?.022*sm((u-.2)/.2)+.010*Math.sin(u*46)*sm((u-.2)/.1):-.05*Math.exp(-v*9), gone=cl((1.75-u)*5), tilt=-s*.52, bx=s*.335, by=.25; const w=.125*pop*(u<BANG?1-.10*sm((u-.2)/.2):1+.14*Math.exp(-v*12));
        sp(popper(),bx-s*pull*.5,by-pull,.11,w,.175*pop,tilt,gone); if(v>0&&v<.22) sp(flash(),bx+s*.092,by+.150,.13,.20*(.6+.4*v/.22),undefined,tilt,1-v/.22); }
      if(v<=0||v>L-BANG){ conf.visible=false; return; } conf.visible=true;
      for(let i=0;i<NC;i++){ const s=i%2?1:-1, a=-.10+1.15*rnd(i,1), sp0=.95+1.25*rnd(i,2), dr=2.3+.8*rnd(i,3), q=(1-Math.exp(-dr*v))/dr, long=i%5===0;
        const x=s*(.425+Math.sin(a)*sp0*q+.030*Math.sin(v*4+i)), zz=.14+(rnd(i,4)-.62)*.75*q, y=.39+Math.cos(a)*sp0*1.05*q-(.40+.16*rnd(i,5))*Math.max(0,v-.10)*Math.min(1,v*1.4);
        /* 往中間飄的從頭「後面」落下去，被頭擋住，不會落到臉前面，也不會卡在頭上排成一條（12-23 06:59 家長截圖） */
        const mid=rnd(i,6)<.30, X=mid?s*(.425-(.37*rnd(i,7)+.03)*sm(v/.6)):x, Y=y, k=(long?.023:.034)*z*Math.min(1,v*14)*out;
        E.set(v*(5+5*rnd(i,9))+i,v*(3+4*rnd(i,10)),v*(2+3*rnd(i,11))+i*2); Q.setFromEuler(E); M.compose(P.set(X*z,Y*z,mid?-.30-.25*rnd(i,4):zz),Q,S.set(k,k*(long?3.6:1.35),k)); conf.setMatrixAt(i,M); }
      conf.instanceMatrix.needsUpdate=true; },
    heart(u,L){ HEARTS.forEach(([x,y,w,a,t0],i)=>{ const v=u-t0; if(v<=0) return; const out=cl((L-.35+i*.05-u)*4), beat=i?0:[.55,.80,1.45,1.70].reduce((q,b)=>{ const e=u-b; return q+(e>0&&e<.30?.17*Math.sin(PI*e/.30):0); },0), k=back(v/.26)*(1+beat);
      sp(handHeart(i%3),side*x*(1+.05*v),y+.045*v+.010*Math.sin(u*3.4+i*1.9),.09,w*k,undefined,side*(a+.10*Math.sin(u*3.1+i*2.3)),out); }); },
    note(u){ for(let i=0;i<3;i++){ const v=(u-i*.42)/1.5; if(v<=0||v>=1) continue; sp(big('note'),side*(.27+.20*v+.035*Math.sin(v*9)),.02+.50*v,.11,(.15+.03*(i%2))*back(v/.18),undefined,.28*Math.sin(v*10+i),cl((1-v)*5)); } },
    sun(u,L){ const out=cl((L-u)*3), r=back(u/.55), y=.10+.30*r; sp(rays(),0,y,-.20,.52,undefined,u*.7,out*cl(u*4)); sp(sunface(),0,y,-.19,.31*(1+.03*Math.sin(u*7)),undefined,.06*Math.sin(u*3),out); },
    phew(u,L){ const a=sm(u/.22), v=sm((u-.25)/.75); sp(big('phew'),side*(.245+.05*v),.20-.20*v,.11,.15*a,.15*a*(1+.15*v),side*-.12,cl((1.15-u)*6)); const q=(u-.75)/(L-.75); if(q>0&&q<1) sp(puffT(),side*(.27+.20*q),-.075+.07*q,.13,.11+.10*q,(.11+.10*q)*.75,0,cl(q*8)*cl((1-q)*3)); },
    paw(u,L){ const out=cl((L-u)*4); for(let i=0;i<5;i++){ const v=u-i*.24; if(v<=0) continue; const a=side*(-1.02+.51*i), R=i%2?.40:.465; sp(big('paw'),R*Math.sin(a),.03+R*Math.cos(a),.09,.105*(1+.55*Math.exp(-v*16)),undefined,-a-side*PI/2*.55,out*cl(v*14)*cl(1.35-v*.35)); } },
    gift(u,L){ const out=cl((L-u)*4), OPEN=1.05, dr=u<.26?(1-u/.26)**2*.30:0, sh=u>.45&&u<OPEN?.13*Math.sin(u*38):0, v=u-OPEN, y=.40+dr, w=.23*(u<.12?u/.12:1); if(v>0) for(let i=0;i<5;i++){ const a=-1.1+i*.55, q=cl(v/.9); sp(twinkle(),Math.sin(a)*.30*q,y+.06+Math.cos(a)*.26*q-.06*q*q,.08,.085*Math.sin(PI*Math.min(1,v/1.0)),undefined,v*2+i); } sp(boxT(),0,y,.09,w,undefined,sh,out); const lift=v>0?.13*(1-Math.exp(-v*6)):0; sp(lidT(),v>0?side*.05*sm(v/.4):-Math.sin(sh)*.08,y+.062+lift,.10,w,w*.625,sh+(v>0?-side*.35*sm(v/.3):0),out); },
  };
  return (k,u)=>{ const on=k&&isNew(k)&&u>=0&&u<NEW_LEN[k]; if(!on){ if(G) G.visible=false; return; } if(!G) make(); G.visible=true; G.userData.kind=k; n=0;
    if(k==='cheer'&&!conf){ conf=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false}),NC); faceCam(conf,head); conf.userData.keep=conf.userData.noMerge=1; conf.raycast=()=>{}; const c=new T.Color(); for(let i=0;i<NC;i++) conf.setColorAt(i,c.set(CONF[i%CONF.length])); G.add(conf); } if(conf) conf.visible=false;
    D[k](u,NEW_LEN[k]); for(let i=n;i<pool.length;i++) pool[i].visible=false; };
}
