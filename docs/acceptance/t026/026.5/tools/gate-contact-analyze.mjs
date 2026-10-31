// T026.5 族门 件③ 离线分析（无 CDP）：40 逐卡帧主面色采样 + 车变轮不变 +
// 工装恒反光条 + 拼图双问坐标记档 → gate-contact.json。
// 采样法：固定机位 az90/8m/el6 逐卡帧 vs card-empty-az90-8m 同机位空参照 diff
//（|Δ|>18）→ 物体列带（距 canvas 中心最近稳定列簇）→ bbox；
//   主面色 = 上 82% 高度带前景 32 级粗簇最大簇均值（车漆/服装主面）；
//   轮胎带 = 下 18% 高度带暗簇（lum<90）均值 → 跨卡恒等对账（车变轮不变）；
//   反光条 = 人物上身带 [30%,60%] 高度亮簇（lum≥140）→ 跨卡恒等对账（工装恒反光条）。
// 缩略混淆伪影纪律（014.13 A8）：聚类仅定位，主面色结论以簇均值原尺寸定点复核。
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

const ROOT = process.cwd().replace(/\\/g, '/');
const DIR = ROOT + '/docs/acceptance/t026/026.5';

function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not png');
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      if (data[8] !== 8 || (data[9] !== 2 && data[9] !== 6)) throw new Error('unsupported png');
      colorType = data[9];
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = colorType === 2 ? 3 : 4;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)];
    const rowStart = y * (stride + 1) + 1;
    for (let x = 0; x < stride; x++) {
      const i = rowStart + x;
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = y > 0 && x >= bpp ? out[(y - 1) * stride + x - bpp] : 0;
      let v = raw[i];
      if (f === 1) v = (v + a) & 0xff;
      else if (f === 2) v = (v + b) & 0xff;
      else if (f === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (f === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff;
      }
      out[y * stride + x] = v;
    }
  }
  return { width, height, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}

const budget = JSON.parse(readFileSync(DIR + '/gate-budget.json', 'utf8'));
const run = JSON.parse(readFileSync(DIR + '/tools/gate-contact.result.json', 'utf8'));
const CANVAS = run.canary.rect;
const CENTER_X = CANVAS.x + CANVAS.w / 2;
const empty8m = decodePng(readFileSync(DIR + '/frames/_measure/card-empty-az90-8m.png'));

const lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const toHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

// 簇分析：mask 像素 → 32 级粗簇 → 按条件过滤后取最大簇均值
function cluster(pixels, filter) {
  const clusters = new Map();
  for (const [r, g, b] of pixels) {
    if (filter && !filter(r, g, b)) continue;
    const key = `${r >> 5},${g >> 5},${b >> 5}`;
    const c = clusters.get(key) || { n: 0, r: 0, g: 0, b: 0 };
    c.n++; c.r += r; c.g += g; c.b += b;
    clusters.set(key, c);
  }
  if (!clusters.size) return null;
  const top = [...clusters.values()].sort((a, b) => b.n - a.n)[0];
  return { n: top.n, rgb: [Math.round(top.r / top.n), Math.round(top.g / top.n), Math.round(top.b / top.n)], hex: toHex(top.r / top.n, top.g / top.n, top.b / top.n) };
}

const ENTRIES = ['asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_bicycle', 'asset_people_standing', 'asset_people_walking', 'asset_people_worker'];
const cardsByEntry = {};
for (const c of run.cards) (cardsByEntry[c.id] ??= []).push(c.card);

