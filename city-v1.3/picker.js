import {ZY} from './zy.js?v=orch0102';
for(const [word,reading] of Object.entries({'棉花糖':'ㄇㄧㄢˊ ㄏㄨㄚ ㄊㄤˊ','星星':'ㄒㄧㄥ ㄒㄧㄥ','兔子':'ㄊㄨˋ ㄗ˙','木星':'ㄇㄨˋ ㄒㄧㄥ','小熊':'ㄒㄧㄠˇ ㄒㄩㄥˊ','貓咪':'ㄇㄠ ㄇㄧ','冰淇淋':'ㄅㄧㄥ ㄑㄧˊ ㄌㄧㄣˊ','聖代':'ㄕㄥˋ ㄉㄞˋ','草莓':'ㄘㄠˇ ㄇㄟˊ','薰衣草':'ㄒㄩㄣ ㄧ ㄘㄠˇ','芒果':'ㄇㄤˊ ㄍㄨㄛˇ','抹茶':'ㄇㄛˇ ㄔㄚˊ','香蕉':'ㄒㄧㄤ ㄐㄧㄠ','藍莓':'ㄌㄢˊ ㄇㄟˊ','返回':'ㄈㄢˇ ㄏㄨㄟˊ'})) if(!Object.hasOwn(ZY,word)) ZY[word]=reading;
export function ruby(text){
    const z=ZY[text]; if(!z) return text;
    const zs=z.split(' '); let out='';
    [...text].forEach((ch,i)=>{ const y=zs[i]; if(!y){ out+=ch; return; }
      const light=y.includes('˙'), b=y.replace('˙',''), tone='ˊˇˋ'.includes(b.slice(-1))?b.slice(-1):'', body=tone?b.slice(0,-1):b;
      out+=`<span class="c"><span class="h">${ch}</span><span class="z">${light?'<b class="l">˙</b>':''}${[...body].map((s,k,A)=>`<i>${s}${tone&&k===A.length-1?`<b class="t">${tone}</b>`:''}</i>`).join('')}</span></span>`; });
    return `<span class="zy">${out}</span>`;
  }
  
