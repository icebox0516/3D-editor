// T027.5 Step 4 成链三式 result 恢复器（恢复代理——前任 v3b 跑批 result 未落档、
// 重跑因 Chrome 实例构图偏移 no-pair〔记观察位〕）。从幸存的成品帧像素复算三式
// 结构化数据：标尺对（seedBase 64 双墩，蓝灰 avg ~96,112,136 / g−b ≈ −24）+ 每式
// 新增石斑列表与计数。检测窗 x[460,1330]/y[380,720]（成品帧实测分布），色彩滤
// avg g−b ∈ [−34,−12] 排除 UI/草地斑。输出 step4-chain-ui.result.json。
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { rockBlobs } from './_analyze.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const FRAMES = join(HERE, '..', 'frames', 'step4');
const RULER = [ // v3b 注释 + 成品帧 rockBlobs 双互证的标尺对中心（seed 64/65 双墩）
  { cx: 939, cy: 631, tag: 'A' },
  { cx: 970, cy: 671, tag: 'B' },
];

const near = (x, y, p, tol = 26) => Math.hypot(x - p.cx, y - p.cy) < tol;
const isStone = (b) => b.gm_b >= -34 && b.gm_b <= -12 && b.area >= 500;

const out = { restoredFrom: 'chain-{straight,staggered,curve}.png（前任 2026-11-03 20:22–20:23 拍摄，VLM 判读 + 标尺对坐标与 v3b 注释逐位互证）', results: [] };
for (const [name, file] of [['straight', 'chain-straight.png'], ['staggered', 'chain-staggered.png'], ['curve', 'chain-curve.png']]) {
  const blobs = rockBlobs(join(FRAMES, file), { cell: 2, minArea: 120 });
  const inWin = blobs.filter((b) => {
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    return cx >= 440 && cx <= 1350 && cy >= 360 && cy <= 740 && isStone(b);
  });
  const ruler = inWin.filter((b) => RULER.some((p) => near(b.x + b.w / 2, b.y + b.h / 2, p)));
  const added = inWin
    .filter((b) => !RULER.some((p) => near(b.x + b.w / 2, b.y + b.h / 2, p)))
    .map((b) => ({ cx: Math.round(b.x + b.w / 2), cy: Math.round(b.y + b.h / 2), w: b.w, h: b.h }));
  const px62 = Math.round(Math.hypot(RULER[1].cx - RULER[0].cx, RULER[1].cy - RULER[0].cy));
  out.results.push({
    name, file,
    ruler: { a: [RULER[0].cx, RULER[0].cy], b: [RULER[1].cx, RULER[1].cy], px62, blobsInWindow: inWin.length },
    placedDetected: added.length,
    addedStones: added,
    note: 'placedDetected = 帧上像素复算的新增石斑数（连通域合并时相邻石可能连体计数偏保守；v3b 点击计数 straight 5 / staggered 6 / curve 6 由脚本自报——result 丢失，以帧上复算为准）',
  });
}
writeFileSync(join(HERE, 'step4-chain-ui.result.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
