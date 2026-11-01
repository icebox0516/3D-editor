/**
 * tests/runtime/procedural/assets/asset_deadwood.test.ts —— 枯倒木资产测试
 * （T027.4 自然小物第四例：natural-prop family 第四消费者零扩；躺卧残体轴
 * ——长轴接触 minY 语义〔第四种接触〕+ 长径比/断口读向护栏 + 根盘直径比锚 +
 * 双卡材质面 + 苔覆帧 uv 对齐）。
 *
 * 覆盖（D40 五者准入 = 新行为 / 新结构参数语义）：
 * - 槽路由两级确定性（D19）：canonical 槽种子（morphSeedOf）两次 build 逐位全等；
 *   异槽形态互异（6 槽 position 两两不同）；无参路径 = slot-0 锚点；
 * - 形态护栏钳制（参数域非事后过滤）：deriveDeadwoodMorph 采样 100 seed/槽——
 *   D/长径比/锥度/微陷/压扁全钳槽带内；结构计数恒定（轮廓波 3/沿轴起伏波 2）；
 *   ①长径比带互不相交（长木类 ⊂ #12 [6,12] > 短段类 ⊂ [2,3]——整木↔段木不跳变）；
 *   ②断口读向带互不相交（锯切总变幅 < 撕裂坡降下界——027.2 水平↔撕裂同则）；
 *   ③根盘直径比 #11 [4,8] 全采样钳制（槽 1）+ 形态类槽隔离（§8 护栏）；
 * - 躺卧接触语义（Spec §5 第四种 minY——本资产结构先例位）：全槽 minY ∈
 *   [−0.15, 0]（微陷带包络）且 |minY| ≤ 0.75×R0（比例钳制）；沿长站位底缘连续
 *   贴地（长轴接触——非单点座埋）；风倒槽冠段接触 + 根端站位抬起（P2 门式）；
 * - 体量域与域界（DB44 45° 权威界——任务书裁决位 7）：全槽 D ⊂ 城市带
 *   [0.10, 0.40]（#6）；水平主导包围盒（X 展幅 ≥1.4×Y、Z ≤ X——躺卧读向，
 *   vs 树桩 ≤45° 竖桩域界 proxy）；X 展幅 ∈ [L, L+0.75D]（断口坡降包络）；
 * - 双卡·皮变断面不变（D44 同则移植 + 断面恒色）：跨卡 geometry 逐位同构；
 *   组 0 皮底材色/糙度随卡、组 1 断面恒色两卡同值；未知卡防御归默认；swatch
 *   与皮底色同源；组数恒 2（全槽全卡——分区数不随卡变）；
 * - 面数账：槽 0/1/2/3/4/5 = 600/788/470/520/520/324 tri（结构计数锁）+
 *   单槽 ≤1500 线 + meta.triangleCount = 多槽上界实数；
 * - uv 域满 [0,1]² + 苔覆帧对齐（Spec §6 上面主导梯度带的帧前提——u=0.5 恒为
 *   重力上面、缝 u=0/1 落底母线〔接地侧〕；split 槽弦面朝上语义）；
 * - 端面绕向 sanity（锯切/撕裂断面法线朝外——光照/材质注入前提）。
 * 边界：族级共享断言零复制（EXPECTED_* 锁表/注册计数接线归 Step 3——交付时
 * 锁表缺行 failed 属预期）。
 * - Step 2 配方接线增补（park-shader-agent 2026-11-01——承接裁定落位）：双卡键级
 *   断言（default → facility:stump-bark 直复用 / decayed → facility:deadwood-bark-decayed
 *   苔覆 u 域梯度新键 / 断面两卡共享 facility:stump-face 直复用）+ 全槽全卡注入面 +
 *   弦面 uv 折叠锁（v = 2|弦位−0.5|——弦中〔近髓〕v≈0 / 两劈缘 v≈1，stump-face
 *   心材暗带沿弦中的读向前提）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  build,
  DEADWOOD_SLOTS,
  deriveDeadwoodMorph,
  meta,
} from '../../../../src/runtime/procedural/assets/asset_deadwood.asset';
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

/** 组三角数（结构计数锁——分组序 = 材质分层表 0 皮 / 1 断面裂面） */
function groupTrianglesOf(source: InstanceSource, groupIndex: number): number {
  const group = source.geometry.groups[groupIndex]!;
  return group.count / 3;
}

