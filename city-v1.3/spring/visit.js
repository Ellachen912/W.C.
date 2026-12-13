export function visit(create,opts){
 const v=create(opts),box=document.createElement('dialog'),host=box.attachShadow?document.createElement('div'):null
 const dom=host.attachShadow({mode:'open'})
 box.style.cssText='position:fixed;inset:0;margin:auto;border:none;padding:0;width:100%;height:100%;max-width:none;max-height:none;background:#eff4eb'
 dom.innerHTML=`<style>*{box-sizing:border-box}canvas{position:absolute;inset:0;touch-action:none}footer{position:absolute;bottom:max(env(safe-area-inset-bottom),10px);left:50%;transform:translateX(-50%);width:max-content;max-width:96%;border-radius:20px;background:#fffcf0ed;padding:7px;text-align:center;color:#244d43}button{font:bold 14px system-ui;border:none;padding:10px 9px;margin:2px;border-radius:24px;color:#28544b;background:#fffdf5;cursor:pointer}button.on,#back{background:#255950;color:white}#back{position:absolute;top:max(env(safe-area-inset-top),12px);left:12px}p{margin:2px 4px;font-size:14px}a{font-size:11px;color:inherit;margin:4px}</style>`
 dom.append(v.document)
 const close=document.createElement('button');close.id='back';close.textContent='‹ 回城市';close.onclick=()=>box.close();dom.append(close)
 box.append(host);document.body.append(box);box.showModal()
 let id;function frame(ms){v.step(ms);id=requestAnimationFrame(frame)}
 id=requestAnimationFrame(frame);addEventListener('resize',v.resize)
 box.addEventListener('close',()=>{cancelAnimationFrame(id);removeEventListener('resize',v.resize);v.ctrl.dispose();v.renderer.dispose();v.renderer.forceContextLoss();box.remove()},{once:true})
 return box
}
