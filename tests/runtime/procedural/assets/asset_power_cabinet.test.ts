/**
 * tests/runtime/procedural/assets/asset_power_cabinet.test.ts —— 配电柜资产
 * 测试（T028.3 建筑件域第三成员：构件契约第三消费者〔组交集 + 字段级部分消
 * 费〕——构件间关系约束域 + taxonomy/presets 契约 + 几何计数 + 确定性 + 色
 * 卡消费的资产侧验证）。
 *
 * 覆盖（D40 五者准入 = 新资产新结构/参数语义面；组织沿 asset_pergola.test.ts
 * 先例、内容按本资产语义——architecture Workflow §Step 1 构件关系断言义务；
 * GAP-H 裁定前维持资产侧自有断言〔任务书待裁决位 1 三选一归主代理〕）：
 * - 构件关系域断言（尺度锚承重面，Spec @1.0 §2 ★锚——错尺度即失真）：柜体
 *   三轴主带 + 高宽比 2–2.4 + 基座 ≥0.2 国标强条 + 檐出挑 5–8% + 门宽 ≈95% +
 *   门通高 + 百叶带位（中下段带 + 组内条数 5–8）+ 警示组合位（25–30% 门宽 +
 *   中上部带）+ 带位/标识位不重叠跨组约束 + **clearHeight 不消费负断言**
 *   （无通行/无入驻净空——廊架通行/岗亭入驻/配电柜检修三谱位分化承重）；
 * - 高度链一致性（基座 + 柜体 + 檐板 = 总高）+ 就位语义（基座贴地 minY=0）；
 * - 几何计数与分层恒等：216 tri = meta.triangleCount + 六层 groups 逐层计数
 *   （Step 2 材质接线依赖面）+ 包围盒实测落 proceduralProfile 声明带；
 * - 确定性（D19 语义）：静态直构无 rng——两次 build 逐位全等 + seed 参数不消费；
 * - 色卡消费（D44——板变框不变）：跨卡几何逐位同构（presetSplitsGeometry 不
 *   声明）+ 板面组随卡变 / 其余五层跨卡恒定 + 未知卡防御回退默认卡 + swatch
 *   与底色同源；
 * - taxonomy/presets 契约（资产侧锁）：architecture/structure 第三消费者
 *   （既有值）+ presets 双卡（含 default）+ shapeFamily {size:1} 声明闸门 +
 *   scaleJitter 0 显式（产品定型谱尺度身份承重）。
 * 边界：族级共享断言零复制（EXPECTED_TAXONOMY/EXPECTED_PRESETS 锁表、注册
 *      计数接线归 Step 3 主代理机械面——本文件已含 FAMILY_MAJOR 最小编译
 *      强制配对行）；sourceKey 分桶/缓存共享归 T024 体系测试。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { build, meta, POWER_CABINET_PROFILE as P } from '../../../../src/runtime/procedural/assets/asset_power_cabinet.asset';
import {
  ASSET_TAXONOMY_CATEGORIES,
  ASSET_TAXONOMY_FAMILIES,
  DEFAULT_COLOR_PRESET_ID,
} from '../../../../src/domain/assets';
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

function materialsOf(source: InstanceSource): THREE.MeshStandardMaterial[] {
  expect(Array.isArray(source.material), '材质分层（数组形态，0 板面 / 1 深色 / 2 五金 / 3 基座 / 4 警示黄 / 5 标识白）').toBe(true);
  return source.material as THREE.MeshStandardMaterial[];
}

function trianglesOf(source: InstanceSource): number {
  return source.geometry.getIndex()!.count / 3;
}

/** 确定性比较：index 与全部 attributes 逐位相等（静态直构零 rng 验证） */
function geometriesIdentical(a: THREE.BufferGeometry, b: THREE.BufferGeometry): boolean {
  const indexA = a.getIndex()!;
  const indexB = b.getIndex()!;
  if (indexA.count !== indexB.count) return false;
  for (let i = 0; i < indexA.count; i++) if (indexA.getX(i) !== indexB.getX(i)) return false;
  for (const name of Object.keys(a.attributes)) {
    const attrA = a.getAttribute(name) as THREE.BufferAttribute;
    const attrB = b.getAttribute(name) as THREE.BufferAttribute | undefined;
    if (!attrB || attrA.count !== attrB.count) return false;
    for (let i = 0; i < attrA.count; i++) if (attrA.getX(i) !== attrB.getX(i)) return false;
    if (attrA.itemSize > 1) {
      for (let i = 0; i < attrA.count; i++) if (attrA.getY(i) !== attrB.getY(i)) return false;
    }
    if (attrA.itemSize > 2) {
      for (let i = 0; i < attrA.count; i++) if (attrA.getZ(i) !== attrB.getZ(i)) return false;
    }
  }
  return true;
}

