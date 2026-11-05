/**
 * tests/runtime/procedural/assets/asset_rockery.test.ts —— 假山叠石资产测试
 * （T027.6 自然小物第六例：natural-prop family 第六消费者零扩 + 组景构筑轴
 * ——多石复合结构语言域内首例 + minY/maxY 语义第六例「整体拉底」+ 峰型构图
 * 护栏 + 与特置单石域界的多石性断言面）。
 *
 * 覆盖（D40 五者准入 = 新资产新语义；组织沿 asset_garden_rock / asset_stepping_
 * stone 先例、内容按本资产语义）：
 * - 槽路由两级确定性（D19）：canonical 槽种子（morphSeedOf）两次 build 逐位全等；
 *   异槽形态互异；无参 = slot-0 锚点；非槽种子回落 slot-0 谱位确定性保持；
 * - 多石复合结构语言（核心新语义——Spec 摘要 #2）：分层 3–4 层（主峰路径层数）；
 *   错缝不贯通三操作化断言（双块-双块缝错位 ≥0.20·minSpan / 双块-单块骑缝覆盖
 *   ≤0.35·上块 span / 单块-单块 ∈[0.04,0.25]·上块 span）；缝宽带（姐妹缝 =
 *   H 分数 [0.004,0.017]——1–6cm @ H≈3.5m 比例化）；靠压不靠拓（每块存在下层
 *   支撑 + 真实嵌入）；悬挑受限（层心距 ≤0.35·下层宽）；course 横直斜（L0 恒横
 *   + 同层同向 + 相邻层互异）；块度级配（拉底块 span > 一切峰栈块）+ L0 环缝-
 *   峰锚角距 ≥0.30·step；块数带 = 槽结构锁（5–11「宜整不宜碎」）；
 * - **落位后实现网格咬合（GAP-1 断言层缺口补——D40 新风险准入：计划面断言
 *   〔rng 带推导〕不覆盖实现落位〔噪声 + 姿态 + 落位合成后的真实间隙〕，Step 4
 *   视觉七轮「顶石悬浮」暴露盲区——旧对顶落位净间隙 +0.128~+0.734m 而计划断言
 *   全绿）**：merge 顶点切片（块序结构常数 6(s+1)²/块）实现 AABB 对——每 tier>0
 *   块与更低块垂向重叠 ≥0.02（netGap ≤ −0.02 容差式，全块覆盖非仅主峰收顶）+
 *   主峰收顶实现嵌入 ≥0.5·计划嵌入带（修复回归锁：实现支撑面就座 + y 微缩放保
 *   maxY=H，Step 4 上收 2026-11-05）；
 * - minY/maxY 语义第六例「整体拉底」（Spec §4）：minY = −burial 构造锚（连续
 *   埋置基底——六例唯一多石共享连续基底）；埋深比 ∈[0.052,0.088]（0.2–0.3m 带
 *   比例化）；拉底露出比 ∈[0.38,0.52]（「大部分在地面以下小部分露出」）；maxY
 *   = 主峰收顶 = H 构造锚；全高 = H + burial（heightRange 全高口径）；
 * - 峰型护栏（Spec 摘要 #3）：主峰显著度（主/次 ≥1.47 ≥1.25 线——次/配高比带
 *   结构保证 + 峰高严格排序 主>次>配）；主峰忌居中（心距 ≥0.28·R 带内采样）；
 * - 域界（族门预埋——vs garden_rock 特置单体块）：多石性断言（块数 ≥5 + 峰数
 *   按峰型 + 峰顶互异）；单值材质形态（全块 merge 零 groups——1 draw call）；
 * - 形态护栏钳制：deriveRockeryMorph 参数域采样 100 seed/槽（主峰高/幅度/波数
 *   恒 4）全钳带内；体量六带互不相交（槽谱护栏主轴）；石种护栏 = 全槽统一棱皱
 *   幅度带（单谱位黄石——不跨石种端点）；
 * - 面数账与 uv 帧冻结契约：槽 tri = 结构锁实数（12s² 求和）+ ≤3500 线；uv 满
 *   [0,1]² + v = 全局高度公式逐顶点命中 + u 缝场满幅（块缘 1 / 面心 0 两端存在）；
 * - 色卡三卡·石变埋深不变（D44 设施同则移植）：跨卡 geometry 逐位同构；未知卡
 *   防御归默认卡；swatch 与底色同源；材质键接线（**Step 2 终态：rockery-grain/
 *   rockery-moss——rock-grain 直复用否决〔缝场帧读向失真〕+ 苔覆第五数据点新键，
 *   换键为机械替换、本断言随键同步**）+
 *   flatShading 恒 true（黄石棱面）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册计数
 * 接线归 Step 3 主代理机械面）；sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  build,
  deriveRockeryMorph,
  meta,
  ROCKERY_SLOTS,
} from '../../../../src/runtime/procedural/assets/asset_rockery.asset';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import type { RockeryBlockPlan } from '../../../../src/runtime/procedural/assets/asset_rockery.asset';

const built: InstanceSource[] = [];

/** 跟踪式构建：产物登记进 built，afterEach 统一 dispose 兜底 */
function buildTracked(params?: { seed?: number; preset?: string }): InstanceSource {
  const source = build(params);
  built.push(source);
  return source;
}

