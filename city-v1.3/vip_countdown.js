import { activeFestival } from './festival.js?v=1ef';
// The numbered headband is for Gregorian New Year 2027, with Christmas clothes.
export function countdownHeadwear(date=new Date()){
  const festival=activeFestival(date);
  if(festival==='newyear')return true;
  if(festival!=='xmas')return false;
  const q=typeof location==='undefined'?null:new URLSearchParams(location.search);
  if(q?.get('countdown')==='2027')return true;
  return date.getFullYear()===2027&&date.getMonth()===0&&date.getDate()===1;
}
