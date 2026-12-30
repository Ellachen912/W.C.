/* 左披薩、右漢堡；以正式半格、座面與實際入口為準。 */
import { xmasAct } from './xmas-acts.js?v=harvest1254';
import { FASTFOOD_LAYOUT as FL } from '../fastfood-layout.js';
const pizza={inside:true,stairs:true,doorKind:'pizza',door:[-1.78,1.57],in:[[-1.74,1.19],[-1.66,.77],[-1.56,.097],[-1.56,-.317],[-1.56,-.368],[-1.56,-.413],[-1.56,-.79]],out:[[-1.56,-.413],[-1.56,-.368],[-1.56,-.317],[-1.56,.097],[-1.66,.77],[-1.74,1.19]]};
const burger={inside:false,door:[2.13,1.54],in:[[2.13,1.13],[2.13,.59]],stay:[{at:[2.13,.59],act:'stand',face:[2.13,.05],sec:[3,5]}],out:[[2.13,1.13]]};
function vip(kind,entry){
 const cx=FL.centers[kind],cz=FL.z,f=FL.fitZ,L=w=>w.map(([x,z])=>[x-cx,(z-cz)*f]),right=kind==='burger',side=right?1:-1, first=entry.in[0];
 const from={m:L([first,...entry.in.slice(1)]),a:L([[first[0]+side*.23,first[1]+.35],...entry.in])};
 const way={m:L([[cx-FL.chairX,1.48],[cx+side*.75,1.48],...entry.in]),a:L([[cx+FL.chairX,1.48],[cx+side*.75,1.48],...entry.in])};
 if(right){from.m=L([[1.71,1.27],[1.93,.59]]);from.a=L([[2.40,1.59],[2.34,.59]]);way.m=L([[cx-FL.chairX,1.48],[1.65,1.48],[1.93,.59]]);way.a=L([[cx+FL.chairX,1.48],[2.34,1.48],[2.34,.59]]);}
 // 避免外側座位回程穿過另一位；兩人相隔後再入座。
 const g=xmasAct(kind==='burger'?'xFoodBurger':'xFoodPizza',[cx,cz,0],{door:entry.door,info:{kind,from,way,window:right?L([[2.13,.10]])[0]:null,fade:.15,deep:.12,table:{y:FL.tableHeight},seat:{x:FL.chairX,y:FL.chairHeight,sink:{m:.116,a:.095}}},extra:{pool:'special',clears:[kind+'Table']}});
 for(const st of g.stay){st.at[1]=cz+(st.at[1]-cz)/f;st.face[1]=cz+(st.face[1]-cz)/f;}return g;
}
function table(x,pair){return {who:'*',no:['廚師'],max:2,door:[x,1.65],in:[[x,1.57]],stay:[-1,1].map(side=>({at:[x+side*FL.chairX,FL.z],act:'sit',face:[x,FL.z],seat:FL.chairHeight,pair,go:[[x+side*FL.chairX,1.57]],stand:[x+side*.36,1.55],sec:[12,25]})),out:[[x,1.57]]};}
export default {t:'burger',lv:{1:{groups:{vipBurger:vip('burger',burger),vipPizza:vip('pizza',pizza),workPizza:{...pizza,who:['廚師'],max:1,sec:[30,60]},pizzaGuests:{...pizza,who:'*',no:['廚師'],max:1},burgerGuests:{...burger,who:'*',no:['廚師'],max:1},pizzaTable:table(FL.centers.pizza,'pizza-table'),burgerTable:table(FL.centers.burger,'burger-table')}}}};
