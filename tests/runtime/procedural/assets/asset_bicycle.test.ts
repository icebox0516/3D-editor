/**
 * tests/runtime/procedural/assets/asset_bicycle.test.ts —— 自行车资产测试（T026.4，
 * vehicle 域契约定稿后首个纯消费新成员；taxonomy family `bicycle` 首例值）。
 *
 * 覆盖（D40 五者准入 = 新任务新契约：bicycle family 首例 + size:1 卡链第八
 * 消费者〔D50〕+ bike_rack 姿态联动尺寸承重〔T025.2 在档架尺寸直用〕）：
 * - 族级一致性断言**全部走 vehicleFamilyHarness**（接地 / 分层对齐 / 所有权 /
 *   车变轮不变色卡链 / size:1 闸门 / 变体纪律——禁逐成员复制，D49 #4）；
 * - **harness 适用面记档（⑧ 跳过）**：assertProfileContract 结构绑定
 *   VehicleShapeProfile 契约字段（frontOverhang/hoodRatio 等 automobile
 *   车身分段语义）——本资产**零契约层**（任务书立项选型裁定：单样本 + 无规划
 *   第二消费者，不建 BicycleShapeProfile、不消费 vehicleShapeProfile），
 *   ⑧ 显式跳过不消费；其余 ①–⑦⑨ 断言均鸭子类型消费面，全部适用。
 * - 本文件只留**本资产语义面**：Spec @1.0 承重带值（尺寸域身份锚——带常量
 *   唯一来源 = Spec，本地声明喂 harness 机制面）+ bike_rack 兼容锁（前轮
 *   组合宽 vs 卡位走廊净宽 0.225 / 轮半径 vs 圈口高带 0.24–0.36——联动
 *   承重面）+ 构型锚（主三角几何带 + 辐条/倾角姿态定档）。
 * 边界：sourceKey 分桶/缓存共享/resolvePoolKey 收口归 Step 3 主代理；
 *      phase1/bootstrap 计数锁同归 Step 3 机械修复（本文件不触碰）。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { build, BICYCLE_FRAME, meta } from '../../../../src/runtime/procedural/assets/asset_bicycle.asset';
import {
  assertBboxInBand,
  assertGrounding,
  assertLayersAligned,
  assertOwnershipFreshness,
  assertPaintCardChain,
  assertSingleSlotCardGate,
  assertTriangleLedger,
  assertVariantDiscipline,
  createVehicleBuildTracker,
} from '../../../support/procedural-vehicle/vehicleFamilyHarness';

/**
 * Spec @1.0 承重带（米）：全长 1.70–1.85（§消费摘要 5——700C M 档 1.75–1.81 +
 * 26″ 带下沿全域）；高 = 整车最高点 ≈1.0（§2.3 单源 + 鞍/把推导带 0.91–0.99/
 * 0.86–0.94）；宽 = 把宽 0.60 带上 10° 倾角顶偏（工程带——倾侧姿态使 Z 展幅
 * ≈ 把宽·cos + 高·sin）。ε 0.01 容挡泥板尾/把套微出。
 */
const BICYCLE_B_BAND = {
  length: [1.7, 1.85] as [number, number],
  width: [0.55, 0.68] as [number, number],
  height: [0.9, 1.0] as [number, number],
  epsilon: 0.01,
};

/** 六卡车架漆锚（Spec §6.2 证据色相域候选带内取值；与资产 PAINT_PRESETS 对账——漂移即红） */
const PAINT_ANCHORS: Record<string, string> = {
  default: '1e2124', // 消光炭黑（传统黑经典 + 消光木炭灰双证据，#1A1D20–#23272B）
  silver: 'b4bac0', // 珍珠银灰（#A8AEB4–#C5CACD）
  gray: '53585d', // 消光深灰（#4A4E52–#5C6166）
  blue: '3280da', // 共享蓝（#2E7BD6–#3E8FE0）
  green: '35a89d', // 青桔青绿（#2FA39A–#45B8A2）
  white: 'e8eaec', // 雪山白（#E8EAEC）
};

const tracker = createVehicleBuildTracker(build);
afterEach(() => tracker.disposeAll());

describe('自行车尺寸域与接地承重（Spec @1.0 700C 城市带）', () => {
  it('bbox 落承重带（harness 机制面 × 本资产 Spec 带值：全长/高/宽含倾角偏置）', () => {
    assertBboxInBand(tracker.build(), BICYCLE_B_BAND, 'asset_bicycle');
  });

  it('接地语义 minY = 0（近侧胎缘 + 脚撑端触地，10° 停放倾角收口）+ 面数线 ≤2500 + meta.triangleCount 同源', () => {
    const source = tracker.build();
    assertGrounding(source, 'asset_bicycle');
    assertTriangleLedger(source, meta, 2500, 'asset_bicycle');
  });
});