import * as T from 'three';
import {names,grocery,preload} from './convGoods.js?v=mart0101g';
import {makeItem,artReady} from './vip_shop_props.js?v=mart0101g';
/* 01-01 家長：文具店、百貨比照便利商店，讓小朋友自己挑。每一種店：商品代號、名字（注音在 zy.js）、做出模型、橫的畫面一排幾個 */
const loot=n=>({g:makeItem(n).g,yaw:.16});
import {makeFood} from './vip_food_props.js?v=meal0102live';
const iceStore=(names,labels)=>({names,labels,make:n=>({g:makeFood(n).g,yaw:.16}),ready:async()=>{},cols:names.length,tall:2});
import {meal} from './vip_japanese_props.js?v=meal0102live';
const jpStore=(names,labels)=>({names,labels,make:n=>{
 const f=meal(n);if(f.plated)f.g.rotation.x=.78;
 return {g:f.g,yaw:.12};
},ready:async()=>{},cols:names.length,tall:2});
Object.assign(ZY,{'下午的點心要吃什麼呢':'ㄒㄧㄚˋ ㄨˇ ㄉㄜ˙ ㄉㄧㄢˇ ㄒㄧㄣ ㄧㄠˋ ㄔ ㄕㄣˊ ㄇㄜ˙ ㄋㄜ˙','日式烤肉串':'ㄖˋ ㄕˋ ㄎㄠˇ ㄖㄡˋ ㄔㄨㄢˋ','綜合壽司':'ㄗㄨㄥˋ ㄏㄜˊ ㄕㄡˋ ㄙ','站著吃':'ㄓㄢˋ ㄓㄜ˙ ㄔ','坐著吃':'ㄗㄨㄛˋ ㄓㄜ˙ ㄔ','鯛魚燒':'ㄉㄧㄠ ㄩˊ ㄕㄠ','蘋果糖':'ㄆㄧㄥˊ ㄍㄨㄛˇ ㄊㄤˊ','可麗餅':'ㄎㄜˇ ㄌㄧˋ ㄅㄧㄥˇ','烤肉串':'ㄎㄠˇ ㄖㄡˋ ㄔㄨㄢˋ','三色糰子':'ㄙㄢ ㄙㄜˋ ㄊㄨㄢˊ ㄗ˙','花卷壽司':'ㄏㄨㄚ ㄐㄩㄢˇ ㄕㄡˋ ㄙ','鮭魚握壽司':'ㄍㄨㄟ ㄩˊ ㄨㄛˋ ㄕㄡˋ ㄙ','日式煎餃':'ㄖˋ ㄕˋ ㄐㄧㄢ ㄐㄧㄠˇ'});
export const STORES={
 japanese:{...jpStore(['taiyaki','apple','dango','gyoza','grill','sushi'],['鯛魚燒','蘋果糖','三色糰子','日式煎餃','日式烤肉串','綜合壽司']),cols:3},
 donut:{...iceStore(['berryDonut','marshDonut','starDonut','bunnyDonut','jupiterDonut','matchaDonut','bearDonut','catDonut'],['草莓','棉花糖','星星','兔子','木星','抹茶','小熊','貓咪']),cols:4},
 icecream:iceStore(['berryCone','boat'],['冰淇淋','聖代']),
 iceCone:iceStore(['berryCone','lavCone','mangoCone','teaCone'],['草莓','薰衣草','芒果','抹茶']),
 iceBoat:iceStore(['berryBoat','boat','mangoBoat','blueBoat'],['草莓','香蕉','芒果','藍莓']),
 conv:{names,labels:['牛奶','柳橙汁','飯糰','三明治','熱狗','爆米花','烤地瓜','烤玉米','布丁','莓果優格'],make:grocery,ready:preload,cols:5,tall:2},
 stationery:{names:['notebook','pencil','crayons','watercolor','pencilCase','eraser','ruler','stickers'],labels:['筆記本','鉛筆','蠟筆','水彩','鉛筆盒','橡皮擦','尺','貼紙'],make:loot,ready:artReady,cols:4,tall:2},
 mall:{names:['sneaker','camera','globe','robot','glove','bunny','hat','garbageTruck'],labels:['球鞋','照相機','地球儀','機器人','棒球手套','兔子玩偶','草帽','垃圾車'],make:loot,ready:artReady,cols:4,tall:2},
};
const images={};
function thumbs(type){
 if(images[type])return images[type];
 const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(540,540);const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.001,5);
 const light=new T.DirectionalLight(0xfff5e5,2.2);light.position.set(-2,4,3);scene.add(light,new T.HemisphereLight(0xffffff,0xffe6d6,2));
 const S=STORES[type];images[type]=S.names.map(n=>{const it=S.make(n),g=it.g;g.rotation.y=it.yaw;scene.add(g);cam.zoom=1;cam.position.set(.11,.25,1);cam.lookAt(0,0,0);cam.updateMatrixWorld();cam.updateProjectionMatrix();const obj=type==='conv'?g.children[0]:g;g.updateWorldMatrix(true,true);const box=new T.Box3().setFromObject(obj).applyMatrix4(cam.matrixWorldInverse);const d=box.getSize(new T.Vector3()),c=box.getCenter(new T.Vector3());if(type!=='conv'){const k=c.setZ(0).applyQuaternion(cam.quaternion);cam.position.add(k);cam.updateMatrixWorld();}cam.zoom=(type==='japanese'&&['gyoza','grill','sushi'].includes(n)?2.27:1.76)/Math.max(d.x,d.y);cam.updateProjectionMatrix();r.render(scene,cam);scene.remove(g);return r.domElement.toDataURL()});r.dispose();r.forceContextLoss();return images[type];
}
export function menu(ui,done,type='conv'){
 const {names,labels,cols,tall}=STORES[type];
 const shade=document.createElement('div');shade.id='martPick';shade.innerHTML=`<style>
#rv:has(#martPick)>:not(#martPick){visibility:hidden}
#martPick{position:absolute;inset:0;background:#16372c70;display:grid;place-items:center;pointer-events:auto;backdrop-filter:blur(3px)}
#martPick section{background:#fff8e7;border:4px solid #295e4d;border-radius:28px;padding:14px;box-shadow:inset 0 0 0 3px #fff,0 6px 0 #194b3f,0 12px 30px #16352a50;width:min(92vw,48vh,440px);box-sizing:border-box}
#martPick header{display:flex;justify-content:space-between;align-items:center;margin:0 4px 12px;color:#295e4d;font-size:20px}
#martPick output{font-size:16px;background:#daeedf;padding:5px 12px;border-radius:22px}
#martPick main{display:grid;grid-template-columns:repeat(${tall},minmax(0,1fr));gap:8px}
#rv #martPick button{display:grid;place-items:center;position:relative;background:#fffef9;padding:2px;border:2px solid #e7d8b9;border-radius:17px;box-shadow:0 2px 0 #dac8a7;touch-action:manipulation}
#martPick img{display:block;width:100%;height:min(13vh,24vw,110px);object-fit:contain;filter:drop-shadow(0 4px 2px #7e583024)}
#rv #martPick button[aria-pressed=true]{background:#e3f5e6;border-color:#358460;box-shadow:0 2px 0 #296c58}
#martPick .assigned{position:absolute;right:4px;top:4px;background:#296c58;color:white;font-size:13px;padding:4px 7px;border-radius:15px}
#rv #martPick footer button{width:100%;background:#296c58;color:white;border-color:#215443;box-shadow:0 3px 0 #174331;margin-top:12px;padding:9px}
#rv #martPick footer button:disabled{background:#e5dfcd;color:#817a68;border-color:#ddd1b5;box-shadow:none}
@media(min-aspect-ratio:4/5){#martPick section{width:min(94vw,850px)}#martPick main{grid-template-columns:repeat(${cols},minmax(0,1fr))}#martPick img{height:min(24vh,14vw,145px)}}
@media(max-height:570px){#martPick section{padding:8px}#martPick img{height:min(19vh,12vw)}#martPick header{margin-bottom:5px}#martPick main{gap:5px}}
#martPick .zy{white-space:nowrap;display:inline-flex;align-items:center}
#martPick .zy .z{padding-right:.86em;font-weight:500}
#martPick .zy .z .t{font-size:1.8em;top:0}
#martPick main button>.zy{font-size:clamp(14px,4.15vw,18px);padding-bottom:3px}
#martPick img{height:clamp(38px,calc(19dvh - 67px),103px)}
#martPick section{max-height:95dvh;overflow:auto}
@media(min-aspect-ratio:4/5){#martPick img{height:min(22dvh,12vw)}#martPick main button>.zy{font-size:clamp(12px,1.9vw,18px)}}
@media(min-width:740px) and (min-height:580px){
#martPick section{width:min(95vw,1360px);padding:clamp(16px,2vw,32px);border-width:5px;border-radius:34px}
#martPick main{grid-template-columns:repeat(${cols},minmax(0,1fr));gap:clamp(9px,1.25vw,20px)}
#martPick header{font-size:clamp(26px,3.1vw,40px);margin-bottom:2vh}
#martPick output{font-size:24px;padding:8px 20px}
#rv #martPick main button{padding:8px 0;border-radius:22px;border-width:3px;min-width:0}
#martPick main button>.zy{font-size:clamp(16px,2.1vw,29px);padding:4px 0}
#martPick img{height:min(25dvh,15vw,212px)}
#rv #martPick footer button{font-size:clamp(24px,2.6vw,34px);padding:12px;margin-top:2.3vh}
#martPick .assigned{font-size:clamp(16px,1.8vw,24px);padding:5px 10px}
}
@media(max-height:480px) and (orientation:landscape){#martPick img{height:clamp(28px,calc(45dvh - 95px),95px)}}
</style><section role="dialog" aria-label="挑選商品"><header>${ruby('挑選商品')}<output aria-live="polite">0 / ${type==='japanese'?1:2}</output></header><main></main><footer><button disabled>${ruby('確定')}</button></footer></section>`;
 const chosen=[],grid=shade.querySelector('main'),ok=shade.querySelector('footer button');if(type==='icecream'){
   shade.querySelector('output').remove();ok.remove();
 }else if(['iceCone','iceBoat','jpSeat','jpStand'].includes(type)){
   const back=document.createElement('button');back.innerHTML=ruby('返回');
   back.onclick=()=>{shade.remove();menu(ui,done,type.startsWith('jp')?'japanese':'icecream')};
   shade.querySelector('header').prepend(back);
 }
 thumbs(type).forEach((src,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',labels[i]);b.setAttribute('aria-pressed','false');b.innerHTML='<img draggable="false" alt="" src="'+src+'">';b.insertAdjacentHTML('beforeend',ruby(labels[i]));if(type==='japanese'&&labels[i].length===5)b.querySelector('.zy').style.fontSize='min(3.55vw,20px)';grid.append(b);b.onclick=()=>{if(type==='icecream'){shade.remove();menu(ui,done,type==='japanese'?(i?'jpSeat':'jpStand'):(i?'iceBoat':'iceCone'));return}const j=chosen.indexOf(i);if(j>=0)chosen.splice(j,1);else if(type==='japanese')chosen.splice(0,1,i);else if(chosen.length<2)chosen.push(i);else return;[...grid.children].forEach((el,k)=>{const ix=chosen.indexOf(k);el.setAttribute('aria-pressed',String(ix>=0));el.querySelector('.assigned')?.remove();if(ix>=0&&type!=='japanese'){const tag=document.createElement('b');tag.className='assigned';tag.innerHTML=ix?'Avery':ruby('市長');el.append(tag)}});ok.disabled=chosen.length!==(type==='japanese'?1:2);shade.querySelector('output').textContent=chosen.length+(type==='japanese'?' / 1':' / 2')}});ok.onclick=()=>{window.__martChoice={type:type==='japanese'?(chosen[0]<3?'jpStand':'jpSeat'):type,m:names[chosen[0]],a:names[type==='japanese'?chosen[0]:chosen[1]]};if(type==='japanese'){
    tipHide();shade.remove();
    const label=labels[chosen[0]];
    ZY['一起來吃熱呼呼的']??='ㄧˋ ㄑㄧˇ ㄌㄞˊ ㄔ ㄖㄜˋ ㄏㄨ ㄏㄨ ㄉㄜ˙';
    tipShow([label],()=>ruby('一起來吃熱呼呼的')+ruby(label)+'！');
    ui.append(tipBox);tipBox.style.pointerEvents='auto';
    const finish=()=>{clearTimeout(timer);tipHide();done()};
    const timer=setTimeout(finish,3000);tipBox.onclick=finish;return;
  }shade.remove();done()};ui.append(shade);
 if(type==='japanese'){
   tipShow(['下午的點心要吃什麼呢？'],()=>ruby('下午的點心要吃什麼呢')+'？');
   shade.append(tipBox);tipBox.style.bottom='max(14px,5dvh)';tipBox.style.pointerEvents='none';
   shade.style.paddingBottom='min(16dvh,125px)';
 }
}

