/* 12-22 家長：人物在城市裡，臉的下半部、下巴比測試頁暗又偏綠。
   原因：城市的半球光「地面那一面」是草地綠，照到人往下的那幾面（下巴、臉頰下面、手臂下面）就變成暗綠色；測試頁的地面反光是米白色。
   做法：只有「人」身上的材質，把地面反光換成米白色（強度跟著天空光，所以晚上一樣會變暗）。房子、草地、樹、馬路完全不動，燈光也不動。 */
const seen=new WeakSet();
const CHUNK='#include <lights_fragment_begin>';
const FN=`
#if ( NUM_HEMI_LIGHTS > 0 )
vec3 wcPeopleHemi( const in HemisphereLight h, const in vec3 n ) {
  float w = .5 * dot( n, h.direction ) + .5, k = dot( h.skyColor, vec3( .3333 ) );
  return mix( k * vec3( .86, .77, .66 ), mix( h.skyColor, vec3( k ), .55 ), w );
}
#endif
`;
export function softPeople(obj,THREE){
  obj.traverse(o=>{ if(!o.isMesh||!o.material) return;
    for(const m of Array.isArray(o.material)?o.material:[o.material]){
      if(seen.has(m)||!(m.isMeshStandardMaterial||m.isMeshPhongMaterial||m.isMeshLambertMaterial)) continue; seen.add(m);
      const old=m.onBeforeCompile, oldKey=m.customProgramCacheKey.call(m);
      m.onBeforeCompile=function(sh,r){ old?.call(this,sh,r);
        const src=THREE.ShaderChunk.lights_fragment_begin.replace('getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal )','wcPeopleHemi( hemisphereLights[ i ], geometryNormal )');
        if(src!==THREE.ShaderChunk.lights_fragment_begin&&sh.fragmentShader.includes(CHUNK)&&sh.fragmentShader.includes('void main() {')) sh.fragmentShader=sh.fragmentShader.replace('void main() {',FN+'void main() {').replace(CHUNK,src); };
      m.customProgramCacheKey=()=>'people-light|'+oldKey; m.needsUpdate=true;
    } });
}
