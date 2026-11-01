// T027.2 裁剪放大工具（PNG 纯 node 解码 → 最近邻 Nx 放大——VLM 判读辅助；027.1 _crop 同源）
// 用法：node _crop.mjs <src.png> <dst.png> <x0,y0,x1,y1> [scale]
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync, deflateSync } from 'node:zlib';
function decodePng(buf){let pos=8,width=0,height=0,colorType=0,idat=[];while(pos<buf.length){const len=buf.readUInt32BE(pos);const type=buf.toString('ascii',pos+4,pos+8);const data=buf.subarray(pos+8,pos+8+len);if(type==='IHDR'){width=data.readUInt32BE(0);height=data.readUInt32BE(4);if(data[8]!==8||(data[9]!==2&&data[9]!==6))throw new Error('unsupported');colorType=data[9];}else if(type==='IDAT')idat.push(data);else if(type==='IEND')break;pos+=12+len;}
const bpp=colorType===2?3:4;const raw=inflateSync(Buffer.concat(idat));const stride=width*bpp;const out=Buffer.alloc(height*stride);
for(let y=0;y<height;y++){const f=raw[y*(stride+1)];const rs=y*(stride+1)+1;for(let x=0;x<stride;x++){const i=rs+x;const a=x>=bpp?out[y*stride+x-bpp]:0;const b=y>0?out[(y-1)*stride+x]:0;const c=y>0&&x>=bpp?out[(y-1)*stride+x-bpp]:0;let v=raw[i];if(f===1)v=(v+a)&255;else if(f===2)v=(v+b)&255;else if(f===3)v=(v+((a+b)>>1))&255;else if(f===4){const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);v=(v+(pa<=pb&&pa<=pc?a:pb<=pc?b:c))&255;}out[y*stride+x]=v;}}
return{width,height,bpp,data:out};}
function crc32(buf){let c,t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c;}let crc=0xffffffff;for(const b of buf)crc=t[(crc^b)&255]^(crc>>>8);return (crc^0xffffffff)>>>0;}
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length);const t=Buffer.from(type);const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(Buffer.concat([t,data])));return Buffer.concat([len,t,data,crc]);}
function encodePng(w,h,bpp,data){const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=bpp===3?2:6;const stride=w*bpp;const raw=Buffer.alloc((stride+1)*h);for(let y=0;y<h;y++){raw[y*(stride+1)]=0;data.copy(raw,y*(stride+1)+1,y*stride,(y+1)*stride);}return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
const [src,dst,box,scaleS]=process.argv.slice(2);
const [x0,y0,x1,y1]=box.split(',').map(Number);
const S=parseInt(scaleS||'3',10);
const img=decodePng(readFileSync(src));
const w=x1-x0,h=y1-y0,bpp=img.bpp;
const out=Buffer.alloc(w*S*h*S*3);
for(let y=0;y<h*S;y++)for(let x=0;x<w*S;x++){
  const sx=x0+Math.floor(x/S),sy=y0+Math.floor(y/S);
  const si=(sy*img.width+sx)*bpp, di=(y*w*S+x)*3;
  out[di]=img.data[si];out[di+1]=img.data[si+1];out[di+2]=img.data[si+2];
}
writeFileSync(dst,encodePng(w*S,h*S,3,out));
console.log(dst,w*S,'x',h*S);