/** 组顶点序号集（从组三角 index 范围回收——站位/帧采样面） */
function groupVertexIds(source: InstanceSource, groupIndex: number): Set<number> {
  const group = source.geometry.groups[groupIndex]!;
  const index = source.geometry.getIndex()!;
  const ids = new Set<number>();
  for (let i = group.start; i < group.start + group.count; i++) ids.add(index.getX(i));
  return ids;
}

/** 槽型分类（护栏与体量域断言消费） */
const isLongForm = (slot: number): boolean => ['snap', 'windthrow', 'split'].includes(DEADWOOD_SLOTS[slot]!.form);

describe('meta 契约（nature 大类 + natural-prop family 第四消费者零扩）', () => {
  it('id / category / taxonomy / shapeFamily size 6 / variants（无 hueJitter）/ 单档缺省', () => {
    expect(meta.id).toBe('asset_deadwood');
    expect(meta.category).toBe('nature');
    expect(meta.taxonomy).toEqual({ category: 'nature', family: 'natural-prop' });
    expect(meta.shapeFamily).toEqual({ size: 6 });
    expect(meta.variants).toEqual({ scaleJitter: 0.12, rotationJitter: 180 }); // hueJitter 不用——皮/断面色域由分层与色卡表达
    expect(meta.levels).toBeUndefined(); // 单档缺省（不声明 levels/representations）
    expect(meta.representations).toBeUndefined();
    expect(meta.presetSplitsGeometry).toBeUndefined(); // 色不进几何
  });

  it('presets 两卡（default/decayed）+ proceduralProfile 跨槽实测带 + triangleCount 上界实数', () => {
    expect(meta.presets.map((p) => p.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'decayed']);
    expect(meta.proceduralProfile!.heightRange).toEqual({ min: 0.111, max: 0.531 }); // 全高（maxY−minY 含微陷段）canonical 实测
    expect(meta.proceduralProfile!.widthRange).toEqual({ min: 0.435, max: 2.492 });
    expect(meta.triangleCount).toBe(788); // 槽 1 上界实数（模块头面数账）
  });
});

describe('槽路由确定性（D19 两级：seed 选槽架构自动 + morphSeed 形变）', () => {
  it('canonical 槽种子两次 build：position / uv / normal / index 逐位全等（6 槽全量）', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      const a = buildTracked({ seed: canonicalSeed(slot) });
      const b = buildTracked({ seed: canonicalSeed(slot) });
      expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
      expect(a.geometry.getAttribute('uv').array).toEqual(b.geometry.getAttribute('uv').array);
      expect(a.geometry.getAttribute('normal').array).toEqual(b.geometry.getAttribute('normal').array);
      expect(a.geometry.getIndex()!.array).toEqual(b.geometry.getIndex()!.array);
    }
  });

  it('异槽形态互异：6 槽 canonical position 数组两两不同', () => {
    const sources = DEADWOOD_SLOTS.map((_, slot) => buildTracked({ seed: canonicalSeed(slot) }));
    for (let i = 0; i < sources.length; i++) {
      for (let j = i + 1; j < sources.length; j++) {
        expect(sources[i]!.geometry.getAttribute('position').array).not.toEqual(
          sources[j]!.geometry.getAttribute('position').array,
        );
      }
    }
  });

  it('无参路径 = slot-0 锚点：build() 与显式 slot-0 morphSeed 逐位同构', () => {
    const a = buildTracked();
    const b = buildTracked({ seed: canonicalSeed(0) });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
  });

  it('非槽种子回落 slot-0 谱位消费该种子（先例同构防御面——同种子两次回落逐位一致）', () => {
    const a = buildTracked({ seed: 12345 });
    const b = buildTracked({ seed: 12345 });
    expect(a.geometry.getAttribute('position').array).toEqual(b.geometry.getAttribute('position').array);
    // 回落谱位 = slot-0 但消费该种子（≠ canonical slot-0 锚点——stump/garden_rock 先例同构）
    expect(a.geometry.getAttribute('position').array).not.toEqual(
      buildTracked().geometry.getAttribute('position').array,
    );
  });

  it('每次调用构造新资源（geometry / material 引用不同——缓存契约）', () => {
    const a = buildTracked({ seed: canonicalSeed(2) });
    const b = buildTracked({ seed: canonicalSeed(2) });
    expect(b.geometry).not.toBe(a.geometry);
    expect(b.material).not.toBe(a.material);
  });
});

