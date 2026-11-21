import { describe, expect, it, vi } from 'vitest';
import type { GenerateRequest, GenerateSuccess } from '../../src/domain/generation';
import { ASSET_CATALOG, availableLevelsOf, morphSeedOf, resolveAssetLevels } from '../../src/assets/catalog';
import { buildAssetLods } from '../../src/assets/geometryRegistry';
import type { ProceduralLevel } from '../../src/assets/types';
import { mulberry32 } from '../../src/assets/legacy/core/random';
import { EUONYMUS_SLOT0_PROFILE } from '../../src/assets/legacy/tree/euonymus/euonymusShapeProfile';
import {
  buildEuonymusGeometry,
  EUONYMUS_CARD_V_DOMAINS as EUONYMUS_DOMAINS_FROM_GEOMETRY,
} from '../../src/assets/legacy/tree/euonymus/euonymusGeometry';
// 迁移第四文件（miscanthus/zephyranthes 阶段 1、hemerocallis/ophiopogon Task 5a
// 同型）：冻结卡域常量单源驻 materialDomains.ts，几何与材质共同消费（主线程
// 材质不 import 几何模块）。
import { EUONYMUS_CARD_V_DOMAINS } from '../../src/assets/legacy/tree/euonymus/materialDomains';

/**
 * Task 8a 资产迁移定向测试（冬青卫矛 asset_shrub_euonymus＝大叶黄杨，计划
 * Task 8 资产迁移段——绿篱带散布实例的形态来源）：
 * - 本体三文件（Geometry/Materials/ShapeProfile）与 shrub 家族契约
 *   （shrubShapeProfile.ts）已随 N028 灌木批（第三批迁移，commit b994e78）入库；
 *   本任务补齐 Task 3 模式的 LOD 接线（catalog 声明全三档——旧区 meta
 *   levels 本有三档能力，签名透传 level/preset 不烧死单档）与 materialDomains
 *   第四文件（阶段 1 miscanthus/zephyranthes 同型）。
 * - clipped 预设窄化：几何入口把四卡目录面窄化为两包络（clipped 修剪球 ∥ 其余
 *   自然圆丛），aurea/albo 材质级变体与 default 共享几何——骨架/皮组不读
 *   preset（rng 消费恒等），差异全落在「消费后映射」。
 * - Worker 三档构建零错：真实走 generation.worker 的 asset 操作（非只测
 *   buildAssetLods 纯函数），四卡 × 缺省请求返回三档 lods 单 artifact。
 */

const EUONYMUS_ID = 'asset_shrub_euonymus' as const;

/** catalog 零裁剪四卡：default 自然圆丛 / clipped 修剪球（唯一修剪包络）/ aurea 金边 / albo 银边（材质级变体）。 */
const euonymusPresets = ['default', 'clipped', 'aurea', 'albo'] as const;

