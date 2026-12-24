/* 左上角「市長現在⋯／Avery 現在⋯」的每一句都要有注音。新增動作、改名字以後跑一次：
   node tools/vip-check/zhuyin.mjs          → 有缺就列出來，結束碼 1
   缺的加進 city-v1.3/zy.js 最後面（只新增，不改舊的），再換 index.html 裡 zy.js 的 ?v= */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../city-v1.3');
const { ZY }=await import('data:text/javascript;base64,'+fs.readFileSync(root+'/zy.js').toString('base64'));
const src=fs.readFileSync(root+'/life.js','utf8'), a=src.indexOf('const DO={hall'), b=src.indexOf('function vipStatus',a);
if(a<0||b<0){ console.log('❌ life.js 找不到動作名稱表（DO、NOW_ACT），請更新這個檢查'); process.exit(1); }
const words=new Set([...src.slice(a,b).matchAll(/'([^'\n]*[一-鿿][^'\n]*)'/g)].map(m=>m[1]));
const miss=[...words].filter(w=>!Object.hasOwn(ZY,w)), odd=[...words].filter(w=>ZY[w]&&ZY[w].trim().split(/\s+/).length!==[...w].filter(c=>/[一-鿿]/.test(c)).length);
const long=[...words].filter(w=>[...w].length>6);
console.log(`共 ${words.size} 句`); if(miss.length) console.log('❌ 沒有注音：'+miss.join('、')); if(odd.length) console.log('❌ 注音數量和字數不一樣：'+odd.join('、')); if(long.length) console.log('👀 超過 6 個字，會碰到放大鏡：'+long.join('、'));
if(!miss.length&&!odd.length) console.log('✅ 都有注音'); process.exit(miss.length||odd.length?1:0);