describe('形态护栏钳制（参数域——seed 形变不跨读向端点跳变）', () => {
  it('deriveDeadwoodMorph 参数域采样 100 seed/槽：D/长径比/锥度/微陷/压扁全钳槽带内 + 结构计数恒定', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      const spec = DEADWOOD_SLOTS[slot]!;
      for (let s = 0; s < 100; s++) {
        const m = deriveDeadwoodMorph(slot, s * 2654435761 + 12345);
        expect(m.diameter, `槽 ${slot} D ∈ 大头径带`).toBeGreaterThanOrEqual(spec.diameter[0] - 1e-9);
        expect(m.diameter).toBeLessThanOrEqual(spec.diameter[1] + 1e-9);
        expect(m.ratio, `槽 ${slot} L/D ∈ 长径比带`).toBeGreaterThanOrEqual(spec.ratio[0] - 1e-9);
        expect(m.ratio).toBeLessThanOrEqual(spec.ratio[1] + 1e-9);
        expect(m.length).toBeCloseTo(m.diameter * m.ratio, 9);
        expect(m.taperR).toBeGreaterThanOrEqual(spec.taper[0] - 1e-9);
        expect(m.taperR).toBeLessThanOrEqual(spec.taper[1] + 1e-9);
        expect(m.sinkRaw).toBeGreaterThanOrEqual(spec.sink[0] - 1e-9);
        expect(m.sinkRaw).toBeLessThanOrEqual(spec.sink[1] + 1e-9);
        expect(m.squashY).toBeGreaterThanOrEqual(spec.squashY[0] - 1e-9);
        expect(m.squashY).toBeLessThanOrEqual(spec.squashY[1] + 1e-9);
        expect(Math.min(m.sinkRaw, 0.75 * (m.diameter / 2)), `槽 ${slot} 微陷 ≤0.75R0 比例钳制`).toBeLessThanOrEqual(
          0.75 * (m.diameter / 2) + 1e-12,
        );
        expect(m.lobes).toHaveLength(3); // 结构计数恒定（rng 消费次数恒等）
        expect(m.bumps).toHaveLength(2);
        expect((m.plate === null) === (spec.form !== 'windthrow'), `槽 ${slot} 根盘仅风倒槽`).toBe(true);
      }
    }
  });

  it('长径比带互不相交：短段类上界 < 长木类下界（整木 ↔ 段木不跳变——#12 vs #14+§3）', () => {
    const shortMax = Math.max(...DEADWOOD_SLOTS.filter((_, i) => !isLongForm(i)).map((s) => s.ratio[1]));
    const longMin = Math.min(...DEADWOOD_SLOTS.filter((_, i) => isLongForm(i)).map((s) => s.ratio[0]));
    const longMax = Math.max(...DEADWOOD_SLOTS.filter((_, i) => isLongForm(i)).map((s) => s.ratio[1]));
    expect(shortMax).toBeLessThanOrEqual(3.0); // 短段类 ⊂ [2,3]（#14 段长 2–3 倍径 + §3 碎段短径比）
    expect(longMin).toBeGreaterThanOrEqual(6.0); // 长木类 ⊂ #12 照片带 [6,12]
    expect(longMax).toBeLessThanOrEqual(12.0);
    expect(shortMax).toBeLessThan(longMin); // 互不相交：3.0 < 6.5
  });

  it('断口读向带互不相交：锯切总变幅 < 撕裂/破碎坡降下界（027.2 水平↔撕裂同则移植）', () => {
    const sawSlots = DEADWOOD_SLOTS.filter((s) => s.buttEnd === 'saw' || s.farEnd === 'saw');
    const tornSlots = DEADWOOD_SLOTS.filter((s) => s.buttEnd === 'torn' || s.buttEnd === 'broken' || s.farEnd === 'torn' || s.farEnd === 'broken');
    expect(sawSlots.length).toBeGreaterThan(0);
    expect(tornSlots.length).toBeGreaterThan(0);
    const sawTotalMax = Math.max(...sawSlots.map((s) => Math.tan((s.sawTilt[1] * Math.PI) / 180) * 0.5 + s.sawVar[1]));
    const tornMin = Math.min(...tornSlots.map((s) => s.tornDrop[0]));
    expect(sawTotalMax, '锯切总变幅（×D）上界').toBeLessThan(0.045); // tan(2.5°)×R + wobble ≤ 0.04×D
    expect(tornMin, '撕裂坡降（×D）下界').toBeGreaterThanOrEqual(0.25);
    expect(sawTotalMax).toBeLessThan(tornMin); // 互不相交：0.04 < 0.25
  });

  it('根盘直径比 #11 [4,8] 全采样钳制 + 谐律上界（槽 1）', () => {
    const slot = 1;
    const spec = DEADWOOD_SLOTS[slot]!;
    expect(spec.rootRatio).toEqual([4, 8]); // #11 三源夹逼带直进参数面
    for (let s = 0; s < 100; s++) {
      const m = deriveDeadwoodMorph(slot, s * 2654435761 + 12345);
      expect(m.plate, '风倒槽恒有根盘').not.toBeNull();
      expect(m.plate!.rootRatio, `根盘直径比 ∈ #11 [4,8] + 谐律 ≤0.75×ratio`).toBeGreaterThanOrEqual(4 - 1e-9);
      expect(m.plate!.rootRatio).toBeLessThanOrEqual(8 + 1e-9);
      expect(m.plate!.rootRatio).toBeLessThanOrEqual(0.75 * m.ratio + 1e-9);
    }
  });

  it('形态类槽隔离（§8 同 seed 族不跨形态类端点——槽即形态类）', () => {
    expect(DEADWOOD_SLOTS.map((s) => s.form)).toEqual(['snap', 'windthrow', 'split', 'logged', 'logged', 'chunk']);
  });
});