function dispose(source: InstanceSource): void {
  source.geometry.dispose();
  for (const material of Array.isArray(source.material) ? source.material : [source.material]) material.dispose();
}

afterEach(() => {
  for (const source of built.splice(0)) dispose(source);
});

/** canonical 槽种子（D19 两级确定性：生产路径 = SourceCache 传入值） */
function canonicalSeed(slot: number): number {
  return morphSeedOf(meta.id, slot);
}

function materialOf(source: InstanceSource): THREE.MeshStandardMaterial {
  expect(Array.isArray(source.material), '单材质单值形态（非数组）').toBe(false);
  return source.material as THREE.MeshStandardMaterial;
}

function trianglesOf(source: InstanceSource): number {
  return source.geometry.getIndex()!.count / 3;
}

/** 槽结构锁（块计划结构常数——L0 环 + 峰栈层计划求和） */
const EXPECTED_BLOCKS = [8, 10, 11, 5, 6, 6] as const;
/** 槽结构锁（tri = Σ 12s²——段位三档 × 层计划） */
const EXPECTED_TRIS = [2796, 3072, 2976, 1656, 1368, 1368] as const;

interface AABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

function aabbOf(b: RockeryBlockPlan): AABB {
  const c = Math.abs(Math.cos(b.yaw));
  const s = Math.abs(Math.sin(b.yaw));
  const hx = (c * b.w) / 2 + (s * b.d) / 2;
  const hz = (s * b.w) / 2 + (c * b.d) / 2;
  return { minX: b.cx - hx, maxX: b.cx + hx, minZ: b.cz - hz, maxZ: b.cz + hz };
}

function overlapXZ(a: AABB, b: AABB): number {
  return Math.max(0, Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX))
    * Math.max(0, Math.min(a.maxZ, b.maxZ) - Math.max(a.minZ, b.minZ));
}

/** 峰栈层分组（peak → tier 升序 → 块列表） */
function tiersOf(blocks: RockeryBlockPlan[], peak: number): RockeryBlockPlan[][] {
  const tiers = [...new Set(blocks.filter((b) => b.peak === peak).map((b) => b.tier))].sort((a, b) => a - b);
  return tiers.map((t) => blocks.filter((b) => b.peak === peak && b.tier === t));
}

/** 层心（多块层 = 块心均值——姐妹缝中点的计划近似） */
function layerCenter(layer: RockeryBlockPlan[]): { x: number; z: number } {
  return {
    x: layer.reduce((s, b) => s + b.cx, 0) / layer.length,
    z: layer.reduce((s, b) => s + b.cz, 0) / layer.length,
  };
}

/** 结构采样种子族（canonical + 伪随机跨seed——确定性断言跨形变稳健） */
function sampleSeeds(slot: number, count: number): number[] {
  const seeds: number[] = [canonicalSeed(slot)];
  for (let s = 1; s < count; s++) seeds.push(s * 2654435761 + slot * 7919 + 12345);
  return seeds;
}

describe('meta 契约（nature 大类 + natural-prop family 第六消费者零扩）', () => {
  it('id / category / taxonomy / shapeFamily size 6 / variants（零 yaw 契约）/ 单档缺省 + triangleCount 不声明（任务书 meta 最小化位）', () => {
    expect(meta.id).toBe('asset_rockery');
    expect(meta.category).toBe('nature');
    expect(meta.taxonomy).toEqual({ category: 'nature', family: 'natural-prop' }); // 第六消费者——零 enum 变更（值已在）
    expect(meta.shapeFamily).toEqual({ size: 6 });
    expect(meta.variants).toEqual({ scaleJitter: 0.05, rotationJitter: 0 }); // 零 yaw——uv 帧局部方位恒定（模块头 uv 帧 d 款）；hueJitter 不用——石色域由色卡表达
    expect(meta.levels).toBeUndefined(); // 单档缺省（不声明 levels/representations）
    expect(meta.representations).toBeUndefined();
    expect(meta.triangleCount).toBeUndefined(); // 任务书 meta 最小化位 8：不声明（面数账记模块头）
    expect(meta.presetSplitsGeometry).toBeUndefined(); // 色不进几何
  });

  it('presets 三卡（default 土黄/weathered 灰褐/moss 苔面——黄石色带 D44 证据）+ proceduralProfile 跨槽实测带', () => {
    expect(meta.presets.map((p) => p.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'weathered', 'moss']);
    expect(meta.proceduralProfile!.heightRange).toEqual({ min: 1.305, max: 3.956 }); // 全高（max−min 含埋深段——027.1 口径统一）canonical 实测（模块头面数账）
    expect(meta.proceduralProfile!.widthRange).toEqual({ min: 1.768, max: 4.045 });
  });
});