describe('尺寸带锁与 bike_rack 兼容（联动承重面）', () => {
  it('Spec 承重带锁：轮径含胎 0.696–0.702 / 轴距 1054.5–1106.8 / 把宽 580–620 / 曲柄 170–175 / 胎宽 35–40 / 主管径 28.6–31.8 视觉级', () => {
    expect(BICYCLE_FRAME.wheelDiameter).toBeGreaterThanOrEqual(0.696);
    expect(BICYCLE_FRAME.wheelDiameter).toBeLessThanOrEqual(0.702);
    expect(BICYCLE_FRAME.wheelbase).toBeGreaterThanOrEqual(1.0545);
    expect(BICYCLE_FRAME.wheelbase).toBeLessThanOrEqual(1.1068);
    expect(BICYCLE_FRAME.barWidth).toBeGreaterThanOrEqual(0.58);
    expect(BICYCLE_FRAME.barWidth).toBeLessThanOrEqual(0.62);
    expect(BICYCLE_FRAME.crankLength).toBeGreaterThanOrEqual(0.17);
    expect(BICYCLE_FRAME.crankLength).toBeLessThanOrEqual(0.175);
    expect(BICYCLE_FRAME.tireWidth).toBeGreaterThanOrEqual(0.035);
    expect(BICYCLE_FRAME.tireWidth).toBeLessThanOrEqual(0.04);
    expect(BICYCLE_FRAME.mainTubeDia).toBeGreaterThanOrEqual(0.0286);
    expect(BICYCLE_FRAME.mainTubeDia).toBeLessThanOrEqual(0.0318);
  });

  it('bike_rack 兼容锁：前轮组合宽（胎/毂/叉臂取最大）≤ 卡位走廊净宽 0.225 + 轮半径落圈口高带 0.24–0.36（T025.2 在档尺寸直用）', () => {
    const comboWidth = Math.max(BICYCLE_FRAME.tireWidth, BICYCLE_FRAME.frontHubWidth, 2 * 0.062); // 叉臂外缘 2×(0.052+0.010)
    expect(comboWidth).toBeLessThanOrEqual(0.225);
    const wheelR = BICYCLE_FRAME.wheelDiameter / 2;
    expect(wheelR).toBeGreaterThanOrEqual(0.24);
    expect(wheelR).toBeLessThanOrEqual(0.36);
  });

  it('构型锚：头管角 70–71° / 座管角 73–74° / 后下叉 445 / 五通下沉 60–70 / 全长 = 轴距+轮径推导带 1.75–1.81 / 辐条 8–12 / 倾角 10°', () => {
    expect(BICYCLE_FRAME.headAngleDeg).toBeGreaterThanOrEqual(70);
    expect(BICYCLE_FRAME.headAngleDeg).toBeLessThanOrEqual(71);
    expect(BICYCLE_FRAME.seatAngleDeg).toBeGreaterThanOrEqual(73);
    expect(BICYCLE_FRAME.seatAngleDeg).toBeLessThanOrEqual(74);
    expect(BICYCLE_FRAME.chainstay).toBeCloseTo(0.445, 6); // Strong 直列值
    expect(BICYCLE_FRAME.bbDrop).toBeGreaterThanOrEqual(0.06);
    expect(BICYCLE_FRAME.bbDrop).toBeLessThanOrEqual(0.07);
    const totalLength = BICYCLE_FRAME.wheelbase + BICYCLE_FRAME.wheelDiameter; // 全长 ≈ 轴距 + 轮径（Spec §2.3 算术）
    expect(totalLength).toBeGreaterThanOrEqual(1.75);
    expect(totalLength).toBeLessThanOrEqual(1.81);
    expect(BICYCLE_FRAME.spokesPerWheel).toBeGreaterThanOrEqual(8);
    expect(BICYCLE_FRAME.spokesPerWheel).toBeLessThanOrEqual(12);
    expect(BICYCLE_FRAME.leanDeg).toBeCloseTo(10, 6); // Spec §2.3 撑态锚（车体与地面 ≈80°）
    expect(BICYCLE_FRAME.saddleTopY).toBeGreaterThanOrEqual(0.91); // 鞍高推导带 0.91–0.99（Inferred 档）
    expect(BICYCLE_FRAME.saddleTopY).toBeLessThanOrEqual(0.99);
    expect(BICYCLE_FRAME.barTopY).toBeGreaterThanOrEqual(0.86); // 把高推导带 0.86–0.94（Inferred 档）
    expect(BICYCLE_FRAME.barTopY).toBeLessThanOrEqual(0.94);
  });
});

describe('build 语义与分层对齐（族级断言 harness 消费）', () => {
  it('两次调用 geometry 与 material 均为新实例（无模块级共享）', () => {
    assertOwnershipFreshness(tracker.build(), tracker.build(), 'asset_bicycle');
  });

  it('material 数组形态与 groups 逐一对齐（5 组分层：车架漆/金属件/胎/深色塑件/车筐）', () => {
    assertLayersAligned(tracker.build(), 5, 'asset_bicycle');
  });
});

describe('车架漆色卡消费（T026.4 size:1 卡链第八消费者——车变轮不变，harness 色卡链全套）', () => {
  it('色卡链全套：缺省一致 + 逐卡色锚 + 跨卡几何逐位同构 + 唯一差异 = 车架漆组 + 未知卡归默认 + swatch 同源', () => {
    assertPaintCardChain(tracker, meta, PAINT_ANCHORS, 0, 'asset_bicycle');
  });

  it('size:1 闸门声明 + 变体纪律（scaleJitter 0 比例身份承重 + 朝向全向）', () => {
    assertSingleSlotCardGate(meta, 'asset_bicycle');
    assertVariantDiscipline(meta, 'asset_bicycle');
  });
});