/** 内部环平面发现（内部环带 x 精确同面 + u 全周覆盖——撕裂端台阶假平面〔u 局部扇区〕被滤除） */
function ringPlanes(source: InstanceSource): number[][] {
  const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
  const uv = source.geometry.getAttribute('uv') as THREE.BufferAttribute;
  const map = new Map<string, number[]>();
  for (let i = 0; i < pos.count; i++) {
    const key = pos.getX(i).toFixed(4);
    const arr = map.get(key);
    if (arr) arr.push(i);
    else map.set(key, [i]);
  }
  const planes = [...map.values()]
    .filter((ids) => {
      if (ids.length < 12) return false; // 端面/根盘散布顶点（非环带）
      let uMin = 1;
      let uMax = 0;
      for (const vi of ids) {
        uMin = Math.min(uMin, uv.getX(vi));
        uMax = Math.max(uMax, uv.getX(vi));
      }
      return uMax - uMin >= 0.65; // 环带 u 全周（含缝）——台阶扇区平面排除
    })
    .sort((p, q) => pos.getX(p[0]!) - pos.getX(q[0]!));
  expect(planes.length, '环平面发现（≥5 内部环带）').toBeGreaterThanOrEqual(5);
  return planes;
}

describe('躺卧接触语义（Spec §5 第四种 minY——长轴接触，结构先例位）', () => {
  it('全槽 canonical：minY ∈ [−0.15, 0]（微陷带包络 §5）且沉入 ≤ 微陷 + 轮廓噪声上界且确实沉入', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      const m = deriveDeadwoodMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const minY = source.geometry.boundingBox!.min.y;
      expect(minY, `槽 ${slot} 微陷带包络 [−0.15, 0]`).toBeGreaterThanOrEqual(-0.15 - 1e-6);
      expect(minY).toBeLessThan(0);
      expect(minY, `槽 ${slot} 沉入非浮空`).toBeLessThan(-0.01);
      // 沉入 = 微陷（min(sinkRaw, 0.75R0)）+ 大头端轮廓噪声上界（椭圆/瓣波/起伏/端缘——
      // 底母线最大半径处下探；无游离下探 = 长轴接触构造闭合）
      const R0 = m.diameter / 2;
      const outlineMax =
        (m.ellipse + m.lobAmp + m.bumpAmp) * R0 * m.squashY +
        (m.butt && m.butt.kind !== 'saw' ? m.butt.rimAmp * m.squashY : 0);
      expect(-minY, `槽 ${slot} 沉入 ≤ 微陷 + 轮廓噪声上界`).toBeLessThanOrEqual(
        Math.min(m.sinkRaw, 0.75 * R0) + outlineMax + 1e-6,
      );
    }
  });

  it('长轴接触（非单点座埋）：躺卧槽内部环带底缘全数连续贴地（≤ minY + 0.7×D）', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      if (slot === 1) continue; // 风倒槽：冠段接触 + 根端抬起（下一 it）
      const m = deriveDeadwoodMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const minY = source.geometry.boundingBox!.min.y;
      const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
      const planes = ringPlanes(source).slice(1, -1); // 去端环（撕裂/锯切端面缘）
      expect(planes.length).toBeGreaterThanOrEqual(3);
      for (const plane of planes) {
        const bottom = plane.reduce((lo, vi) => Math.min(lo, pos.getY(vi)), Infinity);
        expect(bottom, `槽 ${slot} 环带 x=${pos.getX(plane[0]!).toFixed(2)} 底缘连续贴地`).toBeLessThanOrEqual(
          minY + 0.7 * m.diameter + 1e-9,
        );
      }
    }
  });

  it('风倒槽（1）：冠段接触（P2 树冠端着地）+ 根端环带抬起（P2 门式翻起——长轴微斜整体躺卧）', () => {
    const slot = 1;
    const m = deriveDeadwoodMorph(slot, canonicalSeed(slot));
    const source = buildTracked({ seed: canonicalSeed(slot) });
    source.geometry.computeBoundingBox();
    const minY = source.geometry.boundingBox!.min.y;
    const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
    const planes = ringPlanes(source);
    const bottomOf = (plane: number[]): number => plane.reduce((lo, vi) => Math.min(lo, pos.getY(vi)), Infinity);
    for (const plane of planes.slice(-3)) {
      expect(bottomOf(plane), '风倒槽冠段环带接地').toBeLessThanOrEqual(minY + 0.7 * m.diameter + 1e-9);
    }
    expect(bottomOf(planes[1]!), '风倒槽根端环带抬起（根盘门式——非全长贴地的抬起端语义）').toBeGreaterThan(
      minY + 0.25 * m.diameter,
    );
  });
});

