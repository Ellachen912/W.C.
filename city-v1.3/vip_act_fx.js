/* 12-22 單人 40 秒動作共用：表情表和符號表。
   表情 faces：[開始秒, 表情]，依時間往後換；'talk' ＝ 小聲說話（嘴巴開合）。
   符號 fx：[開始秒, 代號, 可以動的手]（寫 'only'＝只有符號，頭和手都不動）；一次只會有一個，每個之間至少隔 3 秒（家長：表情多一點，但不要重疊）。 */
import { NEW_LEN } from './vip_symbols_fx.js?v=all1224m';
import { talkFace } from './vip_expressions.js';
const LEN={startle:1.2,exclaim:1.3,idea:2.05,laugh:1.22,flower:1.46,snow:1.46,star:1.9,yummy:1.22,jupiter:1.22,...NEW_LEN};
export function faceAt(list,t){ let f='normal'; for(const [a,v] of list) if(t>=a) f=v; else break;
  return f==='talk'?talkFace(t):f; }
export function playFx(out,list,t){ for(const [a,kind,free,n] of list){ const u=t-a; if(u<0||u>=(LEN[kind]||1.2)) continue;
    if(free!=='only'&&(kind==='startle'||kind==='exclaim'||kind==='idea'||kind==='ask'||kind==='joystar')) out.playReaction(kind,u,free||[]); else out.reaction(kind,u,n||false); return; } }
export const fxTables={};   // 檢查用：動作代號 → 符號表
