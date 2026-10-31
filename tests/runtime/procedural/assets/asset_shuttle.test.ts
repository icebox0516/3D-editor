/**
 * tests/runtime/procedural/assets/asset_shuttle.test.ts —— 接驳车资产测试（T026.3 车辆批二）。
 *
 * 覆盖（D40 五者准入：契约转正批第三消费者 + size:1 卡链第六消费者 + 园区电动
 * 接驳车尺寸域承重〔单厢构型首证〕）：
 * - 族级一致性断言**全部走 vehicleFamilyHarness**（接地 / 分层对齐 / 所有权 /
 *   车变轮不变色卡链 / size:1 闸门 / 变体纪律 / 契约结构守护——禁逐成员复制，D49 #4；
 *   消费指引 = harness 头注「新成员消费指引」）；
 * - 本文件只留**本资产语义面**：Spec @1.0 §接驳车 电动带承重值（带常量唯一来源
 *   = Spec，本地声明喂 harness 机制面）+ 单厢身份锚（hoodRatio 退化带、高/轮径
 *   ≈4.0 高顶、窄体）+ 契约转正后字段数锁（27）。
 * 边界：sourceKey 分桶/缓存共享/resolvePoolKey 收口归 Step 3 主代理
 *      （ginkgoPresetPipeline 通用能力已覆盖，不复制）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { build, meta, SHUTTLE_PROFILE } from '../../../../src/runtime/procedural/assets/asset_shuttle.asset';
import {
  assertBboxInBand,
  assertGrounding,
  assertLayersAligned,
  assertOwnershipFreshness,
  assertPaintCardChain,
  assertProfileContract,
  assertSingleSlotCardGate,
  assertTriangleLedger,
  assertVariantDiscipline,
  createVehicleBuildTracker,
} from '../../../support/procedural-vehicle/vehicleFamilyHarness';

/** Spec @1.0 §接驳车 2 电动带承重带（长/宽/高，米；ε 0.01 容端部灯组微出——宽列窄上界） */
const SHUTTLE_BAND = {
  length: [4.27, 5.02] as [number, number],
  width: [1.44, 1.51] as [number, number],
  height: [1.95, 2.08] as [number, number],
  epsilon: 0.01,
};

/** 三卡车漆锚（Spec §接驳车 4——工业漆候选区间取值〔非实测锚标档〕；与资产 PAINT_PRESETS 对账） */
const PAINT_ANCHORS: Record<string, string> = {
  default: 'eff1f3',
  green: '4a9786',
  yellow: 'e8c22e',
};

const tracker = createVehicleBuildTracker(build);
afterEach(() => tracker.disposeAll());

describe('接驳车尺寸域与身份承重（Spec @1.0 §接驳车 电动带）', () => {
  it('bbox 落电动接驳带（harness 机制面 × 本资产 Spec 带值）', () => {
    assertBboxInBand(tracker.build(), SHUTTLE_BAND, 'asset_shuttle');
  });

  it('轮胎接地语义 minY = 0 + 面数线 ≤6000 + meta.triangleCount 同源', () => {
    const source = tracker.build();
    assertGrounding(source, 'asset_shuttle');
    assertTriangleLedger(source, meta, 6000, 'asset_shuttle');
  });
});

describe('单厢构型身份锚（Spec §接驳车 1 邻类差分①②③）', () => {
  it('机舱段退化：hoodRatio ∈ 0.08–0.15（单厢平头退化带）', () => {
    expect(SHUTTLE_PROFILE.hoodRatio).toBeGreaterThanOrEqual(0.08);
    expect(SHUTTLE_PROFILE.hoodRatio).toBeLessThanOrEqual(0.15);
  });

  it('高顶小轮：高/轮径 ∈ 3.9–4.1（≈4.0 四车类最高比值——场内小轮独立特征位）', () => {
    const ratio = SHUTTLE_PROFILE.height / SHUTTLE_PROFILE.wheelDiameter;
    expect(ratio).toBeGreaterThanOrEqual(3.9);
    expect(ratio).toBeLessThanOrEqual(4.1);
  });

  it('窄体：实测宽 ≤1.55（场内车不受公路外廓约束——vs 轿车/SUV 1.84+ / 货车 2.15）', () => {
    const source = tracker.build();
    source.geometry.computeBoundingBox();
    const bb = source.geometry.boundingBox!;
    expect(bb.max.z - bb.min.z).toBeLessThanOrEqual(1.55);
  });
});

describe('契约转正消费（VehicleShapeProfile 定稿——第三消费者）', () => {
  it('契约纪律：27 叶子字段有限正数 + 悬置互恰 + 三段比和为 1（harness 结构守护）', () => {
    assertProfileContract(SHUTTLE_PROFILE, 27, 'SHUTTLE_PROFILE');
  });
});

describe('build 语义与分层对齐（族级断言 harness 消费）', () => {
  it('两次调用 geometry 与 material 均为新实例（无模块级共享）', () => {
    assertOwnershipFreshness(tracker.build(), tracker.build(), 'asset_shuttle');
  });

  it('material 数组形态与 groups 逐一对齐（9 组分层：车漆/顶棚/玻璃/座椅/头灯/尾灯/塑件/轮胎/轮毂）', () => {
    assertLayersAligned(tracker.build(), 9, 'asset_shuttle');
  });
});

describe('车漆色卡消费（车变轮不变，harness 色卡链全套）', () => {
  it('色卡链全套：缺省一致 + 逐卡色锚 + 跨卡几何逐位同构 + 唯一差异 = 车漆组 + 未知卡归默认 + swatch 同源', () => {
    assertPaintCardChain(tracker, meta, PAINT_ANCHORS, 0, 'asset_shuttle');
  });

  it('size:1 闸门声明 + 变体纪律（scaleJitter 0 比例身份承重 + 朝向全向）', () => {
    assertSingleSlotCardGate(meta, 'asset_shuttle');
    assertVariantDiscipline(meta, 'asset_shuttle');
  });
});