const cardSamples = [];
for (const id of ENTRIES) {
  for (const card of cardsByEntry[id]) {
    const short = id.replace('asset_', '');
    const img = decodePng(readFileSync(`${DIR}/frames/card-${short}-${card}.png`));
    const x0 = CANVAS.x, y0 = CANVAS.y, x1 = CANVAS.x + CANVAS.w - 1, y1 = CANVAS.y + CANVAS.h - 1;
    const colOcc = new Array(img.width).fill(0);
    const rowOcc = new Array(img.height).fill(0);
    const mask = [];
    for (let y = y0; y <= y1; y++) {
      mask.push([]);
      for (let x = x0; x <= x1; x++) {
        const [r1, g1, b1] = img.get(x, y);
        const [r2, g2, b2] = empty8m.get(x, y);
        const d = Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18;
        mask[y - y0][x - x0] = d;
        if (d) { colOcc[x]++; rowOcc[y]++; }
      }
    }
    // 物体列带（距中心最近稳定列簇）
    let band = null, bestD = 1e9, s = null;
    const colRuns = [];
    for (let x = x0; x <= x1 + 1; x++) {
      const on = colOcc[x] >= 3;
      if (on && s === null) s = x;
      if (!on && s !== null) { colRuns.push([s, x - 1]); s = null; }
    }
    for (const [a, b] of colRuns) {
      const d = Math.abs((a + b) / 2 - CENTER_X);
      if (d < bestD) { bestD = d; band = [a, b]; }
    }
    // bbox 行（列带内）
    const rows = [];
    for (let y = y0; y <= y1; y++) {
      let n = 0;
      for (let x = band[0]; x <= band[1]; x++) if (mask[y - y0][x - x0]) n++;
      if (n >= 3) rows.push(y);
    }
    const top = rows[0], bottom = rows[rows.length - 1], H = bottom - top + 1;
    const W = band[1] - band[0] + 1;
    // 区域像素集（按域采样窗：bicycle 细管中心窗 / 其余上 82% 主面；
    //   truck 补左右端带——驾驶室漆端（车变厢不变：厢体恒白主导全车主面 by design））
    const upper = [], lower = [], torso = [], endL = [], endR = [], centerWin = [];
    for (let y = top; y <= bottom; y++) {
      for (let x = band[0]; x <= band[1]; x++) {
        if (!mask[y - y0][x - x0]) continue;
        const rgb = img.get(x, y);
        const fy = (y - top) / H, fx = (x - band[0]) / W;
        if (fy <= 0.82) upper.push(rgb);
        if (fy >= 0.82) lower.push(rgb);
        if (fy >= 0.3 && fy <= 0.6) torso.push(rgb);
        if (fx <= 0.22 && fy >= 0.25 && fy <= 0.8) endL.push(rgb);
        if (fx >= 0.78 && fy >= 0.25 && fy <= 0.8) endR.push(rgb);
        if (fx >= 0.3 && fx <= 0.72 && fy >= 0.3 && fy <= 0.8) centerWin.push(rgb);
      }
    }
    const nearBlack = (r, g, b) => lum(r, g, b) < 75 && (Math.max(r, g, b) - Math.min(r, g, b)) <= 25; // 胎侧近黑中性（排除暗红/蓝车漆误捕）
    const main = cluster(id === 'asset_bicycle' ? centerWin : upper); // bicycle 细管桁架中心窗（轮弧/鞍等暗件主导上带，车架管集中在中心窗）
    // bicycle 车架漆细管面：中心窗内非近黑簇（default 炭黑卡车架≈胎暗系 by design——该卡以金属件簇承证，记档）
    const bikePaint = id === 'asset_bicycle' ? cluster(centerWin, (r, g, b) => !nearBlack(r, g, b)) : undefined;
    const tire = cluster(lower, nearBlack);
    const bright = cluster(torso, (r, g, b) => lum(r, g, b) >= 140 && (Math.max(r, g, b) - Math.min(r, g, b)) <= 30); // 反光条 = 亮+中性（排除肤色 chroma~45 / 亮制服）
    const cabL = cluster(endL), cabR = cluster(endR);
    cardSamples.push({
      entry: id, card,
      frame: `card-${short}-${card}.png`,
      bbox: { top, bottom, left: band[0], right: band[1], h: H, w: W },
      mainColor: main, bicyclePaintNonDark: bikePaint, lowerDark: tire, torsoBrightNeutral: bright, endZoneL: cabL, endZoneR: cabR,
      runtimeTriangles: run.cards.find((x) => x.id === id && x.card === card).triangles,
    });
  }
}

