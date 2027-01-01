// Lot coordinates before the park's 1.3 equipment scale.
export function parkLayout(lv){
  const two=lv>=2;
  const aim=(x,z,tx,tz)=>[x,z,Math.atan2(tx-x,tz-z)];
  return {
    left:two?aim(-1.60,-2.13,-1.70,.02):aim(-1.27,-1.61,-1.50,.30),
    right:two?aim(.31,-2.23,1.35,-.12):aim(.81,-2.23,1.55,-.12),
    trail:two?[[0,3.057],[-.10,2.12],[-.30,1.35],[-.36,.40],[-.36,-.75],[-.42,-1.42],[-.58,-1.93]]:
      [[0,3.057],[-.12,2.12],[.03,1.35],[.06,.40],[.02,-.78],[-.12,-1.42],[-.58,-1.93]]
  };
}
