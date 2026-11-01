// T027.3 Step 4 判读级像素分析（结论权威通道——VLM 仅导航）：
//   A. moss 苔带 v 向扫描：沿岩体从顶到底逐行 g−b 均值——上部苔绿（g−b>0）→ 下部露石灰青
//      （g−b<0）渐变带位与方向（vs 027.1 置石 moss 下部带——方向相反验证）
//   B. rock-grain（槽1棱角竖向侵蚀槽）vs pebble-smooth（槽2圆光滑面）纹理各向异性：
//      岩体内 |∂lum/∂x| 与 |∂lum/∂y| 梯度能量比——竖槽读向 = x 向变化占优
//   C. 埋深接壤带：低角帧岩体底缘与地面交界行——亮度剖面（暗接触带 = 嵌土，无亮缝 = 无悬浮）
//   D. 粒径谱单调性：谱帧斑宽降序 + 相邻比
//   E. 三卡 A/B/C 同槽色彩差分（trio 帧）
import { decodePng, rockBlobs } from './_analyze.mjs';
import { readFileSync } from 'node:fs';

const FR = (f) => `docs/acceptance/t027/027.3/frames/${f}`;
const img = (f) => decodePng(readFileSync(FR(f)));
const lum = ([r, g, b]) => 0.3 * r + 0.55 * g + 0.15 * b;

const out = {};

// ── A. moss v 向 g−b 扫描（moss-band-slot2-step4：岩 834,422 246×226）────────────────
{
  const im = img('moss-band-slot2-step4.png');
  const bl = rockBlobs(FR('moss-band-slot2-step4.png'))[0];
  const x0 = bl.x + Math.floor(bl.w * 0.2), x1 = bl.x + Math.floor(bl.w * 0.8);
  const rows = [];
  for (let y = bl.y; y < bl.y + bl.h; y += Math.max(1, Math.floor(bl.h / 14))) {
    let sg = 0, sb = 0, n = 0;
    for (let x = x0; x < x1; x += 2) {
      const [r, g, b] = im.get(x, y);
      const l = lum([r, g, b]);
      if (l > 168 || l < 45) continue; // 只统计岩体像素
      sg += g; sb += b; n++;
    }
    if (n > 4) rows.push({ y, vFrac: +(((y - bl.y) / bl.h)).toFixed(2), gm_b: Math.round((sg - sb) / n) });
  }
  // 对照：default 卡同槽（pebble-smooth-slot2 岩 834,420 246×230）同法扫描
  const im2 = img('pebble-smooth-slot2.png');
  const bl2 = rockBlobs(FR('pebble-smooth-slot2.png'))[0];
  const rows2 = [];
  const x20 = bl2.x + Math.floor(bl2.w * 0.2), x21 = bl2.x + Math.floor(bl2.w * 0.8);
  for (let y = bl2.y; y < bl2.y + bl2.h; y += Math.max(1, Math.floor(bl2.h / 14))) {
    let sg = 0, sb = 0, n = 0;
    for (let x = x20; x < x21; x += 2) {
      const [r, g, b] = im2.get(x, y);
      const l = lum([r, g, b]);
      if (l > 168 || l < 45) continue;
      sg += g; sb += b; n++;
    }
    if (n > 4) rows2.push({ vFrac: +(((y - bl2.y) / bl2.h)).toFixed(2), gm_b: Math.round((sg - sb) / n) });
  }
  const top = rows.filter((r) => r.vFrac <= 0.45), bot = rows.filter((r) => r.vFrac >= 0.55);
  const avg = (a) => Math.round(a.reduce((s, r) => s + r.gm_b, 0) / a.length);
  out.mossVScan = {
    mossRows: rows,
    defaultRows: rows2,
    mossTopGmB: avg(top), mossBottomGmB: avg(bot),
    defaultTopGmB: avg(rows2.filter((r) => r.vFrac <= 0.45)), defaultBottomGmB: avg(rows2.filter((r) => r.vFrac >= 0.55)),
  };
}

// ── B. 纹理各向异性：rock-grain（recipe-split-slot1-grain）vs pebble-smooth（pebble-smooth-slot2）──
{
  const aniso = (f) => {
    const im = img(f);
    const bl = rockBlobs(FR(f))[0];
    let gx = 0, gy = 0, n = 0;
    for (let y = bl.y + 4; y < bl.y + bl.h - 4; y += 2) for (let x = bl.x + 4; x < bl.x + bl.w - 4; x += 2) {
      const [r, g, b] = im.get(x, y);
      if (lum([r, g, b]) > 168) continue;
      const [ru, gu, bu] = im.get(x, y + 2);
      const [rl, gl, bll] = im.get(x + 2, y);
      gx += Math.abs(lum([rl, gl, bll]) - lum([r, g, b]));
      gy += Math.abs(lum([ru, gu, bu]) - lum([r, g, b]));
      n++;
    }
    return { gx: +(gx / n).toFixed(2), gy: +(gy / n).toFixed(2), ratioXoverY: +((gx / n) / (gy / n)).toFixed(3), n };
  };
  out.anisoGrainVsPebble = {
    grainSlot1: aniso('recipe-split-slot1-grain.png'),
    pebbleSlot2: aniso('pebble-smooth-slot2.png'),
    // 对照组：同帧差分 ident-diff（左棱右圆）
  };
}

// ── C. 埋深接壤带：burial-lowangle-slot1 底缘亮度剖面 ─────────────────────────────
{
  const im = img('burial-lowangle-slot1.png');
  const bl = rockBlobs(FR('burial-lowangle-slot1.png'))[0];
  const cy = Math.floor(bl.y + bl.h * 0.5);
  const col = [];
  for (let y = cy; y < Math.min(bl.y + bl.h + 60, 1005); y += 4) {
    let s = 0, n = 0;
    for (let x = bl.x + Math.floor(bl.w * 0.25); x < bl.x + Math.floor(bl.w * 0.75); x += 4) {
      s += lum(im.get(x, y)); n++;
    }
    col.push({ dy: y - (bl.y + bl.h), lum: Math.round(s / n) }); // dy<0 岩体内 → 0 接壤 → >0 地面
  }
  out.burialEdge = { blob: bl, profile: col };
}

// ── D. 粒径谱单调性（size-spectrum-6slots 斑宽降序）──────────────────────────────
{
  const bl = rockBlobs(FR('size-spectrum-6slots.png'));
  const ws = bl.map((b) => Math.round(b.w));
  const ratios = ws.slice(0, -1).map((w, i) => +(w / ws[i + 1]).toFixed(2));
  out.spectrum = { widthsDesc: ws, adjacentRatios: ratios, count: bl.length };
}

// ── E. 三卡 trio 色彩（cards3-trio）────────────────────────────────────────────
{
  const bl = rockBlobs(FR('cards3-trio.png'));
  out.trioColors = bl.slice(0, 3).map((b) => ({ x: b.x, y: b.y, w: b.w, avg: b.avg, gm_b: b.gm_b, greenPct: b.greenPct }));
}

console.log(JSON.stringify(out, null, 1));
