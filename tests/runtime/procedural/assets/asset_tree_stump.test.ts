/**
 * tests/runtime/procedural/assets/asset_tree_stump.test.ts —— 树桩资产测试
 * （T027.2 自然小物第二例：natural-prop family 第二消费者零扩；木本衍生残体
 * ——断面语义四件套的几何侧 + 埋深负域 + 双卡材质面）。
 *
 * 覆盖（D40 五者准入 = 新行为）：
 * - 槽路由两级确定性（D19）：canonical 槽种子（morphSeedOf）两次 build 逐位全等；
 *   异槽形态互异（6 槽 position 两两不同）；无参路径 = slot-0 锚点；
 * - 形态护栏钳制（参数域非事后过滤）：deriveStumpMorph 采样 100 seed/槽——
 *   R/E/B/径裂深/半宽全钳槽带内；结构计数恒定（径裂条数/萌条数/轮廓波数 3）；
 *   ①断面读向带互不相交（水平槽顶面总变幅上界 < 撕裂槽坡降下界——水平↔撕裂
 *   不跳变）；②径级带互不相交（常见带上界 < 大径槽下界）；
 * - 径裂深度 ≤1/3 柱径锚（Spec §2 #8）：全采样 crack.depth ≤ 2/3 R；
 * - 埋深负域（根盘语义浅埋）：minY = −B 严格负、全槽 ≥0.05、|minY| ≤ 0.30×
 *   槽桩高带上界（公共断言）；maxY = E 邻域 ∈ 桩高带；
 * - 断面语义几何面：心腐槽（1/3）断面中心低于顶缘（漏斗下陷）、非心腐槽无凹陷；
 *   撕裂槽（4）顶区高度极差 ≥ 0.5×坡降（阶梯状 + 边缘不齐）；萌蘖槽（5）三组
 *   分层 + 萌条组升出顶缘；
 * - 双卡·皮变断面不变（D44 同则移植 + Spec §4 判定行断面恒色）：跨卡 geometry
 *   逐位同构；组 0 皮底材色/糙度随卡、组 1 断面恒色两卡同值；未知卡防御归默认；
 *   swatch 与皮底色同源；
 * - 面数账：槽 0–4 = 768 tri、槽 5 = 1068 tri（结构计数锁）、单槽 ≤1500 线 +
 *   meta.triangleCount = 多槽上界实数；
 * - uv 域满 [0,1]²（断面 v=ρ 极坐标 + 侧壁 v 全高归一——Step 2 环带/苔覆配方
 *   的域前提）；
 * - Step 2 材质注入面：组 0 皮键随卡（stump-bark / stump-bark-decayed——剥落/
 *   苔覆烘进 GLSL ⇒ 异键）、组 1 断面两卡同键 stump-face（恒色不入卡的键级
 *   证据）、槽 5 萌条组 2 纯底材不注入（配方实现/源组装归 facilityMaterials.test）。
 * 边界：族级共享断言零复制（EXPECTED_* 锁表/注册计数接线归 Step 3——交付时
 * 锁表缺行 failed 属预期）；sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  build,
  deriveStumpMorph,
  meta,
  TREE_STUMP_SLOTS,
} from '../../../../src/runtime/procedural/assets/asset_tree_stump.asset';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf } from '../../../../src/domain/assets';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';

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

function materialsOf(source: InstanceSource): THREE.MeshStandardMaterial[] {
  expect(Array.isArray(source.material), '材质数组形态（分层表组序）').toBe(true);
  return source.material as THREE.MeshStandardMaterial[];
}

function trianglesOf(source: InstanceSource): number {
  return source.geometry.getIndex()!.count / 3;
}

/** 组三角数（结构计数锁——分组序 = 材质分层表 0 皮 / 1 断面 / [2 萌条]） */
function groupTrianglesOf(source: InstanceSource, groupIndex: number): number {
  const group = source.geometry.groups[groupIndex]!;
  return group.count / 3;
}

/** 组顶点序号集（从组三角 index 范围回收——断面语义采样面） */
function groupVertexIds(source: InstanceSource, groupIndex: number): Set<number> {
  const group = source.geometry.groups[groupIndex]!;
  const index = source.geometry.getIndex()!;
  const ids = new Set<number>();
  for (let i = group.start; i < group.start + group.count; i++) ids.add(index.getX(i));
  return ids;
}

