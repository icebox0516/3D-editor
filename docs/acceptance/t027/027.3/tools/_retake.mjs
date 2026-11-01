// T027.3 Step 4 自愈式补拍批：每帧落盘后 Node 侧即时解码做暗斑健康检查（斑数/最大斑尺寸/
// 剔除数），不合格自动校正（Home 重对焦 / wheel 前推）重拍，最多 4 轮取最优。
// 背景：view+Home 协议在本会话出现相机漂移（部分帧飞远/空帧）——本批以像素反馈闭环兜底。
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

const FRAMES = 'docs/acceptance/t027/027.3/frames';
const F = 'asset_field_rock', G = 'asset_garden_rock', S = 'asset_tree_stump', P = 'asset_people_standing';

function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data);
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

// 暗斑检测：视口区（去左右 UI 面板 x 300–1650，去顶栏 y 60–1010）内亮度 < 168 且非近黑的
// 「实体」像素（>60），4px 降采样连通域 → 斑列表（面积/包围盒）。UI 面板为 rgb(22,24,29) 近黑
// 被亮度下限排除；地面阴影过亮被上限排除。
function blobs(file) {
  const img = decodePng(readFileSync(file));
  const X0 = 300, X1 = 1650, Y0 = 60, Y1 = 1010, CELL = 4;
  const gw = Math.floor((X1 - X0) / CELL), gh = Math.floor((Y1 - Y0) / CELL);
  const grid = new Uint8Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    const [r, g, b] = img.get(X0 + gx * CELL, Y0 + gy * CELL);
    const lum = 0.3 * r + 0.55 * g + 0.15 * b;
    grid[gy * gw + gx] = lum < 168 && lum > 45 ? 1 : 0;
  }
  const seen = new Uint8Array(gw * gh);
  const found = [];
  for (let i = 0; i < grid.length; i++) {
    if (!grid[i] || seen[i]) continue;
    let stack = [i], n = 0, x0 = gw, x1 = 0, y0 = gh, y1 = 0;
    seen[i] = 1;
    while (stack.length) {
      const j = stack.pop();
      const jx = j % gw, jy = (j / gw) | 0;
      n++; x0 = Math.min(x0, jx); x1 = Math.max(x1, jx); y0 = Math.min(y0, jy); y1 = Math.max(y1, jy);
      for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const kx = jx + dx, ky = jy + dy;
        if (kx < 0 || kx >= gw || ky < 0 || ky >= gh) continue;
        const k = ky * gw + kx;
        if (grid[k] && !seen[k]) { seen[k] = 1; stack.push(k); }
      }
    }
    if (n >= 4) found.push({ areaPx: n * CELL * CELL, x: X0 + x0 * CELL, y: Y0 + y0 * CELL, w: (x1 - x0 + 1) * CELL, h: (y1 - y0 + 1) * CELL });
  }
  found.sort((a, b) => b.areaPx - a.areaPx);
  return found.slice(0, 12);
}

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02703ConsoleR = [];
    const push = (level) => (...a) => window.__t02703ConsoleR.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-r-on';
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const wheel = (n) => evalJs(`(() => {
    const c = document.querySelector('canvas');
    for (let i = 0; i < Math.abs(${n}); i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 500, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  const log = [];
  // shot：自愈循环——落帧 → 斑检测 + 剔除读数 → 不达标轮次校正（round1: Home 重落、round2+: wheel 前推）
  const shot = async (name, placeOpts, viewOpts, want) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(900);
    await pressHome();
    await sleep(2400);
    let best = null;
    for (let round = 0; round < 4; round++) {
      const cand = `${FRAMES}/_cand.png`;
      await screenshot(cand);
      const bl = blobs(cand);
      const dist = await evalJs(`window.__tree3aPerf.distribution()`);
      const st = await evalJs(`window.__tree3aPerf.stats()`);
      const minOk = bl.length >= want.minBlobs && bl[0] && bl[0].w >= want.minW;
      const cullOk = want.noCull ? dist.instances.culled === 0 : true;
      const score = (bl[0]?.w ?? 0) + (want.noCull && dist.instances.culled === 0 ? 1000 : 0) - dist.instances.culled * 50 + Math.min(bl.length, want.minBlobs) * 10;
      const attempt = { round, blobs: bl.length, topW: bl[0]?.w, topH: bl[0]?.h, culled: dist.instances.culled, dc: st.drawCalls, tri: st.triangles, ok: minOk && cullOk };
      if (!best || score > best.score) {
        best = { score, attempt };
        writeFileSync(`${FRAMES}/_best.png`, readFileSync(cand));
      }
      if (attempt.ok) break;
      if (round === 0) { await pressHome(); await sleep(2200); }
      else { await wheel(-(round * 3 + 2)); await sleep(1400); }
    }
    // 终态：最优帧回写正式名 + 最优帧时刻的 stats（best.attempt 内已带）
    writeFileSync(`${FRAMES}/${want.file}`, readFileSync(`${FRAMES}/_best.png`));
    log.push({ name, file: want.file, best: best.attempt });
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(400);
  };

  const first = { 0: 6, 1: 3, 2: 1, 3: 4, 4: 2, 5: 10 };
  // ① 身份 ×6（单槽纯形）
  for (let slot = 0; slot < 6; slot++) {
    await shot(`slot${slot}-identity`,
      { assetId: F, count: 1, seedBase: first[slot], jitter: false },
      { azimuthDeg: 35, elevationDeg: 45, distance: slot <= 2 ? 5 : 2.5 },
      { file: `slot-${slot}-identity.png`, minBlobs: 1, minW: slot <= 2 ? 140 : 80, noCull: true });
  }
  // ② 同帧棱圆差分（槽1棱 + 槽3圆）
  await shot('ident-diff',
    { assetId: F, count: 2, seedBase: 3, spacing: 2.0, jitter: false },
    { azimuthDeg: 70, elevationDeg: 35, distance: 3.5 },
    { file: 'ident-diff-angular-vs-round.png', minBlobs: 2, minW: 120, noCull: true });
  // ③ 粒径谱 6 槽（全可见硬门）
  await shot('spectrum',
    { assetId: F, count: 6, seedBase: 212, spacing: 1.2, jitter: false },
    { azimuthDeg: 35, elevationDeg: 30, distance: 2.5 },
    { file: 'size-spectrum-6slots.png', minBlobs: 5, minW: 100, noCull: true });
  // ④ 同槽三卡 trio（槽 3 ×3 卡）
  await shot('cards3-trio',
    { assetId: F, count: 3, seedBase: 37, presets: ['default', 'ochre', 'moss'], spacing: 1.8, jitter: false },
    { azimuthDeg: 70, elevationDeg: 35, distance: 3 },
    { file: 'cards3-trio.png', minBlobs: 3, minW: 100, noCull: true });
  // ⑤ 材质近景：pebble-smooth（槽 2）+ moss 苔带（槽 2 moss）
  await shot('pebble-smooth',
    { assetId: F, count: 1, seedBase: first[2], jitter: false },
    { azimuthDeg: 60, elevationDeg: 35, distance: 4 },
    { file: 'pebble-smooth-slot2.png', minBlobs: 1, minW: 200, noCull: true });
  await shot('moss-band',
    { assetId: F, count: 1, seedBase: first[2], preset: 'moss', jitter: false },
    { azimuthDeg: 60, elevationDeg: 30, distance: 3.5 },
    { file: 'moss-band-slot2-step4.png', minBlobs: 1, minW: 200, noCull: true });
  // ⑥ 埋深低角 ×2
  await shot('burial-slot1',
    { assetId: F, count: 1, seedBase: first[1], jitter: false },
    { azimuthDeg: 90, elevationDeg: 10, distance: 3 },
    { file: 'burial-lowangle-slot1.png', minBlobs: 1, minW: 120, noCull: true });
  await shot('burial-slot2',
    { assetId: F, count: 1, seedBase: first[2], jitter: false },
    { azimuthDeg: 90, elevationDeg: 10, distance: 3.5 },
    { file: 'burial-lowangle-slot2.png', minBlobs: 1, minW: 140, noCull: true });
  // ⑦ 人锚横照（全景：允许小槽剔除）+ 人锚近景（人 + 3 小槽，全可见）
  await shot('human-anchor',
    { assetIds: [F, G, F, S, F, P, F, G, S, F, G, F], count: 12, seedBase: 200, spacing: 2.2, jitter: true },
    { azimuthDeg: 35, elevationDeg: 25, distance: 6 },
    { file: 'scale-human-anchor.png', minBlobs: 8, minW: 150 });
  await shot('human-ankle',
    { assetIds: [P, F, F, F], count: 4, seedBase: 9, spacing: 1.0, jitter: true },
    { azimuthDeg: 60, elevationDeg: 15, distance: 2 },
    { file: 'scale-human-ankle.png', minBlobs: 3, minW: 150, noCull: true });
  // ⑧ 同槽对合批 + 大槽 9 枚（stats 帧补视觉）
  await shot('same-slot-pair',
    { assetId: F, count: 2, seedBase: 8, spacing: 1.6, jitter: false },
    { azimuthDeg: 35, elevationDeg: 45, distance: 5 },
    { file: 'batch-same-slot-pair.png', minBlobs: 2, minW: 100, noCull: true });
  await shot('tri-batch-9-bigslots',
    { assetId: F, count: 9, seedBase: 103, spacing: 2.4, jitter: false },
    { azimuthDeg: 35, elevationDeg: 50, distance: 10 },
    { file: 'tri-batch-9-bigslots.png', minBlobs: 6, minW: 80, noCull: true });

  const consoleR = await evalJs('window.__t02703ConsoleR');
  return { log, consoleR };
};
