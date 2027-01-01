/* 家長 01-02：對話框固定寬度，句子在逗號、句號換行，不留單獨一個字或標點。
   tx＝只放句子的元素（裡面是 ruby() 或 zt() 的結果）。一小句一個 inline-block；一小句自己就放不下時，平均分行。 */
const END='，。！？；';
export function wrapClauses(tx){
  const atoms=[], add=n=>{ if(n.nodeType===3) for(const ch of n.textContent) atoms.push(document.createTextNode(ch)); else if(n.classList.contains('zy')) [...n.childNodes].forEach(add); else atoms.push(n); };
  [...tx.childNodes].forEach(add);
  const punct=a=>!!a&&a.nodeType===3&&END.includes(a.textContent), out=[]; let cur=null;
  atoms.forEach((a,i)=>{ if(!cur){ cur=document.createElement('span'); cur.className='cl zy'; cur.style.cssText='display:inline-block;max-width:100%;text-wrap:balance;vertical-align:top'; out.push(cur); }
    cur.append(a); if(punct(a)&&!punct(atoms[i+1])) cur=null; });
  tx.replaceChildren(...out); return tx; }