describe('meta 契约（nature 大类 + natural-prop family 第二消费者零扩）', () => {
  it('id / category / taxonomy / shapeFamily size 6 / variants（无 hueJitter）/ 单档缺省', () => {
    expect(meta.id).toBe('asset_tree_stump');
    expect(meta.category).toBe('nature');
    expect(meta.taxonomy).toEqual({ category: 'nature', family: 'natural-prop' });
    expect(meta.shapeFamily).toEqual({ size: 6 });
    expect(meta.variants).toEqual({ scaleJitter: 0.1, rotationJitter: 180 }); // hueJitter 不用——皮/断面色域由分层与色卡表达
    expect(meta.levels).toBeUndefined(); // 单档缺省（不声明 levels/representations）
    expect(meta.representations).toBeUndefined();
    expect(meta.presetSplitsGeometry).toBeUndefined(); // 色不进几何
  });

  it('presets 两卡（default/decayed）+ proceduralProfile 跨槽实测带 + triangleCount 上界实数', () => {
    expect(meta.presets.map((p) => p.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'decayed']);
    expect(meta.proceduralProfile!.heightRange).toEqual({ min: 0.28, max: 1.1 }); // 全高（maxY−minY 含埋深段）canonical 实测
    expect(meta.proceduralProfile!.widthRange).toEqual({ min: 0.25, max: 0.65 });
    expect(meta.triangleCount).toBe(1068); // 槽 5 上界实数（模块头面数账）
  });
});

describe('槽路由确定性（D19 两级：seed 选槽架构自动 + morphSeed 形变）', () => {
  it('canonical 槽种子两次 build：position / uv / normal / index 逐位全等（6 槽全量）', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const a = buildTracked({ seed: canonicalSeed(slot) });
      const b = buildTracked({ seed: canonicalSeed(slot) });
      expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
      expect(a.geometry.getAttribute('uv').array).toEqual(b.geometry.getAttribute('uv').array);
      expect(a.geometry.getAttribute('normal').array).toEqual(b.geometry.getAttribute('normal').array);
      expect(a.geometry.getIndex()!.array).toEqual(b.geometry.getIndex()!.array);
    }
  });

  it('异槽形态互异：6 槽 canonical position 数组两两不同', () => {
    const sources = TREE_STUMP_SLOTS.map((_, slot) => buildTracked({ seed: canonicalSeed(slot) }));
    for (let i = 0; i < sources.length; i++) {
      for (let j = i + 1; j < sources.length; j++) {
        expect(sources[i]!.geometry.getAttribute('position').array).not.toEqual(
          sources[j]!.geometry.getAttribute('position').array,
        );
      }
    }
  });

  it('无参路径 = slot-0 锚点：build() 与显式 slot-0 morphSeed 逐位同桩', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: canonicalSeed(0) });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  });

  it('每次调用构造新资源（geometry / material 引用不同——缓存契约）', () => {
    const a = buildTracked({ seed: canonicalSeed(2) });
    const b = buildTracked({ seed: canonicalSeed(2) });
    expect(b.geometry).not.toBe(a.geometry);
    expect(b.material).not.toBe(a.material);
  });
});

