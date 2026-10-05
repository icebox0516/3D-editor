/** T014.2 Step 3a 探针（临时文件——实测后按 yedoensis/euonymus 先例可删）：面数带 /
 *  rng 快照 / 涌现尺度校准 / 双卡分项账。快照承接进 Structure/Lod 分件后本件保留
 *  为复测入口（euonymusProbe 同款组织——8 槽 × 3 档 × 双卡面数 bbox 横扫）。 */
import { describe, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import type { ProceduralLevel } from '../../../../src/domain/assets';
import { buildPittosporumGeometry } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumGeometry';
import { PITTOPORUM_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';
import type { PittosporumCardPresetId } from '../../../../src/runtime/procedural/tree/pittosporum/pittosporumShapeProfile';

const ASSET_ID = 'asset_shrub_pittosporum';

function buildSlot(slot: number, level: ProceduralLevel = 'high', preset: PittosporumCardPresetId = 'default') {
  return buildPittosporumGeometry(
    mulberry32(morphSeedOf(ASSET_ID, slot)),
    PITTOPORUM_SHAPE_PROFILES[Math.min(slot, PITTOPORUM_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  );
}

function rngCount(slot: number, level: ProceduralLevel, preset: PittosporumCardPresetId): number {
  const stream = mulberry32(morphSeedOf(ASSET_ID, slot));
  let calls = 0;
  buildPittosporumGeometry(
    () => {
      calls++;
      return stream();
    },
    PITTOPORUM_SHAPE_PROFILES[Math.min(slot, PITTOPORUM_SHAPE_PROFILES.length - 1)]!,
    level,
    preset,
  ).geometry.dispose();
  return calls;
}

describe('probe', () => {
  it('slot-0 快照', () => {
    for (const preset of ['default', 'blossom'] as const) {
      for (const level of ['high', 'mid', 'low'] as ProceduralLevel[]) {
        const r = buildSlot(0, level, preset);
        r.geometry.computeBoundingBox();
        const bb = r.geometry.boundingBox!;
        const total = r.stats.barkTriangles + r.stats.leafTriangles + r.stats.flowerTriangles;
        console.log(
          `[slot-0 ${level}/${preset}] total=${total} bark=${r.stats.barkTriangles} leaf=${r.stats.leafCards} flower=${r.stats.flowerCards} compDrop=${r.stats.companionDropped} ` +
          `rng=${rngCount(0, level, preset)} h=${(bb.max.y - bb.min.y).toFixed(3)} w=${Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z).toFixed(3)} ` +
          `wh=${(Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) / (bb.max.y - bb.min.y)).toFixed(3)} minY=${bb.min.y.toFixed(4)} ` +
          `clusters=${r.stats.clusters.length} culled=${r.stats.clustersCulled} candidates=${r.stats.cardCandidates} ` +
          `chanRej=${r.stats.channelRejects} gradRej=${r.stats.gradientRejects} ` +
          `tipClusters=${r.stats.clusters.filter((c) => c.tip).length} minRhat=${Math.min(...r.stats.cardRhat).toFixed(3)} meanRhat=${(r.stats.cardRhat.reduce((s, v) => s + v, 0) / Math.max(1, r.stats.cardRhat.length)).toFixed(3)}`,
        );
        r.geometry.dispose();
      }
    }
    const s0 = buildSlot(0);
    const l3 = s0.stats.clusters.filter((c) => c.level === 2).length;
    const l4 = s0.stats.clusters.filter((c) => c.level === 3).length;
    const qRet = s0.stats.qCandidates.map((c, i) => (c > 0 ? +(s0.stats.qSurvived[i]! / c).toFixed(3) : 0));
    console.log(
      `[slot-0 misc] clusters L3=${l3} L4=${l4} (kept ${s0.stats.clusters.length} / sites 288 = ${(100 * s0.stats.clusters.length / 288).toFixed(1)}%) ` +
      `surv=${s0.stats.leafCards} = ${(100 * s0.stats.leafCards / 4608).toFixed(1)}% sites / ${(100 * s0.stats.leafCards / s0.stats.cardCandidates).toFixed(1)}% cand`,
    );
    console.log(`[q buckets default] cand=${JSON.stringify(s0.stats.qCandidates)} surv=${JSON.stringify(s0.stats.qSurvived)} ret=${JSON.stringify(qRet)}`);
    s0.geometry.dispose();
  }, 300000);

  it('8 槽 × 3 档 × 双卡面数与 bbox 带', () => {
    for (let slot = 0; slot < 8; slot++) {
      for (const preset of ['default', 'blossom'] as const) {
        const line: string[] = [];
        for (const level of ['high', 'mid', 'low'] as ProceduralLevel[]) {
          const r = buildSlot(slot, level, preset);
          r.geometry.computeBoundingBox();
          const bb = r.geometry.boundingBox!;
          const total = r.stats.barkTriangles + r.stats.leafTriangles + r.stats.flowerTriangles;
          const h = bb.max.y - bb.min.y;
          const w = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
          line.push(`${level}: ${total}t ${h.toFixed(2)}h ${w.toFixed(2)}w ${(w / h).toFixed(2)}wh leaf=${r.stats.leafCards} flower=${r.stats.flowerCards}`);
          r.geometry.dispose();
        }
        console.log(`[slot-${slot} ${preset}] ${line.join(' | ')}`);
      }
    }
  }, 600000);
});
