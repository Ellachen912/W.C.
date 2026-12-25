globalThis.GN=['vipShop'];
/* 正常遊戲：讓兩人從遠處自己走過去做，做完自己離開 */
const life=__life();await new Promise(r=>setTimeout(r,12000));const T=__T,cam=__wc.camera,out=[];let t=performance.now()/1000;const S=()=>life.reviewState();const V=new T.Vector3();
const tick=()=>{t+=1/30;for(const f of __wc.anims)f(t,1/30);life.update(1/30,t,V,390,700)};
for(let i=0;i<300;i++)tick();
for(const gn of globalThis.GN){let m=S().m,a=S().a,log='',err='';try{life.visits.reviewStop(m);life.visits.reviewStop(a);life.visits.resetChain(m);const pid=life.visits.findGroup(m,a,gn);if(!pid){out.push(gn+' 找不到');continue}const nd=life.visits.doorNode(pid);const N=life.WALK.nodes.filter(n=>{const d=Math.hypot(n.x-nd.x,n.z-nd.z);return d>3&&d<7}),q=N[0]||nd;m.place(q.x,q.z);a.place(q.x+.1,q.z);
let ok=false;for(let k=0;k<200&&!ok;k++){ok=life.trip(pid,null,gn);tick()}if(ok)out.push('出發時下雨='+(()=>{let v=false;__wc.scene.traverse(o=>{if(o.isLineSegments&&o.material?.color?.getHexString()==='cfe6f5')v=o.visible});return v})());if(!ok){out.push(gn+' 沒出發 正在下雨='+(()=>{let v=false;__wc.scene.traverse(o=>{if(o.isLineSegments&&o.material?.color?.getHexString()==='cfe6f5')v=o.visible});return v})()+' '+m._why+' '+a._why+' '+pid+' 起點'+[q.x,q.z].map(v=>v.toFixed(1))+' 門'+[nd.x,nd.z].map(v=>v.toFixed(1)));continue}
let ph='',t0=0,pm=null,pa=null,mj=0,show=0,shows=0,maxJ='';for(let i=0;i<30*420;i++){tick();t0+=1/30;const s=S(),v=s.mv,p=v?v.phase:'free';if(p!==ph){log+=' '+p+'@'+t0.toFixed(0);ph=p}const h=__xshow().show;if(h){show=h.t}for(const [w,k] of [[m,'m'],[a,'a']]){const c=w.P.obj.position,o=k==='m'?pm:pa;if(o){const d=c.distanceTo(o);if(d>.12){mj++;if(mj<4)maxJ+=k+'@'+t0.toFixed(1)+':'+d.toFixed(2)+' '}}if(k==='m')pm=c.clone();else pa=c.clone()}if(p==='free'&&t0>5||!v&&t0>5)break;if(v&&v.gname!==gn){log+=' →'+v.gname;break}}
out.push(gn+log+' 演到'+show.toFixed(1)+' 瞬移'+mj+' '+maxJ)}catch(e){out.push(gn+' ERR '+e.stack.slice(0,200))}}
return out.join('\n')+'\n人數 '+life.walkers.length
