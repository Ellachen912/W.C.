from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse,unquote
import os,json
root=Path(os.environ.get('WC_ROOT',Path(__file__).resolve().parents[2])).resolve();nm=Path(os.environ.get('THREE_DIR',root/'node_modules/three')).resolve()
if not (nm/'build/three.module.js').is_file():raise SystemExit('THREE_DIR must point to installed Three.js 0.160.0')
def route(r):
 u=urlparse(r.request.url);path=unquote(u.path);f=nm/path.split('three@0.160.0/',1)[1] if 'three@0.160.0/' in path else root/path.lstrip('/') if u.hostname=='wc.test' else None
 if not f or not f.is_file():return r.fulfill(status=404,body='')
 r.fulfill(path=str(f),content_type={'.html':'text/html','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.json':'application/json','.css':'text/css'}.get(f.suffix,'application/octet-stream'))
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--single-process','--no-zygote'])
 g=b.new_page(viewport={'width':390,'height':700});g.route('**/*',route);g.set_default_timeout(180000);g.on('pageerror',lambda e:print('ERROR',e,flush=True))
 g.goto('http://wc.test/city-v1.3/review.html#hotpot/1/none',wait_until='domcontentloaded');g.wait_for_function("window.__rv&&window.__rv.phase==='play'",timeout=120000,polling=500)
 g.evaluate("""dt=>{const R=__review;R.life=(l,dt,t,...r)=>{globalThis.__R=r};R.frame=(...a)=>{};globalThis._qaDt=dt;globalThis._step=(d=dt)=>{const t=(globalThis._t??0)+d;globalThis._t=t;__life().update(d,t,...(globalThis.__R||[new __T.Vector3(),390,700]));};for(let i=0;i<4;i++)_step();}""",1/float(os.environ.get('FPS','30')))
 g.evaluate('x=>globalThis._qaLong=x', bool(os.environ.get('LONGFRAME')))
 print('READY',flush=True)
 res=g.evaluate('()=>{'+Path(__file__).with_name('hotpot-contact.js').read_text()+'}')
 print(json.dumps({k:v for k,v in res.items() if k!='samples'},ensure_ascii=False,indent=2),flush=True)
 Path(os.environ.get('QAOUT','hotpot-contact.json')).write_text(json.dumps(res,ensure_ascii=False,indent=2))
 b.close()
