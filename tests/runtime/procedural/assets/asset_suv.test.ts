/**
 * tests/runtime/procedural/assets/asset_suv.test.ts —— SUV 资产测试（T026.3 车辆批二）。
 *
 * 覆盖（D40 五者准入：契约转正批第二消费者 + size:1 卡链第五消费者 + 中型 SUV
 * 尺寸域承重）：
 * - 族级一致性断言**全部走 vehicleFamilyHarness**（接地 / 分层对齐 / 所有权 /
 *   车变轮不变色卡链 / size:1 闸门 / 变体纪律 / 契约结构守护——禁逐成员复制，D49 #4；
 *   消费指引 = harness 头注「新成员消费指引」）；
 * - 本文件只留**本资产语义面**：Spec @1.0 §SUV 承重带值（带常量唯一来源 = Spec，
 *   本地声明喂 harness 机制面）+ SUV 身份锚（高/轮径带上移、离地空载谱位差、
 *   两厢 trunkRatio 低位）+ 契约转正后字段数锁（27）。
 * 边界：sourceKey 分桶/缓存共享/resolvePoolKey 收口归 Step 3 主代理
 *      （ginkgoPresetPipeline 通用能力已覆盖，不复制）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { build, meta, SUV_PROFILE } from '../../../../src/runtime/procedural/assets/asset_suv.asset';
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

/** Spec @1.0 §SUV 2 承重带（长/宽/高，米；ε 0.01 容端部灯组/包边环微出） */
const SUV_BAND = {
  length: [4.59, 4.97] as [number, number],
  width: [1.83, 1.93] as [number, number],
  height: [1.66, 1.75] as [number, number],
  epsilon: 0.01,
};

/** 六卡车漆锚（Spec §SUV 4——轿车同涂层体系实测簇映射；与资产 PAINT_PRESETS 对账，漂移即红） */
const PAINT_ANCHORS: Record<string, string> = {
  default: 'f6f7f9',
  black: '101318',
  gray: '83898f',
  silver: 'b8c0c4',
  red: '93151f',
  blue: '27437c',
};

const tracker = createVehicleBuildTracker(build);
afterEach(() => tracker.disposeAll());

describe('SUV 尺寸域与身份承重（Spec @1.0 §SUV 带）', () => {
  it('bbox 落 SUV 承重带（harness 机制面 × 本资产 Spec 带值）', () => {
    assertBboxInBand(tracker.build(), SUV_BAND, 'asset_suv');
  });

  it('轮胎接地语义 minY = 0 + 面数线 ≤6000 + meta.triangleCount 同源', () => {
    const source = tracker.build();
    assertGrounding(source, 'asset_suv');
    assertTriangleLedger(source, meta, 6000, 'asset_suv');
  });
});

describe('SUV 身份锚（vs 轿车谱位差分——Spec §SUV 1 邻类差分①）', () => {
  it('高/轮径 2.27–2.37（SUV 身份带上移段，vs 轿车 2.16–2.34）', () => {
    const ratio = SUV_PROFILE.height / SUV_PROFILE.wheelDiameter;
    expect(ratio).toBeGreaterThanOrEqual(2.27);
    expect(ratio).toBeLessThanOrEqual(2.37);
  });

  it('离地空载谱位差 ≥0.17（vs 轿车 0.13 典型带——高姿态身份锚）', () => {
    expect(SUV_PROFILE.rideHeight).toBeGreaterThanOrEqual(0.17);
  });

  it('两厢语义：trunkRatio 尾门段低位带 0.14–0.20（无独立行李箱台阶）+ 轴距/车长 0.57–0.60', () => {
    expect(SUV_PROFILE.trunkRatio).toBeGreaterThanOrEqual(0.14);
    expect(SUV_PROFILE.trunkRatio).toBeLessThanOrEqual(0.2);
    const wbRatio = SUV_PROFILE.wheelbase / SUV_PROFILE.length;
    expect(wbRatio).toBeGreaterThanOrEqual(0.57);
    expect(wbRatio).toBeLessThanOrEqual(0.6);
  });
});

describe('契约转正消费（VehicleShapeProfile 定稿——第二消费者）', () => {
  it('契约纪律：27 叶子字段有限正数 + 悬置互恰 + 三段比和为 1（harness 结构守护）', () => {
    assertProfileContract(SUV_PROFILE, 27, 'SUV_PROFILE');
  });
});

describe('build 语义与分层对齐（族级断言 harness 消费）', () => {
  it('两次调用 geometry 与 material 均为新实例（无模块级共享）', () => {
    assertOwnershipFreshness(tracker.build(), tracker.build(), 'asset_suv');
  });

  it('material 数组形态与 groups 逐一对齐（8 组分层：车漆/玻璃/头灯/尾灯/塑件/亮金属/轮胎/轮毂）', () => {
    assertLayersAligned(tracker.build(), 8, 'asset_suv');
  });
});

describe('车漆色卡消费（车变轮不变，harness 色卡链全套）', () => {
  it('色卡链全套：缺省一致 + 逐卡色锚 + 跨卡几何逐位同构 + 唯一差异 = 车漆组 + 未知卡归默认 + swatch 同源', () => {
    assertPaintCardChain(tracker, meta, PAINT_ANCHORS, 0, 'asset_suv');
  });

  it('size:1 闸门声明 + 变体纪律（scaleJitter 0 比例身份承重 + 朝向全向）', () => {
    assertSingleSlotCardGate(meta, 'asset_suv');
    assertVariantDiscipline(meta, 'asset_suv');
  });
});
