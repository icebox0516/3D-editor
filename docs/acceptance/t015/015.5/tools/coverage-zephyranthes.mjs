// T015.5 葱兰双卡白花覆盖轴量化（本地 node，零依赖——coverage-hosta.mjs 结构件
// 直接派生〔PNG 解码/差分掩膜/三分结构/行带剖面/skyRef 空帧采样护栏逐字〕+
// **净白花轴第二数据点口径（hosta 后 herb 白花第二例——族门观花带白花端两点
// 成带候选的第二点）**：zephyranthes 花色 **高 luma + 低饱和白端**〔flowerWhite
// #f3f5f6 (243,245,246) B−R = +3 **微冷银白**——"Silvery white" + 种加词
// candida「shining white」三源直证；蕾外粉晕 budBlush #eab8c2 乘性 tint 上限
// ~0.33 ⇒ 白端混粉后 mean 仍 ≈220 高亮低饱入窗〕⇒ 信号窗 = **gardenia 高亮低饱
// 双阈（mean ≥ 185 且 spread ≤ 75）**。判据（default/foliage 两模式各跑一次，
// **净白花轴 = default 白轴 − foliage 白轴**〔双帧差分——花层仅 default 存在：
// 差分天然消天空/高光结构性人口的最终护栏，gardenia/iris/hem/oph/hosta 同款〕）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；**skyRef 采样护栏主承重**（空帧上部 300 行
//     中位色，变像素三通道距离 < 30 且 bl≥g 判天空剔除）+ gardenia 蓝主导双判
//     （bl−r>20 且 bl≥g——day 天空与白花同高亮谱位，**本轴主承重位**：葱兰 0.2m
//     小体量 @M3 帧占比低 ⇒ 天空人口权高，差分帧内天空人口自相消后 skyRef 兜底
//     帧间天光微变）；
//   · **白花信号窗 = mean ≥ 185 且 spread ≤ 75**：
//     —— flowerWhite (243,245,246) mean 244.7 / spread 3 ✓〔离生六瓣星状碟形
//     开朵主面〕+ **warm 修暖白 ramp 后仍高亮低饱**（vec3(1.8,0.7,0.16) 的 b 强
//     衰减——暖端翻转读向归 whiteMean.bMinusR 活体读数位）；
//     —— 蕾外粉晕端（白 ×0.33 blush tint）≈ (239,225,224) mean 229 / spread 15 ✓；
//     —— AA 边带：白×亮绿丝叶混端均值下行出窗 → 余项（净读数下界口径）；
//   · **冷白修（014.10R 白短波吸收修第二强制消费）活体读数位**：
//     whiteMean.bMinusR——day IBL 下未修白花 b−r +38 冷白（gardenia Step 3b-1
//     实测链）；warm 修生效 ⇒ b−r 收敛近 0 / **暖端翻转**（flowerWhite B−R = +3
//     微冷基色 + b 强衰减 ramp ⇒ 负读向预期——hosta 首例后的第二活体读数点）；
//     whiteMean.rgb 对照 flowerWhite 锚读收敛方向；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同族先例）：leaf #45ab58
//     〔g−r 102 **族内绿通道主导最强**亮绿鲜端第五绿〕/ scape #2f7a44 〔g−r 75〕
//     ——**丝丛毯绿覆盖主读数**（体量主体 = fan 细线 terete 叶 25 卡密丛）；
//   · **褐红总苞支记档**（族内首个非绿苞片 involucrumRed #8a4638 (138,70,56)
//     ——g<bl 排除绿支 / mean 88 < 185 排除白窗 ⇒ 落 branch 余项：蕾鞘小卡
//     @M3 帧内像素权低〔6 卡 × 0.020-0.028m〕，近帧 1m 才入读——本轴不单列
//     三分外的记档位，branch 余项含褐红蕾点信息位）；
//   · branch = 余项（深荫/影 + 葶管透现 + 褐红蕾点 + AA 边带 + 高光伪影信息位）
//     + 行带剖面（60px 行带白轴占比剖面——**白花层行带 ⊂ 近等高带上段读向**：
//     花位 = 葶顶段〔scape 0.78-1.00×h 几何真值 + 花梗 1cm 上抬〕，近等高带
//     叶顶 ≈0.95-1.0×h 与葶顶共构包络上沿 ⇒ 白轴人口应集中于植株 bbox **上段
//     行带**〔与绿丛混读上带——vs hosta 高出型白花独占上半的行带差分记档〕，
//     不现贴地行带；帧底状态栏文字污染护栏同族先例底带口径）。
// 起步带记档（Step 4/主代理裁定输入——净白花轴族门观花带白花端第二数据点
// 〔gardenia → hosta 后 herb 第二例〕；本工具主读数 = 双帧白轴净差 + 冷白修
// b−r 活体读数，数量级对照预期：6 花位 × 开幅 4.5cm @M3 3m on ~0.22m 等径丛
// ——顶视盖度 ~20-25% 读向〔crownBlossom 白花键远读承载的近读实证位〕；
// near-1m 帧朵级 ≈90px 细读位；green 无硬带（信息读数）；foliage 白轴残值
// 无硬带（高光结构性读数——净差减数项）。
// 用法：node coverage-zephyranthes.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const out = Buffer.alloc(width * height * 3);
  const prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      let v = line[i];
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[i] = v & 0xff;
    }
    for (let x = 0; x < width; x++) {
      out[(y * width + x) * 3] = cur[x * bpp];
      out[(y * width + x) * 3 + 1] = cur[x * bpp + 1];
      out[(y * width + x) * 3 + 2] = cur[x * bpp + 2];
    }
    prev.set(cur);
  }
  return { width, height, data: out };
}

