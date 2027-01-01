"""天文館夜宿驗收頁（只放驗收分支，不進 main）：先跑 review-build.mjs，再跑這個。產生 city-v1.3/astro-check.html：
遊玩模式、天文台直接 Lv2、鏡頭停在天文台、左下角顯示秒數。"""
import os
C=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','city-v1.3'); s=open(C+'/review-index.html',encoding='utf8').read()
pre="<script>if(!/[?&]play/.test(location.search)) history.replaceState(null,'',location.pathname+'?play=1');</script>"
post="""<div id="asT" style="position:fixed;right:12px;bottom:14px;z-index:60;background:rgba(40,36,60,.82);color:#fff;border-radius:12px;padding:6px 12px;font:700 18px system-ui;pointer-events:none">0.0 秒</div>
<script>(()=>{ let n=0, done=false; const id=setInterval(()=>{ const g=window.__game, L=window.__life&&window.__life(); if(!g||!L||++n<6) return; const B=g.curB()['HEX-009']; if(!B) return; if(!done){ done=true; if(B.lv<2){ B.lv=2; g.renderCity(); } setTimeout(()=>g.flyTo(g.plotPos('HEX-009',B)),2500); }
  const h=window.__xshow&&window.__xshow().show; document.getElementById('asT').textContent=h&&h.act==='xPlanetNight'?h.t.toFixed(1)+' 秒'+(h.holding?'（等你點睡袋）':''):'點天文台 → 去這裡玩'; },100); })();</script>"""
i=s.index('<script type="importmap">'); s=s[:i]+pre+s[i:]; j=s.rindex('</body>') if '</body>' in s else len(s); s=s[:j]+post+s[j:]
open(C+'/astro-check.html','w',encoding='utf8').write(s); print('ok')
