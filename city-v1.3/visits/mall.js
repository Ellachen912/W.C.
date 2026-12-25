/* 百貨飯店（12-03 Jupiter-Osaka 模型，單格，原點在六角中心，+z 是正門這一側）。
   量法：頂視格線 + 模型 JUPITER / JUPITER HOTEL 招牌。
   左邊「JUPITER」百貨大門在 x≈-.75，雨棚前緣 z≈2.0；右邊「JUPITER HOTEL」大門在 x≈1.75，棕色雨棚前緣 z≈2.1。
   廣場：左右各一個花圃（x -2.3~-.95 與 x .85~1.85，z 2.3~3.1），中間有幾根短柱（x -.56 z 2.8、x 1.0 z 2.65），路線繞開。 */
import { shopVisit } from './shop-acts.js?v=sh7';   // 12-25 購物組
const SHOP_DOOR=[-.2,3.5], HOTEL_DOOR=[2.2,3.5];
const shopIn=[[-.2,3.0],[-.2,2.4],[-.5,2.05],[-.75,1.75],[-.75,1.5]];
const hotelIn=[[2.2,3.0],[2.2,2.4],[1.95,2.0],[1.75,1.75],[1.75,1.5]];
const rev=a=>a.slice(0,-1).reverse();
export default {t:'mall',lv:{
  1:{groups:{...shopVisit('mall',1),
    /* 百貨公司：大人、拿背包的、放學的小朋友（跟大人一樣走進去逛） */
    shoppers:{who:['大人','菜籃','背包','小黃帽＋書包','老師'],no:['市長','Avery','警察','郵差'],max:3,sec:[10,24],inside:true,
      door:SHOP_DOOR,in:shopIn,out:rev(shopIn)},
    /* 警察、郵差順路進去買東西，短短的 */
    uniforms:{who:['警察','郵差'],max:1,sec:[6,12],inside:true,
      door:SHOP_DOOR,in:shopIn,out:rev(shopIn)},
    /* 飯店：旅客拖著行李進去，住比較久 */
    guests:{who:['大人','背包'],no:['市長','Avery','警察','郵差'],max:2,sec:[14,30],inside:true,
      door:HOTEL_DOOR,in:hotelIn,out:rev(hotelIn)},
    /* 市長、Avery：到百貨逛逛 */
    mayorShop:{who:['市長','Avery'],max:2,sec:[16,30],inside:true,
      door:SHOP_DOOR,in:shopIn,out:rev(shopIn)},
    /* 嬰兒車、遛狗不能進去：在櫥窗外看一看 */
    windowLook:{who:['嬰兒車','遛狗','大人'],no:['市長','Avery'],max:2,sec:[6,12],
      door:SHOP_DOOR,in:[[-.2,3.0],[-.2,2.3],[-.8,2.0]],out:[[-.8,2.0],[-.2,2.3],[-.2,3.0]],
      stay:[{at:[-1.95,1.9],act:'look',face:[-1.95,1.3]},{at:[.65,1.9],act:'look',face:[.65,1.3]}]},
  }},
}};