describe('形态护栏钳制（参数域——seed 形变不跨读向端点跳变）', () => {
  it('deriveStumpMorph 参数域采样 100 seed/槽：R/E/B/径裂参数全钳槽规格带内 + 结构计数恒定', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const spec = TREE_STUMP_SLOTS[slot]!;
      for (let s = 0; s < 100; s++) {
        const m = deriveStumpMorph(slot, s * 2654435761 + 12345);
        expect(m.radius, `槽 ${slot} R ∈ 径级带/2`).toBeGreaterThanOrEqual(spec.diameter[0] / 2 - 1e-9);
        expect(m.radius).toBeLessThanOrEqual(spec.diameter[1] / 2 + 1e-9);
        expect(m.exposedHeight).toBeGreaterThanOrEqual(spec.height[0] - 1e-9);
        expect(m.exposedHeight).toBeLessThanOrEqual(spec.height[1] + 1e-9);
        expect(m.burialDepth).toBeGreaterThanOrEqual(spec.burial[0] - 1e-9);
        expect(m.burialDepth).toBeLessThanOrEqual(spec.burial[1] + 1e-9);
        expect(m.tiltAmp).toBeLessThanOrEqual(spec.topVar[1] * m.radius + 1e-9);
        expect(m.rimAmp).toBeLessThanOrEqual(spec.rimVar[1] * m.radius + 1e-9);
        expect(m.cracks).toHaveLength(spec.cracks); // 结构计数恒定（rng 消费次数恒等）
        expect(m.lobes).toHaveLength(3);
        expect(m.shoots).toHaveLength(spec.shootCount);
        for (const c of m.cracks) {
          expect(c.depth).toBeGreaterThanOrEqual(spec.crackDepth[0] * m.radius - 1e-9);
          expect(c.depth).toBeLessThanOrEqual(spec.crackDepth[1] * m.radius + 1e-9);
          expect(c.halfWidth).toBeGreaterThanOrEqual(0.14 - 1e-9);
          expect(c.halfWidth).toBeLessThanOrEqual(0.26 + 1e-9);
        }
      }
    }
  });

  it('断面读向带互不相交：水平槽顶面总变幅上界（topVar+rimVar）< 撕裂槽坡降下界（tornDrop）', () => {
    const flatMax = Math.max(
      ...TREE_STUMP_SLOTS.filter((s) => s.cut === 'flat').map((s) => s.topVar[1] + s.rimVar[1]),
    );
    const tornMin = Math.min(...TREE_STUMP_SLOTS.filter((s) => s.cut === 'torn').map((s) => s.tornDrop[0]));
    expect(tornMin).toBeGreaterThan(0);
    expect(flatMax).toBeLessThan(tornMin); // 水平 ≤0.058R < 撕裂 ≥0.22R——同 seed 族不跨读向
  });

  it('径级带互不相交：常见带槽柱径上界 < 大径重端槽下界（45–60 显著档不混档）', () => {
    const common = TREE_STUMP_SLOTS.filter((s) => s.diameter[1] <= 0.45);
    const large = TREE_STUMP_SLOTS.filter((s) => s.diameter[0] > 0.45);
    expect(large.length).toBeGreaterThan(0);
    const commonMax = Math.max(...common.map((s) => s.diameter[1]));
    const largeMin = Math.min(...large.map((s) => s.diameter[0]));
    expect(commonMax).toBeLessThan(largeMin); // 0.40 < 0.46
  });
});

describe('径裂深度锚（Spec §2 #8：深度 ≤1/3 柱径工程容忍界）', () => {
  it('全采样 crack.depth ≤ 2/3 R ≡ ≤1/3 柱径（含槽带上界复查）', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const spec = TREE_STUMP_SLOTS[slot]!;
      expect(spec.crackDepth[1], `槽 ${slot} 带上界 ≤ 2/3`).toBeLessThanOrEqual(2 / 3 + 1e-9);
      for (let s = 0; s < 100; s++) {
        const m = deriveStumpMorph(slot, s * 2654435761 + 12345);
        for (const c of m.cracks) {
          expect(c.depth, `槽 ${slot} 径裂深度 ≤1/3 柱径`).toBeLessThanOrEqual((2 / 3) * m.radius + 1e-9);
        }
      }
    }
  });
});