describe('槽路由确定性（D19 两级：seed 选槽架构自动 + morphSeed 形变）', () => {
  it('canonical 槽种子两次 build：position / uv / normal / index 逐位全等（6 槽全量）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const a = buildTracked({ seed: canonicalSeed(slot) });
      const b = buildTracked({ seed: canonicalSeed(slot) });
      expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
      expect(a.geometry.getAttribute('uv').array).toEqual(b.geometry.getAttribute('uv').array);
      expect(a.geometry.getAttribute('normal').array).toEqual(b.geometry.getAttribute('normal').array);
      expect(a.geometry.getIndex()!.array).toEqual(b.geometry.getIndex()!.array);
    }
  });

  it('异槽形态互异：6 槽 canonical position 数组两两不同', () => {
    const sources = ROCKERY_SLOTS.map((_, slot) => buildTracked({ seed: canonicalSeed(slot) }));
    for (let i = 0; i < sources.length; i++) {
      for (let j = i + 1; j < sources.length; j++) {
        expect(sources[i]!.geometry.getAttribute('position').array).not.toEqual(
          sources[j]!.geometry.getAttribute('position').array,
        );
      }
    }
  });

  it('种子回落双路径：无参 = slot-0 锚点逐位同石；非槽种子回落 slot-0 谱位消费该种子（确定性保持——garden_rock 先例同构）', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: canonicalSeed(0) });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    const c = buildTracked({ seed: 987654321 });
    const d = buildTracked({ seed: 987654321 });
    expect(c.geometry.getAttribute('position').array).toEqual(d.geometry.getAttribute('position').array);
    expect(c.geometry.getAttribute('position').array).not.toEqual(b.geometry.getAttribute('position').array);
  });

  it('每次调用构造新资源（geometry / material 引用不同——缓存契约）', () => {
    const a = buildTracked({ seed: canonicalSeed(2) });
    const b = buildTracked({ seed: canonicalSeed(2) });
    expect(b.geometry).not.toBe(a.geometry);
    expect(b.material).not.toBe(a.material);
  });
});

