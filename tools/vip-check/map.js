const T=__T,life=__life(),RV=__review,C=__wc;RV.life=(l,dt,t,...r)=>{globalThis.__R=r;return 0};RV.frame=()=>{};await new Promise(r=>setTimeout(r,700));
for(let i=0;i<9000;i++){const h=__xshow().show;if(h&&h.t>3)break;for(const f of C.anims)f(i/30,1/30);life.setNight?.(0);life.update(1/30,i/30,...__R);}
const h=__xshow().show,S=h.S;S.updateMatrixWorld(true);const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true},ms=[];const isIn=(o,p)=>{while(o){if(o===p)return true;o=o.parent}return false};const PP=__xshow().PP;C.scene.traverse(o=>{if(o.isMesh&&vis(o)&&!isIn(o,S)&&!isIn(o,PP.m.out.obj)&&!isIn(o,PP.a.out.obj))ms.push(o)});
const r=new T.Raycaster();r.camera=C.camera||new T.PerspectiveCamera();const out=[];
for(let z=2.5;z<=3.95;z+=.1){let L=z.toFixed(2)+' ';for(let x=-1.5;x<=-.1;x+=.1){const p=S.localToWorld(new T.Vector3(x,.9,z));r.set(p,new T.Vector3(0,-1,0));const q=r.intersectObjects(ms,false)[0];const y=q?S.worldToLocal(q.point.clone()).y:NaN;L+=(y>.02||y<-.03?String(Math.round(y*100)).padStart(4):'   .')}out.push(L)}
return '      '+Array.from({length:15},(_,i)=>(-1.5+i*.1).toFixed(1)).join(' ')+'\n'+out.join('\n');
