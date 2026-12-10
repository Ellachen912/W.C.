/* 市長的家：貓和狗的散步路線（Lv1–5）。座標＝市長的家的地塊座標（z 朝街道，大門在 [0,3.43]）。
   市長、Avery、居民、郵差走的路線在 visits/mayor.js（右邊繞噴水池，Lv5 另有左邊涼亭），所以：
   ① 貓、狗只待在「步道兩側的草地」，離人走的點 ≥ .5；
   ② 萬一有人走近（< .75），貓狗會自己讓開一點，人走過去再回來。
   聖誕積雪（festival_mayor_xmas.js）也讀同一份路線，沿線挖掉積雪，不會陷進雪裡。 */
const arc=(cx,cz,R,a0,a1,n=7)=>{ const o=[]; for(let i=0;i<n;i++){ const a=(a0+(a1-a0)*i/(n-1))*Math.PI/180; o.push([+(cx+Math.cos(a)*R).toFixed(2),+(cz+Math.sin(a)*R).toFixed(2)]); } return o; };
const CAT_L=[[-.55,1.1],[-.85,1.1],[-.9,1.45],[-.65,1.55],[-.55,1.3]];          // 步道左邊、噴水池後面的草地（Lv1–4）
const R=[0,.95,.98,1.05,1.15,1.2];
export const PET={
  1:{cat:{pts:CAT_L,loop:true},dog:{pts:arc(0,2.0,R[1],150,190),loop:false}},
  2:{cat:{pts:CAT_L,loop:true},dog:{pts:arc(0,2.0,R[2],150,190),loop:false}},
  3:{cat:{pts:CAT_L,loop:true},dog:{pts:arc(0,2.0,R[3],150,190),loop:false}},
  4:{cat:{pts:CAT_L,loop:true},dog:{pts:arc(0,2.0,R[4],150,190),loop:false}},
  /* Lv5 左邊被涼亭、花圃、噴水池佔滿 → 貓在噴水池左後方的小草地，狗在右前角草地（最顯眼的位置） */
  5:{cat:{pts:[[-1.1,1.0],[-.75,1.05],[-.72,1.4],[-1.05,1.42]],loop:true},dog:{pts:[[1.2,1.2],[1.5,1.2],[1.5,1.45],[1.2,1.45]],loop:true}},
};
/* 12-10 家長：貓狗走的位置會和聖誕擺設衝突 → 聖誕期間另外一套路線。
   聖誕的雪橇隊（Lv1–4）斜放在步道左邊（雪橇靠房子左邊、麋鹿朝前面步道），原本狗繞噴水池左邊那段會撞到麋鹿，
   所以聖誕期間狗改到步道右邊、人走的路線外側的草地（Lv4 那邊有兩棵檸檬樹，再往前一點）；貓留在步道左邊、雪橇隊和步道中間。
   Lv2 若雪橇改放右邊（方案 B），狗照平常繞噴水池左邊。Lv5 雪橇在左前方，原本的路線碰不到，不改。 */
export const XMAS_SLEIGH_LV2=(()=>{ try{ return new URLSearchParams(location.search).get('sleigh')==='b'?'b':'a'; }catch(e){ return 'a'; } })();   // 家長還沒選，預覽用 ?sleigh=b 看方案 B
const DOG_R=[[1.55,1.7],[1.95,1.75],[1.95,2.3],[1.55,2.35]], DOG_R4=[[1.6,2.05],[1.9,2.1],[1.85,2.6],[1.55,2.6]];
export const PET_XMAS={
  1:{cat:{pts:CAT_L,loop:true},dog:{pts:DOG_R,loop:true}},
  2:XMAS_SLEIGH_LV2==='b'?PET[2]:{cat:{pts:CAT_L,loop:true},dog:{pts:DOG_R,loop:true}},
  3:{cat:{pts:CAT_L,loop:true},dog:{pts:DOG_R,loop:true}},
  4:{cat:{pts:CAT_L,loop:true},dog:{pts:DOG_R4,loop:true}},
  5:PET[5],
};
export const petRoutes=(lv,xmas)=>(xmas?PET_XMAS:PET)[lv];
const rnd=(a,b)=>a+Math.random()*(b-a);
export function patrol(pet,move,anims,route,o){
  const pts=route.pts, n=pts.length, speed=o.speed, pause=o.pause;
  let i=1,dir=1,wait=rnd(0,2),px=pts[0][0],pz=pts[0][1],ox=0,oz=0,head=0,tick=0,near=null;
  const wp=new Float32Array(3), pp=new Float32Array(3), tmp={x:0,y:0,z:0};
  const V=new (pet.position.constructor)();
  pet.position.set(px,0,pz);
  anims.push((time,dt)=>{
    dt=Math.min(dt||0,.1);
    tick-=dt;
    if(tick<=0){ tick=.25; near=null;                                              // 找附近的人（世界座標）
      const P=window.__wcPeople&&window.__wcPeople(); if(P){ pet.getWorldPosition(V); let best=.75;
        for(const q of P){ const ob=q.obj; if(!ob||!ob.visible) continue; const e=ob.matrixWorld.elements, d=Math.hypot(e[12]-V.x,e[14]-V.z); if(d<best){ best=d; near=[V.x-e[12],V.z-e[14],d]; } } } }
    let moving=false;
    if(near){                                                                       // 有人走近：往反方向讓開（離路線最多 .4）
      const [dx,dz,d]=near, k=Math.hypot(dx,dz)||1, step=speed*1.6*dt;
      /* 世界座標的方向轉回地塊座標：地塊沒有旋轉，直接用 */
      const nx=ox+dx/k*step, nz=oz+dz/k*step, l=Math.hypot(nx,nz), c=l>.4?.4/l:1; ox=nx*c; oz=nz*c; moving=true;
    }else{
      if(Math.hypot(ox,oz)>.01){ const l=Math.hypot(ox,oz), s=Math.min(l,speed*dt); ox-=ox/l*s; oz-=oz/l*s; moving=true; }
      else if(wait>0){ wait-=dt; }
      else{
        const tx=pts[i][0], tz=pts[i][1], dx=tx-px, dz=tz-pz, d=Math.hypot(dx,dz);
        if(d<.03){ if(route.loop) i=(i+1)%n; else { if(i+dir<0||i+dir>=n) dir=-dir; i+=dir; }
          if(Math.random()<(route.loop?(o.rest||.45):.2)||(!route.loop&&(i===0||i===n-1))) wait=rnd(pause*.6,pause*1.4); }
        else{ const s=Math.min(d,speed*dt); px+=dx/d*s; pz+=dz/d*s; head=Math.atan2(dx,dz); moving=true; }
      }
    }
    pet.position.set(px+ox,0,pz+oz);
    let dh=head-pet.rotation.y; dh=Math.atan2(Math.sin(dh),Math.cos(dh)); pet.rotation.y+=dh*Math.min(1,dt*6);
    move(time,moving?Math.sin(time*7):0);
  });
}
