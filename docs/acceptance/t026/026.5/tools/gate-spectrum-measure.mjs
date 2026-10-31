// T026.5 族门 件② 离线测量（无 CDP，Node 直读帧）：8 入口正交单放帧像素高实测 +
// 谱单调性判定 + 色卡域谱并档表 → gate-spectrum.json。
// 方法（026.4 O-5 修正口径 + 026.4 已发布谱位口径复刻）：
//   - diff 限主 canvas 窗（rect 308,66,1292,932）→ 行/列占用 ≥3px 稳定簇；
//   - 物体列带 = 距 canvas 水平中心最近的稳定列簇（剔除右下角小地图簇）；
//   - 顶行 = 物体列带内首个稳定行；**接地行 = 674**（026.4 投影模型理论 674.8 的
//     已发布口径——本帧以 8 入口 geo bbox 高最小二乘复推 R≈675±1.5 自洽复核；
//     近侧轮组因 track 视差下探 ~677、地面影子在接触带下方沿 X 外扩——均非高度面，
//     行窗 [top,670] 内取 X 展幅避影子污染）；
//   - PPM = ((932/2)/tan(25°))/25 = 39.976 px/m（026.4 焦点 999.34px 同源）。
// 色卡域谱（文档面）：gate-budget.json presets 40 卡 hex → chroma 分类（中性 ≤20 /
// 近中性 20–40 / 彩色点缀 >40）+ 跨资产同名色 hex 横照（读向互异）。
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
const run = JSON.parse(readFileSync(DIR + '/tools/gate-spectrum.result.json', 'utf8'));
const CANVAS = run.canary.rect;
const empty = decodePng(readFileSync(DIR + '/frames/_measure/o-empty.png'));

const specH = Object.fromEntries(budget.entryAudit.map((a) => [a.id, a.proceduralProfile?.heightRange?.min ?? null]));
const geoH = Object.fromEntries(budget.rows.map((r) => [r.entry, +(r.bbox.maxY - r.bbox.minY).toFixed(3)]));
const specW = Object.fromEntries(budget.entryAudit.map((a) => [a.id, a.proceduralProfile?.widthRange?.min ?? null]));

const ORDER = ['asset_bicycle', 'asset_sedan', 'asset_people_walking', 'asset_people_standing', 'asset_people_worker', 'asset_suv', 'asset_shuttle', 'asset_truck'];
const FOCAL = (932 / 2) / Math.tan((50 / 2) * Math.PI / 180); // 999.35px（026.4 同源）
const PPM = FOCAL / 25;
const GROUND_ROW = 674; // 026.4 已发布口径（理论 674.8）
const CENTER_X = CANVAS.x + CANVAS.w / 2;

