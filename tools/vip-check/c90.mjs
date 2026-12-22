/* node city.mjs 動作 等級 節慶 [script.js]：打開真正的城市驗收模式 */
import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire('/opt/npm-tools/')('playwright');const R='/home/claude/ellachen912/w.c._/';
const [,,key,lv,fest,file]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:390,height:700}});const miss=new Set();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));p.on('console',m=>m.type()=='error'&&!/404/.test(m.text())&&console.log('CON',m.text().slice(0,200)));
await p.route('**/*',r=>{const u=new URL(r.request().url());const m=u.pathname.match(/three@0\.160\.0\/(.*)/);const f=m?'/home/claude/w/node_modules/three/'+m[1]:R+decodeURIComponent(u.pathname).slice(1);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){miss.add(u.href.slice(0,120));return r.fulfill({status:404,body:''})}r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.html')?'text/html':f.endsWith('js')?'text/javascript':f.endsWith('.css')?'text/css':'application/octet-stream'})});
const t0=Date.now();await p.goto('http://wc.test/city-v1.3/review.html#'+[key,lv,fest].join('/'));
try{await p.waitForFunction("window.__rv&&window.__rv.phase==='play'",{timeout:90000,polling:1000});}catch(e){console.log('沒開始',await p.evaluate(()=>[window.__rv?.phase,document.querySelector('#rvW')?.textContent,JSON.stringify(window.__life?.()?.vipDbg?.())]));}
console.log('到動作開始',((Date.now()-t0)/1000).toFixed(0)+'s','缺檔',[...miss].slice(0,4).join(' '));
if(file) console.log(await p.evaluate(async src=>await (new (Object.getPrototypeOf(async function(){}).constructor)(src))(),fs.readFileSync(file,'utf8')));
await b.close();
