// T028.8 diagnose-scan：identity-front-az90 帧布局诊断（降采样 ASCII 亮度图 +
// 关键列/行剖面）——refine-scan 锚定矛盾（收边 y394 vs 楣底 y648 不闭合）排查。
import { readFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const f = decodePng(readFileSync('docs/acceptance/t028/028.8/frames/identity-front-az90.png'));
const lum = (x, y) => { const [r, g, b] = f.get(x, y); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

// 降采样图：每 40×36 px 一格 → 48×30 格；字符档：. <60 深带 / - 60-110 / + 110-150 / # 150-190 / @ >190
const chars = [];
for (let gy = 0; gy < 30; gy++) {
  let line = '';
  for (let gx = 0; gx < 48; gx++) {
    const x = 20 + gx * 40, y = 20 + gy * 36;
    const v = lum(x, y);
    line += v < 60 ? '.' : v < 110 ? '-' : v < 150 ? '+' : v < 190 ? '#' : '@';
  }
  chars.push(`y${20 + gy * 36}\t${line}`);
}
console.log(chars.join('\n'));
console.log('\n== col profile x=953 (gate center col) y=120..1010 step 8 ==');
for (let y = 120; y <= 1010; y += 8) console.log(`y${y}: ${lum(953, y).toFixed(0)}`);
console.log('\n== row profile y=500 x=300..1650 step 30 ==');
for (let x = 300; x <= 1650; x += 30) console.log(`x${x}: ${lum(x, 500).toFixed(0)}`);