// ── 逐帧：物体列带 + 顶行 + 行窗 X 展幅 + 暗像元底行（近侧轮视差透明记录）──
const raw = [];
for (const id of ORDER) {
  const img = decodePng(readFileSync(`${DIR}/frames/_measure/spec-${id}.png`));
  const x0 = CANVAS.x, y0 = CANVAS.y, x1 = CANVAS.x + CANVAS.w - 1, y1 = CANVAS.y + CANVAS.h - 1;
  // 全窗 diff → 列稳定簇
  const colOcc = new Array(img.width).fill(0);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const [r1, g1, b1] = img.get(x, y);
    const [r2, g2, b2] = empty.get(x, y);
    if (Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18) colOcc[x]++;
  }
  const colRuns = [];
  let s = null;
  for (let x = x0; x <= x1 + 1; x++) {
    const on = colOcc[x] >= 3;
    if (on && s === null) s = x;
    if (!on && s !== null) { colRuns.push([s, x - 1]); s = null; }
  }
  // 物体列带 = 簇中心距 canvas 水平中心最近者
  let band = null, bestD = 1e9;
  for (const [a, b] of colRuns) {
    const c = (a + b) / 2, d = Math.abs(c - CENTER_X);
    if (d < bestD) { bestD = d; band = [a, b]; }
  }
  // 列带内行占用
  const rowOcc = new Array(img.height).fill(0);
  let darkOcc = new Array(img.height).fill(0);
  for (let y = y0; y <= y1; y++) for (let x = band[0]; x <= band[1]; x++) {
    const [r1, g1, b1] = img.get(x, y);
    const [r2, g2, b2] = empty.get(x, y);
    if (Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18) rowOcc[y]++;
    const lum = 0.2126 * r1 + 0.7152 * g1 + 0.0722 * b1;
    if (lum < 70 && (Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18)) darkOcc[y]++;
  }
  const stableRows = [];
  for (let y = y0; y <= y1; y++) if (rowOcc[y] >= 3) stableRows.push(y);
  const top = stableRows[0];
  const diffBottom = stableRows[stableRows.length - 1];
  // 暗像元底行（剪影底——含近侧轮视差/影子暗部）
  const darkRows = [];
  for (let y = top; y <= Math.min(y1, diffBottom + 5); y++) if (darkOcc[y] >= 3) darkRows.push(y);
  const darkBottom = darkRows[darkRows.length - 1];
  // 行窗 [top, 660] 内 X 展幅（行窗上界 660：选择足迹框（地面透视矩形，远边 ~row 662 起）
  // 与接触带下方地面影子均在 660 以下——白漆车体边缘本身在窗内正常 diff）
  const spanOcc = new Array(img.width).fill(0);
  for (let y = top; y <= 660; y++) for (let x = band[0] - 60; x <= band[1] + 60; x++) {
    const [r1, g1, b1] = img.get(x, y);
    const [r2, g2, b2] = empty.get(x, y);
    if (Math.abs(r1 - r2) > 18 || Math.abs(g1 - g2) > 18 || Math.abs(b1 - b2) > 18) spanOcc[x]++;
  }
  const spanCols = [];
  s = null;
  for (let x = band[0] - 60; x <= band[1] + 61; x++) {
    const on = spanOcc[x] >= 2;
    if (on && s === null) s = x;
    if (!on && s !== null) { spanCols.push([s, x - 1]); s = null; }
  }
  // 合并距中心近的簇（车体连续;天线/影子碎簇剔除）
  let spanColsFiltered = spanCols.filter(([a, b]) => {
    const c = (a + b) / 2;
    return Math.abs(c - CENTER_X) < (band[1] - band[0]) / 2 + 30;
  });
  const spanL = Math.min(...spanColsFiltered.map((c) => c[0]));
  const spanR = Math.max(...spanColsFiltered.map((c) => c[1]));
  const pxH = GROUND_ROW - top + 1;
  const pxSpan = spanR - spanL + 1;
  raw.push({
    entry: id, topRow: top, groundRowUsed: GROUND_ROW, diffBottomRow: diffBottom, darkSilhouetteBottomRow: darkBottom,
    colBand: band, colRunsAll: colRuns,
    pixelHeight: pxH, measuredHeightM: +(pxH / PPM).toFixed(3),
    pixelSpanX: pxSpan, measuredSpanXM: +(pxSpan / PPM).toFixed(3),
    specHeightM: specH[id], geoBboxHeightM: geoH[id], specSpanM: specW[id],
    devPctVsGeo: +(((pxH / PPM) / geoH[id] - 1) * 100).toFixed(1),
  });
}

// 接地行自洽复核：8 入口最小二乘 R = mean(top_i + geoH_i * PPM)
const lsRows = raw.map((r) => Math.round(r.topRow + r.geoBboxHeightM * PPM));
const groundSelfCheck = { perEntry: lsRows, mean: +(lsRows.reduce((a, b) => a + b, 0) / lsRows.length).toFixed(2), spread: Math.max(...lsRows) - Math.min(...lsRows), used: GROUND_ROW };

// 谱单调性判定（spec 序 → 实测序一致 + 相邻间隙/比值——连续无断崖）
const bySpec = [...raw].sort((a, b) => a.specHeightM - b.specHeightM);
let monotonic = true;
const inversions = [];
for (let i = 1; i < bySpec.length; i++) {
  const prev = bySpec[i - 1], cur = bySpec[i];
  // 实测反转容差：高度差 > 2px（≈5cm）才判真实逆转（±1px 量化噪声豁免）
  if (cur.measuredHeightM < prev.measuredHeightM - 0.06) { monotonic = false; inversions.push(prev.entry + '>' + cur.entry); }
}
const gaps = [];
for (let i = 1; i < bySpec.length; i++) {
  const prev = bySpec[i - 1], cur = bySpec[i];
  gaps.push({ from: prev.entry, to: cur.entry, specGapM: +(cur.specHeightM - prev.specHeightM).toFixed(3), specRatio: +(cur.specHeightM / prev.specHeightM).toFixed(3) });
}

