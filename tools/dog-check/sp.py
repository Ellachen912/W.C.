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
    _,act,m,lv=sys.argv[:4]
    await pg.goto(f'http://wc.test/city-v1.3/play.html?m={m}&lv={lv}'); await pg.wait_for_function('window.ready||window.err',timeout=240000)
    print(act,m,lv,await pg.evaluate('err'))
    js=open(sys.argv[4]).read()
    for r in await pg.evaluate(js,act): print(r)
    await b.close()
asyncio.run(main())