describe('多石复合结构语言（核心新语义——Spec 摘要 #2：真几何分块叠合）', () => {
  it('分层叠压 3–4 层：主峰路径层数（L0 + 峰栈层计划）槽内结构常数且 ∈ [3,4]', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const spec = ROCKERY_SLOTS[slot]!;
      const layers = 1 + spec.mainLayers.length;
      expect(layers, `槽 ${slot} 主峰路径层数（[8][9][P1] 3–4 层）`).toBeGreaterThanOrEqual(3);
      expect(layers).toBeLessThanOrEqual(4);
      const m = deriveRockeryMorph(slot, canonicalSeed(slot));
      expect(m.blocks.filter((b) => b.peak === 0).length).toBe(spec.mainLayers.reduce((s, n) => s + n, 0));
      expect(m.blocks.filter((b) => b.tier === 0).length).toBe(spec.baseRing);
    }
  });

  it('块数带 = 槽结构锁（5–11「宜整不宜碎」——块数不随 seed 漂移）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 30)) {
        expect(deriveRockeryMorph(slot, seed).blocks.length).toBe(EXPECTED_BLOCKS[slot]);
      }
    }
  });

  it('错缝不贯通（操作化三断言——采样 40 seed/槽全通过）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 40)) {
        const m = deriveRockeryMorph(slot, seed);
        for (let pk = 0; pk < m.peaks.length; pk++) {
          const tiers = tiersOf(m.blocks, pk);
          for (let t = 1; t < tiers.length; t++) {
            const lower = tiers[t - 1]!;
            const upper = tiers[t]!;
            const lc = layerCenter(lower);
            const uc = layerCenter(upper);
            const dist = Math.hypot(uc.x - lc.x, uc.z - lc.z);
            const upperSpan = Math.max(...upper.map((b) => b.span));
            const minSpan = Math.min(...lower.map((b) => b.span), ...upper.map((b) => b.span));
            const layerWLower = lower.reduce((s, b) => s + b.span, 0) + lower[0]!.gap;
            if (lower.length > 1 && upper.length > 1) {
              // 双块-双块：姐妹缝错位（竖缝不贯通主断言）
              expect(dist / minSpan, `槽 ${slot} 峰${pk} 层${t} 姐妹缝错位`).toBeGreaterThanOrEqual(0.2);
            }
            if (lower.length > 1 && upper.length === 1) {
              // 双块-单块：上块骑缝覆盖（下层姐妹缝恒落上块足印内）
              expect(dist / upperSpan, `槽 ${slot} 峰${pk} 层${t} 骑缝覆盖带`).toBeLessThanOrEqual(0.35);
              const ub = upper[0]!;
              expect(dist).toBeLessThanOrEqual(ub.w / 2 + 1e-9);
            }
            if (lower.length === 1 && upper.length === 1) {
              // 单块-单块（收顶骑缝带）
              expect(dist / upperSpan, `槽 ${slot} 峰${pk} 层${t} 收顶骑缝带下界`).toBeGreaterThanOrEqual(0.04);
              expect(dist / upperSpan, `槽 ${slot} 峰${pk} 层${t} 收顶骑缝带上界`).toBeLessThanOrEqual(0.25);
            }
            // 悬挑受限（层心距 ≤ 0.35·下层宽——前悬后压保守带）
            expect(dist / layerWLower, `槽 ${slot} 峰${pk} 层${t} 悬挑受限`).toBeLessThanOrEqual(0.35);
          }
        }
      }
    }
  });

  it('缝宽带：同层姐妹缝 = H 分数 [0.004, 0.017]（1–6cm @ H≈3.5m 比例化）且逐层宽窄不一（采样 100 seed）', () => {
    let sawMulti = false;
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 100)) {
        const m = deriveRockeryMorph(slot, seed);
        for (const b of m.blocks) {
          if (b.gap > 0) {
            sawMulti = true;
            expect(b.gap / m.height, `槽 ${slot} 缝宽 H 分数带`).toBeGreaterThanOrEqual(0.004 - 1e-9);
            expect(b.gap / m.height).toBeLessThanOrEqual(0.017 + 1e-9);
          }
        }
      }
    }
    expect(sawMulti, '谱内存在双块层（竖缝载体）').toBe(true);
  });

  it('靠压不靠拓：每峰栈块存在下层支撑（AABB 交叠 + 垂直嵌入 ≥0.08·块高）——非浮空拼接', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 40)) {
        const m = deriveRockeryMorph(slot, seed);
        const aabbs = m.blocks.map(aabbOf);
        for (const b of m.blocks) {
          if (b.tier === 0) continue;
          const supported = m.blocks.some((lb, li) => {
            if (lb.tier >= b.tier) return false;
            const embed = Math.min(lb.top, b.bottom + 0.3 * (b.top - b.bottom)) - Math.max(lb.bottom, b.bottom);
            return embed > 0.08 * (b.top - b.bottom) * 0.999 && overlapXZ(aabbs[li]!, aabbs[m.blocks.indexOf(b)]!) > 0.001;
          });
          expect(supported, `槽 ${slot} 块(tier${b.tier},peak${b.peak}) 存在叠压支撑`).toBe(true);
        }
      }
    }
  });

  it('落位后实现网格咬合（GAP-1 断言层缺口补——D40 新风险：计划面断言不覆盖实现落位）：每 tier>0 块与更低块实现 AABB 垂向重叠 ≥0.02（netGap ≤ −0.02 全块覆盖）+ 主峰收顶实现嵌入 ≥0.5·计划嵌入带（修复回归锁）', () => {
    // 种子路由对齐：build 对非槽种子回落 slot-0 谱位（seedToSlot 语义——首版误用
    // sampleSeeds 伪随机族直配 deriveRockeryMorph(slot≠0) 错位 NaN 教训）——跨 seed
    // 变体仅在 slot-0 存在（回落语义），槽 1–5 为 canonical 种子几何级取证
    const cases: Array<{ slot: number; seed: number }> = ROCKERY_SLOTS.map((_, slot) => ({
      slot,
      seed: canonicalSeed(slot),
    }));
    for (const seed of sampleSeeds(0, 20).slice(1)) cases.push({ slot: 0, seed });
    for (const { slot, seed } of cases) {
      const spec = ROCKERY_SLOTS[slot]!;
      {
        const m = deriveRockeryMorph(slot, seed);
        const source = buildTracked({ seed });
        const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
        // 顶点切片：BoxGeometry(s,s,s) = 6(s+1)² 顶点/块——merge 顶点序 = morph 块序连续
        const segOf = (tier: number) => (tier === 0 ? spec.seg[0]! : tier === 1 ? spec.seg[1]! : spec.seg[2]!);
        const boxes = m.blocks.map((b, i) => {
          const n = 6 * (segOf(b.tier) + 1) ** 2;
          const lo = m.blocks.slice(0, i).reduce((s, bb) => s + 6 * (segOf(bb.tier) + 1) ** 2, 0);
          let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
          for (let v = lo; v < lo + n; v++) {
            minX = Math.min(minX, pos.getX(v)); maxX = Math.max(maxX, pos.getX(v));
            minY = Math.min(minY, pos.getY(v)); maxY = Math.max(maxY, pos.getY(v));
            minZ = Math.min(minZ, pos.getZ(v)); maxZ = Math.max(maxZ, pos.getZ(v));
          }
          return { b, minX, maxX, minY, maxY, minZ, maxZ };
        });
        for (let i = 0; i < boxes.length; i++) {
          const bi = boxes[i]!;
          if (bi.b.tier === 0) continue;
          let best = -Infinity;
          for (let j = 0; j < boxes.length; j++) {
            if (j === i) continue;
            const bj = boxes[j]!;
            if (bj.b.tier >= bi.b.tier) continue;
            const ovX = Math.min(bi.maxX, bj.maxX) - Math.max(bi.minX, bj.minX);
            const ovZ = Math.min(bi.maxZ, bj.maxZ) - Math.max(bi.minZ, bj.minZ);
            if (ovX <= 0.001 || ovZ <= 0.001) continue;
            best = Math.max(best, Math.min(bi.maxY, bj.maxY) - Math.max(bi.minY, bj.minY));
          }
          expect(best, `槽 ${slot} 块${i}(tier${bi.b.tier},peak${bi.b.peak}) 实现垂向咬合 ≥0.02（无浮空）`).toBeGreaterThanOrEqual(0.02);
        }
        // 主峰收顶回归锁：对计划支撑层的实现嵌入 ≥ 0.5·计划嵌入带（就座保嵌入——GAP-1 修复面）
        const mainCapTier = spec.mainLayers.length;
        const cap = boxes.find((x) => x.b.peak === 0 && x.b.tier === mainCapTier)!;
        const supports = boxes.filter((x) => x.b.peak === 0 && x.b.tier === mainCapTier - 1
          && Math.min(cap.maxX, x.maxX) - Math.max(cap.minX, x.minX) > 0.001
          && Math.min(cap.maxZ, x.maxZ) - Math.max(cap.minZ, x.minZ) > 0.001);
        expect(supports.length, `槽 ${slot} 主峰收顶存在足印支撑层`).toBeGreaterThan(0);
        const supportTop = Math.max(...supports.map((x) => x.maxY));
        const netGap = cap.minY - supportTop;
        const embedPlanned = supports[0]!.b.top - cap.b.bottom;
        expect(embedPlanned, '计划嵌入带为正').toBeGreaterThan(0);
        expect(netGap, `槽 ${slot} 主峰收顶净间隙 ≤ −0.5·计划嵌入带（就座非浮空）`).toBeLessThanOrEqual(-0.5 * embedPlanned);
      }
    }
  });

  it('course 横直斜：拉底恒横 + 同层同向（纹理统一）+ 相邻层互异（横直斜交错堆叠 [5]）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 40)) {
        const m = deriveRockeryMorph(slot, seed);
        expect(m.blocks.filter((b) => b.tier === 0).every((b) => b.course === 0), '拉底恒横（黄石横叠）').toBe(true);
        for (let pk = 0; pk < m.peaks.length; pk++) {
          const tiers = tiersOf(m.blocks, pk);
          for (const layer of tiers) {
            expect(new Set(layer.map((b) => b.course)).size, '同层同向（选石三规律·纹理统一）').toBe(1);
          }
          for (let t = 1; t < tiers.length; t++) {
            expect(tiers[t]![0]!.course, `相邻层 course 互异（交错）`).not.toBe(tiers[t - 1]![0]!.course);
          }
        }
      }
    }
  });

  it('块度级配：拉底块 span 严格大于一切峰栈块（「顽劣大石拉底」底石最大）+ L0 环缝-峰锚角距 ≥ 0.30·step', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 40)) {
        const m = deriveRockeryMorph(slot, seed);
        const maxL0 = Math.max(...m.blocks.filter((b) => b.tier === 0).map((b) => b.span));
        const maxStack = Math.max(...m.blocks.filter((b) => b.tier > 0).map((b) => b.span));
        expect(maxL0, `槽 ${slot} 拉底块最大`).toBeGreaterThan(maxStack);
        const step = (Math.PI * 2) / m.ring.n;
        for (const pk of m.peaks) {
          for (let k = 0; k < m.ring.n; k++) {
            const seam = m.ring.azimuth0 + (k + 0.5) * step;
            let d = Math.abs(pk.azimuth - seam) % (Math.PI * 2);
            if (d > Math.PI) d = Math.PI * 2 - d;
            expect(d / step, `槽 ${slot} 峰锚距环缝（峰栈压拉底块不压缝）`).toBeGreaterThanOrEqual(0.3);
          }
        }
      }
    }
  });
});

