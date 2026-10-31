/**
 * tests/runtime/procedural/assets/vehicleFamily.mutation.test.ts —— vehicle 族级
 * Harness 判别力锁（T026.3 Phase H）：四类必红（D46 harness 判别力纪律沿 conifer/
 * shrub/herb mutation 先例）。**红名单语义 = 每一 it 断言「harness 断言函数对相应
 * 变异输入确实 throw」**——断言面无判别力（变异不红）才是失败；被测对象 =
 * tests/support/procedural-vehicle/vehicleFamilyHarness.ts 断言集，变异载体 =
 * 既有真实成员轿车（asset_sedan——D49 #2「对既有成员锁定族级断言」的判别力面）。
 *
 * 四类（spine §3 族级 Harness mutation 四类口径）：
 * - 数值带变异：assertBboxInBand 错带 / assertTriangleLedger 账目漂移；
 * - 恒等性破坏：assertGeometriesBitwiseIdentical 逐位变异 / assertPaintCardChain
 *   preset 改几何（stub build 违背车变轮不变）；
 * - 规则违背：assertSingleSlotCardGate 闸门缺失·非单槽·presetSplitsGeometry 误
 *   声明 / assertVariantDiscipline scaleJitter 破零；
 * - 结构缺失·schema 破坏：assertProfileContract 缺叶·叶数漂移·三段比破和·悬置
 *   互恰破缺。
 */
import { afterEach, describe, expect, it } from 'vitest';
import { build as buildSedan, meta as sedanMeta, SEDAN_PROFILE } from '../../../../src/runtime/procedural/assets/asset_sedan.asset';
import {
  assertBboxInBand,
  assertGeometriesBitwiseIdentical,
  assertPaintCardChain,
  assertProfileContract,
  assertSingleSlotCardGate,
  assertTriangleLedger,
  assertVariantDiscipline,
  createVehicleBuildTracker,
  type VehicleBboxBand,
  type VehicleBuildFn,
  type VehicleMetaLike,
} from '../../../support/procedural-vehicle/vehicleFamilyHarness';

const SEDAN_BAND: VehicleBboxBand = { length: [4.88, 5.01], width: [1.83, 1.87], height: [1.44, 1.49] };
const SEDAN_ANCHORS: Record<string, string> = { default: 'f6f7f9', black: '101318', gray: '83898f', silver: 'b8c0c4', red: '93151f', blue: '27437c' };

/** 期望 throw 的包装（无判别力 = 变异不红 = 本测试失败） */
function expectThrow(label: string, fn: () => void): void {
  let threw = false;
  try {
    fn();
  } catch {
    threw = true;
  }
  expect(threw, `${label}：断言面应捕获变异（throw）——不红即无判别力`).toBe(true);
}

const trackers: ReturnType<typeof createVehicleBuildTracker>[] = [];
function tracked(build: VehicleBuildFn) {
  const tracker = createVehicleBuildTracker(build);
  trackers.push(tracker);
  return tracker;
}
afterEach(() => {
  for (const tracker of trackers.splice(0)) tracker.disposeAll();
});

describe('vehicleFamilyHarness 判别力锁·数值带变异', () => {
  it('assertBboxInBand：错带（B 级带外窄带）对真实轿车 bbox 必红', () => {
    const tracker = tracked(buildSedan);
    expectThrow('长度错带', () => assertBboxInBand(tracker.build(), { ...SEDAN_BAND, length: [4.0, 4.5] }, 'sedan-mut'));
    expectThrow('高度错带', () => assertBboxInBand(tracker.build(), { ...SEDAN_BAND, height: [1.0, 1.2] }, 'sedan-mut'));
  });

  it('assertTriangleLedger：meta.triangleCount 账目漂移必红', () => {
    const tracker = tracked(buildSedan);
    const driftedMeta: VehicleMetaLike = { ...sedanMeta, triangleCount: (sedanMeta.triangleCount ?? 0) + 1 };
    expectThrow('账目漂移', () => assertTriangleLedger(tracker.build(), driftedMeta, 6000, 'sedan-mut'));
  });
});

