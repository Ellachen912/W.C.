/* 12-24 家長：「做動作的時候，要注意鏡頭位置，找不會遮蔽鏡頭的角度」。
   市長、Avery 做動作時，自動挑一個看得到臉、中間沒有東西擋住的角度；擋住了就慢慢轉開。遊戲的跟隨鏡頭（index.html）和驗收頁（review.js）共用。
   做法：在建築正前方左右 42 度內試 21 個角度，每次只試一個（很省），記住每個角度看得到幾成；現在的角度被擋住、別的明顯比較好，才換過去。 */
import * as THREE from 'three';
import { blocked } from './fast_ray.js?v=1226';
const D=Math.PI/180, YAW=[0,-14,14,-28,28,-42,42], EL=[24,33,43], ray=new THREE.Raycaster(), eye=new THREE.Vector3(), dir=new THREE.Vector3(), box=new THREE.Box3();
const near=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
/* 人真正在哪裡：左右前後看身體，高度看腳 */
export function whereIs(p,out){ const y=p.obj.getWorldPosition(out).y; if(p.body){ p.body.getWorldPosition(out); out.y=y; } return out; }
/* 12-24 家長同意：看不清楚的小地方，那一段鏡頭拉近。動作每一格寫 globalThis.__actClose={k:0～1, at:世界座標}，演完寫 0。遊戲和驗收頁都從這裡拿 */
/* 01-02 家長：iPad 看動作時鏡頭太近，全部一起退遠一點。螢幕越寬退越多，手機直拿不變；所有動作都讀這一個數字（WIDE_BACK：.18＝退 18%） */
export const WIDE_BACK=.18, roomy=cam=>1+WIDE_BACK*Math.max(0,Math.min(1,(cam.aspect-.6)/.4));
export const closeUp=()=>{ const c=globalThis.__actClose; return c&&!c.cine&&c.k>.001?c:null; }, CLOSE=.56;   // 最近時的距離剩幾成
/* 12-25 家長看動物森友會：人轉正面、東西舉出來的時候，鏡頭很快推近、壓低到接近平視，停住給人看，再退回來。
   動作寫 globalThis.__actClose={cine:1,k,at,yaw,el,w,h}：k 0～1、at 看哪裡、yaw 從哪一面看、el 高度角、w/h 畫面至少要看到多寬多高。
   pre：每一格一開始先還原成原本的鏡頭；post：最後才把鏡頭疊上去，所以平常的鏡頭完全不受影響 */
export function createCine({maxDistance=14}={}){ let sv=null, g=0; const o0=new THREE.Vector3(), o1=new THREE.Vector3(); return {
  pre(cam,ctl){ if(sv){ cam.position.copy(sv.p); ctl.target.copy(sv.t); sv=null; } }, clear(){ sv=null; g=0; },
  post(cam,ctl,dt,ok,distanceLimit=maxDistance){ const c=globalThis.__actClose, on=!!(c&&c.cine&&c.k>.001); g=Math.max(0,Math.min(1,g+(ok&&on?dt*3:-dt*3))); if(!on||g<=0) return; const k=c.k*g, T=Math.tan(cam.fov*Math.PI/360), D=Math.max(c.w/(2*T*cam.aspect),c.h/(2*T))*roomy(cam);
    sv={p:cam.position.clone(),t:ctl.target.clone()}; o0.copy(cam.position).sub(ctl.target); const l0=o0.length(); if(l0>distanceLimit){ sv=null; return; } o1.set(Math.sin(c.yaw)*Math.cos(c.el),Math.sin(c.el),Math.cos(c.yaw)*Math.cos(c.el)); o0.divideScalar(l0).lerp(o1,k).normalize(); ctl.target.lerp(c.at,k); cam.position.copy(ctl.target).addScaledVector(o0,l0*Math.pow(D/l0,k)); cam.lookAt(ctl.target); } }; }