describe('体量域与域界（DB44 45° 权威界——任务书裁决位 7，族门预埋）', () => {
  it('全槽采样大头径 ⊂ 城市带 [0.10, 0.40]（Spec #6）', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      for (let s = 0; s < 100; s++) {
        const m = deriveDeadwoodMorph(slot, s * 2654435761 + 12345);
        expect(m.diameter, `槽 ${slot} D ⊂ 城市径级带`).toBeGreaterThanOrEqual(0.1 - 1e-9);
        expect(m.diameter).toBeLessThanOrEqual(0.4 + 1e-9);
      }
    }
  });

  it('躺卧域界 proxy：X 展幅 ≥1.4×Y 展幅（水平主导——>45° 偏离垂直）且 Z ≤ X；X ∈ [L, L+0.75D]', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      const m = deriveDeadwoodMorph(slot, canonicalSeed(slot));
      const source = buildTracked({ seed: canonicalSeed(slot) });
      source.geometry.computeBoundingBox();
      const bb = source.geometry.boundingBox!;
      const xExt = bb.max.x - bb.min.x;
      const yExt = bb.max.y - bb.min.y;
      const zExt = bb.max.z - bb.min.z;
      expect(xExt, `槽 ${slot} 水平主导（躺卧读向 vs 树桩竖桩 ≤45° 域界）`).toBeGreaterThanOrEqual(1.4 * yExt);
      expect(zExt, `槽 ${slot} 侧向不超长轴`).toBeLessThanOrEqual(xExt + 1e-9);
      expect(xExt, `槽 ${slot} X 展幅 ≥ 干长 L`).toBeGreaterThanOrEqual(m.length - 1e-6);
      expect(xExt, `槽 ${slot} X 展幅 ≤ L + 0.75D（断口坡降包络）`).toBeLessThanOrEqual(m.length + 0.75 * m.diameter + 1e-6);
    }
  });
});

describe('双卡消费（皮变断面不变——D44 同则移植 + 断面恒色）', () => {
  it('缺省路径 = default 卡皮底材：灰褐 #6e6357 / roughness 0.92（Ⅰ–Ⅱ 新鲜皮——色值语言对齐 tree_stump）', () => {
    const mats = materialsOf(buildTracked());
    expect(mats[0]!.color.getHexString()).toBe('6e6357');
    expect(mats[0]!.roughness).toBeCloseTo(0.92, 6);
    const explicit = materialsOf(buildTracked({ preset: DEFAULT_COLOR_PRESET_ID }));
    expect(explicit[0]!.color.getHexString()).toBe('6e6357');
  });

  it('decayed 卡皮底材：暗灰褐 #57524b / roughness 0.97（Ⅲ–Ⅴ 腐朽皮——剥落谱/苔覆归 Step 2）', () => {
    const mats = materialsOf(buildTracked({ seed: canonicalSeed(1), preset: 'decayed' }));
    expect(mats[0]!.color.getHexString()).toBe('57524b');
    expect(mats[0]!.roughness).toBeCloseTo(0.97, 6);
  });

  it('断面恒色不入卡：组 1 底材两卡同值 #c8b892（浅黄白新茬锚——stump-face 承接位）', () => {
    const fresh = materialsOf(buildTracked({ seed: canonicalSeed(3) }));
    const decayed = materialsOf(buildTracked({ seed: canonicalSeed(3), preset: 'decayed' }));
    expect(fresh[1]!.color.getHexString()).toBe('c8b892');
    expect(decayed[1]!.color.getHexString()).toBe('c8b892');
    expect(fresh[1]!.roughness).toBeCloseTo(0.85, 6);
    expect(decayed[1]!.roughness).toBeCloseTo(0.85, 6);
  });

  it('皮变断面不变·几何面：跨两卡 geometry 逐位同构（position/index 全等 + 同面数）', () => {
    const seed = canonicalSeed(1); // 含根盘最重结构槽——分层结构跨卡证据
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

  it('分区组数恒定：全槽全卡组数 = 2（分区数不随槽随卡变——027.2 先例）+ 全组 metalness 0', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      for (const preset of [undefined, 'decayed']) {
        const source = buildTracked({ seed: canonicalSeed(slot), preset });
        expect(source.geometry.groups, `槽 ${slot} 卡 ${preset ?? 'default'} 组数恒 2`).toHaveLength(2);
        const mats = materialsOf(source);
        expect(mats).toHaveLength(2);
        for (const mat of mats) expect(mat.metalness, '木本残体零金属').toBe(0);
      }
    }
  });
});