describe('minY/maxY 语义第六例「整体拉底」（Spec §4——连续埋置基底 + 主峰收顶）', () => {
  it('minY = −burial 构造锚 + 拉底环全块共享底平面（六例唯一「多石共享连续基底」）+ maxY = 主峰收顶 = H', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const m = deriveRockeryMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const bb = source.geometry.boundingBox!;
      expect(bb.max.y, `槽 ${slot} maxY = H（主峰收顶构造锚）`).toBeCloseTo(m.height, 5);
      expect(bb.min.y, `槽 ${slot} minY = −burial（连续拉底基底底）`).toBeCloseTo(-m.burial, 5);
      expect(bb.max.y - bb.min.y, `槽 ${slot} 全高 = H + burial（heightRange 全高口径）`).toBeCloseTo(m.height + m.burial, 5);
      // 拉底环计划底面全块同平面（连续基底——非各自独立接触点）
      for (const b of m.blocks.filter((blk) => blk.tier === 0)) {
        expect(b.bottom).toBeCloseTo(-m.burial, 9);
      }
    }
  });

  it('埋深带比例化（0.2–0.3m @ 现实带比例化）+ 拉底露出比 [0.38,0.52]（「大部分在地面以下小部分露出」）——采样 100 seed', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 100)) {
        const m = deriveRockeryMorph(slot, seed);
        expect(m.burial / m.height, `槽 ${slot} 埋深比带`).toBeGreaterThanOrEqual(0.052 - 1e-4);
        expect(m.burial / m.height).toBeLessThanOrEqual(0.088 + 1e-4);
        expect(m.baseFracAbove, `槽 ${slot} 拉底露出比（小部分露出）`).toBeGreaterThanOrEqual(0.38 - 1e-4);
        expect(m.baseFracAbove).toBeLessThanOrEqual(0.52 + 1e-4);
        expect(m.baseTop, '拉底顶 = 露出段（baseStoneH − burial）').toBeCloseTo(m.baseStoneH - m.burial, 9);
      }
    }
  });

  it('L1 埋入钳：峰栈首层底不入连续基底底平面之下（> −burial）且嵌入拉底层（< baseTop）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 40)) {
        const m = deriveRockeryMorph(slot, seed);
        for (const b of m.blocks.filter((blk) => blk.tier === 1)) {
          expect(b.bottom, `槽 ${slot} L1 底不入基底底平面`).toBeGreaterThan(-m.burial - 1e-9);
          expect(b.bottom, `槽 ${slot} L1 嵌入拉底层（叠压）`).toBeLessThan(m.baseTop + 1e-9);
        }
      }
    }
  });
});