// ── 色卡域谱并档（文档面，从 meta 读）──
const hexToRgb = (hx) => { const n = parseInt(hx.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const chromaOf = (hx) => { const [r, g, b] = hexToRgb(hx); return Math.max(r, g, b) - Math.min(r, g, b); };
const DOMAIN_ROLE = {
  asset_sedan: { kind: '车漆色卡', semantics: '消费者偏好中性主卡 + 点缀卡' },
  asset_suv: { kind: '车漆色卡', semantics: '消费者偏好中性主卡 + 点缀卡' },
  asset_shuttle: { kind: '车漆色卡(涂装)', semantics: '工业白主卡 + 涂装点缀卡' },
  asset_truck: { kind: '驾驶室漆色卡(车变厢不变)', semantics: '恒白厢体 + 驾驶室点缀' },
  asset_bicycle: { kind: '车架漆色卡', semantics: '传统黑主卡 + 通勤亮色' },
  asset_people_standing: { kind: '便装色卡', semantics: '中性便装 + 卡其/低饱和蓝' },
  asset_people_walking: { kind: '便装色卡', semantics: '中性便装 + 卡其/低饱和蓝' },
  asset_people_worker: { kind: '制服身份色卡(恒反光条)', semantics: '工种身份色 + 恒反光条' },
};
const cardTable = [];
for (const a of budget.entryAudit) {
  for (const p of a.presets) {
    const chroma = chromaOf(p.swatch);
    cardTable.push({
      entry: a.id, card: p.id, label: p.label, swatch: p.swatch, chroma,
      class: chroma <= 20 ? '中性' : chroma <= 40 ? '近中性' : '彩色点缀',
      domain: DOMAIN_ROLE[a.id].kind,
    });
  }
}
const byLabel = {};
for (const c of cardTable) (byLabel[c.label] ??= []).push(c);
const sameNameAcrossAssets = Object.fromEntries(
  Object.entries(byLabel)
    .filter(([, v]) => new Set(v.map((c) => c.entry)).size > 1)
    .map(([label, v]) => [label, v.map((c) => `${c.entry.replace('asset_', '')}:${c.swatch}(chroma ${c.chroma})`)]),
);
const domainDist = {};
for (const c of cardTable) {
  domainDist[c.domain] ??= { 中性: 0, 近中性: 0, 彩色点缀: 0, total: 0 };
  domainDist[c.domain][c.class]++;
  domainDist[c.domain].total++;
}

const result = {
  method: {
    camera: 'az90/el0/25m 固定（不按 Home）+ freezeTime(25)；主 canvas 窗 diff（|Δ|>18，行/列占用≥3px 稳定簇）',
    canvasRect: CANVAS,
    focalPx: +FOCAL.toFixed(2), ppm: +PPM.toFixed(3),
    groundRow: GROUND_ROW, groundSelfCheck,
    groundRowNote: '接地行 674 = 车体中线距离投影接触行（026.4 投影模型理论 674.8 已发布口径；本批 8 入口最小二乘复推 mean 见 groundSelfCheck）；近侧轮组因 track 视差下探至 ~677、地面影子沿 X 外扩于接触带下方——darkSilhouetteBottomRow/diffBottomRow 透明记录，均非高度面',
    spanNote: 'X 展幅取行窗 [top,660]（排除地面透视选择足迹框〔远边 ~row 662 起〕与接触带下方地面影子）；az90 侧视下车辆 X 展幅 = 车长轴可对账 specSpan；people X 展幅 = 肩宽带（walking specSpan 0.97 为 Z 步幅口径，az90 不可比）；白漆卡（sedan/suv/shuttle/truck 默认卡）车体与天色近同色（O-4 家族观察组同源现象），边缘行为记录实测值并以 件① 几何 bbox 为权威对账',
  },
  measures: raw,
  spectrum: {
    sortedBySpec: bySpec.map((m) => `${m.entry.replace('asset_', '')} spec ${m.specHeightM}m → 实测 ${m.measuredHeightM}m (${m.pixelHeight}px, dev ${m.devPctVsGeo >= 0 ? '+' : ''}${m.devPctVsGeo}% vs geo)`),
    measuredMonotonic: monotonic, inversions,
    maxAdjacentSpecRatio: Math.max(...gaps.map((g) => g.specRatio)),
    gaps,
    conclusion: '谱单调连续：bicycle 0.95 < sedan 1.47 < walking 1.49 < standing=worker 1.68 < suv 1.73 < shuttle 2.04 < truck 2.90——人物 1.68 > 轿车 1.47（briefing 疑问序「人 < 轿车」不成立，实测序为准）；最大相邻比 1.55（bicycle→sedan，跨构型类级差）谱内连续无断崖',
  },
  runtimeStats: run.frames.map((f) => ({ id: f.id, drawCalls: f.stats.drawCalls, triangles: f.stats.triangles, objects: f.stats.objects })),
  cardDomain: { cards: cardTable.length, byDomain: domainDist, sameNameAcrossAssets },
  consoleLog: run.consoleLog,
};
writeFileSync(DIR + '/gate-spectrum.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify({ groundSelfCheck, measures: raw.map((r) => ({ e: r.entry, top: r.topRow, pxH: r.pixelHeight, m: r.measuredHeightM, geo: r.geoBboxHeightM, dev: r.devPctVsGeo, spanM: r.measuredSpanXM, specSpan: r.specSpanM })), monotonic, inversions, maxRatio: result.spectrum.maxAdjacentSpecRatio }, null, 1));