describe('asset_power_cabinet（配电柜——建筑件域第三成员/契约第三消费者）', () => {
  it('构件关系域断言（尺度锚承重面）：三轴主带/高宽比/基座强条/檐出挑/门宽占比/百叶带位/警示位 + clearHeight 不消费', () => {
    // 柜体三轴：产品定型谱主带（Spec §2 #4——W0.6–1.35 / H1.2–1.9 / D0.35–0.7）
    expect(P.bodyWidth).toBeGreaterThanOrEqual(0.6);
    expect(P.bodyWidth).toBeLessThanOrEqual(1.35);
    expect(P.bodyHeight).toBeGreaterThanOrEqual(1.2);
    expect(P.bodyHeight).toBeLessThanOrEqual(1.9);
    expect(P.bodyDepth).toBeGreaterThanOrEqual(0.35);
    expect(P.bodyDepth).toBeLessThanOrEqual(0.7);
    // 高宽比 2–2.4:1（偏高瘦——Spec §摘要 3 P2 双问 Verified）
    const aspect = P.bodyHeight / P.bodyWidth;
    expect(aspect).toBeGreaterThanOrEqual(2.0);
    expect(aspect).toBeLessThanOrEqual(2.4);
    // 基座出露高：GB 50054-2011 4.2.1 室外 ≥0.2 强条 + 主形制带 0.2–0.3（Spec §2 #1）
    expect(P.baseHeight).toBeGreaterThanOrEqual(0.2);
    expect(P.baseHeight).toBeLessThanOrEqual(0.3);
    // 檐板四周出挑 ≈柜高 5–8%（Spec §2 #18 P1 双问）
    const eaveRatio = P.eaveOverhang / P.bodyHeight;
    expect(eaveRatio).toBeGreaterThanOrEqual(0.05);
    expect(eaveRatio).toBeLessThanOrEqual(0.08);
    // 门扇 = 正面主语言：单门档门宽 ≈正面宽 95%（Spec §2 #14 P1 双问——护栏 [0.90,0.97] 容差）
    const doorWidthRatio = P.doorWidth / P.bodyWidth;
    expect(doorWidthRatio).toBeGreaterThanOrEqual(0.9);
    expect(doorWidthRatio).toBeLessThanOrEqual(0.97);
    // 门位正面通高（Spec §1——柜体全封闭无窗墙区分；≥90% 通高读向）
    expect(P.doorHeight / P.bodyHeight).toBeGreaterThanOrEqual(0.9);
    // 百叶带位：立面中下段（Spec §2 #17——1/3–3/5 带读向 + [Q4] 门下部读向折中：
    // 带底 18–40% / 带顶 40–62% / 带高 22–36% 柜体高）
    const bandBottomRatio = P.louverBandBottom / P.bodyHeight;
    const bandTopRatio = (P.louverBandBottom + P.louverBandHeight) / P.bodyHeight;
    const bandHeightRatio = P.louverBandHeight / P.bodyHeight;
    expect(bandBottomRatio).toBeGreaterThanOrEqual(0.18);
    expect(bandBottomRatio).toBeLessThanOrEqual(0.4);
    expect(bandTopRatio).toBeGreaterThanOrEqual(0.4);
    expect(bandTopRatio).toBeLessThanOrEqual(0.62);
    expect(bandHeightRatio).toBeGreaterThanOrEqual(0.22);
    expect(bandHeightRatio).toBeLessThanOrEqual(0.36);
    // 组内条数带 5–8（[P3] 双问带——叶片数为派生量，与 build 同式）
    const slatCount = Math.floor((P.louverBandHeight - P.slatHeight) / P.slatSpacing) + 1;
    expect(slatCount).toBeGreaterThanOrEqual(5);
    expect(slatCount).toBeLessThanOrEqual(8);
    // 警示组合位：组合宽 ≈门宽 25–30%（Spec §2 #16 P1 双问）+ 门面中上部带
    //（[P1] 50%〔无百叶出厂态〕↔ [Q4] 2/3——护栏 [0.5,0.68]）
    const signageWidthRatio = P.signageWidth / P.doorWidth;
    expect(signageWidthRatio).toBeGreaterThanOrEqual(0.25);
    expect(signageWidthRatio).toBeLessThanOrEqual(0.3);
    const signageCenterRatio = P.signageCenterHeight / P.bodyHeight;
    expect(signageCenterRatio).toBeGreaterThanOrEqual(0.5);
    expect(signageCenterRatio).toBeLessThanOrEqual(0.68);
    // 跨组一致性：警示组合下缘在百叶带上方 ≥4cm（带中下段 ↔ 组合中上部不重叠——
    // 0.04 = 牌高量级余量，牌高非契约位）
    expect(P.louverBandBottom + P.louverBandHeight + 0.04).toBeLessThanOrEqual(P.signageCenterHeight);
    // 谱位分化负断言：无通行/无入驻净空——不消费 clearHeight（廊架通行 2.2–2.8 ↔
    // 岗亭值守内空 2.2–2.4 ↔ 配电柜检修操作面，Spec §6 三谱位；契约层消费为
    // 域界判据第三线承重——对账记档见 pergolaShapeProfile 头注）
    expect('clearHeight' in P).toBe(false);
  });

  it('高度链一致性：几何 maxY = 基座 + 柜体 + 檐板（float32 顶点精度 6 位小数）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const boundingBox = source.geometry.boundingBox!;
    const chainTop = P.baseHeight + P.bodyHeight + P.capHeight;
    expect(boundingBox.max.y).toBeCloseTo(chainTop, 6);
  });

  it('就位语义：基座贴地 minY = 0（建筑件接地承重面，不悬浮）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    expect(source.geometry.boundingBox!.min.y).toBeCloseTo(0, 9);
  });

  it('几何计数与分层恒等：216 tri = meta.triangleCount；六层 groups 逐层计数（36/120/24/12/12/12）', () => {
    const source = buildTracked();
    expect(trianglesOf(source)).toBe(216);
    expect(meta.triangleCount).toBe(216);
    // 同面预合并合批档：层内无 groups 中间体 → 层间组合 = 6 groups（分层表语义）
    const groups = source.geometry.groups;
    expect(groups).toHaveLength(6);
    const expectedLayerCounts = [36, 120, 24, 12, 12, 12]; // 0 板面 3 部件 / 1 深色 10 部件 / 2 五金 2 部件 / 3 基座 / 4 警示黄 / 5 标识白（Box 12 tri + 三角棱柱 12 tri）
    for (let i = 0; i < groups.length; i++) {
      expect(groups[i].materialIndex).toBe(i);
      expect(groups[i].count / 3).toBe(expectedLayerCounts[i]);
    }
    expect(materialsOf(source)).toHaveLength(6);
  });

  it('包围盒实测落 proceduralProfile 声明带（assetTaxonomy ε=0.01 同口径）', () => {
    const source = buildTracked();
    source.geometry.computeBoundingBox();
    const { boundingBox } = source.geometry;
    const box = boundingBox!;
    const height = box.max.y - box.min.y;
    const widthX = box.max.x - box.min.x;
    const depthZ = box.max.z - box.min.z;
    const width = Math.max(widthX, depthZ); // 宽 = 水平展幅 max(X, Z) 口径
    expect(Math.abs(height - meta.proceduralProfile!.heightRange!.max)).toBeLessThanOrEqual(0.01);
    expect(Math.abs(width - meta.proceduralProfile!.widthRange!.max)).toBeLessThanOrEqual(0.01);
    // 展幅方向账目：X = 檐板展幅（柜宽 + 双出挑）0.90 主导 / Z = 檐板进深 0.60
    expect(widthX).toBeCloseTo(0.9, 6);
    expect(depthZ).toBeCloseTo(0.6, 6);
  });

  it('确定性（D19）：两次 build 逐位全等；seed 参数不消费（静态直构零 rng）', () => {
    const first = buildTracked();
    const second = buildTracked();
    expect(geometriesIdentical(first.geometry, second.geometry)).toBe(true);
    const seeded = buildTracked({ seed: 987654321 });
    expect(geometriesIdentical(first.geometry, seeded.geometry)).toBe(true);
  });

  it('色卡消费（板变框不变）：跨卡几何恒等 + 板面随卡变 + 其余五层跨卡恒定 + 未知卡防御 + swatch 同源', () => {
    const defaultSource = buildTracked();
    const defaultPanel = materialsOf(defaultSource)[0];
    const defaultRest = materialsOf(defaultSource).slice(1).map((material) => material.color.getHexString());

    // 跨卡几何逐位同构（presetSplitsGeometry 不声明——跨卡共享几何结构性成立）
    const greenSource = buildTracked({ preset: 'teal-green' });
    expect(geometriesIdentical(defaultSource.geometry, greenSource.geometry)).toBe(true);
    // 板面组（0）随卡变 / 其余五层跨卡恒定——D44「板变色带/框架/警示件不变」
    const greenPanel = materialsOf(greenSource)[0];
    expect(greenPanel.color.getHexString()).not.toBe(defaultPanel.color.getHexString());
    expect(greenPanel.color.getHexString()).toBe('2dbea5'); // 青绿（Spec §2 #22——P3 终审 RGB 45,190,165）
    expect(materialsOf(greenSource).slice(1).map((material) => material.color.getHexString())).toEqual(defaultRest);

    // swatch 与底色同源（消费面验证：meta.presets 卡 ↔ build 底色逐一对应）
    for (const preset of meta.presets) {
      const cardSource = buildTracked({ preset: preset.id });
      expect(materialsOf(cardSource)[0].color.getHexString()).toBe(preset.swatch.replace('#', ''));
    }

    // 未知卡防御回退默认卡（读侧 resolveDeclaredPreset 之外的第二层防御）
    const unknownSource = buildTracked({ preset: 'nonexistent-card' });
    expect(materialsOf(unknownSource)[0].color.getHexString()).toBe(defaultPanel.color.getHexString());
    // 缺省路径 = 默认卡（默认卡零变化红线，D44 #8）
    expect(defaultPanel.color.getHexString()).toBe('c5c7c4'); // RAL 7035 电气灰（Spec §2 #21）
  });

  it('taxonomy/presets 契约（资产侧锁）：architecture/structure 第三消费者（既有值）+ 双卡 + shapeFamily 闸门 + scaleJitter 0', () => {
    // 建筑件域第三消费者（任务书待裁决位 6 倾向既有值——柜体语义新值无消费者证据；
    // EXPECTED_TAXONOMY 登表归 Step 3 接线）
    expect(meta.taxonomy.category).toBe('architecture');
    expect(meta.taxonomy.family).toBe('structure');
    expect(ASSET_TAXONOMY_CATEGORIES).toContain('architecture');
    expect(ASSET_TAXONOMY_FAMILIES).toContain('structure');
    // presets 双卡：default 首位 + 卡 id 唯一（浅灰电气灰 + 绿色域——Spec §2 #21/#22 Verified 建卡）
    expect(meta.presets.map((preset) => preset.id)).toEqual([DEFAULT_COLOR_PRESET_ID, 'teal-green']);
    expect(new Set(meta.presets.map((preset) => preset.id)).size).toBe(meta.presets.length);
    // shapeFamily {size:1} 声明闸门：presets 声明必须伴随（批 A 教训——缺声明色卡静默失效）
    expect(meta.shapeFamily).toEqual({ size: 1 });
    // scaleJitter 0 显式声明：柜体尺度/产品定型谱是身份承重面不做缩放抖动（域内同型先例）
    expect(meta.variants!.scaleJitter).toBe(0);
  });
});
