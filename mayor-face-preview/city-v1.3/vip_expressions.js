import * as THREE from 'three';
export function buildExpressions({originalMouth}) {
  const mouth = originalMouth.clone(true);
  originalMouth.parent.add(mouth);
  mouth.visible = false;
  return {mouths:{'原版':originalMouth,'微笑':mouth,'開心大笑':mouth,'閉眼':mouth},smileEyes:[],calmEyes:[]};
}
export function expressionController() { return {react(){}}; }