describe('峰型护栏（宾主构图 [2]——主峰显著 + 忌居中）', () => {
  it('主峰显著度：主/次 ≥ 1.47 ≥ 1.25 显著线 + 峰高严格排序 主 > 次 > 配（高度体积姿态均不及主峰）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 40)) {
        const m = deriveRockeryMorph(slot, seed);
        const main = m.peaks.find((p) => p.role === 'main')!;
        expect(main.heightFactor).toBe(1);
        const second = m.peaks.find((p) => p.role === 'second');
        const third = m.peaks.find((p) => p.role === 'third');
        if (second) {
          expect(1 / second.heightFactor, `槽 ${slot} 主/次显著度 ≥ 1.25`).toBeGreaterThanOrEqual(1.25);
          expect(second.heightFactor).toBeLessThanOrEqual(0.72);
        }
        if (second && third) expect(second.heightFactor, '次峰高于配峰').toBeGreaterThan(third.heightFactor);
        if (third) expect(third.heightFactor).toBeLessThanOrEqual(0.45);
      }
    }
  });

  it('主峰忌居中（「最忌居中更宜散漫」[园冶 2]）：主峰心距 ∈ [0.30,0.48]·R——采样全离心中带', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const seed of sampleSeeds(slot, 40)) {
        const m = deriveRockeryMorph(slot, seed);
        const main = m.peaks[0]!;
        expect(main.radial / m.radius, `槽 ${slot} 主峰心距带`).toBeGreaterThanOrEqual(0.28);
        expect(main.radial / m.radius).toBeLessThanOrEqual(0.5);
      }
    }
  });

  it('峰型读向结构：solo 1 峰 / trio·range 3 峰（主+次+配三骨架）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const spec = ROCKERY_SLOTS[slot]!;
      const m = deriveRockeryMorph(slot, canonicalSeed(slot));
      const expected = spec.peakType === 'solo' ? 1 : 3;
      expect(m.peaks.length, `槽 ${slot}（${spec.peakType}）峰数`).toBe(expected);
    }
  });
});

