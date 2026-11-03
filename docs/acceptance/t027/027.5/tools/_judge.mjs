// T027.5 Step 4 判读级分析（027.4 _judge.mjs 范式移植——苔覆排除带径向结构 + 水线纵向亮度带）：
//   ① 苔覆径向分带：moss/default × slot0/slot5 顶面帧——最大暗斑（石）内椭圆归一半径三带
//      （中央 0–0.55R 踩踏排除带 ∥ 中间 0.55–0.8R 过渡 ∥ 边缘 0.8–1R 苔环富集带），
//      每带 greenPct（g>b+8 ∧ g>r+4）+ avg g−b——「中央低覆 + 边缘富集」数值承证；
//   ② 水线纵向分带：waterline moss/default 低角帧——石斑上 1/3 / 中 1/3 / 下 1/3 平均亮度
//      （lum）+ g−b——侧面下部湿度暗带（moss 有 / default 无）A/B 数字；
//   ③ ui-06 仲裁：moss 落地帧主视口中央石块区绿像素统计（ghost 残留 vs 苔环带判读仲裁）。
// 用法：node _judge.mjs   （全量跑，结果 stdout——README 数据表来源）
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { rockBlobs, decodePng } from './_analyze.mjs';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'frames', 'step4');

// ── ① 苔覆排除带径向结构（top 帧）────────────────────────────────────────────
function radialBands(file) {
  const img = decodePng(readFileSync(file));
  const blob = rockBlobs(file, { cell: 2, minArea: 24 })[0];
  if (!blob) return { error: 'no-blob' };
  const cx = blob.x + blob.w / 2, cy = blob.y + blob.h / 2;
  const rx = blob.w / 2, ry = blob.h / 2;
  const bands = [
    { name: 'core(0-0.55R)', r0: 0, r1: 0.55, n: 0, green: 0, sgmb: 0, sr: 0, sg: 0, sb: 0, sl: 0 },
    { name: 'mid(0.55-0.8R)', r0: 0.55, r1: 0.8, n: 0, green: 0, sgmb: 0, sr: 0, sg: 0, sb: 0, sl: 0 },
    { name: 'ring(0.8-1R)', r0: 0.8, r1: 1.0, n: 0, green: 0, sgmb: 0, sr: 0, sg: 0, sb: 0, sl: 0 },
  ];
  for (let y = blob.y; y < blob.y + blob.h; y += 2) for (let x = blob.x; x < blob.x + blob.w; x += 2) {
    const nx = (x - cx) / rx, ny = (y - cy) / ry;
    const r = Math.sqrt(nx * nx + ny * ny);
    if (r > 1) continue;
    const b = bands.find((z) => r >= z.r0 && r < z.r1);
    if (!b) continue;
    const [pr, pg, pb] = img.get(x, y);
    b.n++; b.sr += pr; b.sg += pg; b.sb += pb; b.sgmb += pg - pb; b.sl += 0.3 * pr + 0.55 * pg + 0.15 * pb;
    if (pg > pb + 8 && pg > pr + 4) b.green++;
  }
  return {
    blob: `${blob.w}x${blob.h}@${blob.x},${blob.y}`,
    bands: bands.map((b) => ({
      band: b.name, n: b.n,
      greenPct: b.n ? Math.round((b.green / b.n) * 1000) / 10 : null,
      gmb: b.n ? Math.round(b.sgmb / b.n) : null,
      avg: b.n ? [Math.round(b.sr / b.n), Math.round(b.sg / b.n), Math.round(b.sb / b.n)] : null,
    })),
  };
}

// ── ② 水线纵向亮度带（low 帧）──────────────────────────────────────────────
function verticalBands(file) {
  const img = decodePng(readFileSync(file));
  const blob = rockBlobs(file, { cell: 2, minArea: 24 })[0];
  if (!blob) return { error: 'no-blob' };
  const third = (y0, y1, tag) => {
    let sl = 0, sgmb = 0, n = 0, green = 0;
    for (let y = y0; y < y1; y += 2) for (let x = blob.x; x < blob.x + blob.w; x += 2) {
      const [r, g, b] = img.get(x, y);
      sl += 0.3 * r + 0.55 * g + 0.15 * b; sgmb += g - b; n++;
      if (g > b + 8 && g > r + 4) green++;
    }
    return { band: tag, n, lum: Math.round(sl / n), gmb: Math.round(sgmb / n), greenPct: Math.round((green / n) * 1000) / 10 };
  };
  const h = blob.h / 3;
  return {
    blob: `${blob.w}x${blob.h}@${blob.x},${blob.y}`,
    bands: [
      third(blob.y, blob.y + h, 'top 1/3'),
      third(blob.y + h, blob.y + 2 * h, 'mid 1/3'),
      third(blob.y + 2 * h, blob.y + blob.h, 'bot 1/3 (waterline)'),
    ],
  };
}

// ── ③ ui-06 moss 落地帧中央区绿信号仲裁 ─────────────────────────────────────
function ui06Green() {
  const img = decodePng(readFileSync(`${DIR}/ui-06-moss-placed.png`));
  // 主视口 310..1640 × 130..1005；找暗斑后统计各斑 greenPct/g−b（moss 石 = 绿环带斑）
  const blobs = rockBlobs(`${DIR}/ui-06-moss-placed.png`);
  return blobs.slice(0, 5).map((b) => {
    let n = 0, green = 0, sgmb = 0;
    for (let y = b.y; y < b.y + b.h; y += 2) for (let x = b.x; x < b.x + b.w; x += 2) {
      const [r, g, bl] = img.get(x, y);
      n++; sgmb += g - bl;
      if (g > bl + 8 && g > r + 4) green++;
    }
    return { blob: `${b.w}x${b.h}@${b.x},${b.y}`, greenPct: Math.round((green / n) * 1000) / 10, gmb: Math.round(sgmb / n), avg: b.avg };
  });
}

console.log('== ① moss-exclusion radial bands ==');
for (const f of ['moss-exclusion-slot0-top.png', 'default-exclusion-slot0-top.png', 'moss-exclusion-slot5-top.png', 'default-exclusion-slot5-top.png']) {
  console.log(f); console.log(JSON.stringify(radialBands(`${DIR}/${f}`)));
}
console.log('== ② waterline vertical bands ==');
for (const f of ['waterline-slot0-moss-low.png', 'waterline-slot0-default-low.png']) {
  console.log(f); console.log(JSON.stringify(verticalBands(`${DIR}/${f}`)));
}
console.log('== ③ ui-06 central green arbitration ==');
console.log(JSON.stringify(ui06Green()));
