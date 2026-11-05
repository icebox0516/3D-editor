// T027.7 族门件⑤-c 资源契约：三代表资产 × 10 循环 build+dispose 逐位 stable。
// 面一（模块层）：field_rock（散布件）/ tree_stump（皮相件）/ rockery（复合件）
//   build({seed}) → tri + 顶点/索引 FNV-1a 哈希 → geometry/material dispose，× 10 轮
//   ——哈希逐位一致（同 seed 逐位重建承证，D19 rng 契约）+ 显式 dispose（模块层无渲染
//   上传，归零等价探针 = 哈希稳定 + 面二场景层计数）。
// 面二（场景层·产品路径）：place(count=50) → stats → clear() × 10 轮——
//   renderer.info.memory.geometries/textures/programs 首轮建源后恒定（缓存拥有 +
//   Pool 只挂引用契约——representation-runtime.md §资源生命周期专项：10 轮无持续增长）。
// 环境：5275 + CDP 9341。
import { writeFileSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT = ROOT + '/docs/acceptance/t027/027.7';
const PORT = 'http://localhost:5275';
const REPS = [
  { assetId: 'asset_field_rock', module: '/src/runtime/procedural/assets/asset_field_rock.asset.ts', seed: 12345, spacing: 1.6 },
  { assetId: 'asset_tree_stump', module: '/src/runtime/procedural/assets/asset_tree_stump.asset.ts', seed: 23456, spacing: 1.2 },
  { assetId: 'asset_rockery', module: '/src/runtime/procedural/assets/asset_rockery.asset.ts', seed: 34567, spacing: 6.0 },
];
const ROUNDS = 10;

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  const progress = (m) => console.error('[perf-resource] ' + m);
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t0277rConsole = [];
    const push = (l) => (...a) => window.__t0277rConsole.push(l + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);

  // ── 面一：模块层 build+dispose ×10 逐位 stable ───────────────────────────────
  const moduleLevel = await evalJs(`(async () => {
    const fnv = (buf) => { let h = 0x811c9dc5; for (let i = 0; i < buf.length; i++) { h ^= buf[i]; h = (h * 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
    const reps = ${JSON.stringify(REPS.map((r) => ({ assetId: r.assetId, module: r.module, seed: r.seed })))};
    const out = {};
    for (const r of reps) {
      const m = await import(r.module);
      const rounds = [];
      for (let i = 0; i < ${ROUNDS}; i++) {
        const src = m.build({ seed: r.seed });
        const g = src.geometry;
        const posHash = fnv(new Uint8Array(g.attributes.position.array.buffer, g.attributes.position.array.byteOffset, g.attributes.position.array.byteLength));
        const idx = g.index ? fnv(new Uint8Array(g.index.array.buffer, g.index.array.byteOffset, g.index.byteLength)) : 'noidx';
        const tri = Math.round((g.index ? g.index.count : g.attributes.position.count) / 3);
        const matN = Array.isArray(src.material) ? src.material.length : 1;
        rounds.push({ tri, posHash, idxHash: idx, matN });
        g.dispose();
        (Array.isArray(src.material) ? src.material : [src.material]).forEach((x) => x.dispose());
      }
      out[r.assetId] = rounds;
    }
    return out;
  })()`);

  // ── 面二：场景层 place/clear ×10 计数 flat ────────────────────────────────────
  const sceneLevel = {};
  for (const r of REPS) {
    const rounds = [];
    for (let i = 0; i < ROUNDS; i++) {
      const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: r.assetId, count: 50, seedBase: 1, spacing: r.spacing, jitter: true })})`);
      await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16 })})`);
      await sleep(900);
      const up = await evalJs(`window.__tree3aPerf.stats()`);
      await evalJs(`window.__tree3aPerf.clear()`);
      await sleep(400);
      const down = await evalJs(`window.__tree3aPerf.stats()`);
      rounds.push({ up: { dc: up.drawCalls, tri: up.triangles, geometries: up.geometries, textures: up.textures, programs: up.programs, objects: up.objects },
                    down: { dc: down.drawCalls, tri: down.triangles, geometries: down.geometries, textures: down.textures, programs: down.programs } });
    }
    sceneLevel[r.assetId] = rounds;
    const flat = new Set(rounds.slice(1).map((x) => x.up.geometries));
    progress(`${r.assetId}: geometries@up rounds2-10 = ${[...flat].join(',')} (flat=${flat.size === 1})`);
  }

  const consoleRaw = await evalJs('window.__t0277rConsole');
  const result = { batch: 'perf-resource', port: PORT, rounds: ROUNDS, moduleLevel, sceneLevel, consoleRaw };
  writeFileSync(OUT + '/gate-perf-resource.result.json', JSON.stringify(result, null, 2));

  // 摘要：模块层逐位一致 + 场景层 flat
  const moduleStable = Object.fromEntries(Object.entries(moduleLevel).map(([k, rounds]) => {
    const first = JSON.stringify(rounds[0]);
    return [k, { tri: rounds[0].tri, stable: rounds.every((x) => JSON.stringify(x) === first) }];
  }));
  const sceneFlat = Object.fromEntries(Object.entries(sceneLevel).map(([k, rounds]) => {
    const g2 = [...new Set(rounds.slice(1).map((x) => x.up.geometries))];
    const gDown = [...new Set(rounds.map((x) => x.down.geometries))];
    return [k, { geometriesRounds2to10: g2, flat: g2.length === 1, downGeometries: gDown, objectsUp: rounds[0].up.objects }];
  }));
  return { moduleStable, sceneFlat,
           console: { error: consoleRaw.filter((l) => l.startsWith('error:')).length, warn: consoleRaw.filter((l) => l.startsWith('warn:')).length } };
};