describe('vehicleFamilyHarness 判别力锁·恒等性破坏', () => {
  it('assertGeometriesBitwiseIdentical：position 单元素变异必红', () => {
    const tracker = tracked(buildSedan);
    const a = tracker.build();
    const b = tracker.build('blue');
    const pa = a.geometry.getAttribute('position')!;
    (pa.array as Float32Array)[0] = (pa.array as Float32Array)[0]! + 0.001;
    expectThrow('逐位变异', () => assertGeometriesBitwiseIdentical(a, b, 'sedan-mut'));
  });

  it('assertPaintCardChain：preset 改几何（违背车变轮不变）必红', () => {
    // stub build：blue 卡偷改首顶点 X——色不进几何被破坏
    const splitter: VehicleBuildFn = (params) => {
      const source = buildSedan(params);
      if (params?.preset === 'blue') {
        const pa = source.geometry.getAttribute('position')!;
        (pa.array as Float32Array)[0] = (pa.array as Float32Array)[0]! + 0.01;
      }
      return source;
    };
    expectThrow('preset 改几何', () => assertPaintCardChain(tracked(splitter), sedanMeta, SEDAN_ANCHORS, 0, 'sedan-mut'));
  });
});

describe('vehicleFamilyHarness 判别力锁·规则违背', () => {
  it('assertSingleSlotCardGate：闸门缺失 / 非单槽 / presetSplitsGeometry 误声明必红', () => {
    expectThrow('闸门缺失', () => assertSingleSlotCardGate({ ...sedanMeta, shapeFamily: undefined } as VehicleMetaLike, 'sedan-mut'));
    expectThrow('非单槽', () => assertSingleSlotCardGate({ ...sedanMeta, shapeFamily: { size: 3 } }, 'sedan-mut'));
    expectThrow('误声明几何分源', () => assertSingleSlotCardGate({ ...sedanMeta, presetSplitsGeometry: true }, 'sedan-mut'));
    expectThrow('default 非首卡', () => {
      const [first, ...rest] = sedanMeta.presets;
      assertSingleSlotCardGate({ ...sedanMeta, presets: [...rest, first!] }, 'sedan-mut');
    });
  });

  it('assertVariantDiscipline：scaleJitter 破零必红', () => {
    expectThrow('缩放抖动破坏', () => assertVariantDiscipline({ ...sedanMeta, variants: { ...sedanMeta.variants!, scaleJitter: 8 } }, 'sedan-mut'));
  });
});

describe('vehicleFamilyHarness 判别力锁·结构缺失·schema 破坏', () => {
  it('assertProfileContract：缺叶 / 叶数漂移必红', () => {
    const missingLeaf = { ...SEDAN_PROFILE } as Record<string, number>;
    delete missingLeaf.spokeCount;
    expectThrow('缺叶', () => assertProfileContract(missingLeaf, 27, 'sedan-mut'));
    expectThrow('叶数漂移', () => assertProfileContract(SEDAN_PROFILE, 28, 'sedan-mut'));
  });

  it('assertProfileContract：三段比破和 / 悬置互恰破缺必红', () => {
    expectThrow('三段比破和', () =>
      assertProfileContract({ ...SEDAN_PROFILE, trunkRatio: SEDAN_PROFILE.trunkRatio + 0.05 }, 27, 'sedan-mut'));
    expectThrow('悬置互恰破缺', () =>
      assertProfileContract({ ...SEDAN_PROFILE, rearOverhang: SEDAN_PROFILE.rearOverhang + 0.1 }, 27, 'sedan-mut'));
    expectThrow('非正数叶', () => assertProfileContract({ ...SEDAN_PROFILE, tireWidth: -0.2 }, 27, 'sedan-mut'));
  });
});
