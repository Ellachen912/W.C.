// 吃東西的店用（12-30）：停頓（兩人都不動）、道具瞬移、手搆不到、頭距、東西互相穿、吃完東西留桌上
const T=__T,life=__life(),RV=__review,C=__wc,V=()=>new T.Vector3();RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,900));
const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
const err={},froz=[],jump=[],pop=[],one={m:[],a:[]},hit={};let seen=0,n=0,mh=[9,0],lastP={},lastO=new Map(),lastV=new Map(),still={m:0,a:0,b:0},sess=null,after=[],end=0;
const add=(L,t,v,g=.25)=>{const l=L.at(-1);if(l&&t-l[1]<g){l[1]=t;if(v>l[2])l[2]=v}else L.push([t,t,v])};
const wv=(o,k)=>{const p=o.geometry.attributes.position,out=[];for(let j=0;j<p.count;j+=k)out.push(V().fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld));return out};
for(let i=0;i<9000;i++){for(const g of C.anims)g(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);const s=life.reviewState();const st=s.mv?.phase==='stay'&&s.av?.phase==='stay';
 if(!st&&!seen){if(i>2500)break;continue}if(!st){end++;globalThis.__lt??=__xshow().show?.t;after=[...(globalThis.__mealLeft||[])].length;if(end>20)break;continue}seen=1;n++;const {show,PP}=__xshow();if(!show?.S)continue;const t=+show.t.toFixed(2),S=show.S;C.scene.updateMatrixWorld(true);
 for(const k of ['m','a'])for(const j of [0,1]){const e=+PP[k].err[j].toFixed(3);if(e>.01)add(err[k+j]??=[],t,e)}
 const hd=PP.m.head.getWorldPosition(V()).distanceTo(PP.a.head.getWorldPosition(V()));if(hd<mh[0]&&t>globalThis.__T0||hd<mh[0]&&(show.props?.m?.a??1)>.5&&(show.props?.a?.a??1)>.5)mh=[+hd.toFixed(3),t];
 let b=1;for(const k of ['m','a']){const P=[PP[k].head.localToWorld(V().set(0,0,.22)),PP[k].body.localToWorld(V().set(0,.45,.1)),show.H?.palm?show.H.palm(k,0):V(),show.H?.palm?show.H.palm(k,1):V()];const L=lastP[k];let v=0;if(L)P.forEach((p,j)=>v+=p.distanceTo(L[j])*30);lastP[k]=P;const f=L&&v<.012;if(!f)b=0;still[k]=f?still[k]+1:0;if(still[k]>18)add(one[k],t,+(still[k]/30).toFixed(1),.1)}
 still.b=b?still.b+1:0;if(still.b>9)add(froz,t,+(still.b/30).toFixed(1),.1);
 const actors=[PP.m.out.obj,PP.a.out.obj];
 S.children.forEach((o,ix)=>{if(actors.includes(o)||o.isSprite)return;const v=vis(o),p=o.getWorldPosition(V()),l=lastO.get(o);if(l){const d=p.distanceTo(l.p),nm=ix+':'+(o.name||o.type);if(v&&l.v&&d>.028)add(jump,t,+(d*30).toFixed(2)+'#'+nm);if(v!==l.v&&t>.2)pop.push([t,nm,v?'出現':'消失'])}lastO.set(o,{p,v})});
 const P=show.props;if(P?.pie&&i%3===0)for(const k of ['m','a'])for(const sl of P[k].slices)if(sl.g.visible)for(const c of ['m','a']){const cup=P[c].cup;if(!cup.visible)continue;const inv=cup.matrixWorld.clone().invert();let m=0;sl.g.traverse(o=>{if(o.isMesh&&vis(o))for(const q of wv(o,3)){q.applyMatrix4(inv);if(q.y>0&&q.y<.14&&Math.hypot(q.x,q.z)<.025)m++}});if(m)add(hit['片'+k+'×杯'+c]??=[],t,m)}
}
return 'RCH'+JSON.stringify({sec:n/30,minHead:mh,froz,one,jump,err,hit,left:after,lt:globalThis.__lt,pop});