describe('Task 8a 迁移接线：catalog 三档声明（Task 3 模式）', () => {
  it('冬青卫矛声明全三档可用（旧区 meta levels 三档能力点亮，缺省请求不再回退单档）', () => {
    const entry = ASSET_CATALOG.find((item) => item.id === EUONYMUS_ID)!;
    expect(availableLevelsOf(entry)).toEqual(['high', 'mid', 'low']);
    expect(availableLevelsOf(entry)).toContain(entry.level);
    expect(resolveAssetLevels(entry)).toEqual(['high', 'mid', 'low']);
    expect(resolveAssetLevels(entry, ['low'])).toEqual(['low']);
    expect(resolveAssetLevels(entry, ['mid', 'low'])).toEqual(['mid', 'low']);
  });

  it('注册表适配签名透传 level/preset：四卡三档 lods 齐、密度随档位下降', () => {
    for (const preset of euonymusPresets) {
      const seed = morphSeedOf(EUONYMUS_ID, 0);
      const artifact = buildAssetLods({ assetId: EUONYMUS_ID, preset, seed }, ['high', 'mid', 'low']);
      expect(artifact.id, preset).toBe(`plant:${EUONYMUS_ID}:${preset}:${seed}`);
      expect(artifact.geometry, preset).toBeUndefined();
      expect('level' in artifact, preset).toBe(false);
      expect(Object.keys(artifact.lods ?? {}), preset).toEqual(['high', 'mid', 'low']);
      const { high, mid, low } = artifact.lods!;
      expect(high!.attributes.position.array.length, `${preset} high>mid`)
        .toBeGreaterThan(mid!.attributes.position.array.length);
      expect(mid!.attributes.position.array.length, `${preset} mid>low`)
        .toBeGreaterThan(low!.attributes.position.array.length);
    }
  });

  it('clipped 预设窄化：几何只分两包络——clipped 分叉、aurea/albo 与 default 共享', () => {
    const seed = morphSeedOf(EUONYMUS_ID, 0);
    const identity = buildAssetLods({ assetId: EUONYMUS_ID, preset: 'default', seed }, ['high', 'mid', 'low']);
    for (const preset of ['clipped', 'aurea', 'albo'] as const) {
      const artifact = buildAssetLods({ assetId: EUONYMUS_ID, preset, seed }, ['high', 'mid', 'low']);
      const same = (level: ProceduralLevel) =>
        artifact.lods![level]!.attributes.position.array.every(
          (value, index) => value === identity.lods![level]!.attributes.position.array[index],
        )
        && artifact.lods![level]!.attributes.position.array.length
          === identity.lods![level]!.attributes.position.array.length;
      if (preset === 'clipped') {
        // 修剪几何球包络（presetSplitsGeometry 结构级分叉）。
        expect(same('high'), 'clipped high 与 default 分叉').toBe(false);
        expect(same('low'), 'clipped low 与 default 分叉').toBe(false);
      } else {
        // 材质级变体卡与 default 共享几何（窄化回 'default' 包络）。
        expect(same('high'), `${preset} high 与 default 共享`).toBe(true);
        expect(same('mid'), `${preset} mid 与 default 共享`).toBe(true);
      }
    }
  });

  it('materialDomains 第四文件单源：几何侧冻结导出与 materialDomains 恒等（阶段 1 同型）', () => {
    expect(EUONYMUS_DOMAINS_FROM_GEOMETRY).toBe(EUONYMUS_CARD_V_DOMAINS);
    expect(EUONYMUS_CARD_V_DOMAINS).toEqual({
      leafCard: { vBase: 0.0, vTip: 5.95 },
      bark: { vBase: 6.0, vTip: 6.97 },
    });
  });

  it('骨架不读 preset：default/clipped 皮组账目恒等＋整体贴地平移（rng 消费恒等的结构性保证）', () => {
    const seed = morphSeedOf(EUONYMUS_ID, 0);
    const natural = buildEuonymusGeometry(mulberry32(seed), EUONYMUS_SLOT0_PROFILE, 'high', 'default');
    const sheared = buildEuonymusGeometry(mulberry32(seed), EUONYMUS_SLOT0_PROFILE, 'high', 'clipped');
    // 皮组账目跨包络恒等（「皮面跨包络恒等 3710」——bark 不读 preset 的结构性保证；
    // 非索引两层合并：皮组 0 在前——模块头 D15 冻结序）。
    expect(natural.stats.barkTriangles).toBe(sheared.stats.barkTriangles);
    expect(natural.stats.barkTriangles).toBe(3710);
    // 皮组位置差异＝clipped 包络的全树贴地平移（「防球底卡越地致全树贴地平移
    // 悬空」修复衍生——X/Z 零位移、Y 为单一常量偏移〔float32 舍入带内〕：骨架
    // rng 消费恒等，差异不落回骨架决策）。
    const barkFloats = natural.stats.barkTriangles * 9;
    const naturalPos = natural.geometry.attributes.position.array as ArrayLike<number>;
    const shearedPos = sheared.geometry.attributes.position.array as ArrayLike<number>;
    expect(naturalPos.length).not.toBe(shearedPos.length);
    const spread = (axis: 0 | 1 | 2): { maxAbs: number; band: number } => {
      let min = Infinity;
      let max = -Infinity;
      let maxAbs = 0;
      for (let f = 0; f < barkFloats; f += 3) {
        const delta = naturalPos[f + axis] - shearedPos[f + axis];
        min = Math.min(min, delta);
        max = Math.max(max, delta);
        maxAbs = Math.max(maxAbs, Math.abs(delta));
      }
      return { maxAbs, band: max - min };
    };
    const dx = spread(0);
    const dy = spread(1);
    const dz = spread(2);
    // X/Z 位移在 float32 舍入带内归零；Y 位移带内一致（单一平移量）且非零。
    expect(dx.maxAbs).toBeLessThan(1e-3);
    expect(dz.maxAbs).toBeLessThan(1e-3);
    expect(dy.band).toBeLessThan(1e-3);
    expect(dy.maxAbs).toBeGreaterThan(1e-3);
    // 叶卡段分叉（clipped 球面带存活过滤——内膛剔除减卡，簇保留数浮动）。
    expect(natural.stats.leafCards).not.toBe(sheared.stats.leafCards);
  });
});

/**
 * generation.worker 模块在首次 import 时捕获 self 并挂 onmessage——模块缓存后
 * 后续 stub 不再生效，故本文件的 Worker 直调测试共享同一 scope 对象、惰性
 * 加载一次（workerClient.test.ts / assetMigration2.test.ts 同款 harness；vitest
 * 按文件隔离模块注册表）。
 */
const workerScope: {
  onmessage: ((event: MessageEvent<GenerateRequest>) => void) | null;
  postMessage: ReturnType<typeof vi.fn>;
} = { onmessage: null, postMessage: vi.fn() };

async function loadWorkerOnce(): Promise<typeof workerScope> {
  if (workerScope.onmessage === null) {
    vi.stubGlobal('self', workerScope);
    await import('../../src/generation/generation.worker');
  }
  workerScope.postMessage.mockClear();
  return workerScope;
}

