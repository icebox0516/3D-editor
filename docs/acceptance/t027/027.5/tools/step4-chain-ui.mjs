// T027.5 Step 4 成链三式补拍 v3（UI 连续放置路径）。修正史：
//   v1 像素标尺误检（小地图 widget 污染）→ 点击出画布零放置；
//   v2 解析投影假设完整相机模型 → 回投影误差 1800px 弃；
//   v3a el22/d5.5 机位下石对出画（view() target y=3.6 树半高——近距贴地物出框）；
//   v3b（本版）：el42/d6.5（探针 _chain-probe.mjs 实证：石对 @(970,671)/(939,631)，
//   51px/62cm、蓝灰均色）——检测区 x[460,1330]/y[480,800] 恰好只出两墩。
//   定策：**屏空间节律即证据**——标尺对（62cm ground truth）in-frame + 沿其像素向量
//   等距续链（屏等距 = 视觉节律等距；地面精确节律由标尺对 + scale-frame 网格精确帧双锚）。
// 三式：直线（等距外推）/ 错位（±半距横摆 zigzag）/ 短曲（正弦弧）。
import { readFileSync } from 'node:fs';
import { decodePng } from './_analyze.mjs';

const FRAMES = 'docs/acceptance/t027/027.5/frames/step4';
const ID = 'asset_stepping_stone';

