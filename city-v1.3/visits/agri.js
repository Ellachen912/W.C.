const door=[0,3.22];
const approach=[[0,2.9],[0,2.28],[-.14,1.92]];
const visit={
  who:'*',max:1,door,in:approach,out:approach.slice().reverse(),
  stay:[{at:[-.14,1.75],act:'look',face:[-.62,.67]}],
};
export default {t:'agri',lv:{1:{groups:{tour:visit}},2:{groups:{tour:visit}}}};