import {wrapClauses} from './clause.js';let tipBox;export function tipShow(lines,zt){ tipHide(); if(!lines.length) return; const b=document.createElement('div'); b.id='goNext';
  b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 76px);z-index:7;background:#fff;color:var(--ink);border:3px solid var(--accent);border-radius:20px;padding:8px 16px;font-family:var(--font);font-size:min(20px,5vw);font-weight:700;line-height:2;text-align:center;width:min(92vw,620px);box-sizing:border-box;box-shadow:0 6px 18px rgba(59,53,80,.18);cursor:pointer';
  /* 家長 01-02：框跟著句子長短；只在逗號後面換行，太長先縮字（最小 16px），再不行才平均分行，不留單獨一個字或標點 */
  b.innerHTML=lines.map(t=>`<div>${zt(t)}</div>`).join(''); for(const d of b.children) wrapClauses(d); document.body.append(b); tipBox=b; fit(b); }
function fit(b){ const C=[...b.querySelectorAll('.cl')], over=()=>C.some(c=>{ c.style.whiteSpace='nowrap'; const o=c.scrollWidth>b.clientWidth-32+1; c.style.whiteSpace=''; return o; }); let f=parseFloat(getComputedStyle(b).fontSize);
  while(f>16&&over()) b.style.fontSize=(f-=1)+'px'; }   /* 小螢幕：先縮一點字（最小 16px） */
function tipHide(){tipBox?.remove()}
