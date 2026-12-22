/* 小狗專用符號（12-22 家長：先試做給我看）。和市長、Avery 的 vip_emotion.js 分開，兩邊互不影響。
   汪！woof＝打招呼、叫你；愛心 heart＝喜歡你（一大兩小往上飄）；骨頭 bone＝想吃、好吃。
   用法：const sym=dogReactions(pet,head); 每一格呼叫 sym(代號,開始後幾秒)，不要符號就 sym()。同時只出現一種，時間到自己淡掉。
   位置用 Sprite.center 在「畫面上」往旁邊推，所以從哪個角度看都在頭的斜上方，不會蓋到臉。 */
import * as T from 'three';
export const DOG_SYMBOL_LIFE={woof:1.3,heart:1.75,bone:1.4};
const maps=new Map();
function icon(kind){
  if(maps.has(kind)) return maps.get(kind);
  const c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d'); g.lineJoin=g.lineCap='round';
  if(kind==='heart'){
    g.beginPath(); g.moveTo(128,218); g.bezierCurveTo(30,150,22,104,30,82); g.bezierCurveTo(44,36,104,34,128,80);
    g.bezierCurveTo(152,34,212,36,226,82); g.bezierCurveTo(234,104,226,150,128,218); g.closePath();
    g.lineWidth=26; g.strokeStyle='#fff5f8'; g.stroke(); g.fillStyle='#ff6f9f'; g.fill();
    g.strokeStyle='#ffc4d8'; g.lineWidth=15; g.beginPath(); g.moveTo(62,108); g.quadraticCurveTo(62,82,82,75); g.stroke();
  }else if(kind==='bone'){
    const bone=()=>{ g.beginPath(); g.roundRect(70,103,116,50,18); for(const [x,y] of [[66,98],[66,158],[190,98],[190,158]]){ g.moveTo(x+33,y); g.arc(x,y,33,0,7); } };
    g.translate(128,128); g.rotate(-.42); g.translate(-128,-128);
    bone(); g.lineWidth=22; g.strokeStyle='#b9793f'; g.stroke(); g.fillStyle='#b9793f'; g.fill();   // 深色外框：雪地上也看得清楚
    bone(); g.fillStyle='#fff6e0'; g.fill();
    g.strokeStyle='#ffffff'; g.lineWidth=10; g.beginPath(); g.moveTo(84,116); g.lineTo(166,116); g.stroke();
  }else{
    const bubble=()=>{ g.beginPath(); g.moveTo(66,170); g.lineTo(30,236); g.lineTo(122,188); g.closePath(); g.roundRect(18,30,220,160,56); };
    bubble(); g.lineWidth=20; g.strokeStyle='#e58a2e'; g.stroke(); bubble(); g.fillStyle='#fffdf4'; g.fill();
    g.fillStyle='#5a3a26'; g.textAlign='center'; g.textBaseline='middle';
    const F='"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
    g.font='900 104px '+F; g.fillText('汪',83,114);
    g.font='800 48px '+F; g.fillText('ㄨ',163,88); g.fillText('ㄤ',163,136);   // 注音直排在字的右邊
    g.beginPath(); g.moveTo(196,70); g.lineTo(218,70); g.lineTo(212,122); g.lineTo(202,122); g.closePath(); g.fillStyle=g.strokeStyle='#f0622d'; g.lineWidth=5; g.fill(); g.stroke();
    g.beginPath(); g.arc(207,144,9,0,7); g.fill();
  }
  const m=new T.CanvasTexture(c); m.colorSpace=T.SRGBColorSpace; m.anisotropy=4; maps.set(kind,m); return m;
}
const out=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
const pop=u=>out(u/.2)+.14*Math.sin(Math.PI*Math.min(1,u/.36));
export function dogReactions(pet,head){
  const sprites=[], top=new T.Vector3();
  return (kind,t=0)=>{
    for(const s of sprites) s.visible=false;
    if(!DOG_SYMBOL_LIFE[kind]) return;
    pet.updateWorldMatrix(true,true); pet.worldToLocal(head.localToWorld(top.set(0,.26,.05)));
    for(let i=0;i<(kind==='heart'?3:1);i++){
      const u=t-i*.24, life=kind==='heart'?1.27:DOG_SYMBOL_LIFE[kind]; if(u<0||u>life) continue;
      let s=sprites[i];
      if(!s){ s=sprites[i]=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false})); s.userData.noRay=s.userData.noBake=s.userData.moving=true; pet.add(s); }
      s.visible=true; s.material.map=icon(kind); s.material.opacity=Math.min(1,u*9,(life-u)*4); s.position.copy(top);
      if(kind==='woof'){ s.center.set(.02,.04); s.scale.setScalar(.27*pop(u)); s.material.rotation=.10*Math.sin(u*26)*Math.exp(-u*5); }
      else if(kind==='bone'){ s.center.set(-.10,-.02); s.scale.setScalar(.20*pop(u)); s.position.y+=.012*Math.sin(u*9); s.material.rotation=.16*Math.sin(u*9)*Math.exp(-u*1.2); }
      else{ const [cx,cy,z]=[[-.12,.05,.150],[1.75,.10,.088],[.72,-1.45,.076]][i];
        s.center.set(cx,cy); s.scale.setScalar(z*pop(u)*(1+.06*Math.sin(u*13))); s.position.y+=.09*u; s.material.rotation=[-.12,.18,.1][i]+.06*Math.sin(u*6+i); }
    }
  };
}
