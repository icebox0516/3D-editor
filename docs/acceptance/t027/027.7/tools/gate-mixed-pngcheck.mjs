// T027.7 件④ 重验（恢复代理 B'）：已拍 9 帧完好性本地量化——非零字节由外层 ls 证，
// 本探针证「非空白 + 有内容」：画布窗内亮度统计（mean/std/unique）+ 对同机位空参照帧
// 差分掩码前景占比（fg%——内容存在性强证据）。解码器复用本目录 gate-mixed-projector.mjs。
import { readFileSync, readdirSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const FRAMES = ROOT + '/docs/acceptance/t027/027.7/frames';
const geom = JSON.parse(readFileSync(ROOT + '/docs/acceptance/t027/027.7/gate-mixed-canvas.json', 'utf8'));
const { decodePng } = await import('./gate-mixed-projector.mjs');

// capture-raw.json：帧 → 机位（找同机位空参照）
const raw = JSON.parse(readFileSync(ROOT + '/docs/acceptance/t027/027.7/gate-mixed-capture-raw.json', 'utf8'));
const refFiles = readdirSync(FRAMES + '/_refs').filter((f) => f.endsWith('.png'));

const FRAMES_TO_CHECK = [
  ['gate-mixed-treestone.png', 'treestone', 'az35'],
  ['gate-mixed-treestone-side.png', 'treestone', 'az90'],
  ['gate-mixed-treestone-near.png', 'treestone', 'near'],
  ['gate-mixed-domains-stone.png', 'domains-stone', 'az35'],
  ['gate-mixed-domains-stone-side.png', 'domains-stone', 'az90'],
  ['gate-mixed-domains-wood.png', 'domains-wood', 'az35'],
  ['gate-mixed-domains-wood-side.png', 'domains-wood', 'az90'],
  ['gate-mixed-human-scale.png', 'human-scale', 'az90'],
  ['gate-mixed-human-scale-az35.png', 'human-scale', 'az35'],
];

const lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

const out = {};
for (const [file, sceneId, tag] of FRAMES_TO_CHECK) {
  const img = decodePng(readFileSync(`${FRAMES}/${file}`));
  // 画布窗统计（步长 3 采样）
  let sum = 0, sum2 = 0, n = 0;
  const colors = new Set();
  for (let y = geom.y; y < geom.y + geom.h; y += 3) {
    for (let x = geom.x; x < geom.x + geom.w; x += 3) {
      const [r, g, b] = img.get(x, y);
      const L = lum(r, g, b);
      sum += L; sum2 += L * L; n++;
      colors.add((r >> 3) + ',' + (g >> 3) + ',' + (b >> 3)); // 5bit/通道量化
    }
  }
  const mean = sum / n, std = Math.sqrt(sum2 / n - mean * mean);
  // 同机位空参照差分
  const pose = raw.scenes[sceneId].frames[tag].pose;
  const refName = `ref-${tag}-${pose.distance}-${pose.azimuthDeg}-${pose.elevationDeg}.png`;
  let fgPct = null;
  if (refFiles.includes(refName)) {
    const ref = decodePng(readFileSync(`${FRAMES}/_refs/${refName}`));
    let fg = 0, tot = 0;
    for (let y = geom.y; y < geom.y + geom.h; y += 2) {
      for (let x = geom.x; x < geom.x + geom.w; x += 2) {
        const [r1, g1, b1] = img.get(x, y), [r2, g2, b2] = ref.get(x, y);
        if (Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18) fg++;
        tot++;
      }
    }
    fgPct = +(100 * fg / tot).toFixed(2);
  }
  out[file] = { png: img.width + 'x' + img.height, lumMean: +mean.toFixed(1), lumStd: +std.toFixed(1),
                uniqColors5bit: colors.size, refFile: refFiles.includes(refName) ? refName : null, fgPctVsRef: fgPct };
}
console.log(JSON.stringify(out, null, 2));
