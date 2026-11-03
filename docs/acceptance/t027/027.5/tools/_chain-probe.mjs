// 探针：el42/d6.5 机位下标尺对检测验证（不发点击）
import { readFileSync } from 'node:fs';
import { decodePng } from './_analyze.mjs';
const FRAMES = 'docs/acceptance/t027/027.5/frames/step4';
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_stepping_stone', count: 2, seedBase: 64, jitter: false, spacing: 0.62 })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 42, distance: 6.5 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(1000);
  await screenshot(`${FRAMES}/_probe-calib.png`);
  const img = decodePng(readFileSync(`${FRAMES}/_probe-calib.png`));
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
    const stack = [i]; seen[i] = 1; let n = 0, x0 = gw, x1 = 0, y0 = gh, y1 = 0, sr = 0, sg = 0, sb = 0;
    while (stack.length) {
      const j = stack.pop(); const jx = j % gw, jy = (j / gw) | 0; n++;
      const [r, g, b] = img.get(X0 + jx * cell, Y0 + jy * cell); sr += r; sg += g; sb += b;
      x0 = Math.min(x0, jx); x1 = Math.max(x1, jx); y0 = Math.min(y0, jy); y1 = Math.max(y1, jy);
      for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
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
    found.push({ c: [Math.round(X0 + (x0 + x1 + 1) / 2 * cell), Math.round(Y0 + (y0 + y1 + 1) / 2 * cell)], w, h, ar: +ar.toFixed(2), area, avg: [Math.round(sr/n), Math.round(sg/n), Math.round(sb/n)] });
  }
  found.sort((a, b) => b.area - a.area);
  return { found };
};