const [emptyFile, mountedFile, mode = 'default'] = process.argv.slice(2);
if (mode !== 'default' && mode !== 'foliage') throw new Error(`未知模式: ${mode}（default|foliage）`);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

// skyRef 采样（空帧上部 300 行中位色——三通道各取中位；数据驱动天空护栏参照）
const skyRows = Math.min(300, a.height);
const sr = [], sg = [], sb = [];
for (let y = 0; y < skyRows; y++) {
  for (let x = 0; x < a.width; x += 7) {
    const i = (y * a.width + x) * 3;
    sr.push(a.data[i]); sg.push(a.data[i + 1]); sb.push(a.data[i + 2]);
  }
}
sr.sort((p, q) => p - q); sg.sort((p, q) => p - q); sb.sort((p, q) => p - q);
const skyRef = [sr[sr.length >> 1], sg[sg.length >> 1], sb[sb.length >> 1]];
const skyDist = (r, g, bl) => Math.abs(r - skyRef[0]) + Math.abs(g - skyRef[1]) + Math.abs(bl - skyRef[2]);

let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, green = 0, white = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let wr = 0, wg = 0, wb = 0, wluma = 0; // white 均值
const bands = []; // 行带剖面（60px——白花层 ⊂ 近等高带上段读向 + 帧底护栏）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（gardenia 蓝主导双判 + skyRef 空帧采样参照双承重——day 天空与白花
    // 同高亮谱位：真蓝天恒 bl≥g、叶绿恒 g>bl；skyDist < 30 且 bl≥g 兜底帧间天光微变；
    // 葱兰 0.2m 小体量 @M3 天空人口权高 ⇒ skyRef 主承重〔hosta 同款〕）
    if ((bl - r > 20 && bl >= g) || (bl >= g && skyDist(r, g, bl) < 30)) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, white: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再白〔高亮低饱双阈信号窗——gardenia 口径〕余项 branch
    // ——褐红总苞蕾点落 branch 余项〔mean 88 排除白窗 + g<bl 排除绿支——族内首个
    // 非绿苞片的落位记档，近帧 1m 才入读〕）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 白花信号窗：mean ≥ 185（高亮——AA 暗混/阴影阈下剔除）且 spread ≤ 75（低饱
    // ——绿主导混边剔除；蕾外粉晕端 spread 15 纳入〔gardenia 蕾盘同判〕）
    const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
    if (mean >= 185 && spread <= 75) {
      white++;
      bands[band].white++;
      wr += r; wg += g; wb += bl; wluma += mean;
      continue;
    }
    branch++;
    bands[band].other++;
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
// 行带剖面裁剪：只保留与植株 bbox 相交的带（差分像素 > 0）
const bandProfile = bands
  .map((bd, i) => bd ? {
    rows: `${i * 60}-${i * 60 + 59}`,
    diff: bd.diff,
    greenPct: bd.diff ? Number((100 * bd.green / bd.diff).toFixed(0)) : null,
    whitePct: bd.diff ? Number((100 * bd.white / bd.diff).toFixed(0)) : null,
    whitePx: bd.white,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  whiteAxisPct: Number(((white / t) * 100).toFixed(1)),
  whiteAxisPx: white,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  // **冷白修（014.10R warm 层）第二强制消费活体读数**：未修冷白 b−r +38（gardenia
  // 实测链）；修生效 ⇒ b−r 收敛近 0 / **暖端翻转**（b 强衰减 ramp——flowerWhite
  // B−R = +3 微冷基色的负读向预期）；对照 flowerWhite (243,245,246) b−r = +3
  // 锚——|b−r| 读数即冷白缺陷修的像素证据位（day IBL 下，hosta 首例后第二点）
  whiteMean: white > 0 ? {
    rgb: [Number((wr / white).toFixed(1)), Number((wg / white).toFixed(1)), Number((wb / white).toFixed(1))],
    bMinusR: Number((wb / white - wr / white).toFixed(1)),
    spreadMean: Number(((Math.max(wr / white, wg / white, wb / white) - Math.min(wr / white, wg / white, wb / white))).toFixed(1)),
    luma: Number((wluma / white).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // ZEPHYRANTHES_PRESET_COLOR_ANCHORS（profile 冻结表 8 键——方向一致性
    // 判读输入；落支：flowerWhite→白轴窗 ✓（mean 244.7/spread 3 + 蕾外粉晕端
    // spread 15）/ leaf·scape→绿支 ✓（g−r 102/75 亮绿鲜端双绿锚——族内绿通道主导
    // 最强第五绿）/ involucrumRed→branch 余项记档 ✓（褐红蕾点 mean 88——三分
    // 外落位，近帧 1m 才入读）/ crownBlossom·crownFoliage→绿支边缘 ✓（g−r 72/97
    // ——远读混相行近景帧冠色代理不落位，diff 帧内丝丛绿混相端辅助落绿支记档）
    leaf: { hex: '#45ab58', rgb: [69, 171, 88], gMinusR: 102 },
    scape: { hex: '#2f7a44', rgb: [47, 122, 68], gMinusR: 75 },
    involucrumRed: { hex: '#8a4638', rgb: [138, 70, 56], note: 'branch 余项——褐红蕾点（族内首个非绿苞片）三分外落位记档' },
    flowerWhite: { hex: '#f3f5f6', rgb: [243, 245, 246], bMinusR: 3, mean: 244.7 },
    budBlush: { hex: '#eab8c2', rgb: [234, 184, 194], note: '蕾外粉晕乘性 tint 层（≤0.33——白端混粉仍入窗）' },
    antherOrange: { hex: '#f2a63c', rgb: [242, 166, 60], note: '橙药点层（花心 6 点环——近帧 1m 读位）' },
    crownBlossom: { hex: '#79c187', rgb: [121, 193, 135], gMinusR: 72 },
    crownFoliage: { hex: '#63c47c', rgb: [99, 196, 124], gMinusR: 97 },
  },
  bands: null, // 净白花轴族门观花带白花端第二数据点（gardenia → hosta 后 herb 第二例
  // ——族门观花带白花两端成带候选；落带归 Step 4/族门判读）；
  // 本读数 = 双帧白轴净差（default 白轴 − foliage 白轴）+ 冷白修 b−r 活体读数；
  // **白花层行带 ⊂ 近等高带上段读向**：白轴行带人口应集中于植株 bbox 上段
  // 〔花位 = 葶顶段 0.78-1.00×h + 花梗 1cm 上抬的几何真值——与绿丛混读上带
  // （近等高带叶顶共构包络上沿）——vs hosta 高出型白花独占上半的行带差分记档〕，
  // 不现贴地行带
}, null, 2));
