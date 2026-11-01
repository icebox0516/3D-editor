// T027.4 Step 4 判读级像素分析（结论权威通道——027.3 _judge 范式移植 deadwood）：
//   A. 苔覆 u 周向梯度带：decayed vs default 同 seed 同机位（moss-uscandecayed-slot0 /
//      moss-uscan-default-slot0）——倒木暗斑内逐行（屏上自重力顶→底 = 周向 u 0.5→缝 0/1）
//      g−b 均值 + 绿相占比（g>b+8 && g>r+4）；期望 decayed 上面带聚绿 → 递减 → 底面近零，
//      default 全程无苔（DB44 Ⅰ–Ⅱ 无苔设计取舍）。
//   B. 周向带量化：斑高分 5 带（0–20%…80–100%）绿相占比表——「绿像素按周向带分布统计」。
//   C. 身份帧躺卧读向：身份帧暗斑宽高比（长轴水平投影——躺卧姿态像素承证）。
//   D. 域界并置：deadwood（长条斑）vs tree_stump（紧凑斑）斑形态对比统计。
//   E. 人锚横照：人像斑高 vs 倒木斑尺寸（径级读向像素面）。
//   F. 帧普查 md5 全异校验。
import { decodePng, rockBlobs } from './_analyze.mjs';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';

const DIR = 'docs/acceptance/t027/027.4/frames/step4';
const FR = (f) => `${DIR}/${f}`;
const img = (f) => decodePng(readFileSync(FR(f)));
const lum = ([r, g, b]) => 0.3 * r + 0.55 * g + 0.15 * b;
const out = {};

// ── A/B. 苔覆 u 周向梯度带（decayed vs default A/B）────────────────────────────
{
  const scan = (f) => {
    const im = img(f);
    const bl = rockBlobs(FR(f)).find((b) => b.w > 500); // 主倒木斑
    const rows = [];
    for (let y = bl.y; y < bl.y + bl.h; y++) {
      let sg = 0, sb = 0, sr = 0, n = 0, green = 0;
      for (let x = bl.x; x < bl.x + bl.w; x++) {
        const [r, g, b] = im.get(x, y);
        const l = lum([r, g, b]);
        if (l > 172 || l < 40) continue; // 只统计倒木像素（苔绿/皮均在内）
        sr += r; sg += g; sb += b; n++;
        if (g > b + 8 && g > r + 4) green++;
      }
      if (n > 30) rows.push({ vFrac: +(((y - bl.y) / bl.h)).toFixed(3), gm_b: Math.round((sg - sb) / n), greenPct: +((green / n) * 100).toFixed(1) });
    }
    // 5 周向带聚合
    const bands = [];
    for (let k = 0; k < 5; k++) {
      const rs = rows.filter((r) => r.vFrac >= k * 0.2 && r.vFrac < (k + 1) * 0.2);
      if (rs.length) bands.push({
        band: `${k * 20}-${(k + 1) * 20}%`,
        greenPct: +(rs.reduce((s, r) => s + r.greenPct, 0) / rs.length).toFixed(1),
        gm_b: Math.round(rs.reduce((s, r) => s + r.gm_b, 0) / rs.length),
      });
    }
    return { blob: { x: bl.x, y: bl.y, w: bl.w, h: bl.h }, rows, bands };
  };
  out.mossUScan = { decayed: scan('moss-uscandecayed-slot0.png'), default: scan('moss-uscan-default-slot0.png') };
}

// ── C. 身份帧躺卧读向（斑宽高比——长木类横条 vs 短段类近方）────────────────────
{
  const ident = ['slot-0-identity.png', 'slot-1-identity.png', 'slot-2-identity.png', 'slot-3-identity.png', 'slot-4-identity.png', 'slot-5-identity.png'];
  out.identAspect = ident.map((f) => {
    const bl = rockBlobs(FR(f)).filter((b) => b.w > 60 && b.area > 400).sort((a, b) => b.area - a.area)[0];
    return { f, w: bl?.w, h: bl?.h, aspect: bl ? +(bl.w / bl.h).toFixed(2) : null, avg: bl?.avg };
  });
}

// ── D. 域界并置形态对比（长条斑 vs 紧凑斑——w/h 分布左半 vs 右半）────────────────
{
  const bl = rockBlobs(FR('domain-deadwood-vs-stump.png')).filter((b) => b.area > 300);
  const left = bl.filter((b) => b.x + b.w / 2 < 960), right = bl.filter((b) => b.x + b.w / 2 >= 960);
  const stat = (a) => ({
    n: a.length,
    aspectMean: +(a.reduce((s, b) => s + b.w / b.h, 0) / Math.max(1, a.length)).toFixed(2),
    elongated: a.filter((b) => b.w / b.h >= 1.6).length,
    compact: a.filter((b) => b.w / b.h < 1.6).length,
  });
  out.domainShape = { left: stat(left), right: stat(right), all: stat(bl) };
}

// ── E. 人锚横照（人像斑高 vs 倒木斑——径级读向）──────────────────────────────
{
  const bl = rockBlobs(FR('scale-human-anchor.png')).filter((b) => b.area > 300);
  // 人像 = 高明显大于宽的竖条；倒木 = 横条/近方
  const person = bl.filter((b) => b.h / b.w >= 1.6).sort((a, b) => b.h - a.h)[0];
  const logs = bl.filter((b) => b !== person).sort((a, b) => b.area - a.area).slice(0, 6);
  out.scaleAnchor = {
    person: person ? { h: person.h, w: person.w } : null,
    logs: logs.map((b) => ({ w: b.w, h: b.h, aspect: +(b.w / b.h).toFixed(2) })),
  };
}

// ── F. 帧普查 md5 全异 + 非零字节──────────────────────────────────────────────
{
  const files = readdirSync(DIR).filter((x) => x.endsWith('.png'));
  const md5s = files.map((f) => createHash('md5').update(readFileSync(FR(f))).digest('hex'));
  out.frames = { count: files.length, unique: new Set(md5s).size, zeroByte: files.filter((f) => readFileSync(FR(f)).length === 0) };
}

console.log(JSON.stringify(out, null, 1));
