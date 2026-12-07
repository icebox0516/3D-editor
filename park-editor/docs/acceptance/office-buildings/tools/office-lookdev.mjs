// 临时（收尾删除）：写字楼材质运行时原型看图脚本（主代理质感设计探索用）。
// 用法（cwd = park-editor）：node temp/office-lookdev.mjs [tag] [views 逗号串] ['{"common":{...}}' 覆盖] [--base]
//   --base = 不打原型补丁，拍当前源码效果（对照基线）。输出 temp/building-probe/lookdev/<tag>-<view>.png
// 实测口径沿用 building-probe-shots.mjs：有头浏览器 + 单页切视图（probe-ready 秒级到位）。
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { chromium } from 'playwright';

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('{') && !a.startsWith('--'));
const tag = positional[0] ?? 'look';
const views = (positional.slice(1).join(',') || 'overview,facade,corner,street,lobby,ribbedNear,bandNear').split(',');
const overrideArg = args.find((a) => a.startsWith('{')) ?? '{}';
const baseOnly = args.includes('--base');
const port = process.env.OFFICE_PROBE_PORT ?? '5183';
const outDir = 'temp/building-probe/lookdev';
mkdirSync(outDir, { recursive: true });

function decodePng(buf) {
  let o = 8; let w = 0; let h = 0; let ct = 0;
  const idat = [];
  while (o < buf.length) {
    const len = buf.readUInt32BE(o);
    const t = buf.toString('ascii', o + 4, o + 8);
    const d = buf.subarray(o + 8, o + 8 + len);
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; }
    else if (t === 'IDAT') idat.push(d);
    else if (t === 'IEND') break;
    o += 12 + len;
  }
  const bpp = ct === 6 ? 4 : ct === 2 ? 3 : ct === 0 ? 1 : 0;
  if (!bpp) throw new Error(`unsupported PNG color type ${ct}`);
  const raw = inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const px = Buffer.alloc(h * stride);
  let pos = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[pos]; pos++;
    const rs = y * stride;
    for (let x = 0; x < stride; x++) {
      const l = x >= bpp ? px[rs + x - bpp] : 0;
      const u = y > 0 ? px[rs - stride + x] : 0;
      const ul = y > 0 && x >= bpp ? px[rs - stride + x - bpp] : 0;
      const v = raw[pos + x];
      let r;
      if (f === 0) r = v; else if (f === 1) r = v + l; else if (f === 2) r = v + u;
      else if (f === 3) r = v + ((l + u) >> 1);
      else { const p = l + u - ul; const pa = Math.abs(p - l); const pb = Math.abs(p - u); const pc = Math.abs(p - ul); r = v + (pa <= pb && pa <= pc ? l : pb <= pc ? u : ul); }
      px[rs + x] = r & 0xff;
    }
    pos += stride;
  }
  return { w, h, px, stride, bpp };
}
function patchAvg(img, x0, y0, x1, y1) {
  let n = 0; const s = [0, 0, 0];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const i = y * img.stride + x * img.bpp;
    s[0] += img.px[i]; s[1] += img.px[i + 1]; s[2] += img.px[i + 2]; n++;
  }
  return s.map((v) => Math.round(v / n));
}

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const consoleIssues = [];
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') consoleIssues.push(`[${msg.type()}] ${msg.text().slice(0, 700)}`);
});
page.on('pageerror', (err) => consoleIssues.push(`[pageerror] ${err.message.slice(0, 700)}`));
await page.goto(`http://localhost:${port}/building-probe.html?v=overview`, { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForFunction(
  () => !document.querySelector('[data-testid="probe-ready"]')?.hasAttribute('hidden'),
  { timeout: 90000 },
);
if (!baseOnly) {
  await page.addScriptTag({ content: readFileSync('temp/office-lookdev-patch.js', 'utf8') });
  const result = await page.evaluate((ov) => window.__officeLookdevInstall(JSON.parse(ov)), overrideArg);
  console.log('patched meshes:', result.patched);
}
// --u=<uniform名>:<数值>：运行时改产品材质 uniforms（userData.officeFacade / officeSolid），可多次。
for (const spec of args.filter((a) => a.startsWith('--u='))) {
  const [name, value] = spec.slice(4).split(':');
  const count = await page.evaluate(([n, v]) => {
    const D = window.__probeDebug;
    let hit = 0;
    for (const bundle of D.bundles) {
      for (const material of bundle.materials) {
        for (const key of ['officeFacade', 'officeSolid']) {
          const uniforms = material.userData[key];
          if (uniforms?.[n]) { uniforms[n].value = Number(v); hit += 1; }
        }
      }
    }
    return hit;
  }, [name, value]);
  console.log(`uniform ${name} = ${value} on ${count} materials`);
}
// --instanced：把探针网格换成 InstancedMesh（编辑器放置链的渲染形态——sceneReconciler 对 plant
// role 一律建 InstancedMesh），每栋两实例（原位 + 绕 Y 转 90° 平移），验证 USE_INSTANCING 分支。
if (args.includes('--instanced')) {
  const swapped = await page.evaluate(() => {
    const D = window.__probeDebug;
    const THREE = D.THREE;
    let count = 0;
    for (const mesh of D.meshes) {
      const instanced = new THREE.InstancedMesh(mesh.geometry, mesh.material, 2);
      const m = new THREE.Matrix4();
      instanced.setMatrixAt(0, m.makeTranslation(mesh.position.x, 0, mesh.position.z));
      instanced.setMatrixAt(1, m.makeRotationY(Math.PI / 2).setPosition(mesh.position.x + 25, 0, mesh.position.z - 34));
      instanced.castShadow = true;
      instanced.receiveShadow = true;
      instanced.name = mesh.name + ':instanced';
      mesh.parent.add(instanced);
      mesh.parent.remove(mesh);
      count += 1;
    }
    return count;
  });
  console.log('instanced meshes:', swapped);
}
// --lod：运行时构建 low / mid / high 三档（产品注册表路径），四个资产各一排摆在 z=150
// （探针两排之外），每排 low / mid / high 从左到右间距 60 m，用于 LOD 连续性取证。
if (args.includes('--lod')) {
  const made = await page.evaluate(async () => {
    const D = window.__probeDebug;
    const THREE = D.THREE;
    const registry = await import('/src/assets/geometryRegistry.ts');
    const data = await import('/src/assets/geometryData.ts');
    const materials = await import('/src/assets/materialRegistry.ts');
    const source = D.meshes[0];
    const out = [];
    const rows = [
      ['asset_office_glass_tower', 0], ['asset_office_ribbed_tower', 110],
      ['asset_office_band_block', 220], ['asset_office_podium_complex', 330],
    ];
    for (const [assetId, cx] of rows) {
      for (const [index, level] of ['low', 'mid', 'high'].entries()) {
        const artifact = registry.buildAssetGeometry({ assetId, preset: 'default', level, seed: 1 });
        const geometry = data.geometryDataToBuffer(artifact.geometry);
        const bundle = materials.createArtifactMaterials({ id: `lod:${assetId}:${level}`, role: 'plant', assetId, preset: 'default', level });
        const mesh = new THREE.Mesh(geometry, bundle.materials);
        mesh.name = `lod-${assetId}-${level}`;
        mesh.position.set(cx - 60 + index * 60, 0, 150);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        source.parent.add(mesh);
        out.push({ assetId: assetId.replace('asset_office_', ''), level, tris: geometry.getAttribute('position').count / 3 });
      }
    }
    return out;
  });
  console.log('lod meshes:', JSON.stringify(made));
}
await page.waitForTimeout(2500);
// 取样点（屏幕像素框）：各视图的天空 / 玻璃 / 层间带 / 地面，供数值对照。
const SAMPLES = {
  facade: { skyTop: [40, 20, 140, 70], skyMid: [1100, 300, 1180, 360] },
  street: { skyTop: [900, 60, 1000, 110], skyLow: [560, 560, 640, 600], ground: [300, 690, 500, 715] },
  overview: { skyTop: [560, 4, 720, 16], farCity: [100, 100, 300, 130], ground: [500, 620, 700, 700] },
  lobby: { ground: [500, 600, 800, 700] },
};
for (let view of views) {
  // 自定义机位：name|px.py.pz.tx.ty.tz（点分隔，避免与视图逗号冲突）
  const bar = view.indexOf('|');
  if (bar > 0) {
    const n = view.slice(0, bar);
    const [px, py, pz, tx, ty, tz] = view.slice(bar + 1).split('.').map(Number);
    await page.evaluate(([p, tgt]) => { const c = window.__probeDebug.camera; c.position.set(p[0], p[1], p[2]); c.lookAt(tgt[0], tgt[1], tgt[2]); }, [[px, py, pz], [tx, ty, tz]]);
    view = n;
  } else {
    const ok = await page.evaluate((v) => window.__probe.setView(v), view);
    if (!ok) { console.log(`skip unknown view ${view}`); continue; }
  }
  await page.waitForTimeout(900);
  const file = `${outDir}/${tag}-${view}.png`;
  const buf = await page.screenshot({ path: file });
  const img = decodePng(buf);
  const samples = SAMPLES[view] ?? {};
  const parts = Object.entries(samples).map(([name, r]) => `${name}=${patchAvg(img, ...r).join('/')}`);
  console.log(`shot ${view} -> ${file}${parts.length ? `  ${parts.join('  ')}` : ''}`);
}
if (args.includes('--thumbs')) {
  const thumbs = await page.evaluate(() => window.__officeLookdevThumbs([
    'asset_office_glass_tower:default', 'asset_office_glass_tower:smoke', 'asset_office_glass_tower:dusk',
    'asset_office_ribbed_tower:default', 'asset_office_ribbed_tower:champagne',
    'asset_office_band_block:default', 'asset_office_band_block:white',
    'asset_office_podium_complex:default', 'asset_office_podium_complex:grey',
  ]));
  for (const thumb of thumbs) {
    if (thumb.error) { console.log('thumb error', thumb.name, thumb.error); continue; }
    const file = `${outDir}/${tag}-thumb-${thumb.name.replace('asset_office_', '').replace(':', '-')}.png`;
    writeFileSync(file, Buffer.from(thumb.dataUrl.split(',')[1], 'base64'));
    console.log('thumb ->', file);
  }
}
if (consoleIssues.length) {
  console.log(`console issues (${consoleIssues.length}):`);
  for (const line of consoleIssues.slice(0, 6)) console.log('  ' + line);
} else {
  console.log('console clean');
}
await browser.close();
