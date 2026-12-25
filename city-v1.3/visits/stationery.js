/* s2_other.js：從展示台右側、扭蛋機左側穿過騎樓。
   穿過與原路線對齊的玻璃門，在店內淡出。 */
import { shopVisit } from './shop-acts.js?v=fd2';   // 12-25 購物組
export default {t:'stationery', lv:{1:{groups:{...shopVisit('stationery',1),
  students:{who:['小黃帽＋書包'],max:2,inside:true,
    door:[.172,1.45],in:[[.172,.55],[.172,.26],[.172,-.09],[.172,-.48]],
    out:[[.172,-.09],[.172,.26],[.172,.55]]},
}}}};
