/* 12-23 06:46 家長錄影：從旁邊、上面看，彩虹的雲和拉炮跑到臉上、和彩虹分開 → 頭旁邊的符號整組一起面向鏡頭：
   「左、右、上」永遠是畫面上的左、右、上，z 是往鏡頭的方向。不管鏡頭怎麼轉、人面向哪裡，符號都不會壓到臉。
   用法：faceCam(符號, 頭)，符號的位置照「從正面看」的樣子擺就好。 */
import * as T from 'three';
const p=new T.Vector3(), q=new T.Quaternion(), k=new T.Vector3(), c=new T.Quaternion(), a=new T.Vector3(), b=new T.Vector3(), W=new T.Matrix4();
export function faceCam(o,head){ o.frustumCulled=false; o.onBeforeRender=(r,s,cam)=>{ head.matrixWorld.decompose(p,q,k); cam.matrixWorld.decompose(a,c,b); o.matrixWorld.copy(W.compose(p,c,k)).multiply(o.matrix); }; return o; }
