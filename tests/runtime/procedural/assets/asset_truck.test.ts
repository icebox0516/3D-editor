/**
 * tests/runtime/procedural/assets/asset_truck.test.ts —— 厢式货车资产测试（T026.3 车辆批二）。
 *
 * 覆盖（D40 五者准入：契约转正批第四消费者 + size:1 卡链第七消费者 + 4.2m 厢式
 * 轻卡公告级锚直用〔两段剪影首证〕）：
 * - 族级一致性断言**全部走 vehicleFamilyHarness**（接地 / 分层对齐 / 所有权 /
 *   车变轮不变色卡链 / size:1 闸门 / 变体纪律 / 契约结构守护——禁逐成员复制，D49 #4；
 *   消费指引 = harness 头注「新成员消费指引」）；
 * - 本文件只留**本资产语义面**：Spec @1.0 §货车 公告锚直用断言（悬置互恰三值 +
 *   车长硬上界）+ 两段剪影身份锚（厢体段 69.5% 公告算术、台阶上段 = bbox 高）+
 *   契约转正后字段数锁（27）。
 * 边界：sourceKey 分桶/缓存共享/resolvePoolKey 收口归 Step 3 主代理
 *      （ginkgoPresetPipeline 通用能力已覆盖，不复制）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { build, meta, TRUCK_PROFILE } from '../../../../src/runtime/procedural/assets/asset_truck.asset';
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

/** Spec @1.0 §货车 2 承重带（长/宽/高，米——主流厢式带；长上界 = 公告 5.995 硬上界 + 端部件微出 ε 0.035〔灯组/后门分线 proud〕） */
const TRUCK_BAND = {
  length: [5.98, 6.03] as [number, number],
  width: [2.1, 2.24] as [number, number],
  height: [2.85, 2.95] as [number, number],
  epsilon: 0.005,
};

/** 三卡驾驶室漆锚（Spec §货车 4——工业漆候选区间取值〔非实测锚标档〕；与资产 PAINT_PRESETS 对账——厢体恒白不入卡） */
const PAINT_ANCHORS: Record<string, string> = {
  default: 'eef0f2',
  blue: '27529c',
  green: '468a67',
};

const tracker = createVehicleBuildTracker(build);
afterEach(() => tracker.disposeAll());

describe('货车尺寸域与身份承重（Spec @1.0 §货车 公告锚直用）', () => {
  it('bbox 落主流厢式带（harness 机制面 × 本资产 Spec 带值——长含端部件微出）', () => {
    assertBboxInBand(tracker.build(), TRUCK_BAND, 'asset_truck');
  });

  it('轮胎接地语义 minY = 0 + 面数线 ≤6000 + meta.triangleCount 同源', () => {
    const source = tracker.build();
    assertGrounding(source, 'asset_truck');
    assertTriangleLedger(source, meta, 6000, 'asset_truck');
  });

  it('公告锚直用：前悬 1.095 / 轴距 3.36 / 后悬 1.54 / 车长 5.995（奥铃公告直列值——互恰算术锚）', () => {
    expect(TRUCK_PROFILE.frontOverhang).toBe(1.095);
    expect(TRUCK_PROFILE.wheelbase).toBe(3.36);
    expect(TRUCK_PROFILE.rearOverhang).toBe(1.54);
    expect(TRUCK_PROFILE.length).toBe(5.995); // 蓝牌硬上界贴界值直用
  });
});

describe('两段剪影身份锚（Spec §货车 1 邻类差分①③）', () => {
  it('厢体段：trunkRatio ∈ 0.68–0.71（公告算术锚 4165/5995 = 69.5% 直用——高位谱位）', () => {
    expect(TRUCK_PROFILE.trunkRatio).toBeGreaterThanOrEqual(0.68);
    expect(TRUCK_PROFILE.trunkRatio).toBeLessThanOrEqual(0.71);
  });

  it('两段台阶：bbox 高 = 厢顶（驾驶室 2.15 段在下——高由厢体段决定）', () => {
    const source = tracker.build();
    source.geometry.computeBoundingBox();
    expect(source.geometry.boundingBox!.max.y).toBeCloseTo(TRUCK_PROFILE.height, 2);
  });
});

describe('契约转正消费（VehicleShapeProfile 定稿——第四消费者）', () => {
  it('契约纪律：27 叶子字段有限正数 + 悬置互恰 + 三段比和为 1（harness 结构守护）', () => {
    assertProfileContract(TRUCK_PROFILE, 27, 'TRUCK_PROFILE');
  });
});

describe('build 语义与分层对齐（族级断言 harness 消费）', () => {
  it('两次调用 geometry 与 material 均为新实例（无模块级共享）', () => {
    assertOwnershipFreshness(tracker.build(), tracker.build(), 'asset_truck');
  });

  it('material 数组形态与 groups 逐一对齐（8 组分层：驾驶室漆/厢体/玻璃/头灯/尾灯/底盘/轮胎/轮毂）', () => {
    assertLayersAligned(tracker.build(), 8, 'asset_truck');
  });
});

describe('驾驶室漆色卡消费（车变厢不变 + 车变轮不变，harness 色卡链全套）', () => {
  it('色卡链全套：缺省一致 + 逐卡色锚 + 跨卡几何逐位同构 + 唯一差异 = 驾驶室漆组 + 未知卡归默认 + swatch 同源', () => {
    assertPaintCardChain(tracker, meta, PAINT_ANCHORS, 0, 'asset_truck'); // paintIndex 0 = 驾驶室漆组序号
  });

  it('size:1 闸门声明 + 变体纪律（scaleJitter 0 比例身份承重 + 朝向全向）', () => {
    assertSingleSlotCardGate(meta, 'asset_truck');
    assertVariantDiscipline(meta, 'asset_truck');
  });
});
