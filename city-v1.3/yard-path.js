/* 庭院繞路（12-22 家長錄影：跟小狗玩時，市長先站好，Avery 被擋在旁邊一直進不去）。
   平常的讓路照 vip-yard-avoid.js；走不過去超過一小段時間，才用這裡找一條真的走得通的路：
   在庭院裡一小格一小格找，避開對方和庭院的東西，不穿過市長或 Avery。 */
const D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const near=(p,a,b)=>{const x=b.x-a.x,z=b.z-a.z,l=x*x+z*z,t=l?Math.max(0,Math.min(1,((p.x-a.x)*x+(p.z-a.z)*z)/l)):0;return Math.hypot(a.x+x*t-p.x,a.z+z*t-p.z);};
/* inside（12-24）：繞路的中間點都要在庭院裡，不然走出界線又被拉回來，會原地定住 */
/* p 現在位置、q 要去的點、m 對方；valid(a,b)＝這一小段沒有撞到庭院的東西 */
export function findYardPath({p,q,m,valid,body,strict=false,inside=null}){   // strict（12-23，小狗用）：頭尾兩段也要檢查 valid，不會拉直穿過人
  const S=.09, N=strict?92:46, half=N>>1, r0=Math.min(body,D(p,m)-.004), r1=Math.min(body,D(q,m)-.004);
  const free=(a,b)=>{const r=Math.min(D(a,p)<.2?r0:body,D(b,q)<.2?r1:body);return near(m,a,b)>=r||D(a,m)<r&&D(b,m)>D(a,m);};
  const ok=(a,b)=>(!inside||D(b,q)<1e-6||inside(b))&&free(a,b)&&(!strict&&(D(b,q)<.3||D(a,p)<.12)||valid(a,b));
  const at=k=>({x:p.x+((k%N)-half)*S,z:p.z+(Math.floor(k/N)-half)*S}), s=half*N+half;
  const g=new Float32Array(N*N).fill(Infinity), from=new Int32Array(N*N).fill(-1), done=new Uint8Array(N*N), open=[s]; g[s]=0;
  while(open.length){
    let bi=0,bf=Infinity; for(let i=0;i<open.length;i++){const f=g[open[i]]+D(at(open[i]),q);if(f<bf){bf=f;bi=i;}}
    const k=open.splice(bi,1)[0]; if(done[k])continue; done[k]=1; const a=at(k);
    if(D(a,q)<S*1.5&&ok(a,q)){
      const path=[q]; for(let c=k;c!==s;c=from[c])path.unshift(at(c));
      const out=[]; let cur=p; for(let i=0;i<path.length;){let j=path.length-1;while(j>i&&!ok(cur,path[j]))j--;out.push(path[j]);cur=path[j];i=j+1;}   // 拉直，不走鋸齒
      return out;
    }
    const c=k%N,w=Math.floor(k/N);
    for(let dx=-1;dx<2;dx++)for(let dz=-1;dz<2;dz++){ if(!dx&&!dz||c+dx<0||c+dx>=N||w+dz<0||w+dz>=N)continue;
      const n=k+dx+dz*N; if(done[n])continue; const b=at(n),d=g[k]+Math.hypot(dx,dz)*S; if(d<g[n]&&ok(a,b)){g[n]=d;from[n]=k;open.push(n);} }
  }
  return null;
}
