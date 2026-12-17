import * as THREE from 'three';

export const MAYOR_DAILY_PALETTE = { shirt:'#849879', trim:'#f1e5ce' };

let jupiterPrint;
export function mayorDailyJupiterPrint(){
  if (jupiterPrint) return jupiterPrint;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.save();
  ctx.translate(128,128);
  ctx.beginPath();
  ctx.ellipse(0,0,99,94,0,0,Math.PI*2);
  ctx.clip();
  ctx.rotate(-.15);
  ctx.fillStyle='#efc99b';
  ctx.fillRect(-130,-110,260,220);
  for(const [y,height,color] of [
    [-99,26,'#b77a51'],[-76,24,'#f1d6ac'],[-58,23,'#dc9c6b'],
    [-37,16,'#f7e2bc'],[-23,26,'#ad704d'],[-4,24,'#e9ba89'],
    [16,16,'#f6dcb2'],[32,25,'#ce8e64'],[57,20,'#f5d9ad'],[75,28,'#b77a51'],
  ]){
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.moveTo(-120,y);
    ctx.bezierCurveTo(-62,y-13,60,y+10,120,y-2);
    ctx.lineTo(120,y+height-2);
    ctx.bezierCurveTo(60,y+height+10,-62,y+height-13,-120,y+height);
    ctx.closePath(); ctx.fill();
  }
  for(const [x,y,rx,ry,color] of [[36,34,32,13,'#f9ddb5'],[39,34,24,10,'#bd6550'],[41,35,14,5,'#d68564']]){
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,.07,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle='#885638';ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(128,128,99,94,0,0,Math.PI*2);ctx.stroke();
  jupiterPrint=new THREE.CanvasTexture(canvas);
  jupiterPrint.userData.vipTag='print';   // 12-17 V6 草裙舞換衣服用
  jupiterPrint.colorSpace=THREE.SRGBColorSpace;
  return jupiterPrint;
}

const fabricTiles=new Map();

function fabricTile(kind,repeatX,repeatY){
  const key=[kind,repeatX,repeatY].join(':');
  if(fabricTiles.has(key))return fabricTiles.get(key);
  const canvas=document.createElement('canvas');
  const size=96;
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#f4f4f4';
  ctx.fillRect(0,0,size,size);
  if(kind==='twill'){
    for(let offset=-size;offset<size;offset+=8){
      ctx.strokeStyle='rgba(255,255,255,.58)';
      ctx.lineWidth=2;
      ctx.beginPath();
      ctx.moveTo(offset+1,size);
      ctx.lineTo(offset+size+1,0);
      ctx.stroke();
      ctx.strokeStyle='rgba(53,53,53,.14)';
      ctx.lineWidth=2;
      ctx.beginPath();
      ctx.moveTo(offset+4,size);
      ctx.lineTo(offset+size+4,0);
      ctx.stroke();
    }
    for(let x=2;x<size;x+=4){
      ctx.fillStyle='rgba(75,75,75,.09)';
      ctx.fillRect(x,0,1,size);
    }
  }else{
    for(let row=0;row<12;row++){
      for(let column=0;column<12;column++){
        const x=column*8,y=row*8;
        const across=(row+column)%2===0;
        ctx.fillStyle='rgba(46,46,46,.09)';
        ctx.fillRect(x+(across?0:5),y+(across?5:0),across?8:2,across?2:8);
        ctx.fillStyle='rgba(255,255,255,.56)';
        ctx.fillRect(x+(across?0:2),y+(across?2:0),across?8:2,across?2:8);
        ctx.fillStyle='rgba(83,83,83,.07)';
        ctx.fillRect(x+6,y+6,1,1);
      }
    }
  }
  const tex=new THREE.CanvasTexture(canvas);
  tex.userData.vipTag=kind;   // 12-17 V6 草裙舞換衣服用
  tex.colorSpace=THREE.SRGBColorSpace;
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.repeat.set(repeatX,repeatY);
  tex.anisotropy=4;
  fabricTiles.set(key,tex);
  return tex;
}

export function mayorDailyCotton(sleeve=false){
  const map=sleeve?fabricTile('cotton',4,1.2):fabricTile('cotton',11,3.4);
  return new THREE.MeshStandardMaterial({
    color:MAYOR_DAILY_PALETTE.shirt,map,bumpMap:map,bumpScale:.00017,roughness:.84,
  });
}

export function mayorCapTwill(color){
  const map=fabricTile('twill',12,8);
  return new THREE.MeshStandardMaterial({
    color,map,bumpMap:map,bumpScale:.00024,roughness:.85,side:THREE.DoubleSide,
  });
}
