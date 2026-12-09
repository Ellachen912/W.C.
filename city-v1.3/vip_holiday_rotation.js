// Alternate at character creation using the device's calendar day, including across New Year.
export function dailyHolidayHeadwear(param,choices,date=new Date()){
  const requested=typeof location==='undefined'?null:new URLSearchParams(location.search).get(param);
  if(choices.includes(requested))return requested;
  const day=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
  return choices[((day%choices.length)+choices.length)%choices.length];
}
