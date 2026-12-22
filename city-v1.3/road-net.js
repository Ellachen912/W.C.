/* 單行道（家長 2026-12-22 確認樣張）：車道寬 1.3、沒有分隔線，只畫方向箭頭；人行道往馬路那邊加寬 .15。六角格大小不變。
   這裡只排「每條路往哪個方向開」：
   - 六角格分成三種（像蜂巢塗三個顏色，相鄰的顏色都不同），第一種格子外圍一律同一個方向繞圈，另外兩種中間的路跟著第二種繞。
   - 城市邊緣、機場或大建築把路拿掉的地方，再翻轉幾條路，保證從任何一條路都開得到其他路（沒有死路、不會對撞）。
   - 只有一條路進出的死巷，車子不開進去。 */
export const WALK_ADD=.15;
const reach=(n,adj,s,ban)=>{ const seen=new Uint8Array(n), st=[s]; seen[s]=1; while(st.length){ const u=st.pop(); for(const e of adj[u]) if(e.id!==ban&&!seen[e.to]){ seen[e.to]=1; st.push(e.to); } } return seen; };
function scc(n,edges,dir,on){ const out=Array.from({length:n},()=>[]), inn=Array.from({length:n},()=>[]);
  edges.forEach((e,i)=>{ if(!on[i]) return; const [a,b]=dir[i]?[e.a,e.b]:[e.b,e.a]; out[a].push({to:b,id:i}); inn[b].push({to:a,id:i}); });
  const id=new Int32Array(n).fill(-1); let c=0;
  for(let s=0;s<n;s++){ if(id[s]>=0||!(out[s].length+inn[s].length)) continue; const f=reach(n,out,s,-1), g=reach(n,inn,s,-1); for(let i=0;i<n;i++) if(f[i]&&g[i]) id[i]=c; c++; } return {id,c}; }
/* nodes[i].nb：現在有哪些路（不分方向）→ 填好 nodes[i].out（開得出去的路）；回傳每條路的方向，給箭頭用 */
export function orient(nodes,hexes,H){
  const n=nodes.length, edges=[]; nodes.forEach((p,a)=>{ p.out=[]; for(const b of p.nb) if(b>a) edges.push({a,b}); });
  const adj=Array.from({length:n},()=>[]); edges.forEach((e,i)=>{ adj[e.a].push({to:e.b,id:i}); adj[e.b].push({to:e.a,id:i}); });
  const on=edges.map((e,i)=>!!reach(n,adj,e.a,i)[e.b]);                                 // 死巷（拿掉它就斷開的路）不開車
  const color=h=>((h.c+2*(h.r-(h.c+(h.c&1))/2))%3+3)%3;
  const dir=edges.map(e=>{ const A=nodes[e.a], B=nodes[e.b], x=(A.x+B.x)/2, z=(A.z+B.z)/2; let best=null;
    for(const h of hexes){ if(h.extra||Math.abs(Math.hypot(h.x-x,h.z-z)-H/2)>.2) continue; if(!best||color(h)<color(best)) best=h; }
    if(!best) return true; const s=((A.x-best.x)*(B.z-best.z)-(A.z-best.z)*(B.x-best.x))>0; return color(best)===2?!s:s; });
  let k=scc(n,edges,dir,on), comps=(()=>{ let c=0; const seen=new Uint8Array(n), ad=Array.from({length:n},()=>[]); edges.forEach((e,i)=>{ if(on[i]){ ad[e.a].push({to:e.b,id:i}); ad[e.b].push({to:e.a,id:i}); } });
    for(let s=0;s<n;s++) if(!seen[s]&&ad[s].length){ c++; reach(n,ad,s,-1).forEach((v,i)=>{ if(v) seen[i]=1; }); } return {c,ad}; })();
  for(let g=0;g<80&&k.c>comps.c;g++){ let bi=-1, bk=k; edges.forEach((e,i)=>{ if(!on[i]) return; dir[i]=!dir[i]; const t=scc(n,edges,dir,on); if(t.c<bk.c){ bk=t; bi=i; } dir[i]=!dir[i]; }); if(bi<0) break; dir[bi]=!dir[bi]; k=bk; }
  if(k.c>comps.c){                                                                       // 保險：深度優先，樹往下、回邊往上，一定全部連得到
    const num=new Int32Array(n).fill(-1), used=new Uint8Array(edges.length); let t=0;
    for(let s=0;s<n;s++){ if(num[s]>=0||!comps.ad[s].length) continue; const st=[[s,0]]; num[s]=t++;
      while(st.length){ const top=st[st.length-1], u=top[0], e=comps.ad[u][top[1]++]; if(!e){ st.pop(); continue; } if(used[e.id]) continue; used[e.id]=1; dir[e.id]=edges[e.id].a===u; if(num[e.to]<0){ num[e.to]=t++; st.push([e.to,0]); } } }
    k=scc(n,edges,dir,on); }
  const flow=[]; edges.forEach((e,i)=>{ if(!on[i]) return; const [a,b]=dir[i]?[e.a,e.b]:[e.b,e.a]; nodes[a].out.push(b); flow.push([a,b]); });
  return {flow,ok:k.c===comps.c,comps:comps.c,closed:edges.length-flow.length};
}
/* 每個路口離目標（ok）最近還要開幾條路 */
export function stepsTo(nodes,ok){ const d=new Int32Array(nodes.length).fill(9999), q=[], inn=nodes.map(()=>[]); nodes.forEach((p,a)=>p.out.forEach(b=>inn[b].push(a)));
  nodes.forEach((p,i)=>{ if(ok(i)&&p.out.length){ d[i]=0; q.push(i); } }); for(let i=0;i<q.length;i++) for(const a of inn[q[i]]) if(d[a]===9999){ d[a]=d[q[i]]+1; q.push(a); } return d; }