export function createActView(){
  let key=null, list=[], cur=0, n=0, bad=0, wait=0, yaw=0, el=EL[0]*D, vy=0, ve=0, swing=0;
  const cand=[]; for(const e of EL) for(const y of YAW) cand.push({y:y*D,e:e*D,s:-1});
  /* 會擋住的東西：這棟建築（含院子）裡看得見、不透明的東西，不算兩個人自己和手上的道具 */
  function gather(groups,people){ list=[]; const own=new Set(people.map(p=>p.obj)); const walk=o=>{ if(!o.visible||own.has(o)||o.userData.actStage||o.isSprite) return; if(o.isMesh&&!o.isSkinnedMesh){ const m=Array.isArray(o.material)?o.material[0]:o.material; if(m&&m.visible!==false&&!(m.transparent&&m.opacity<.5)) list.push(o); } for(const c of o.children) walk(c); }; groups.forEach(walk);
    /* 平平貼在地上的不會擋人 */ list=list.filter(o=>{ if(!o.geometry) return false; box.setFromObject(o); return box.max.y-groups[0].position.y>.12; }); }
  const pts=[]; function points(people){ pts.length=0; for(const p of people){ const o=p.obj, h=p.mayor?.42:.34, s=Math.sin(o.rotation.y), c=Math.cos(o.rotation.y), q=whereIs(p,new THREE.Vector3());
      pts.push([q.clone().add(new THREE.Vector3(0,h*.95,0)),2,p],[q.clone().add(new THREE.Vector3(s*.10,h*.50,c*.10)),1.5,p],[q.clone().add(new THREE.Vector3(c*.07,h*.18,-s*.07)),.6,p],[q.clone().add(new THREE.Vector3(-c*.07,h*.18,s*.07)),.6,p]); } }
  function score(k,at,front,dist){ const y=front+k.y, h=Math.cos(k.e)*dist; eye.set(at.x+Math.sin(y)*h,at.y+Math.sin(k.e)*dist,at.z+Math.cos(y)*h); let see=0, all=0;
    /* 人的左右兩邊也要空，畫面旁邊才不會被柱子、樹叢佔掉 */
    const n0=pts.length; for(const d of [-.42,.42]) pts.push([new THREE.Vector3(at.x+Math.cos(y)*d,at.y,at.z-Math.sin(y)*d),.9]);
    for(const [q,w] of pts){ all+=w; dir.copy(q).sub(eye); const l=dir.length(); ray.set(eye,dir.divideScalar(l)); ray.near=.05; ray.far=l-.07; if(!blocked(ray,list)) see+=w; }
    pts.length=n0; k.see=see/all; k.s=k.see-.10*Math.abs(k.y)-.10*(k.e-EL[0]*D); return k; }
  return {
    get yaw(){ return yaw; }, get el(){ return el; }, get see(){ return cand[cur].see; }, cand,
    reset(){ key=null; },
    /* groups 這棟建築和附近的建築、people [{obj,mayor}]、at 看的點、front 正前方角度、dist 距離；回傳要用的角度（世界座標的左右角、高度） */
    tick(dt,{groups,people,at,front,dist,id,from}){
      const fresh=key!==id; if(fresh){ key=id; gather(groups,people); cur=0; n=0; bad=0; wait=0; vy=ve=0; for(const k of cand) k.s=-1; }
      points(people);
      if(fresh){ const F=cand.slice(0,8); for(const k of F) score(k,at,front,dist); cur=cand.indexOf(F.sort((a,b)=>b.s-a.s)[0]); yaw=front+cand[cur].y; el=cand[cur].e; }
      else if((wait+=dt)>.07){ wait=0; n++; score(n%2?cand[cur]:cand[(n>>1)%cand.length],at,front,dist);
        const c=cand[cur]; let b=cur; for(let i=0;i<cand.length;i++) if(cand[i].s>cand[b].s) b=i;
        /* 被擋住（看不到八成）才換，而且要連續擋一下下；不會動不動就轉 */
        bad=c.see<.85&&cand[b].s>c.s+.12?bad+1:0; if(bad>=3){ cur=b; bad=0; } }
      if(globalThis.__actClose?.front){ cur=0; if(fresh){ yaw=front; el=cand[0].e; } }   /* 站位已經量過正面沒有東西擋 → 鏡頭一直在正前方，不要自己轉 */
      /* 12-31 家長：採茶是背對平常的鏡頭 → 開始做動作時，鏡頭從原本的方向繞著兩個人轉過去看臉，不是直直飛過去穿過人 */
      if(fresh){ swing=0; if(from!=null&&Math.abs(near(front,from))>1.05){ yaw=from; swing=1; } }
      if(swing&&Math.abs(near(front+cand[cur].y,yaw))<.06) swing=0;
      const ty=near(front+cand[cur].y,yaw), te=cand[cur].e-el, a=1-Math.exp(-dt*5); vy+=(ty*2.2-vy)*a; ve+=(te*2.2-ve)*a; const cap=swing?1.05:.6; yaw+=Math.max(-cap,Math.min(cap,vy))*dt; el+=Math.max(-cap,Math.min(cap,ve))*dt;
      return {yaw,el}; } }; }