describe('面数账与端面绕向（Step 2 配方/光照前提）', () => {
  it('结构计数锁：槽 0–5 = 600/788/470/520/520/324 tri + 分组账；单槽 ≤1500 线 + ≤ meta.triangleCount', () => {
    const expected = [600, 788, 470, 520, 520, 324];
    const expectedGroups: [number, number][] = [
      [400, 200], [688, 100], [280, 190], [320, 200], [320, 200], [216, 108],
    ];
    let max = 0;
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      const source = buildTracked({ seed: canonicalSeed(slot) });
      const tris = trianglesOf(source);
      expect(tris, `槽 ${slot} 面数账`).toBe(expected[slot]);
      expect(groupTrianglesOf(source, 0), `槽 ${slot} 皮组面数`).toBe(expectedGroups[slot]![0]);
      expect(groupTrianglesOf(source, 1), `槽 ${slot} 断面组面数`).toBe(expectedGroups[slot]![1]);
      expect(tris).toBeLessThanOrEqual(1500);
      expect(tris).toBeLessThanOrEqual(meta.triangleCount!);
      max = Math.max(max, tris);
    }
    expect(max).toBe(meta.triangleCount); // 声明 = 实测上界
  });

  it('端面绕向 sanity：锯切/撕裂断面法线朝外（大头端 −X / 梢端 +X——computeVertexNormals 绕向前提）', () => {
    // 锯切槽（3/4）：近平端面 → 严格符号；撕裂槽（0/5）：台阶面 → 宽松符号；槽 1 仅梢端；槽 2 弦面另测
    const cases: { slot: number; butt: boolean; far: boolean; strict: boolean }[] = [
      { slot: 0, butt: true, far: true, strict: false },
      { slot: 1, butt: false, far: true, strict: false },
      { slot: 3, butt: true, far: true, strict: true },
      { slot: 4, butt: true, far: true, strict: true },
      { slot: 5, butt: true, far: true, strict: false },
    ];
    for (const c of cases) {
      const source = buildTracked({ seed: canonicalSeed(c.slot) });
      source.geometry.computeBoundingBox();
      const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
      const nrm = source.geometry.getAttribute('normal') as THREE.BufferAttribute;
      const ids = groupVertexIds(source, 1);
      const midX = (source.geometry.boundingBox!.max.x + source.geometry.boundingBox!.min.x) / 2;
      const check = (filter: (x: number) => boolean, sign: number, label: string): void => {
        let sum = 0;
        let n = 0;
        for (const vi of ids) {
          if (filter(pos.getX(vi))) {
            sum += nrm.getX(vi);
            n++;
          }
        }
        expect(n, `槽 ${c.slot} ${label} 端面顶点存在`).toBeGreaterThan(0);
        const mean = (sum / n) * sign; // 朝外符号归一（大头端 ×(−1) / 梢端 ×(+1)）
        if (c.strict) expect(mean, `槽 ${c.slot} ${label} 锯切面法线朝外`).toBeGreaterThan(0.5);
        else expect(mean, `槽 ${c.slot} ${label} 撕裂面法线朝外（台阶宽松符号）`).toBeGreaterThan(0);
      };
      if (c.butt) check((x) => x < midX, -1, '大头');
      if (c.far) check((x) => x > midX, 1, '梢');
    }
  });
});