function assetRequest(
  preset: string,
  seed: number,
  levels?: readonly ProceduralLevel[],
): GenerateRequest {
  return {
    taskId: `t8a-${EUONYMUS_ID}-${preset}-${seed}-${levels?.join('+') ?? 'all'}`,
    owner: { kind: 'asset', id: `t8a-${EUONYMUS_ID}` },
    sourceRevision: 1,
    operation: 'asset',
    asset: {
      id: `t8a-${EUONYMUS_ID}`, kind: 'asset', assetId: EUONYMUS_ID, name: '迁移定向', preset, seed,
      layerId: 'layer-assets', position: [0, 0, 0], rotationY: 0, scale: 1,
    },
    ...(levels ? { levels: [...levels] } : {}),
  };
}

describe('Task 8a Worker 三档构建（冬青卫矛四卡，零错）', () => {
  it('四卡缺省 levels：单次执行返回三档 lods 单 artifact，零错误；clipped 全链分叉、变体卡共享', async () => {
    const scope = await loadWorkerOnce();
    let naturalHigh: ArrayLike<number> | undefined;
    for (const preset of euonymusPresets) {
      const seed = morphSeedOf(EUONYMUS_ID, 0);
      const request = assetRequest(preset, seed);
      scope.postMessage.mockClear();
      scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
      expect(scope.postMessage, `${preset} 恰一次回传`).toHaveBeenCalledTimes(1);
      const success = scope.postMessage.mock.calls[0]![0] as GenerateSuccess;
      expect(success.type, `${preset} 零错`).toBe('result');
      expect(success.taskId).toBe(request.taskId);
      expect(success.owner).toEqual(request.owner);
      expect(success.artifacts).toHaveLength(1);
      const artifact = success.artifacts[0]!;
      expect(artifact.id, `${preset} 多档单 Artifact id`).toBe(`plant:${EUONYMUS_ID}:${preset}:${seed}`);
      expect(artifact.geometry, `${preset} 实例类只以 lods 承载几何`).toBeUndefined();
      expect('level' in artifact, `${preset} 无语义不明 level 标量`).toBe(false);
      expect(Object.keys(artifact.lods ?? {}).sort(), `${preset} 三档齐`)
        .toEqual(['high', 'low', 'mid']);
      // 单位实例矩阵：位置/旋转/缩放归主线程设计源投影，不进 Worker。
      expect(Array.from(artifact.instances!)).toEqual([
        1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
      ]);
      const { high, mid, low } = artifact.lods!;
      expect(high!.attributes.position.array.length, `${preset} high>mid`)
        .toBeGreaterThan(mid!.attributes.position.array.length);
      expect(mid!.attributes.position.array.length, `${preset} mid>low`)
        .toBeGreaterThan(low!.attributes.position.array.length);
      if (preset === 'default') {
        naturalHigh = high!.attributes.position.array as ArrayLike<number>;
      } else if (preset === 'clipped') {
        // 修剪球包络经 Worker 全链分叉：贴地平移＋球面带存活过滤——顶点数或
        // 逐位内容至少一处分异（本槽实测：内膛剔除减卡 → 顶点数不等）。
        const shearedHigh = high!.attributes.position.array as ArrayLike<number>;
        const forked = shearedHigh.length !== naturalHigh!.length
          || Array.prototype.some.call(shearedHigh, (value, index) => value !== naturalHigh![index]);
        expect(forked, 'clipped 经 Worker 全链与 default 分叉').toBe(true);
      }
      // seed 确定性：同请求重放逐位恒等。
      scope.postMessage.mockClear();
      scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
      const replay = (scope.postMessage.mock.calls[0]![0] as GenerateSuccess).artifacts[0]!;
      expect(replay.lods!.high!.attributes.position.array).toEqual(high!.attributes.position.array);
      expect(replay.lods!.low!.attributes.position.array).toEqual(low!.attributes.position.array);
    }
  }, 240_000);

  it('显式部分档请求只返回所请求档（缺省全三档契约的另一半）', async () => {
    const scope = await loadWorkerOnce();
    const request = assetRequest('clipped', morphSeedOf(EUONYMUS_ID, 1), ['low']);
    scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
    const success = scope.postMessage.mock.calls[0]![0] as GenerateSuccess;
    expect(success.type).toBe('result');
    expect(Object.keys(success.artifacts[0]?.lods ?? {})).toEqual(['low']);
  });

  it('未知预设显式失败（零错口径＝合法请求零错、非法请求显式报错）', async () => {
    const scope = await loadWorkerOnce();
    const request = assetRequest('sheared', 12345);
    scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
    expect(scope.postMessage).toHaveBeenCalledWith({
      type: 'error', taskId: request.taskId, owner: request.owner,
      sourceRevision: request.sourceRevision,
      message: `资产 ${EUONYMUS_ID} 不支持预设 sheared`,
    });
  });
});
