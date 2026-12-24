/* 12-24 晚 家長：遊戲跑得太慢，先優化聖誕版。
   聖誕有 5 盞投射燈，原本整座城市每一個畫素都要把 5 盞燈的亮度全部算完（連照不到的地方也算，算出來是 0）。
   改成：先看距離，照不到就直接跳過。照得到的地方算法一個字都沒改，畫面完全一樣。
   要在第一次畫畫面之前載入（index.html 最前面 import）。 */
import * as THREE from 'three';
const C = THREE.ShaderChunk;
const swap = (key, from, to) => { if (!C[key].includes(from)) { console.warn('light_cull: 引擎版本不同，略過', key); return false; } C[key] = C[key].replace(from, to); return true; };
const call = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
{ const key = 'lights_fragment_begin', src = C[key], a = src.indexOf('#if ( NUM_SPOT_LIGHTS > 0 )'), b = a < 0 ? -1 : src.indexOf(call, a), end = src.indexOf('#if ( NUM_DIR_LIGHTS > 0 )');
  if (b > 0 && b < end) C[key] = src.slice(0, b) + 'if ( directLight.visible ) { ' + call + ' }' + src.slice(b + call.length); else console.warn('light_cull: 引擎版本不同，略過', key); }
swap('lights_pars_begin', 'vec3 lVector = spotLight.position - geometryPosition;', `vec3 lVector = spotLight.position - geometryPosition;
		if ( spotLight.distance > 0.0 && dot( lVector, lVector ) >= spotLight.distance * spotLight.distance ) {
			light.direction = vec3( 0.0, 1.0, 0.0 ); light.color = vec3( 0.0 ); light.visible = false; return;
		}`);

/* 太陽的影子：白天大約四分之一的畫面時間花在這裡。
   ① 背對太陽的面本來就照不到太陽，不用再去查影子。
   ② 每個畫素原本固定查 16 次影子圖；先查中間 4 點和外面 4 個角，8 點都一樣（整片亮或整片暗）就直接用，只有影子邊緣才查完 16 次。柔邊照舊。 */
{ const key = 'lights_fragment_begin', from = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]';
  swap(key, from, `#ifdef USE_CLEARCOAT
		bool wcLit = true;
		#else
		bool wcLit = dot( geometryNormal, directLight.direction ) > 0.0;
		#endif
		directLight.color *= ( directLight.visible && receiveShadow && wcLit ) ? getShadow( directionalShadowMap[ i ]`); }
{ const key = 'shadowmap_pars_fragment', src = C[key], h = src.indexOf('SHADOWMAP_TYPE_PCF_SOFT'), a = src.indexOf('shadow = (', h), end = src.indexOf(') * ( 1.0 / 9.0 );', a);
  if (h > 0 && a > 0 && end > 0) { const full = src.slice(a, end + ') * ( 1.0 / 9.0 );'.length);
    C[key] = src.slice(0, a) + `float wcN = texture2DCompare( shadowMap, uv, shadowCoord.z ) + texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z )
				+ texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) + texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z );
			float wcO = texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ) + texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z )
				+ texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ) + texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z );
			if ( wcN + wcO == 0.0 ) shadow = 0.0;
			else if ( wcN + wcO == 8.0 ) shadow = 1.0;
			else ` + full + src.slice(a + full.length); } else console.warn('light_cull: 引擎版本不同，略過影子'); }