// 圆斑检测（探针实证参数）：x[460,1330]/y[480,800] 内 lum 暗体近方连通域 = 标尺两墩
function findRoundBlobs(file) {
  const img = decodePng(readFileSync(file));
  const X0 = 460, X1 = 1330, Y0 = 480, Y1 = 800, cell = 2;
  const gw = Math.floor((X1 - X0) / cell), gh = Math.floor((Y1 - Y0) / cell);
  const grid = new Uint8Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    const [r, g, b] = img.get(X0 + gx * cell, Y0 + gy * cell);
    const l = 0.3 * r + 0.55 * g + 0.15 * b;
    grid[gy * gw + gx] = l < 165 && l > 40 ? 1 : 0;
  }
  const seen = new Uint8Array(gw * gh); const found = [];
  for (let i = 0; i < grid.length; i++) {
    if (!grid[i] || seen[i]) continue;
    const stack = [i]; seen[i] = 1; let n = 0, x0 = gw, x1 = 0, y0 = gh, y1 = 0;
    while (stack.length) {
      const j = stack.pop(); const jx = j % gw, jy = (j / gw) | 0; n++;
      x0 = Math.min(x0, jx); x1 = Math.max(x1, jx); y0 = Math.min(y0, jy); y1 = Math.max(y1, jy);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const kx = jx + dx, ky = jy + dy;
        if (kx < 0 || kx >= gw || ky < 0 || ky >= gh) continue;
        const k = ky * gw + kx;
        if (grid[k] && !seen[k]) { seen[k] = 1; stack.push(k); }
      }
    }
    const w = (x1 - x0 + 1) * cell, h = (y1 - y0 + 1) * cell, area = n * cell * cell;
    if (w < 24 || w > 160 || h < 16 || h > 160 || area < 300) continue;
    const ar = w / h;
    if (ar < 0.5 || ar > 2.1) continue;
    found.push({ cx: X0 + (x0 + x1 + 1) / 2 * cell, cy: Y0 + (y0 + y1 + 1) / 2 * cell, w, h, area });
  }
  found.sort((a, b) => b.area - a.area);
  return found;
}

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  const results = [];
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';

  const formation = async (name, file, makeOffsets) => {
    await navigate('http://localhost:5173');
    await setViewport(1920, 1080);
    await sleep(3500);
    await evalJs(`(() => { window.__t02705Chain = []; const push=(l)=>(...a)=>window.__t02705Chain.push(l+':'+a.map(String).join(' ')); console.error=push('error'); console.warn=push('warn'); return 'c-on'; })()`);
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: ID, count: 2, seedBase: 64, jitter: false, spacing: 0.62 })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 42, distance: 6.5 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(1000);
    await screenshot(`${FRAMES}/_calib-${name}.png`);
    const blobs = findRoundBlobs(`${FRAMES}/_calib-${name}.png`);
    // 标尺对 = 互相最近的两圆斑（间距 45–200px 量级）
    let pair = null, best = Infinity;
    for (let i = 0; i < blobs.length; i++) for (let j = i + 1; j < blobs.length; j++) {
      const d = Math.hypot(blobs[i].cx - blobs[j].cx, blobs[i].cy - blobs[j].cy);
      if (d > 38 && d < 110 && d < best) { best = d; pair = [blobs[i], blobs[j]]; }
    }
    if (!pair) { results.push({ name, error: 'no-pair', blobCount: blobs.length, blobs: blobs.map((b) => [Math.round(b.cx), Math.round(b.cy), b.w, b.h]) }); return; }
    // 方向选择：链向「两墩连线指向画布内侧」延伸（保持点击在主视口内）
    let [A, B] = pair;
    let vx = B.cx - A.cx, vy = B.cy - A.cy;
    // 标尺向量大致水平（az35 侧俯视）——统一向屏幕左延伸（留 5 步空间）
    if (vx > 0) { [A, B] = [B, A]; vx = -vx; vy = -vy; }
    const vlen = Math.hypot(vx, vy);
    const ux = vx / vlen, uy = vy / vlen;
    const pxn = -uy, pyn = ux; // 屏幕横向（法向）
    // 激活卡（UI 产品路径连续放置）
    const armed = await evalJs(`(async () => { ${sleepJs}
      let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
      if (!tgl) return 'no-toggle';
      let card = null;
      for (let i = 0; i < 12 && !card; i++) { card = document.querySelector('.ed-card[data-asset-id="${ID}"]'); if (!card) tgl.click(); await sleep(800); }
      if (!card) return 'no-card';
      const nat = [...document.querySelectorAll('.ed-chip')].find((c) => c.textContent.trim().startsWith('nature'));
      if (nat) { nat.click(); await sleep(600); }
      const main = card.querySelector('.ed-card__main'); if (main) main.click();
      await sleep(500); return 'armed';
    })()`);
    if (armed !== 'armed') { results.push({ name, error: 'arm-failed:' + armed }); return; }
    const clicks = makeOffsets(vlen).map(({ step, lat }) => ({
      x: Math.round(B.cx + ux * vlen * step + pxn * vlen * lat),
      y: Math.round(B.cy + uy * vlen * step + pyn * vlen * lat),
    }));
    let placed = 0;
    for (const p of clicks) {
      if (p.x < 330 || p.x > 1590 || p.y < 160 || p.y > 990) break;
      await evalJs(`(() => { const cv = document.querySelector('canvas');
        cv.dispatchEvent(new PointerEvent('pointermove', { clientX: ${p.x}, clientY: ${p.y}, button: 0, bubbles: true }));
        return 'mv'; })()`);
      await sleep(280);
      await evalJs(`(() => { const cv = document.querySelector('canvas');
        cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: ${p.x}, clientY: ${p.y}, button: 0, bubbles: true }));
        cv.dispatchEvent(new PointerEvent('pointerup', { clientX: ${p.x}, clientY: ${p.y}, button: 0, bubbles: true }));
        return 'click'; })()`);
      placed++;
      await sleep(600);
    }
    await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
    await sleep(800);
    await screenshot(`${FRAMES}/${file}`);
    const con = await evalJs(`window.__t02705Chain`);
    results.push({
      name, file, placed,
      ruler: { a: [Math.round(A.cx), Math.round(A.cy)], b: [Math.round(B.cx), Math.round(B.cy)], px62: Math.round(vlen), blobCount: blobs.length },
      clicks,
      console: con,
    });
  };

  // 直线式：5 枚等距外推（step 1..5，无横摆）——与标尺对共 7 枚直线链
  await formation('straight', 'chain-straight.png', () => [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]].map(([step, lat]) => ({ step, lat })));
  // 错位式：6 枚 zigzag（±0.5 步横摆——P2「不同列石板前后错开」）
  await formation('staggered', 'chain-staggered.png', () => [[1, 0.5], [2, -0.5], [3, 0.5], [4, -0.5], [5, 0.5], [6, -0.5]].map(([step, lat]) => ({ step, lat })));
  // 短曲式：6 枚正弦弧（「长度以短曲为美」）
  await formation('curve', 'chain-curve.png', () => [[1, 0.25], [2, 0.55], [3, 0.35], [4, -0.15], [5, -0.55], [6, -0.65]].map(([step, lat]) => ({ step, lat })));

  return { results };
};
