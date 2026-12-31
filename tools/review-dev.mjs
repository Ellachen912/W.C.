/* 做驗收頁：node tools/review-build.mjs [dev|pack]
   內容＝正式首頁 index.html＋驗收開關（review-boot.html）＋ review.js。dev：不打包（電腦測試用）；pack：打包成 review-app.js（手機開得快）。 */
import fs from 'fs';import path from 'path';import {pathToFileURL,fileURLToPath} from 'url';import {createRequire} from 'module';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),C=root+'/city-v1.3',mode=process.argv[2]||'dev';
let h=fs.readFileSync(C+'/index.html','utf8');const boot=fs.readFileSync(root+'/tools/review-boot.html','utf8');
const i=h.indexOf('<script type="importmap">');h=h.slice(0,i)+boot+h.slice(i);
const ms='<script type="module">',a=h.lastIndexOf(ms),b=h.indexOf('</script>',a);let code=h.slice(a+ms.length,b)+"\nif(window.__review) import('./review.js');\n";
if(mode==='dev'){fs.writeFileSync(C+'/review-index.html',h.slice(0,a+ms.length)+code+h.slice(b));console.log('dev');}
else{const esbuild=createRequire(process.env.ESB||import.meta.url)('esbuild');const map=JSON.parse(h.match(/<script type="importmap">\s*(\{[\s\S]*?\})\s*<\/script>/)[1]).imports;
 const list=fs.readFileSync(C+'/visits/index.js','utf8');const vis=fs.readdirSync(C+'/visits').filter(f=>f.endsWith('.js')).map(f=>f.slice(0,-3)).filter(t=>new RegExp(`['"]${t}['"]`).test(list));
 const entry=C+'/__rv_entry.js';fs.writeFileSync(entry,code);
 const plug={name:'wc',setup(B){B.onResolve({filter:/^three/},x=>({path:x.path,external:true}));B.onResolve({filter:/^\.\.?\//},x=>{let u=path.posix.relative(C,path.resolve(x.resolveDir,x.path.split('?')[0]));if(!u.startsWith('.'))u='./'+u;const q=x.path.includes('?')?'?'+x.path.split('?')[1]:'';const r=map[u+q]||u+q;return {path:path.resolve(C,r.split('?')[0])};});
  B.onLoad({filter:/\.js$/},x=>{let s=fs.readFileSync(x.path,'utf8');const rel=path.posix.relative(C,x.path);
   if(rel==='visit.js'){const k=s.indexOf('import(`./visits/${t}.js?v='),e=s.indexOf('`)',k)+2;s=s.slice(0,k)+'({'+vis.map(t=>`${JSON.stringify(t)}:()=>import('./visits/${t}.js')`).join(',')+'})[t]()'+s.slice(e);}
   if(s.includes('import.meta.url')){const d=path.posix.dirname(rel);s=s.replaceAll('import.meta.url',d==='.'?'document.baseURI':`new URL(${JSON.stringify(d+'/')},document.baseURI).href`);}
   if(/import\('\.\/model_chunks\/'\+/.test(s))s=s.replace(/import\('\.\/model_chunks\/'\+([^)]*)\)/g,(m,z)=>`import(new URL('./model_chunks/'+${z},document.baseURI).href)`);
   return {contents:s,loader:'js',resolveDir:path.dirname(x.path)};});}};
 const r=await esbuild.build({entryPoints:[entry],bundle:true,format:'esm',minifySyntax:true,minifyWhitespace:true,target:'es2022',outfile:C+'/review-app.js',plugins:[plug],charset:'utf8',logLevel:'warning',supported:{'top-level-await':true}}).finally(()=>fs.unlinkSync(entry));
 const v=Date.now();fs.writeFileSync(C+'/review-index.html',h.slice(0,a)+`<script type="module" src="./review-app.js?v=${v}">`+h.slice(b));console.log('pack',(fs.statSync(C+'/review-app.js').size/1e6).toFixed(1)+'MB',vis.length);}
