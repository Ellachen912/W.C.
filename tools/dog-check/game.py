import asyncio,os,mimetypes,sys,json
from playwright.async_api import async_playwright
R='/home/claude/ellachen912/w.c._/'
act,fest,lv=sys.argv[1:4]; shots=json.loads(sys.argv[4]) if len(sys.argv)>4 else []; out=sys.argv[5] if len(sys.argv)>5 else 'g'; extra=float(sys.argv[6]) if len(sys.argv)>6 else 12
INIT='''(()=>{ let now=1000,q=[],id=1; const real=performance.now.bind(performance); window.__real=real; performance.now=()=>now;
 window.requestAnimationFrame=f=>{q.push([id,f]);return id++}; window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i)};
 window.__step=(dt)=>{ now+=dt*1000; const L=q; q=[]; for(const [,f] of L) f(now); };
 window.__draw=false; const P=WebGL2RenderingContext.prototype; for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){ const o=P[k]; P[k]=function(...a){ if(window.__draw) return o.apply(this,a); }; }
 window.addEventListener('error',e=>console.error('WINERR',e.message,e.filename,e.lineno)); })()'''
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox'])
    pg=await b.new_page(viewport={'width':int(os.environ.get('W',760)),'height':int(os.environ.get('HH',560))},device_scale_factor=1); pg.set_default_timeout(400000)
    pg.on('console',lambda m:print(m.type,m.text[:260]) if m.type in('error',) and 'GPU stall' not in m.text and 'ERR_FAILED' not in m.text else None); pg.on('pageerror',lambda e:print('ERR',str(e)[:500],(e.stack or '')[:500]))
    async def h(route):
      u=route.request.url.split('?')[0].split('#')[0]
      f=R+u[len('http://wc.test/'):] if u.startswith('http://wc.test/') else '/home/claude/t/package/'+u.split('three@0.160.0/')[1] if 'three@0.160.0/' in u else None
      if f and os.path.isfile(f): await route.fulfill(body=open(f,'rb').read(),content_type='text/javascript' if f.endswith('.js') else ('text/html' if f.endswith('.html') else mimetypes.guess_type(f)[0]) or 'application/octet-stream')
      else:
        if 'wc.test' in u: print('404',u)
        await route.abort()
    await pg.route('**/*',h); await pg.add_init_script(INIT)
    await pg.goto(f'http://wc.test/city-v1.3/index.html?dev=1&nl=all&types={os.environ.get('TY','mayor')}&nllv={lv}&festival={fest}&dog=1&vipgo={act}'+os.environ.get('U',''),wait_until='commit')
    for i in range(1500):
      await pg.wait_for_timeout(100); r=await pg.evaluate("()=>{ for(let i=0;i<4;i++) __step(1/30); const L=window.__life&&__life(); if(L){ L.setNight&&L.setNight(0);} return !!(window.__ready&&L&&L.walkers&&L.walkers.some(w=>w.vis&&w.P.mayor)) }")
      if r: break
    print('ready',i,r)
    await pg.evaluate('''()=>{ window.YD=()=>{ let c=window.__ydc; if(c){ let o=c.pet; while(o.parent) o=o.parent; if(o===__game.scene) return c; } c=null; __game.scene.traverse(o=>{ if(o.userData.control?.pet) c=o.userData.control; }); return window.__ydc=c; }; window.S=()=>{ const L=__life(), M=L.walkers.find(w=>w.P.mayor), A=L.walkers.find(w=>w.P.avery), v=M.vis, H=window.__dogShow&&__dogShow(), D=YD(); return {m:v&&[v.gname,v.phase,v.act,+(v.left||0).toFixed(1),!!v.dogOn], a:A.vis&&[A.vis.gname,A.vis.phase], show:H&&[H.act,+H.t.toFixed(2)], dog:D&&[+D.st.x.toFixed(2),+D.st.z.toFixed(2),D.st.mode,!!D.st.called], mp:M.P.obj.position.toArray().map(x=>+x.toFixed(2)), ap:A.P.obj.position.toArray().map(x=>+x.toFixed(2))} };
      window.run=(n,stop)=>{ let last=null,j=0; for(let i=0;i<n;i++){ __step(1/30); const L=__life(); L.setNight&&L.setNight(0); const H=window.__dogShow&&__dogShow();
        const M=L.walkers.find(w=>w.P.mayor),A=L.walkers.find(w=>w.P.avery),D=YD(); const p=[M.P.obj.position,A.P.obj.position]; if(window.__pp) p.forEach((q,k)=>{ const d=q.distanceTo(window.__pp[k]); if(d>.06) (window.__jump??=[]).push([k?'a':'m',+d.toFixed(3),H?+H.t.toFixed(1):'-',M.vis&&M.vis.phase]); }); window.__pp=p.map(q=>q.clone()); { const v=M.vis,a=A.vis,k=[v&&v.pts&&v.phase==='go'?'':'',v&&v.gname,v&&v.phase,a&&a.gname,a&&a.phase,D&&D.st.mode,D&&D.st.homePhase,D&&!!D.st.called].join(' '); window.__n=(window.__n||0)+1; if(k!==window.__k){ window.__k=k; (window.__tl??=[]).push((window.__n/30).toFixed(1)+' '+k+(D?' '+D.st.x.toFixed(2)+','+D.st.z.toFixed(2):'')); } }
        if(D){ const q=D.pet.getWorldPosition(new __T.Vector3()); if(window.__dp){ const d=q.distanceTo(window.__dp); if(d>.09) (window.__jump??=[]).push(['dog',+d.toFixed(3),H?+H.t.toFixed(1):'-',D.st.mode]); } window.__dp=q; const g=Math.min(...p.map(z=>Math.hypot(z.x-q.x,z.z-q.z))); if(window.__soak&&!H&&g<.16&&!(window.__lastN>window.__n-20)){ window.__lastN=window.__n; (window.__nl2??=[]).push([(window.__n/30).toFixed(1),+g.toFixed(2),M.vis&&M.vis.gname+M.vis.phase,A.vis&&A.vis.phase,D.st.mode,!!D.st.called]); } if(!window.__soak&&g<.30&&(!H||H.t<.05)){ const L2=YD().pet.parent, a=p.map(z=>{const w=L2.worldToLocal(z.clone());return [+w.x.toFixed(2),+w.z.toFixed(2)]}); (window.__nl??=[]).push([+g.toFixed(2),...a,[+D.st.x.toFixed(2),+D.st.z.toFixed(2)],D.st.called?'C':'-',M.vis&&M.vis.gname+M.vis.phase,A.vis&&A.vis.phase]); } if(!H){ window.__near=Math.min(window.__near??9,g); } }
        if(stop&&eval(stop)) return true; } return false; } }''')
    async def run(n,stop=''):
      for _ in range(0,n,60):
        if await pg.evaluate('([n,s])=>run(n,s)',[60,stop]): return True
        await pg.wait_for_timeout(15)
      return False
    if os.environ.get('SOAK'):
      await pg.evaluate("window.__soak=1"); n=int(os.environ['SOAK'])
      for q in range(n): await run(1800)
      print('soak',json.dumps(await pg.evaluate("({log:(window.__vipLog||[]).map(x=>x.key.split(':')[1]+':'+x.dur),jump:(window.__jump||[]).slice(0,20),near:(window.__nl2||[]),wait:window.__w,seen:localStorage.getItem('wcDogSeen')})"),ensure_ascii=False)); tl=await pg.evaluate("window.__tl"); print('\n'.join('TL '+x for x in tl)); await b.close(); return
    if os.environ.get('MISC'):
      ok=await run(5400,"window.__dogShow&&__dogShow()&&__dogShow().ctl.on"); print('start',ok)
      P="JSON.stringify([__game.perf().geos,__game.perf().tex,__game.perf().tris,__game.perf().calls])"
      await pg.evaluate("__draw=true;__step(1/60);__draw=false"); print('perf 演出中',await pg.evaluate(P))
      await run(300); print('途中',await pg.evaluate('S()'))
      if os.environ['MISC']=='rain': print(await pg.evaluate("(()=>{const L=__life(); const k=Object.keys(L).filter(x=>/rain|weather/i.test(x)); return k.join()})()")); await pg.evaluate("(()=>{const L=__life(); L.setWeather('rain')})()")
      else: await pg.evaluate("(()=>{const B=__wc.TM.b; for(const k in B) if(B[k]&&B[k].t==='mayor') B[k].lv=5; __wc.renderCity();})()")
      for q in range(6): await run(60); print(await pg.evaluate('S()'))
      await run(1200); await pg.evaluate("__draw=true;__step(1/60);__draw=false"); print('perf 之後',await pg.evaluate(P)); await b.close(); return
    if os.environ.get('CL'):
      async def sh(n):
        await pg.evaluate("__draw=true;__step(1/60);__draw=false"); await pg.screenshot(path=f'cl_{act}_{n}.png')
      for w in range(int(os.environ.get('NW','8'))): await run(int(os.environ.get('ST','120'))); await sh(f'w{w}')
      if os.environ.get('NOSHOW'): await b.close(); return
      print('pts',await pg.evaluate("__life().walkers.filter(w=>w.vis&&(w.P.mayor||w.P.avery)).map(w=>[w.vis.i,w.vis.bi,w.P.obj.position.toArray().map(x=>+x.toFixed(2)),w.vis.pts.map(p=>[+p.x.toFixed(2),+p.z.toFixed(2)])])"))
      ok=await run(5400,"window.__dogShow&&__dogShow()&&__dogShow().ctl.on"); print('t0',await pg.evaluate('window.__tl[0].slice(0,40)'),'start',ok,'秒',await pg.evaluate("(window.__n/30).toFixed(0)"))
      for a in shots: await run(1800,f'!__dogShow()||__dogShow().t>={a}'); await sh(a)
      await b.close(); return
    for q in range(6): await run(120); print(await pg.evaluate('S()')); await pg.wait_for_timeout(700)
    ok=await run(5400,'window.__dogShow&&__dogShow()&&__dogShow().ctl.on'); print('tl',await pg.evaluate('(window.__tl||[]).slice(0,40)')); print('start',ok,await pg.evaluate('S()'),'最近',await pg.evaluate('window.__near'))
    async def shot(name):
      await pg.evaluate('''()=>{ const g=__game, L=__life(), M=L.walkers.find(w=>w.P.mayor).P.obj.position, A=L.walkers.find(w=>w.P.avery).P.obj.position, D=YD().pet.getWorldPosition(new __T.Vector3()); const c=M.clone().add(A).add(D).multiplyScalar(1/3); const pl=YD().pet.parent, dir=new __T.Vector3(.25,.55,1).transformDirection(pl.matrixWorld); g.camera.position.copy(c).addScaledVector(dir,3.6); g.controls.target.copy(c).y+=.15; g.controls.update(); __draw=true; __step(1/60); __draw=false; }''')
      await pg.screenshot(path=name)
    if ok:
      print('scale',await pg.evaluate("(()=>{const s=new __T.Vector3(); __dogShow().S.getWorldScale(s); const q=new __T.Vector3(); YD().pet.parent.getWorldScale(q); return [s.toArray(),q.toArray()]})()"))
      for s in shots:
        await run(1800,f'!__dogShow()||__dogShow().t>={s}'); await shot(f'/home/claude/t/{out}_{s}.png')
      if os.environ.get('Q'): await b.close(); return
      await run(1900,'!__dogShow()'); print('end',await pg.evaluate('S()'))
      await run(int(extra*30)); print('after',await pg.evaluate('S()')); await shot(f'/home/claude/t/{out}_z.png')
      print('near',await pg.evaluate('(window.__nl||[]).filter((x,i)=>i%8==0).slice(0,26)'))
      print('jump',(await pg.evaluate('(window.__jump||[]).slice(0,14)')),'log',await pg.evaluate("(window.__vipLog||[]).map(x=>x.key+':'+x.dur)"))
    await b.close()
asyncio.run(main())
