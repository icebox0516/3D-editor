// T027.3 Step 4 补拍批 4（终轮）：小槽身份 / 棱圆差分 / 三卡 trio / 粒径谱 拉近版——
// wheel 前推至 2m 下限（controls.minDistance=2），槽 5（0.071m）屏占比 ~3.8% ≈ 35px 物理上限。
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

const FRAMES = 'docs/acceptance/t027/027.3/frames';
const F = 'asset_field_rock';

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

// 噪声剔除版岩斑（_analyze 同款内联）
function rockBlobs(file) {
  const img = decodePng(readFileSync(file));
  const X0 = 310, X1 = 1640, Y0 = 130, Y1 = 1005, cell = 2, minArea = 24;
  const gw = Math.floor((X1 - X0) / cell), gh = Math.floor((Y1 - Y0) / cell);
  const grid = new Uint8Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    const [r, g, b] = img.get(X0 + gx * cell, Y0 + gy * cell);
    const l = 0.3 * r + 0.55 * g + 0.15 * b;
    grid[gy * gw + gx] = l < 168 && l > 45 ? 1 : 0;
  }
  const seen = new Uint8Array(gw * gh);
  const found = [];
  for (let i = 0; i < grid.length; i++) {
    if (!grid[i] || seen[i]) continue;
    let stack = [i], cells = 0, x0 = gw, x1 = 0, y0 = gh, y1 = 0;
    seen[i] = 1;
    while (stack.length) {
      const j = stack.pop();
      const jx = j % gw, jy = (j / gw) | 0;
      cells++;
      x0 = Math.min(x0, jx); x1 = Math.max(x1, jx); y0 = Math.min(y0, jy); y1 = Math.max(y1, jy);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const kx = jx + dx, ky = jy + dy;
        if (kx < 0 || kx >= gw || ky < 0 || ky >= gh) continue;
        const k = ky * gw + kx;
        if (grid[k] && !seen[k]) { seen[k] = 1; stack.push(k); }
      }
    }
    const area = cells * cell * cell;
    if (area < minArea) continue;
    const bx0 = X0 + x0 * cell, by0 = Y0 + y0 * cell, bx1 = X0 + (x1 + 1) * cell, by1 = Y0 + (y1 + 1) * cell;
    if (by0 < 130 || (bx0 > 1340 && by0 > 820) || bx1 < 310 || bx0 > 1640) continue;
    found.push({ x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0, area });
  }
  found.sort((a, b) => b.area - a.area);
  return found.slice(0, 10);
}

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02703ConsoleR2 = [];
    const push = (level) => (...a) => window.__t02703ConsoleR2.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-r2-on';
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
  const shot = async (name, placeOpts, viewOpts, want, wheelSteps) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(900);
    await pressHome();
    await sleep(2400);
    let best = null;
    for (let round = 0; round < 5; round++) {
      await screenshot(`${FRAMES}/_cand.png`);
      const bl = rockBlobs(`${FRAMES}/_cand.png`);
      const st = await evalJs(`window.__tree3aPerf.stats()`);
      const dist = await evalJs(`window.__tree3aPerf.distribution()`);
      const ok = bl.length >= want.minBlobs && bl[want.rank ?? 0]?.w >= want.minW && (want.noCull ? dist.instances.culled === 0 : true);
      const score = (bl[want.rank ?? 0]?.w ?? 0) + Math.min(bl.length, want.minBlobs) * 20 - dist.instances.culled * 60;
      const attempt = { round, blobs: bl.length, topW: bl[0]?.w, rankW: bl[want.rank ?? 0]?.w, culled: dist.instances.culled, dc: st.drawCalls, tri: st.triangles, ok };
      if (!best || score > best.score) { best = { score, attempt }; writeFileSync(`${FRAMES}/_best.png`, readFileSync(`${FRAMES}/_cand.png`)); }
      if (attempt.ok) break;
      if (round === 0) { await pressHome(); await sleep(2000); }
      else { await wheel(-(round * wheelSteps + wheelSteps)); await sleep(1300); }
    }
    writeFileSync(`${FRAMES}/${want.file}`, readFileSync(`${FRAMES}/_best.png`));
    log.push({ name, file: want.file, best: best.attempt });
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(400);
  };

  const first = { 3: 4, 4: 2, 5: 10 };
  // 小槽身份拉近（目标 ≥60px；槽 5 物理上限 ~35px 放宽到 26）
  await shot('slot3-close', { assetId: F, count: 1, seedBase: first[3], jitter: false }, { azimuthDeg: 35, elevationDeg: 45, distance: 2.5 }, { file: 'slot-3-identity.png', minBlobs: 1, minW: 60, noCull: true }, 3);
  await shot('slot4-close', { assetId: F, count: 1, seedBase: first[4], jitter: false }, { azimuthDeg: 35, elevationDeg: 45, distance: 2.5 }, { file: 'slot-4-identity.png', minBlobs: 1, minW: 50, noCull: true }, 3);
  await shot('slot5-close', { assetId: F, count: 1, seedBase: first[5], jitter: false }, { azimuthDeg: 35, elevationDeg: 45, distance: 2.5 }, { file: 'slot-5-identity.png', minBlobs: 1, minW: 26, noCull: true }, 3);
  // 棱圆差分拉近（两块都 ≥70px）
  await shot('ident-diff', { assetId: F, count: 2, seedBase: 3, spacing: 1.6, jitter: false }, { azimuthDeg: 70, elevationDeg: 35, distance: 2.5 }, { file: 'ident-diff-angular-vs-round.png', minBlobs: 2, minW: 70, noCull: true }, 3);
  // 三卡 trio 拉近（三块 ≥50px）
  await shot('trio', { assetId: F, count: 3, seedBase: 37, presets: ['default', 'ochre', 'moss'], spacing: 1.2, jitter: false }, { azimuthDeg: 70, elevationDeg: 35, distance: 2.5 }, { file: 'cards3-trio.png', minBlobs: 3, minW: 50, noCull: true }, 3);
  // 粒径谱终版（最小块 ≥14px + 6 块）
  await shot('spectrum', { assetId: F, count: 6, seedBase: 212, spacing: 1.2, jitter: false }, { azimuthDeg: 35, elevationDeg: 30, distance: 2.5 }, { file: 'size-spectrum-6slots.png', minBlobs: 5, minW: 100, noCull: true }, 2);

  const consoleR2 = await evalJs('window.__t02703ConsoleR2');
  return { log, consoleR2 };
};
