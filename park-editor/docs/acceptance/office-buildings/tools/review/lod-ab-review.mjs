// 临时（收尾删除）：LOD 三档同机位 A/B 像素差取证。同一位置分别渲染 low / mid / high（探针原有
// 该资产的网格隐藏），再以「全隐藏帧」作掩膜只比楼体像素（大气云在帧间会动，背景不参与比较）。
// 用法（cwd = park-editor，需 5183 dev 服务）：
//   node temp/office-lod-ab.mjs [assetId 短名逗号串，缺省全部四个] [距离逗号串，缺省 45,110,300]
// 输出 temp/building-probe/lodab/<asset>-d<距离>-<level>.png 与并排图 <asset>-d<距离>-row.png
import { mkdirSync, writeFileSync } from 'node:fs';
import { inflateSync, deflateSync } from 'node:zlib';
import { chromium } from 'playwright';

const ASSETS = {
  glass_tower: { id: 'asset_office_glass_tower', x: 0, halfDepth: 15, top: 109.4 },
  ribbed_tower: { id: 'asset_office_ribbed_tower', x: 90, halfDepth: 14, top: 114.2 },
  band_block: { id: 'asset_office_band_block', x: 180, halfDepth: 7.5, top: 46 },
  podium_complex: { id: 'asset_office_podium_complex', x: 270, halfDepth: 17, top: 83 },
};
const names = (process.argv[2] ?? Object.keys(ASSETS).join(',')).split(',');
const distances = (process.argv[3] ?? '45,110,300').split(',').map(Number);
const port = process.env.OFFICE_PROBE_PORT ?? '5183';
const outDir = 'temp/building-probe/review/lodab';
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
const CRC_TABLE = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td), 0);
  return Buffer.concat([len, td, crc]);
}
function encodePng(w, h, rgb) {
  const stride = w * 3;
  const raw = Buffer.alloc((stride + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (stride + 1)] = 0; rgb.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride); }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const px = (img, x, y, c) => img.px[y * img.stride + x * img.bpp + c];

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const issues = [];
page.on('console', (msg) => { if (msg.type() === 'error' || msg.type() === 'warning') issues.push(`[${msg.type()}] ${msg.text().slice(0, 400)}`); });
page.on('pageerror', (err) => issues.push(`[pageerror] ${err.message.slice(0, 400)}`));
await page.goto(`http://localhost:${port}/building-probe.html?v=overview`, { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForFunction(() => !document.querySelector('[data-testid="probe-ready"]')?.hasAttribute('hidden'), null, { timeout: 90000 });
// 冻结探针循环的时间戳（loop 用 rAF 的 now 驱动 materialClock / atmosphere.render(delta)）：
// now 恒定 → delta=0，云与材质时钟停走，各档帧之间只剩楼体本身的差异。
await page.evaluate(() => {
  const orig = window.requestAnimationFrame.bind(window);
  const frozen = performance.now();
  window.requestAnimationFrame = (cb) => orig(() => cb(frozen));
});

const built = await page.evaluate(async (spots) => {
  const SPOTS = spots;
  const D = window.__probeDebug;
  const THREE = D.THREE;
  const registry = await import('/src/assets/geometryRegistry.ts');
  const data = await import('/src/assets/geometryData.ts');
  const materials = await import('/src/assets/materialRegistry.ts');
  window.__lodAb = { group: new THREE.Group(), meshes: {} };
  D.scene.add(window.__lodAb.group);
  const out = [];
  for (const [short, spec] of Object.entries({
    glass_tower: 'asset_office_glass_tower', ribbed_tower: 'asset_office_ribbed_tower',
    band_block: 'asset_office_band_block', podium_complex: 'asset_office_podium_complex',
  })) {
    window.__lodAb.meshes[short] = {};
    for (const level of ['low', 'mid', 'high']) {
      const artifact = registry.buildAssetGeometry({ assetId: spec, preset: 'default', level, seed: 1 });
      const geometry = data.geometryDataToBuffer(artifact.geometry);
      geometry.computeBoundingBox();
      const bundle = materials.createArtifactMaterials({ id: `lodab:${short}:${level}`, role: 'plant', assetId: spec, preset: 'default', level });
      const mesh = new THREE.Mesh(geometry, bundle.materials);
      mesh.name = `lodab-${short}-${level}`;
      // 摆在探针行 A 该资产的原位（被隐藏的原网格所在位置）。
      mesh.position.set(SPOTS[short], 0, 0);
      mesh.visible = false;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      window.__lodAb.group.add(mesh);
      window.__lodAb.meshes[short][level] = mesh;
      out.push({ short, level, tris: geometry.getAttribute('position').count / 3, maxY: geometry.boundingBox.max.y });
    }
  }
  return out;
}, Object.fromEntries(Object.entries(ASSETS).map(([short, spec]) => [short, spec.x])));
console.log('built:', JSON.stringify(built));

async function frame() {
  await page.waitForTimeout(700);
  return decodePng(await page.screenshot());
}
// 冻结自检：两张相隔的空帧必须逐位相同，否则云仍在走、后面的差值不可信。
{
  const a = await frame();
  const b = await frame();
  let max = 0;
  for (let i = 0; i < a.px.length; i++) { const d = Math.abs(a.px[i] - b.px[i]); if (d > max) max = d; }
  console.log(`freeze check (两空帧最大通道差) = ${max}`);
}
const rows = [];
for (const short of names) {
  const spec = ASSETS[short];
  if (!spec) { console.log('skip unknown', short); continue; }
  await page.evaluate((id) => { for (const mesh of window.__probeDebug.meshes) mesh.visible = !mesh.name.startsWith(id + ':'); }, spec.id);
  for (const distance of distances) {
    const camY = Math.min(spec.top * 0.55, 12 + distance * 0.18);
    await page.evaluate(([x, y, z, ty]) => {
      const c = window.__probeDebug.camera;
      c.position.set(x, y, z); c.lookAt(x, ty, 0);
    }, [spec.x, camY, spec.halfDepth + distance, spec.top * 0.42]);
    const frames = {};
    for (const [tag, level] of [['none', 'none'], ['low', 'low'], ['mid', 'mid'], ['high', 'high'], ['high2', 'high']]) {
      await page.evaluate(([s, l]) => {
        for (const [name, mesh] of Object.entries(window.__lodAb.meshes[s])) mesh.visible = name === l;
      }, [short, level]);
      frames[tag] = await frame();
    }
    const base = frames.none;
    const { w, h } = base;
    const mask = new Uint8Array(w * h);
    let minX = w; let minY = h; let maxX = 0; let maxY = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * base.stride + x * base.bpp;
      if (Math.abs(px(frames.high, x, y, 0) - base.px[i]) + Math.abs(px(frames.high, x, y, 1) - base.px[i + 1]) + Math.abs(px(frames.high, x, y, 2) - base.px[i + 2]) > 24
        || Math.abs(px(frames.low, x, y, 0) - base.px[i]) + Math.abs(px(frames.low, x, y, 1) - base.px[i + 1]) + Math.abs(px(frames.low, x, y, 2) - base.px[i + 2]) > 24) {
        mask[y * w + x] = 1;
        if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
    }
    // 膨胀 2px（把楼体边缘的差异也算进去）。
    const dil = new Uint8Array(mask);
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
      if (mask[y * w + x]) { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) dil[(y + dy) * w + x + dx] = 1; }
    }
    function diff(a, b) {
      let sum = 0; let max = 0; let over16 = 0; let n = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (!dil[y * w + x]) continue;
        n++;
        const d = (Math.abs(px(a, x, y, 0) - px(b, x, y, 0)) + Math.abs(px(a, x, y, 1) - px(b, x, y, 1)) + Math.abs(px(a, x, y, 2) - px(b, x, y, 2))) / 3;
        sum += d; if (d > max) max = d; if (d > 16) over16++;
      }
      return { n, mean: +(sum / Math.max(n, 1)).toFixed(2), max: Math.round(max), over16 };
    }
    const lowVsHigh = diff(frames.low, frames.high);
    const midVsHigh = diff(frames.mid, frames.high);
    const noiseFloor = diff(frames.high2, frames.high);
    rows.push({ asset: short, distance, maskPixels: lowVsHigh.n, lowVsHigh, midVsHigh, noiseFloor });
    console.log('  noise-floor (high vs high, same geometry+material): mean=' + noiseFloor.mean + ' max=' + noiseFloor.max + ' over16=' + noiseFloor.over16 + '  => low-high minus floor = ' + (lowVsHigh.mean - noiseFloor.mean).toFixed(2) + ', mid-high minus floor = ' + (midVsHigh.mean - noiseFloor.mean).toFixed(2));
    console.log(`${short.padEnd(15)} d=${String(distance).padStart(3)}m  楼体像素=${lowVsHigh.n}  low-high: 均差=${lowVsHigh.mean} 最大=${lowVsHigh.max} >16级=${lowVsHigh.over16}  mid-high: 均差=${midVsHigh.mean} 最大=${midVsHigh.max} >16级=${midVsHigh.over16}`);
    // 并排图：low | mid | high（同一裁切框 = 掩膜包围盒外扩 12px）。
    const bx0 = Math.max(0, minX - 12); const by0 = Math.max(0, minY - 12);
    const bw = Math.min(w, maxX + 13) - bx0; const bh = Math.min(h, maxY + 13) - by0;
    const gap = 8;
    const composite = Buffer.alloc((bw * 3 + gap) * bh * 3, 245);
    ['low', 'mid', 'high'].forEach((level, index) => {
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
        const si = (by0 + y) * frames[level].stride + (bx0 + x) * frames[level].bpp;
        const di = (y * (bw * 3 + gap) + index * (bw + gap) + x) * 3;
        composite[di] = frames[level].px[si]; composite[di + 1] = frames[level].px[si + 1]; composite[di + 2] = frames[level].px[si + 2];
      }
    });
    writeFileSync(`${outDir}/${short}-d${distance}-row.png`, encodePng(bw * 3 + gap, bh, composite));
    console.log(`  bbox x ${minX}..${maxX} y ${minY}..${maxY}  -> ${outDir}/${short}-d${distance}-row.png`);
    for (const level of ['low', 'high']) {
      const rgb = Buffer.alloc(w * h * 3);
      for (let i = 0, j = 0; i < w * h; i++, j += frames[level].bpp) {
        rgb[i * 3] = frames[level].px[j]; rgb[i * 3 + 1] = frames[level].px[j + 1]; rgb[i * 3 + 2] = frames[level].px[j + 2];
      }
      writeFileSync(`${outDir}/${short}-d${distance}-${level}.png`, encodePng(w, h, rgb));
    }
  }
}
console.log(issues.length ? `console issues (${issues.length}): ${issues.slice(0, 4).join(' | ')}` : 'console clean');
await browser.close();
