// 一次性修复轮全量探针（3a 密度修复轮——用后即删）：分布 + 预算横扫 + rng 账 + 重锁数据面
import { describe, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildCamelliaGeometry } from '../../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { CAMELLIA_SHAPE_PROFILES, CAMELLIA_SLOT0_PROFILE } from '../../../../src/runtime/procedural/tree/camellia/camelliaShapeProfile';
import { buildRhododendronGeometry } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import { RHODODENDRON_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';

const ASSET_ID = 'asset_shrub_camellia';
const histo = (arr: number[], lo: number, hi: number, n: number): number[] => {
  const bins = new Array(n).fill(0);
  for (const x of arr) {
    const b = Math.min(n - 1, Math.max(0, Math.floor(((x - lo) / (hi - lo)) * n)));
    bins[b] = (bins[b] ?? 0) + 1;
  }
  return bins;
};
const pct = (arr: number[], p: number): number => {
  const a = [...arr].sort((u, w) => u - w);
  return a[Math.floor(a.length * p)]!;
};

describe('probe dist (修复后)', () => {
  it('camellia slot0 分布', () => {
    const r = buildCamelliaGeometry(mulberry32(morphSeedOf(ASSET_ID, 0)), CAMELLIA_SHAPE_PROFILES[0]!, 'high', 'default');
    const s = r.stats;
    const g = r.geometry;
    const pos = g.getAttribute('position');
    const uv = g.getAttribute('uv');
    const leafY: number[] = [];
    const leafR: number[] = [];
    const flowY: number[] = [];
    const flowR: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const vv = uv.getY(i);
      if (vv < 3.0) {
        leafY.push(pos.getY(i));
        leafR.push(Math.hypot(pos.getX(i), pos.getZ(i)));
      } else if (vv >= 3.0 && vv < 6.0) {
        flowY.push(pos.getY(i));
        flowR.push(Math.hypot(pos.getX(i), pos.getZ(i)));
      }
    }
    console.log('== camellia slot-0 default High（修复后）==');
    console.log('cards:', s.leafCards + s.flowerCards, 'leaf:', s.leafCards, 'flower:', s.flowerCards, 'candidates:', s.cardCandidates, 'chanRej:', s.channelRejects, 'gradRej:', s.gradientRejects);
    console.log('topY:', (s.crownCenterY / 0.52).toFixed(2), 'crownR:', s.crownRadius.toFixed(3));
    console.log('clusters kept:', s.clusters.length, 'culled:', s.clustersCulled, 'levelBranches:', s.levelBranches.join(','));
    console.log('leaf y p10/50/90:', pct(leafY, 0.1).toFixed(2), pct(leafY, 0.5).toFixed(2), pct(leafY, 0.9).toFixed(2));
    console.log('leaf y hist /0.2m:', histo(leafY, 0, 2.8, 14).join(','));
    console.log('leaf r p10/50/90/max:', pct(leafR, 0.1).toFixed(2), pct(leafR, 0.5).toFixed(2), pct(leafR, 0.9).toFixed(2), Math.max(...leafR).toFixed(2));
    console.log('flower y p10/50/90:', pct(flowY, 0.1).toFixed(2), pct(flowY, 0.5).toFixed(2), pct(flowY, 0.9).toFixed(2));
    console.log('flower r p10/50/90/max:', pct(flowR, 0.1).toFixed(2), pct(flowR, 0.5).toFixed(2), pct(flowR, 0.9).toFixed(2), Math.max(...flowR).toFixed(2));
    console.log('flower tilt p10/50/90:', pct(s.flowerTiltDeg, 0.1).toFixed(1), pct(s.flowerTiltDeg, 0.5).toFixed(1), pct(s.flowerTiltDeg, 0.9).toFixed(1));
    console.log('qCand:', s.qCandidates.join(','), 'qSurv:', s.qSurvived.join(','));
    console.log('L1 attach Ys:', s.l1AttachYs.map((y) => y.toFixed(2)).join(','));
    console.log('bark:', s.barkTriangles);
    g.dispose();
  });

  it('预算横扫 + 重锁数据面（8 槽 × 3 档 × 双卡）', () => {
    const totals: Record<string, [number, number, number]> = {};
    const wh: Record<string, number> = {};
    const spans: Record<string, Record<ProceduralLevel, { xz: number; y: number }>> = {};
    const info: Record<string, { clusters: number; culled: number; cand: number; surv: number; flower: number; l3: number; l4: number; tipL3: number; tipL4: number; grad: number; chan: number }> = {};
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'foliage'] as const) {
        const key = `${slot}/${preset}`;
        const row: [number, number, number] = [0, 0, 0];
        const sp: Record<ProceduralLevel, { xz: number; y: number }> = {} as never;
        for (const level of ['high', 'mid', 'low'] as const) {
          const r = buildCamelliaGeometry(mulberry32(morphSeedOf(ASSET_ID, slot)), CAMELLIA_SHAPE_PROFILES[slot]!, level, preset);
          row[level === 'high' ? 0 : level === 'mid' ? 1 : 2] = r.stats.barkTriangles + r.stats.leafTriangles + r.stats.flowerTriangles;
          if (level === 'high') {
            r.geometry.computeBoundingBox();
            const b = r.geometry.boundingBox!;
            sp.high = { xz: Math.max(b.max.x - b.min.x, b.max.z - b.min.z), y: b.max.y - b.min.y };
            const s = r.stats;
            info[key] = {
              clusters: s.clusters.length, culled: s.clustersCulled, cand: s.cardCandidates,
              surv: s.leafCards + s.flowerCards, flower: s.flowerCards,
              l3: s.clusters.filter((c) => c.level === 2).length, l4: s.clusters.filter((c) => c.level === 3).length,
              tipL3: s.clusters.filter((c) => c.level === 2 && c.tip).length, tipL4: s.clusters.filter((c) => c.level === 3 && c.tip).length,
              grad: s.gradientRejects, chan: s.channelRejects,
            };
          }
          if (level === 'mid') {
            r.geometry.computeBoundingBox();
            const b = r.geometry.boundingBox!;
            sp.mid = { xz: Math.max(b.max.x - b.min.x, b.max.z - b.min.z), y: b.max.y - b.min.y };
          }
          if (level === 'low') {
            r.geometry.computeBoundingBox();
            const b = r.geometry.boundingBox!;
            sp.low = { xz: Math.max(b.max.x - b.min.x, b.max.z - b.min.z), y: b.max.y - b.min.y };
          }
          r.geometry.dispose();
        }
        totals[key] = row;
        wh[key] = sp.high!.xz / sp.high!.y;
        spans[key] = sp;
      }
    }
    console.log('== totals（基线 JSON triSweep 重锁面）==');
    for (const k of Object.keys(totals).sort()) {
      console.log(`"${k}": [${totals[k]!.join(', ')}],`);
    }
    console.log('== w/h（High 涌现）==');
    for (const k of Object.keys(wh).sort()) {
      console.log(`${k}: ${(wh[k]!).toFixed(3)}  h=${spans[k]!.high!.y.toFixed(2)} w=${spans[k]!.high!.xz.toFixed(2)}`);
    }
    console.log('== 档间连续 maxima（Mid Δxz / Mid Δy / Low Δh / Low Δw）==');
    let m0 = 0, m1 = 0, l0 = 0, l1 = 0;
    for (const k of Object.keys(spans)) {
      const sp = spans[k]!;
      m0 = Math.max(m0, Math.abs(sp.mid.xz - sp.high!.xz), 0);
      m1 = Math.max(m1, Math.abs(sp.mid.y - sp.high!.y));
      l0 = Math.max(l0, Math.abs(sp.low.y - sp.high!.y));
      l1 = Math.max(l1, Math.abs(sp.low.xz - sp.high!.xz));
      if (sp.low.xz > sp.high!.xz + 0.001 || sp.low.y > sp.high!.y + 0.001) console.log(`!! Low 涨出 ${k}`);
    }
    console.log(`midTol 需 ≥ ${Math.max(m0, m1).toFixed(3)}；lowHTol 需 ≥ ${l0.toFixed(3)}；lowWTol 需 ≥ ${l1.toFixed(3)}`);
    console.log('== 结构账（High per slot/preset）==');
    for (const k of Object.keys(info).sort()) {
      const i = info[k]!;
      console.log(`${k}: kept ${i.clusters}（L3 ${i.l3}〔tip ${i.tipL3}〕+ L4 ${i.l4}〔tip ${i.tipL4}〕）culled ${i.culled} cand ${i.cand} surv ${i.surv} flower ${i.flower} gradRej ${i.grad} chanRej ${i.chan}`);
    }
  });

  it('rng 六组合计数（恒等 + 新锁值）', () => {
    const counts: number[] = [];
    for (const level of ['high', 'mid', 'low'] as const) {
      for (const preset of ['default', 'foliage'] as const) {
        const stream = mulberry32(morphSeedOf(ASSET_ID, 0));
        let calls = 0;
        buildCamelliaGeometry(() => { calls++; return stream(); }, CAMELLIA_SLOT0_PROFILE, level, preset).geometry.dispose();
        counts.push(calls);
      }
    }
    console.log('rng counts [high/default, high/foliage, mid/default, mid/foliage, low/default, low/foliage]:', counts.join(','), '恒等:', counts.every((c) => c === counts[0]));
  });

  it('rhododendron 对照（不动）', () => {
    const r = buildRhododendronGeometry(mulberry32(morphSeedOf('asset_shrub_rhododendron', 0)), RHODODENDRON_SHAPE_PROFILES[0]!, 'high', 'default');
    console.log('rho cards:', r.stats.leafCards + r.stats.flowerCards, 'flower:', r.stats.flowerCards, 'bark:', r.stats.barkTriangles);
    r.geometry.dispose();
  });
});
