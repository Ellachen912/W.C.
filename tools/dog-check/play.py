import sys,base64,json
import asyncio,os,mimetypes
from playwright.async_api import async_playwright
R='/home/claude/ellachen912/w.c._/'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
    pg=await b.new_page(viewport={'width':390,'height':760},device_scale_factor=2)
    pg.on('console',lambda m:print(m.type,m.text[:200]) if m.type in('error','warning') and 'GPU stall' not in m.text else None); pg.on('pageerror',lambda e:print('ERR',e))
    async def h(route):
      u=route.request.url.split('?')[0].split('#')[0]
      f=R+u[len('http://wc.test/'):] if u.startswith('http://wc.test/') else '/home/claude/t/package/'+u.split('three@0.160.0/')[1] if 'three@0.160.0/' in u else None
      if u.endswith(('yard.html','play.html')): f='/home/claude/t/'+u.split('/')[-1]
      if f and os.path.isfile(f): await route.fulfill(body=open(f,'rb').read(),content_type='text/javascript' if f.endswith('.js') else ('text/html' if f.endswith('.html') else mimetypes.guess_type(f)[0]) or 'application/octet-stream')
      else: print('404',u); await route.abort()
    await pg.route('**/*',h)
    # usage: play.py act m lv cam times cols w h zoom out [zf]
    _,act,m,lv,cam,times,cols,w,h,zoom,out=sys.argv[:11]
    await pg.goto(f'http://wc.test/city-v1.3/play.html?m={m}&lv={lv}'); await pg.wait_for_function('window.ready||window.err',timeout=240000)
    e=await pg.evaluate('err'); 
    if e: print('ERR',e)
    if len(sys.argv)>11: await pg.evaluate(f'window.ZF={sys.argv[11]}')
    if os.environ.get('SWK'): await pg.evaluate(f"window.__sweatK={os.environ['SWK']}")
    if os.environ.get('TFX'): await pg.evaluate(f"window.__tugFx={os.environ['TFX']}")
    if os.environ.get('AZ'):
      AZ=float(os.environ['AZ']); import math; await pg.evaluate(f"(()=>{{ const {{T,pet}}=S(); const o=pet.parent.getWorldPosition(new T.Vector3()); window.__dogCam=new T.Vector3(o.x+2.23-7.2*{math.sin(AZ)},o.y+5,o.z+2.27+7.2*{math.cos(AZ)}); }})()")
    ts=eval(times)
    d=await pg.evaluate('([a,t,c,n,w,h,z])=>sheet(a,t,c,n,w,h,z)',[act,ts,cam.split(','),int(cols),int(w),int(h),(None if zoom=='-' else eval(zoom) if zoom[0]=='[' else zoom)])
    open(out,'wb').write(base64.b64decode(d.split(',')[1]))
    await b.close()
asyncio.run(main())