// 跨卡恒等对账：车变轮不变（lowerDark 近黑中性簇跨卡一致）+ 主面色跨卡互异
//（truck 主面 = 厢体恒白 by design——卡变面在驾驶室端带 endZone，两端带跨卡 spread 判 cab/box）
const invariance = ENTRIES.map((id) => {
  const cards = cardSamples.filter((c) => c.entry === id);
  const mains = cards.map((c) => c.mainColor?.rgb ?? null);
  const tires = cards.map((c) => c.lowerDark?.rgb ?? null);
  const brights = cards.map((c) => c.torsoBrightNeutral?.rgb ?? null);
  const endsL = cards.map((c) => c.endZoneL?.rgb ?? null);
  const endsR = cards.map((c) => c.endZoneR?.rgb ?? null);
  const spread = (arr) => {
    if (arr.some((v) => !v)) return null;
    let m = 0;
    for (let i = 0; i < 3; i++) m = Math.max(m, Math.max(...arr.map((v) => v[i])) - Math.min(...arr.map((v) => v[i])));
    return m;
  };
  return {
    entry: id,
    mainColors: cards.map((c) => c.card + ':' + (c.mainColor?.hex ?? 'n/a')),
    mainColorMaxCrossCardChannelSpread: spread(mains),
    bicyclePaintNonDark: id === 'asset_bicycle' ? cards.map((c) => c.card + ':' + (c.bicyclePaintNonDark?.hex ?? 'n/a') + (c.bicyclePaintNonDark ? `(n=${c.bicyclePaintNonDark.n})` : '')) : undefined,
    tireColors: cards.map((c) => c.card + ':' + (c.lowerDark?.hex ?? 'n/a')),
    tireInvariantMaxChannelSpread: spread(tires),
    brightCluster: cards.map((c) => c.card + ':' + (c.torsoBrightNeutral?.hex ?? 'n/a') + (c.torsoBrightNeutral ? `(n=${c.torsoBrightNeutral.n})` : '')),
    brightInvariantMaxChannelSpread: spread(brights),
    truckEndZones: id === 'asset_truck' ? {
      endL: cards.map((c) => c.card + ':' + (c.endZoneL?.hex ?? 'n/a')),
      endLSpread: spread(endsL),
      endR: cards.map((c) => c.card + ':' + (c.endZoneR?.hex ?? 'n/a')),
      endRSpread: spread(endsR),
    } : undefined,
  };
});

// 拼图双问坐标记档
const ENTRIES_ORDER = ['asset_bicycle', 'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_people_standing', 'asset_people_walking', 'asset_people_worker'];
const contactSheet = {
  question1_identity: {
    groupFrame: 'gate-contact-sheet-az35.png',
    groupGridMapping: 'place() 网格 3 列 × 3 行（columns=ceil(√8)=3），assetIds 序 round-robin：r0=[bicycle,sedan,suv] r1=[shuttle,truck,standing] r2=[walking,worker,(空)]——近行遮挡远行风险 O-5 记档在案，群像供同场混排检视',
    montageFrame: 'gate-contact-montage.png',
    montageCells: ENTRIES_ORDER.map((id, i) => ({ cell: i + 1, row: Math.floor(i / 4) + 1, col: (i % 4) + 1, entry: id, sourceFrame: `gate-contact-${id}.png` })),
    montageNote: '每格 = 单放 az35/15m/el12 + Home 中距身份帧零遮挡——主代理亲判身份互异（车五构型 + 人三身份）',
  },
  question2_noNewCategory: {
    emptyFrame: 'gate-contact-empty-az35.png',
    note: '群像 clear 后同机位（32m/az35/el12 + Home 位姿保持）空参照帧——主代理判「群像帧内元素是否全部可归因既有类别」',
  },
};

const result = {
  method: {
    camera: 'az90/8m/el6 固定（不按 Home）+ freezeTime(25)；同机位空参照 diff（|Δ|>18）物体列带法（同件②）；主面色 = 上 82% 高度带最大 32 级粗簇均值；轮胎带 = 下 18% 暗簇；反光条 = 上身 [30%,60%] 亮簇 lum≥140',
    canary: run.canary,
    discipline: '缩略混淆伪影纪律（014.13 A8）：簇均值记档即原尺寸全帧统计（非缩略图），结论回原尺寸定点复核',
  },
  contactSheet,
  cardSamples,
  invariance,
  groupStats: run.groupStats,
  singlesStats: run.singles,
  cardRuntimeTriangles: { perCard: run.cards, crossCardConstByEntry: Object.fromEntries(ENTRIES.map((id) => { const v = cardsByEntry[id].map((c) => run.cards.find((x) => x.id === id && x.card === c).triangles); return [id, v.every((t) => t === v[0])]; })) },
  consoleLog: run.consoleLog,
};
writeFileSync(DIR + '/gate-contact.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify({
  groupStats: run.groupStats,
  crossCardTriConst: result.cardRuntimeTriangles.crossCardConstByEntry,
  invariance: invariance.map((i) => ({ e: i.entry.replace('asset_', ''), mains: i.mainColors, mainSpread: i.mainColorMaxCrossCardChannelSpread, tires: i.tireColors, tireSpread: i.tireInvariantMaxChannelSpread, brightSpread: i.brightInvariantMaxChannelSpread })),
  consoleLog: run.consoleLog,
}, null, 1));