describe('uv 域与苔覆帧对齐（Spec §6 上面主导梯度带的帧前提——Step 2 依赖）', () => {
  it('uv 满 [0,1]²：全槽 u/v 域覆盖（干身 u=ψ 周向 / v=沿轴；端面 v=ρ；弦面 u=t）', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      const uv = buildTracked({ seed: canonicalSeed(slot) }).geometry.getAttribute('uv') as THREE.BufferAttribute;
      let uMin = 1, uMax = 0, vMin = 1, vMax = 0;
      for (let i = 0; i < uv.count; i++) {
        uMin = Math.min(uMin, uv.getX(i));
        uMax = Math.max(uMax, uv.getX(i));
        vMin = Math.min(vMin, uv.getY(i));
        vMax = Math.max(vMax, uv.getY(i));
      }
      expect(uMin).toBeGreaterThanOrEqual(-1e-6);
      expect(uMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(vMin).toBeGreaterThanOrEqual(-1e-6);
      expect(vMax).toBeLessThanOrEqual(1 + 1e-6);
      expect(uMax - uMin, `槽 ${slot} u 域满幅`).toBeGreaterThan(0.9);
      expect(vMax - vMin, `槽 ${slot} v 域满幅`).toBeGreaterThan(0.9);
    }
  });

  it('苔覆帧对齐（非 split 槽）：内部环带顶点 u ≈ 0.5（重力上面恒定帧——周向梯度材质前提）', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      if (DEADWOOD_SLOTS[slot]!.form === 'split') continue;
      const source = buildTracked({ seed: canonicalSeed(slot) });
      const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
      const uv = source.geometry.getAttribute('uv') as THREE.BufferAttribute;
      const planes = ringPlanes(source).slice(2, -2); // 中段环带（避开端效应衰减域）
      expect(planes.length).toBeGreaterThanOrEqual(1);
      for (const plane of planes) {
        let topId = plane[0]!;
        for (const vi of plane) if (pos.getY(vi) > pos.getY(topId)) topId = vi;
        expect(
          Math.abs(uv.getX(topId) - 0.5),
          `槽 ${slot} 环带 x=${pos.getX(plane[0]!).toFixed(2)} 顶点 u≈0.5（重力上面帧）`,
        ).toBeLessThanOrEqual(0.09);
      }
    }
  });

  it('缝位落底：内部环带底点 u ∈ [0,0.12]∪[0.88,1]（环绕缝在接地侧——苔覆带避让前提）', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      const source = buildTracked({ seed: canonicalSeed(slot) });
      const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
      const uv = source.geometry.getAttribute('uv') as THREE.BufferAttribute;
      const planes = ringPlanes(source).slice(2, -2);
      expect(planes.length).toBeGreaterThanOrEqual(1);
      for (const plane of planes) {
        let botId = plane[0]!;
        for (const vi of plane) if (pos.getY(vi) < pos.getY(botId)) botId = vi;
        const botU = uv.getX(botId);
        expect(
          botU <= 0.12 || botU >= 0.88,
          `槽 ${slot} 环带 x=${pos.getX(plane[0]!).toFixed(2)} 底点 u 在缝侧（${botU.toFixed(3)}）`,
        ).toBe(true);
      }
    }
  });

  it('split 槽（2）：弦面（组 1）达全局最高（D 形半壳弦面朝上——P1 纵裂两半读向）', () => {
    const slot = 2;
    const source = buildTracked({ seed: canonicalSeed(slot) });
    source.geometry.computeBoundingBox();
    const maxY = source.geometry.boundingBox!.max.y;
    const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
    let faceTop = -Infinity;
    for (const vi of groupVertexIds(source, 1)) faceTop = Math.max(faceTop, pos.getY(vi));
    expect(faceTop, '弦面组达全局最高（裂面朝上）').toBeGreaterThanOrEqual(maxY - 0.005);
  });

  it('split 槽弦面 uv 折叠：近弦中列 v≈0.2（采样最小）与劈缘 v=1 对称成对（v = 2|弦位−0.5|——stump-face 心材暗带沿弦中的读向前提）', () => {
    const slot = 2;
    const source = buildTracked({ seed: canonicalSeed(slot) });
    source.geometry.computeBoundingBox();
    const pos = source.geometry.getAttribute('position') as THREE.BufferAttribute;
    const uv = source.geometry.getAttribute('uv') as THREE.BufferAttribute;
    const bb = source.geometry.boundingBox!;
    const midX = (bb.max.x + bb.min.x) / 2;
    const xSpan = bb.max.x - bb.min.x;
    // 中段 30% 的组 1 顶点唯一属弦面（端面 cap 在 x 极值区——撕裂坡降 0.3–0.6×D 不可达中段）
    const ids = [...groupVertexIds(source, 1)].filter((vi) => Math.abs(pos.getX(vi) - midX) < xSpan * 0.15);
    expect(ids.length).toBeGreaterThanOrEqual(3);
    // 按 u（= t 沿轴）分行；cc=5 偶数采样列不含 s=0.5 ⇒ 折叠最小采样值 = 2|0.4−0.5| = 0.2
    const rows = new Map<number, number[]>();
    for (const vi of ids) {
      const u = Math.round(uv.getX(vi) * 1000) / 1000;
      const row = rows.get(u);
      if (row) row.push(vi);
      else rows.set(u, [vi]);
    }
    expect(rows.size).toBeGreaterThanOrEqual(3); // 中段 ≥3 行弦面站位
    for (const [u, row] of rows) {
      const zMid = row.reduce((s, vi) => s + pos.getZ(vi), 0) / row.length;
      const sorted = [...row].sort((a, b) => Math.abs(pos.getZ(a) - zMid) - Math.abs(pos.getZ(b) - zMid));
      const centerV = uv.getY(sorted[0]!);
      const edgeV = uv.getY(sorted[sorted.length - 1]!);
      expect(centerV, `行 u=${u} 近弦中列 v=0.2（采样最小——心带侧）`).toBeCloseTo(0.2, 5);
      expect(edgeV, `行 u=${u} 劈缘列 v=1（rim 侧）`).toBeCloseTo(1.0, 5);
      expect(centerV).toBeLessThan(edgeV); // 周向越靠弦中 v 越小（折叠单调——心材暗带沿弦中）
      // 折叠对称：|z−zMid| 同距的采样对（距离排序相邻对）v 相等（s 与 1−s 折叠同值
      // ——劈裂面环迹镜像帧）+ 跨对严格递增（沿弦越向外 v 越大）
      const sortedV = sorted.map((vi) => Math.round(uv.getY(vi) * 1e4) / 1e4);
      for (let k = 0; k + 1 < sortedV.length; k += 2) {
        expect(sortedV[k], `行 u=${u} 第 ${k / 2} 对等距采样 v 相等（折叠对称）`).toBe(sortedV[k + 1]);
        if (k + 2 < sortedV.length) {
          expect(sortedV[k + 1], `行 u=${u} 跨对递增（沿弦向外 v 增）`).toBeLessThan(sortedV[k + 2]);
        }
      }
    }
  });
});