describe('域界（族门预埋——多石性断言 vs garden_rock 特置单体块）', () => {
  it('多石性：全槽块数 ≥ 5（复合体非单体块）+ 单值材质形态（全块 merge 零 groups——构筑物一体化）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const m = deriveRockeryMorph(slot, canonicalSeed(slot));
      expect(m.blocks.length, `槽 ${slot} 多石复合（vs 单体块）`).toBeGreaterThanOrEqual(5);
      const source = buildTracked({ seed: canonicalSeed(slot) });
      expect(Array.isArray(source.material)).toBe(false);
      expect(source.geometry.groups, `槽 ${slot} 零分组`).toHaveLength(0);
    }
  });

  it('体量域界：主带槽（0–3）maxY > 1.8（「大而集中」vs 置石个体美）/ 小品槽（4–5）≤ 1.8——与 027.x 谱系尺度可比', () => {
    for (const slot of [0, 1, 2, 3]) {
      const m = deriveRockeryMorph(slot, canonicalSeed(slot));
      expect(m.height, `槽 ${slot} 主消费带（庭院 2–5m 主段）`).toBeGreaterThan(1.8);
    }
    for (const slot of [4, 5]) {
      const m = deriveRockeryMorph(slot, canonicalSeed(slot));
      expect(m.height, `槽 ${slot} 小品端 ≤2m`).toBeLessThan(2);
    }
  });
});

describe('形态护栏钳制（石种带 + 体量六带互不相交——参数域钳制非事后过滤）', () => {
  it('deriveRockeryMorph 参数域采样 100 seed/槽：主峰高/山脚比/幅度/波数（恒 4）全钳槽规格带内', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const spec = ROCKERY_SLOTS[slot]!;
      for (const seed of sampleSeeds(slot, 100)) {
        const m = deriveRockeryMorph(slot, seed);
        expect(m.height).toBeGreaterThanOrEqual(spec.height[0] - 1e-9);
        expect(m.height).toBeLessThanOrEqual(spec.height[1] + 1e-9);
        expect(m.radius / m.height).toBeGreaterThanOrEqual(spec.footRatio[0] - 1e-9);
        expect(m.radius / m.height).toBeLessThanOrEqual(spec.footRatio[1] + 1e-9);
        for (const b of m.blocks) {
          expect(b.amp, '石种护栏：棱皱幅度带（单谱位黄石）').toBeGreaterThanOrEqual(0.09 - 1e-9);
          expect(b.amp).toBeLessThanOrEqual(0.15 + 1e-9);
          expect(b.waves).toHaveLength(4); // 结构计数恒定（rng 消费次数恒等）
          for (const w of b.waves) {
            expect(w.freq).toBeGreaterThanOrEqual(2.6 - 1e-9);
            expect(w.freq).toBeLessThanOrEqual(4.4 + 1e-9);
          }
        }
      }
    }
  });

  it('体量六带互不相交（槽谱护栏主轴——seed 形变不跨体量档端点）', () => {
    for (let i = 0; i < ROCKERY_SLOTS.length; i++) {
      for (let j = i + 1; j < ROCKERY_SLOTS.length; j++) {
        const a = ROCKERY_SLOTS[i]!.height;
        const b = ROCKERY_SLOTS[j]!.height;
        expect(
          a[1] <= b[0] || b[1] <= a[0],
          `槽 ${i} 与槽 ${j} 体量带互不相交`,
        ).toBe(true);
      }
    }
  });
});

describe('面数账与 uv 帧冻结契约（Step 2 苔覆键依赖）', () => {
  it('槽 tri = 结构锁实数（12s² × 层计划求和）+ 全槽 ≤3500 线（多石复合 ≈3× 散布件档）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const tris = trianglesOf(buildTracked({ seed: canonicalSeed(slot) }));
      expect(tris, `槽 ${slot} 面数结构锁`).toBe(EXPECTED_TRIS[slot]);
      expect(tris).toBeLessThanOrEqual(3500);
    }
  });

  it('uv 满 [0,1]² + v = 全局高度公式逐顶点命中（0 = minY 连续基底底 / 1 = 主峰收顶）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const m = deriveRockeryMorph(slot, canonicalSeed(slot));
      const geometry = buildTracked({ seed: canonicalSeed(slot) }).geometry;
      const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
      const pos = geometry.getAttribute('position') as THREE.BufferAttribute;
      const totalH = m.height + m.burial;
      let uMin = 1, uMax = 0, vMin = 1, vMax = 0;
      for (let i = 0; i < uv.count; i++) {
        const u = uv.getX(i);
        const v = uv.getY(i);
        uMin = Math.min(uMin, u); uMax = Math.max(uMax, u);
        vMin = Math.min(vMin, v); vMax = Math.max(vMax, v);
        expect(v, `槽 ${slot} v = (y+burial)/全高（重力朝向对齐）`).toBeCloseTo((pos.getY(i) + m.burial) / totalH, 5);
      }
      expect(uMin).toBeGreaterThanOrEqual(-1e-6);
      expect(uMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(vMin).toBeGreaterThanOrEqual(-1e-6);
      expect(vMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(uMax, `槽 ${slot} u 缝场满幅（块缘 → 1）`).toBeGreaterThanOrEqual(0.95);
      expect(uMin, `槽 ${slot} u 缝场满幅（面心 → 0）`).toBeLessThanOrEqual(0.05);
      expect(vMax - vMin, `槽 ${slot} v 域满幅`).toBeGreaterThan(0.99);
    }
  });

  it('地平线 v 带：burial/全高 ∈ [0.049,0.081]（山脚埋土带画带域——Step 2 下部/近水带标定前提）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      const m = deriveRockeryMorph(slot, canonicalSeed(slot));
      const vGround = m.burial / (m.height + m.burial);
      expect(vGround).toBeGreaterThanOrEqual(0.049);
      expect(vGround).toBeLessThanOrEqual(0.081);
    }
  });
});