describe('埋深负域与体量带（Spec §2 桩高带 + 身份要素根盘接地）', () => {
  it('6 槽 canonical：minY = −B 严格负；maxY = E 邻域且 ∈ 桩高带', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const spec = TREE_STUMP_SLOTS[slot]!;
      const m = deriveStumpMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const bb = source.geometry.boundingBox!;
      expect(bb.min.y, `槽 ${slot} minY = −埋深`).toBeCloseTo(-m.burialDepth, 5); // 底面平盖 @ −B（精确）
      expect(bb.min.y).toBeLessThan(0);
      expect(bb.max.y, `槽 ${slot} maxY = E 邻域（顶面微变幅内）`).toBeGreaterThan(m.exposedHeight - 0.03);
      expect(bb.max.y).toBeLessThan(m.exposedHeight + 0.03);
      expect(bb.max.y).toBeGreaterThan(spec.height[0] - 0.03);
      expect(bb.max.y).toBeLessThan(spec.height[1] + 0.03);
    }
  });

  it('浅埋下界 + ≤30%×桩高带上界公共断言：全槽 |minY| ≥ 0.05 且 ≤ 0.30×height[1]', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const spec = TREE_STUMP_SLOTS[slot]!;
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const minY = source.geometry.boundingBox!.min.y;
      expect(-minY, `槽 ${slot} 根盘浅埋 ≥5cm`).toBeGreaterThanOrEqual(0.05 - 1e-6);
      expect(-minY, `槽 ${slot} 埋深 ≤30%×桩高带上界`).toBeLessThanOrEqual(0.3 * spec.height[1] + 1e-6);
    }
  });

  it('径级分档（Spec §2 #1/#4）：常见带槽 D ≤0.40 / 大径槽 D >0.45——几何水平展幅随档', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const spec = TREE_STUMP_SLOTS[slot]!;
      const m = deriveStumpMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const bb = source.geometry.boundingBox!;
      const width = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
      const shootReach = m.shoots.reduce((s, sh) => Math.max(s, Math.sin(sh.lean) * sh.length), 0); // 萌条放射外伸
      expect(width, `槽 ${slot} 展幅 ∈ 裙边外扩域 [0.9, 1.5]×D + 萌条外伸`).toBeGreaterThanOrEqual(2 * m.radius * 0.9);
      expect(width).toBeLessThanOrEqual(2 * m.radius * 1.5 + 2 * shootReach + 1e-6);
      if (spec.diameter[0] > 0.45) {
        expect(2 * m.radius, `槽 ${slot} 大径重端档`).toBeGreaterThan(0.45);
      } else {
        expect(2 * m.radius, `槽 ${slot} 常见径级档`).toBeLessThanOrEqual(0.4 + 1e-9);
      }
    }
  });
});

describe('断面语义几何面（Spec §3 四件套——同心环归材质，其余几何承载）', () => {
  /** 断面组（组 1）中心点 y 与顶缘环均值 y（心腐凹陷判读面） */
  function faceCenterAndRim(source: InstanceSource, radius: number): { center: number; rimAvg: number } {
    const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
    let center = NaN;
    const rimYs: number[] = [];
    for (const vi of groupVertexIds(source, 1)) {
      const x = pos.getX(vi);
      const z = pos.getZ(vi);
      const d = Math.hypot(x, z);
      if (d < 1e-6) center = pos.getY(vi);
      else if (d > 0.8 * radius && d < 1.2 * radius) rimYs.push(pos.getY(vi));
    }
    expect(Number.isNaN(center), '断面组应含中心点（极坐标扇环）').toBe(false);
    expect(rimYs.length).toBeGreaterThan(0);
    return { center, rimAvg: rimYs.reduce((s, v) => s + v, 0) / rimYs.length };
  }

  it('心腐槽（1/3）：断面中心低于顶缘 ≥0.4×heartDepth（漏斗下陷）；非心腐槽无凹陷', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const spec = TREE_STUMP_SLOTS[slot]!;
      const m = deriveStumpMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      const { center, rimAvg } = faceCenterAndRim(source, m.radius);
      const dip = rimAvg - center;
      if (spec.heartRot) {
        expect(m.heartDepth).toBeGreaterThan(0);
        expect(dip, `槽 ${slot} 心腐中心凹陷`).toBeGreaterThanOrEqual(0.4 * m.heartDepth);
      } else {
        expect(dip, `槽 ${slot} 无心腐——中心 ≈ 顶缘平面`).toBeLessThanOrEqual(0.03);
      }
    }
  });

  it('撕裂槽（4）：顶区高度极差 ≥0.5×tornDrop（阶梯状斜面 + 边缘不齐）', () => {
    const slot = 4;
    const m = deriveStumpMorph(slot, canonicalSeed(slot));
    const source = buildTracked({ seed: canonicalSeed(slot) });
    source.geometry.computeBoundingBox();
    const bb = source.geometry.boundingBox!;
    const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
    let topMin = Infinity;
    let topMax = -Infinity;
    const cut = bb.max.y - 0.5 * (bb.max.y - bb.min.y); // 上半区（顶面 + 顶缘侧壁）
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y > cut) {
        topMin = Math.min(topMin, y);
        topMax = Math.max(topMax, y);
      }
    }
    expect(m.tornDrop).toBeGreaterThan(0);
    expect(topMax - topMin, '撕裂断面高低错落').toBeGreaterThanOrEqual(0.5 * m.tornDrop);
  });

  it('萌蘖槽（5）：三组分层（皮/断面/萌条）+ 萌条组 300 tri 且升出皮侧顶缘；余槽两组', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const spec = TREE_STUMP_SLOTS[slot]!;
      const source = buildTracked({ seed: canonicalSeed(slot) });
      if (spec.shoots) {
        expect(source.geometry.groups).toHaveLength(3);
        expect(groupTrianglesOf(source, 2)).toBe(300); // 15 萌条 × 20（锥管 5 段闭合——Spec #11 15–25 带下界值）
        const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
        let shootTop = -Infinity;
        for (const vi of groupVertexIds(source, 2)) shootTop = Math.max(shootTop, pos.getY(vi));
        let barkTop = -Infinity;
        for (const vi of groupVertexIds(source, 0)) barkTop = Math.max(barkTop, pos.getY(vi));
        expect(shootTop, '萌条放射斜上——升出顶缘').toBeGreaterThan(barkTop);
      } else {
        expect(source.geometry.groups).toHaveLength(2);
      }
    }
  });
});