describe('Step 2 配方接线（stump 三配方承接裁定落位——键级断言后补兑现）', () => {
  /** 是否挂注入（自有 onBeforeCompile；原生材质只有原型上的 no-op 方法） */
  const isInjected = (material: THREE.Material): boolean =>
    Object.prototype.hasOwnProperty.call(material, 'onBeforeCompile');

  it('双卡键级：default → facility:stump-bark（直复用——camphor 皮语言域）、decayed → facility:deadwood-bark-decayed（苔覆 u 域梯度带新键）；断面两卡共享 facility:stump-face（直复用）', () => {
    const fresh = materialsOf(buildTracked({ seed: canonicalSeed(0) }));
    const decayed = materialsOf(buildTracked({ seed: canonicalSeed(0), preset: 'decayed' }));
    expect(fresh[0]!.customProgramCacheKey()).toBe('facility:stump-bark'); // 直复用承证（与 asset_tree_stump 共 program——设计内去重）
    expect(decayed[0]!.customProgramCacheKey()).toBe('facility:deadwood-bark-decayed'); // 覆位语境反转 ⇒ 新键
    expect(fresh[1]!.customProgramCacheKey()).toBe('facility:stump-face'); // 断面直复用两卡共享键
    expect(decayed[1]!.customProgramCacheKey()).toBe('facility:stump-face');
  });

  it('全槽全卡注入面：两组材质挂 onBeforeCompile + USE_UV + facility 前缀键（Step 2 接管纯底材）', () => {
    for (let slot = 0; slot < DEADWOOD_SLOTS.length; slot++) {
      for (const preset of [undefined, 'decayed']) {
        for (const material of materialsOf(buildTracked({ seed: canonicalSeed(slot), preset }))) {
          expect(isInjected(material), `槽 ${slot} 卡 ${preset ?? 'default'} 应挂注入`).toBe(true);
          expect(material.defines?.USE_UV, 'vUv 通路打开').toBe('');
          expect(material.customProgramCacheKey().startsWith('facility:'), 'facility program 键').toBe(true);
        }
      }
    }
  });
});
