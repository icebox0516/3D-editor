/**
 * tests/runtime/procedural/assets/asset_sedan.test.ts —— 轿车资产测试（T026.1，车辆域首例；
 * T026.3 Phase H 迁移收口：族级一致性断言迁移共享 Harness 消费——D49 #2/#4）。
 *
 * 覆盖（D40 五者准入 = 新任务新契约：车辆域首例 = 车身契约草案首消费者 + size:1
 * 色卡链首证〔「一资产多卡同几何」〕+ taxonomy automobile family 首例）：
 * - 族级一致性断言**全部走 vehicleFamilyHarness**（接地 / 分层对齐 / 所有权 /
 *   车变轮不变色卡链 / size:1 闸门 / 变体纪律 / 契约结构守护——禁逐成员复制，D49 #4）；
 * - 本文件只留**本资产语义面**：Spec @1.0 B 级承重带值（尺寸域身份锚——带常量
 *   唯一来源 = Spec，本地声明喂 harness 机制面）+ 关键比例身份锚（轴距/车长、
 *   轮径含胎——sedan 私有带）+ 契约草案第一实例的字段数锁（27）。
 * 边界：sourceKey 分桶/缓存共享/resolvePoolKey 收口归 Step 3 主代理
 *      （ginkgoPresetPipeline 通用能力已覆盖，不复制）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { build, meta, SEDAN_PROFILE } from '../../../../src/runtime/procedural/assets/asset_sedan.asset';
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

/** Spec @1.0 §2.1 B 级承重带（长/宽/高，米；ε 0.01 容前端件/后视镜微出） */
const SEDAN_B_BAND = {
  length: [4.88, 5.01] as [number, number],
  width: [1.83, 1.87] as [number, number],
  height: [1.44, 1.49] as [number, number],
  epsilon: 0.01,
};

/** 六卡车漆锚（Spec §4.3 区间内取值；与资产 PAINT_PRESETS 对账——漂移即红） */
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

describe('轿车尺寸域与身份承重（Spec @1.0 B 级带）', () => {
  it('bbox 落 B 级承重带（harness 机制面 × 本资产 Spec 带值）', () => {
    assertBboxInBand(tracker.build(), SEDAN_B_BAND, 'asset_sedan');
  });

  it('轮胎接地语义 minY = 0 + 面数线 ≤6000 + meta.triangleCount 同源', () => {
    const source = tracker.build();
    assertGrounding(source, 'asset_sedan');
    assertTriangleLedger(source, meta, 6000, 'asset_sedan');
  });
});

describe('车身契约草案消费（VehicleShapeProfile 草案第一实例）', () => {
  it('契约纪律：27 叶子字段有限正数 + 悬置互恰 + 三段比和为 1（harness 结构守护）', () => {
    assertProfileContract(SEDAN_PROFILE, 27, 'SEDAN_PROFILE');
  });

  it('关键身份锚在 Spec 承重带内：轴距/车长 0.56–0.58、轮径含胎 0.63–0.68（sedan 私有带）', () => {
    expect(SEDAN_PROFILE.wheelbase / SEDAN_PROFILE.length).toBeGreaterThanOrEqual(0.56);
    expect(SEDAN_PROFILE.wheelbase / SEDAN_PROFILE.length).toBeLessThanOrEqual(0.58);
    expect(SEDAN_PROFILE.wheelDiameter).toBeGreaterThanOrEqual(0.63);
    expect(SEDAN_PROFILE.wheelDiameter).toBeLessThanOrEqual(0.68);
  });
});

describe('build 语义与分层对齐（族级断言 harness 消费）', () => {
  it('两次调用 geometry 与 material 均为新实例（无模块级共享）', () => {
    assertOwnershipFreshness(tracker.build(), tracker.build(), 'asset_sedan');
  });

  it('material 数组形态与 groups 逐一对齐（8 组分层：车漆/玻璃/头灯/尾灯/塑件/镀铬/轮胎/轮毂）', () => {
    assertLayersAligned(tracker.build(), 8, 'asset_sedan');
  });
});

describe('车漆色卡消费（T026.1 车辆域首例——车变轮不变，harness 色卡链全套）', () => {
  it('色卡链全套：缺省一致 + 逐卡色锚 + 跨卡几何逐位同构 + 唯一差异 = 车漆组 + 未知卡归默认 + swatch 同源', () => {
    assertPaintCardChain(tracker, meta, PAINT_ANCHORS, 0, 'asset_sedan');
  });

  it('size:1 闸门声明 + 变体纪律（scaleJitter 0 比例身份承重 + 朝向全向）', () => {
    assertSingleSlotCardGate(meta, 'asset_sedan');
    assertVariantDiscipline(meta, 'asset_sedan');
  });
});