describe('双卡消费（皮变断面不变——D44 同则移植 + Spec §4 断面恒色判定行）', () => {
  it('缺省路径 = default 卡皮底材：灰褐 #6e6357 / roughness 0.92（新鲜完整皮）', () => {
    const mats = materialsOf(buildTracked());
    expect(mats[0]!.color.getHexString()).toBe('6e6357');
    expect(mats[0]!.roughness).toBeCloseTo(0.92, 6);
    const explicit = materialsOf(buildTracked({ preset: DEFAULT_COLOR_PRESET_ID }));
    expect(explicit[0]!.color.getHexString()).toBe('6e6357');
  });

  it('decayed 卡皮底材：暗灰褐 #57524b / roughness 0.97（腐朽剥落灰暗端）', () => {
    const mats = materialsOf(buildTracked({ seed: canonicalSeed(1), preset: 'decayed' }));
    expect(mats[0]!.color.getHexString()).toBe('57524b');
    expect(mats[0]!.roughness).toBeCloseTo(0.97, 6);
  });

  it('断面恒色不入卡：组 1 底材两卡同值 #c8b892（浅黄白新茬锚——Spec §4 判定行）', () => {
    const fresh = materialsOf(buildTracked({ seed: canonicalSeed(3) }));
    const decayed = materialsOf(buildTracked({ seed: canonicalSeed(3), preset: 'decayed' }));
    expect(fresh[1]!.color.getHexString()).toBe('c8b892');
    expect(decayed[1]!.color.getHexString()).toBe('c8b892');
    expect(fresh[1]!.roughness).toBeCloseTo(0.85, 6);
    expect(decayed[1]!.roughness).toBeCloseTo(0.85, 6);
  });

  it('皮变断面不变·几何面：跨两卡 geometry 逐位同构（position/index 全等 + 同面数）', () => {
    const seed = canonicalSeed(5); // 含萌条三组槽——分层结构跨卡最重证据
    const a = buildTracked({ seed });
    const b = buildTracked({ seed, preset: 'decayed' });
    expect(b.geometry.getAttribute('position').array).toEqual(a.geometry.getAttribute('position').array);
    expect(b.geometry.getIndex()!.array).toEqual(a.geometry.getIndex()!.array);
    expect(trianglesOf(b)).toBe(trianglesOf(a));
    expect(b.geometry.groups.length).toBe(a.geometry.groups.length);
  });

  it('未知卡 id 防御归默认卡（读侧归一在 resolveDeclaredPreset；build 防御面只认本资产两卡）', () => {
    const mats = materialsOf(buildTracked({ preset: 'nonexistent-card' }));
    expect(mats[0]!.color.getHexString()).toBe('6e6357');
  });

  it('meta 声明与消费同源：swatch hex 与皮底材两卡底色相等', () => {
    const fresh = materialsOf(buildTracked());
    const decayed = materialsOf(buildTracked({ preset: 'decayed' }));
    expect(meta.presets[0]!.swatch).toBe(`#${fresh[0]!.color.getHexString()}`);
    expect(meta.presets[1]!.swatch).toBe(`#${decayed[0]!.color.getHexString()}`);
  });

  it('底材参数域：全组 metalness 0（木本残体零金属）+ 材质组数随槽（2/[3]）', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const mats = materialsOf(buildTracked({ seed: canonicalSeed(slot) }));
      for (const mat of mats) expect(mat.metalness).toBe(0);
      expect(mats.length).toBe(TREE_STUMP_SLOTS[slot]!.shoots ? 3 : 2);
    }
  });
});

