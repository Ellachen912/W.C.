import { activeFestival } from './festival.js?v=1ef';
// The numbered headband is for Gregorian New Year 2027, with Christmas clothes.
export function countdownHeadwear(date=new Date()){
  const festival=activeFestival(date);
  if(festival==='newyear')return true;
  if(festival!=='xmas')return false;
  const q=typeof location==='undefined'?null:new URLSearchParams(location.search);
  if(q?.get('countdown')==='2027')return true;
  const y=date.getFullYear(),m=date.getMonth(),d=date.getDate();   // 家長 12-11：12/26～1/1 戴倒數頭帶
  return (y===2026&&m===11&&d>=26)||(y===2027&&m===0&&d===1);
}
