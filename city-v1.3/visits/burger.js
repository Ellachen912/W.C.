/* s2_fastfood.js：左披薩、右漢堡。室內分開走，兩桌從街道的外側入座。 */
const pizza = {
  inside:true, stairs:true, door:[-1.78,1.57],
  in:[[-1.74,1.19],[-1.66,.77],[-1.56,.097],[-1.56,-.317],[-1.56,-.368],[-1.56,-.413],[-1.56,-.646]],
  out:[[-1.56,-.413],[-1.56,-.368],[-1.56,-.317],[-1.56,.097],[-1.66,.77],[-1.74,1.19]],
};
const burger = {
  inside:true, door:[1.71,1.54],
  in:[[1.71,1.13],[1.66,.66],[1.62,.28],[1.62,-.177]],
  out:[[1.62,.28],[1.66,.66],[1.71,1.13]],
};

function table(x,pair){
  return {
    who:'*',no:['廚師'],max:2,door:[x,1.65],in:[[x,1.57]],
    stay:[-1,1].map(side=>({
      at:[x+side*.30,1.12],act:'sit',face:[x,1.12],seat:.35,pair,
      go:[[x+side*.30,1.57]],stand:[x+side*.36,1.55],sec:[12,25],
    })),out:[[x,1.57]],
  };
}

export default {t:'burger', lv:{1:{groups:{
  workPizza:{...pizza,who:['廚師'],max:1,sec:[30,60]},
  workBurger:{...burger,who:['廚師'],max:1,sec:[30,60]},
  pizzaGuests:{...pizza,who:'*',no:['廚師'],max:1},
  burgerGuests:{...burger,who:'*',no:['廚師'],max:1},
  pizzaTable:table(-.934,'pizza-table'),
  burgerTable:table(.934,'burger-table'),
}}}};
