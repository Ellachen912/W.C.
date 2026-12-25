/* 沿玻璃門中央踏進一樓，避開閱讀桌與樓梯。 */
import { shopVisit } from './shop-acts.js?v=sh7';   // 12-25 購物組
export default {t:'bookstore',lv:{1:{groups:{...shopVisit('bookstore',1),
  guests:{inside:true,who:'*',max:2,sec:[12,22],
    door:[0,3.2],in:[[0,2.2],[0,1.53],[0,1.06]],
    out:[[0,1.53],[0,2.2]]},
}}}};