describe('色卡三卡消费（石变埋深不变——D44 设施同则移植）', () => {
  it('缺省路径逐位一致：build() 与显式 default 卡同为土黄 #b08a4f / roughness 0.88（黄石主调）', () => {
    expect(materialOf(buildTracked()).color.getHexString()).toBe('b08a4f');
    expect(materialOf(buildTracked()).roughness).toBeCloseTo(0.88, 6);
    expect(materialOf(buildTracked({ preset: DEFAULT_COLOR_PRESET_ID })).color.getHexString()).toBe('b08a4f');
  });

  it('weathered / moss 卡色锚：#8a7a66 / roughness 0.92（风化灰褐）；#7b8760 / roughness 0.95（苔绿基底承载缝+阴面苔被）', () => {
    const weathered = materialOf(buildTracked({ seed: canonicalSeed(0), preset: 'weathered' }));
    const moss = materialOf(buildTracked({ seed: canonicalSeed(0), preset: 'moss' }));
    expect(weathered.color.getHexString()).toBe('8a7a66');
    expect(weathered.roughness).toBeCloseTo(0.92, 6);
    expect(moss.color.getHexString()).toBe('7b8760');
    expect(moss.roughness).toBeCloseTo(0.95, 6);
  });

  it('石变埋深不变·几何面：跨三卡 geometry 逐位同构（position/index 全等 + 同面数）', () => {
    const seed = canonicalSeed(1);
    const cards = [undefined, 'weathered', 'moss'].map((preset) => buildTracked(preset === undefined ? { seed } : { seed, preset }));
    for (const card of cards) {
      expect(card.geometry.getAttribute('position').array).toEqual(cards[0]!.geometry.getAttribute('position').array);
      expect(card.geometry.getIndex()!.array).toEqual(cards[0]!.geometry.getIndex()!.array);
      expect(trianglesOf(card)).toBe(trianglesOf(cards[0]!));
    }
  });

  it('未知卡 id 防御归默认卡 + swatch 与底色同源', () => {
    const fallback = materialOf(buildTracked({ preset: 'nonexistent-card' }));
    expect(fallback.color.getHexString()).toBe('b08a4f');
    expect(fallback.roughness).toBeCloseTo(0.88, 6);
    const def = materialOf(buildTracked());
    const weathered = materialOf(buildTracked({ preset: 'weathered' }));
    const moss = materialOf(buildTracked({ preset: 'moss' }));
    expect(meta.presets[0]!.swatch).toBe(`#${def.color.getHexString()}`);
    expect(meta.presets[1]!.swatch).toBe(`#${weathered.color.getHexString()}`);
    expect(meta.presets[2]!.swatch).toBe(`#${moss.color.getHexString()}`);
  });

  it('材质键接线（Step 2 终态 rockery-grain/rockery-moss——直复用否决换键）+ flatShading 恒 true（黄石棱面全槽一致）', () => {
    for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
      for (const preset of [undefined, 'weathered', 'moss']) {
        const material = materialOf(buildTracked(preset === undefined ? { seed: canonicalSeed(slot) } : { seed: canonicalSeed(slot), preset }));
        const expectedKey = preset === 'moss' ? 'facility:rockery-moss' : 'facility:rockery-grain';
        expect(material.customProgramCacheKey(), `槽 ${slot} 卡 ${preset ?? 'default'} 键接线（Step 2 终态）`).toBe(expectedKey);
        expect(Object.prototype.hasOwnProperty.call(material, 'onBeforeCompile'), '应挂配方注入').toBe(true);
        expect(material.defines?.USE_UV, '无贴图材质的 vUv 通路（uv 帧配方前提）').toBe('');
        expect(material.metalness, '无机矿物零金属').toBe(0);
        expect(material.flatShading, `槽 ${slot} 黄石棱面化（石种统一）`).toBe(true);
      }
    }
  });
});