describe('Step 2 材质注入面（皮随卡选配方 / 断面两卡共享键 / 萌条纯底材——分层表与分组序冻结）', () => {
  /** 是否挂了注入（自有 onBeforeCompile；原生材质只有原型上的 no-op 方法） */
  const isInjected = (material: THREE.Material): boolean =>
    Object.prototype.hasOwnProperty.call(material, 'onBeforeCompile');

  it('组 0 皮键随卡（default→stump-bark / decayed→stump-bark-decayed）+ USE_UV；组 1 断面两卡同键 stump-face（恒色不占 program）', () => {
    const fresh = materialsOf(buildTracked({ seed: canonicalSeed(1) }));
    const decayed = materialsOf(buildTracked({ seed: canonicalSeed(1), preset: 'decayed' }));
    expect(fresh[0]!.customProgramCacheKey()).toBe('facility:stump-bark');
    expect(decayed[0]!.customProgramCacheKey()).toBe('facility:stump-bark-decayed'); // 剥落/苔覆烘进 GLSL = 独立配方
    expect(fresh[1]!.customProgramCacheKey()).toBe('facility:stump-face');
    expect(decayed[1]!.customProgramCacheKey()).toBe('facility:stump-face'); // 断面恒色两卡同键（待裁决位 5 键级证据）
    for (const material of [fresh[0]!, decayed[0]!, fresh[1]!, decayed[1]!]) {
      expect(isInjected(material)).toBe(true);
      expect(material.defines?.USE_UV).toBe(''); // 无贴图材质的 vUv 通路
    }
  });

  it('槽 5 萌条组 2 纯底材不注入（鲜绿底色承担 P4 新枝/老干对比——非 preset 非配方面）；余槽两组无组 2', () => {
    const withShoots = materialsOf(buildTracked({ seed: canonicalSeed(5) }));
    expect(withShoots).toHaveLength(3);
    expect(isInjected(withShoots[2]!)).toBe(false);
    expect(withShoots[2]!.defines?.USE_UV).toBeUndefined();
    expect(withShoots[2]!.color.getHexString()).toBe('6d8a4f'); // 底色不动（分层表冻结）
    expect(materialsOf(buildTracked({ seed: canonicalSeed(0) }))).toHaveLength(2);
  });
});

describe('面数账与 uv 域（Step 2 配方前提）', () => {
  it('结构计数锁：槽 0–4 = 768 tri（皮 416 + 断面 352）/ 槽 5 = 1068；单槽 ≤1500 线 + ≤ meta.triangleCount', () => {
    let max = 0;
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const source = buildTracked({ seed: canonicalSeed(slot) });
      const tris = trianglesOf(source);
      expect(tris, `槽 ${slot} 面数账`).toBe(TREE_STUMP_SLOTS[slot]!.shoots ? 1068 : 768);
      expect(groupTrianglesOf(source, 0)).toBe(416);
      expect(groupTrianglesOf(source, 1)).toBe(352);
      expect(tris).toBeLessThanOrEqual(1500);
      expect(tris).toBeLessThanOrEqual(meta.triangleCount!);
      max = Math.max(max, tris);
    }
    expect(max).toBe(meta.triangleCount); // 声明 = 实测上界
  });

  it('uv 满 [0,1]²：断面 v=ρ 极坐标（同心环读向）+ 侧壁 v 全高归一（苔覆 v 域前提）', () => {
    for (let slot = 0; slot < TREE_STUMP_SLOTS.length; slot++) {
      const uv = buildTracked({ seed: canonicalSeed(slot) }).geometry.getAttribute('uv') as THREE.BufferAttribute;
      let uMin = 1, uMax = 0, vMin = 1, vMax = 0;
      for (let i = 0; i < uv.count; i++) {
        uMin = Math.min(uMin, uv.getX(i)); uMax = Math.max(uMax, uv.getX(i));
        vMin = Math.min(vMin, uv.getY(i)); vMax = Math.max(vMax, uv.getY(i));
      }
      expect(uMin).toBeGreaterThanOrEqual(-1e-6);
      expect(uMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(vMin).toBeGreaterThanOrEqual(-1e-6);
      expect(vMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(uMax - uMin, `槽 ${slot} u 域满幅（θ 环绕）`).toBeGreaterThan(0.9);
      expect(vMax - vMin, `槽 ${slot} v 域满幅`).toBeGreaterThan(0.9);
    }
  });
});
