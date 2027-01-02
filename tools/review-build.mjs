/* 驗收頁打包（12-24 20:46：手機一次抓 280 個檔案，githack 回 429 不給抓）。
   把 index.html 的程式全部包成 city-v1.3/review-app.js，產生 review-index.html；review.html、body-check.html 用這一份。正式遊戲不用。
   每次改完程式、推驗收分支以前都要跑：node tools/review-build.mjs（esbuild 放哪裡用 EB= 指定，例 EB=/tmp/eb/） */
import {createRequire} from 'module';import fs from 'fs';import path from 'path';
const ROOT=path.resolve(new URL('..',import.meta.url).pathname), CITY=path.join(ROOT,'city-v1.3'), esbuild=createRequire(process.env.EB||'/tmp/eb/')('esbuild');
const html=fs.readFileSync(path.join(CITY,'index.html'),'utf8'), map=JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]).imports, table=new Map();
for(const [a,b] of Object.entries(map)) if(a.startsWith('./')) table.set(path.join(CITY,a.slice(2)),path.join(CITY,b.slice(2)));   // 檔案?v=版號 → 換過的版號（同一個網址才是同一份模組，和瀏覽器一樣）
let used=0, ver=new Date().toISOString().replace(/\D/g,'').slice(0,12);
const main=[...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)]; if(main.length!==1) throw Error('index.html 的 module 應該只有一段：'+main.length);
/* 春節那行的網址是拼出來的，打包工具看不懂 → 展開成固定的四個 */
const code=main[0][1].replace(/import\('\.\/spring\/'\+n\+'\.js\?v='\+\(([^;]*?)\)\)\)\)\.then/,(m,e)=>{ used++; const v=new Function('n','return '+e); return `({${['plaza','hall','mayor','visit'].map(n=>`${n}:()=>import('./spring/${n}.js?v=${v(n)}')`).join(',')}})[n]())).then`; }); if(used!==1) throw Error('春節那行沒對上');
/* 01-02：實景驗收系統只接在打包版（review.js 有在才接），正式的 index.html 完全不用改 */
const RVJ=fs.existsSync(path.join(CITY,'review.js')), hook='window.__ready=true;', n0=code.split(hook).length-1; if(RVJ&&n0!==1) throw Error('找不到接驗收程式的地方：'+n0);
const code2=RVJ?code.replace(hook,()=>hook+" window.__rvVer='"+new Date(Date.now()+288e5).toISOString().slice(5,16).replace('-','/').replace('T',' ')+"'; if(window.__review) import('./review.js?v=track0102');"):code, boot=RVJ?fs.readFileSync(path.join(ROOT,'tools/review-boot.html'),'utf8'):'';
const plugin={name:'wc',setup(b){
  b.onResolve({filter:/^three(\/|$)/},a=>({path:a.path,external:true}));
  b.onResolve({filter:/^\.\.?\//},a=>{ let f=path.join(a.resolveDir,a.path); f=table.get(f)||f; const [p,q='']=f.split('?'); return {path:p,suffix:q?'?'+q:''}; });
  b.onLoad({filter:/\.js$/},a=>{ let s=fs.readFileSync(a.path,'utf8'); if(a.path.endsWith('/visit.js')&&s.includes('./visits/${t}.js')){ const m=s.match(/import\(`\.\/visits\/\$\{t\}\.js\?v=\$\{(.*?)\}`\)/), v=new Function('t','return '+m[1]), T=fs.readdirSync(path.join(CITY,'visits')).filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)); s=s.replace(m[0],()=>`({${T.map(t=>`${JSON.stringify(t)}:()=>import('./visits/${t}.js?v=${v(t)}')`).join(',')}})[t]()`); used++; }
    if(s.includes("import('./model_chunks/'")){ s=s.replaceAll("import('./model_chunks/'","(p=>import(p))('./model_chunks/'"); used++; }   // 建築模型：要用到那棟才抓，不包進來
    if(s.includes('import.meta.url')) s=s.replaceAll('import.meta.url',`new URL(${JSON.stringify(path.relative(CITY,a.path))},import.meta.url).href`); return {contents:s,loader:'js',resolveDir:path.dirname(a.path)}; }); }};
const r=await esbuild.build({stdin:{contents:code2,resolveDir:CITY,sourcefile:'index-main.js',loader:'js'},bundle:true,format:'esm',target:'es2022',minifyWhitespace:true,minifySyntax:true,charset:'utf8',outfile:path.join(CITY,'review-app.js'),plugins:[plugin],metafile:true,logLevel:'error'}); if(used!==3) throw Error('有一處網址沒對上：'+used);
fs.writeFileSync(path.join(CITY,'review-index.html'),html.replace(main[0][0],()=>`<script type="module" src="./review-app.js?v=${ver}"></script>`).replace('<script type="importmap">',m=>boot+m));
console.log('包進',Object.keys(r.metafile.inputs).length,'個檔案，',(fs.statSync(path.join(CITY,'review-app.js')).size/1e6).toFixed(1),'MB，版本',ver);
