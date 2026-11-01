// T027.2 连通域对象测量：视口内非背景像素列占用聚类 → 对象 bbox/高度（尺度谱判读）
// 用法：node _blobs.mjs <file.png> [bgThr]   背景判定 = 与雾色(206,220,241)距离 < thr 且非暗色
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
function decodePng(buf){let pos=8,width=0,height=0,colorType=0,idat=[];while(pos<buf.length){const len=buf.readUInt32BE(pos);const type=buf.toString('ascii',pos+4,pos+8);const data=buf.subarray(pos+8,pos+8+len);if(type==='IHDR'){width=data.readUInt32BE(0);height=data.readUInt32BE(4);colorType=data[9];}else if(type==='IDAT')idat.push(data);else if(type==='IEND')break;pos+=12+len;}
const bpp=colorType===2?3:4;const raw=inflateSync(Buffer.concat(idat));const stride=width*bpp;const out=Buffer.alloc(height*stride);
for(let y=0;y<height;y++){const f=raw[y*(stride+1)];const rs=y*(stride+1)+1;for(let x=0;x<stride;x++){const i=rs+x;const a=x>=bpp?out[y*stride+x-bpp]:0;const b=y>0?out[(y-1)*stride+x]:0;const c=y>0&&x>=bpp?out[(y-1)*stride+x-bpp]:0;let v=raw[i];if(f===1)v=(v+a)&255;else if(f===2)v=(v+b)&255;else if(f===3)v=(v+((a+b)>>1))&255;else if(f===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v=(v+(pa<=pb&&pa<=pc?a:pb<=pc?b:c))&255;}out[y*stride+x]=v;}}
return{width,height,bpp,get:(x,y)=>[out[y*stride+x*bpp],out[y*stride+x*bpp+1],out[y*stride+x*bpp+2]]};}
const img=decodePng(readFileSync(process.argv[2]));
const thr=parseInt(process.argv[3]||'30',10);
const X0=320,X1=1580,Y0=80,Y1=860;
const isBg=(r,g,b)=>Math.abs(r-206)<thr&&Math.abs(g-220)<thr&&Math.abs(b-241)<thr;
// 列占用（该列内非背景像素数 ≥2 视为占用）→ 连续列段 = 对象
const colOcc=new Array(img.width).fill(0);
for(let x=X0;x<=X1;x++){let n=0;for(let y=Y0;y<=Y1;y++){const[r,g,b]=img.get(x,y);if(!isBg(r,g,b))n++;}colOcc[x]=n;}
const objs=[];let cur=null;
for(let x=X0;x<=X1;x++){
  const occ=colOcc[x]>=3;
  if(occ&&!cur)cur={x0:x,x1:x};
  else if(occ&&cur)cur.x1=x;
  else if(!occ&&cur){if(cur.x1-cur.x0>4)objs.push(cur);cur=null;}
}
if(cur)objs.push(cur);
for(const o of objs){
  let y0=1e9,y1=-1, dark=0, n=0, sr=0,sg=0,sb=0;
  for(let x=o.x0;x<=o.x1;x+=1)for(let y=Y0;y<=Y1;y++){
    const[r,g,b]=img.get(x,y);if(!isBg(r,g,b)){if(y<y0)y0=y;if(y>y1)y1=y;n++;sr+=r;sg+=g;sb+=b;
      if(r<90&&g<90&&b<90)dark++;}
  }
  const avg=[Math.round(sr/n),Math.round(sg/n),Math.round(sb/n)];
  console.log(`obj x=[${o.x0},${o.x1}] w=${o.x1-o.x0+1} y=[${y0},${y1}] h=${y1-y0+1} px=${n} avg=rgb(${avg}) dark%=${((dark/n)*100).toFixed(0)}`);
}
