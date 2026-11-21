import { describe, expect, it, vi } from 'vitest';
import type { GenerateRequest, GenerateSuccess } from '../../src/domain/generation';
import { ASSET_CATALOG, availableLevelsOf, morphSeedOf, resolveAssetLevels } from '../../src/assets/catalog';
import { buildAssetLods } from '../../src/assets/geometryRegistry';
import type { ProceduralLevel } from '../../src/assets/types';
// 迁移第四文件（miscanthus/zephyranthes 阶段 1 同型）：冻结卡域常量单源驻
// materialDomains.ts，几何与材质共同消费（主线程材质不再 import 几何模块）。
import {
  HEMEROCALLIS_CARD_V_DOMAINS,
  HEMEROCALLIS_FLOWER_CARD_W_MID,
} from '../../src/assets/legacy/tree/hemerocallis/materialDomains';
import { OPHIOPOGON_CARD_V_DOMAINS } from '../../src/assets/legacy/tree/ophiopogon/materialDomains';
// 冻结接口稳定面：几何/材质模块对上述常量保持再导出（旧区冻结导出名不因
// 单源下沉而漂移——消费方 import 路径零改动）。
import { HEMEROCALLIS_CARD_V_DOMAINS as HEMEROCALLIS_DOMAINS_FROM_GEOMETRY } from '../../src/assets/legacy/tree/hemerocallis/hemerocallisGeometry';
import { OPHIOPOGON_CARD_V_DOMAINS as OPHIOPOGON_DOMAINS_FROM_GEOMETRY } from '../../src/assets/legacy/tree/ophiopogon/ophiopogonGeometry';

/**
 * Task 5a 资产迁移定向测试（萱草 asset_herb_hemerocallis＋麦冬
 * asset_herb_ophiopogon，计划 Task 5 资产迁移段）：
 * - 本体三文件（Geometry/Materials/ShapeProfile）已随草本地被批（第四批迁移）
 *   入库；本任务补齐 Task 3 模式的 LOD 接线（catalog 声明全三档——家族工厂
 *   本有三档能力，签名透传 level/preset 不烧死单档）与 materialDomains 第四
 *   文件（阶段 1 miscanthus/zephyranthes 同型）。
 * - Worker 三档构建零错：真实走 generation.worker 的 asset 操作（非只测
 *   buildAssetLods 纯函数），两属 × 双预设缺省请求返回三档 lods 单 artifact。
 */

const migration2Ids = ['asset_herb_hemerocallis', 'asset_herb_ophiopogon'] as const;
type Migration2AssetId = (typeof migration2Ids)[number];

const migration2Presets = ['default', 'foliage'] as const;

describe('Task 5a 迁移接线：catalog 三档声明（Task 3 模式）', () => {
  it('萱草/麦冬声明全三档可用（家族既有三档 LOD 能力点亮，缺省请求不再回退单档）', () => {
    for (const assetId of migration2Ids) {
      const entry = ASSET_CATALOG.find((item) => item.id === assetId)!;
      expect(availableLevelsOf(entry), assetId).toEqual(['high', 'mid', 'low']);
      expect(availableLevelsOf(entry), assetId).toContain(entry.level);
      expect(resolveAssetLevels(entry), assetId).toEqual(['high', 'mid', 'low']);
      expect(resolveAssetLevels(entry, ['low']), assetId).toEqual(['low']);
      expect(resolveAssetLevels(entry, ['mid', 'low']), assetId).toEqual(['mid', 'low']);
    }
  });

  it('注册表适配签名透传 level/preset：两预设三档互异且密度随档位下降', () => {
    for (const assetId of migration2Ids) {
      for (const preset of migration2Presets) {
        const seed = morphSeedOf(assetId, 0);
        const artifact = buildAssetLods({ assetId, preset, seed }, ['high', 'mid', 'low']);
        expect(artifact.id, `${assetId}/${preset}`).toBe(`plant:${assetId}:${preset}:${seed}`);
        expect(artifact.geometry, `${assetId}/${preset}`).toBeUndefined();
        expect('level' in artifact, `${assetId}/${preset}`).toBe(false);
        expect(Object.keys(artifact.lods ?? {}), `${assetId}/${preset}`).toEqual(['high', 'mid', 'low']);
        const { high, mid, low } = artifact.lods!;
        const tag = `${assetId}/${preset}`;
        expect(high!.attributes.position.array, `${tag} high≠mid`).not.toEqual(mid!.attributes.position.array);
        expect(mid!.attributes.position.array, `${tag} mid≠low`).not.toEqual(low!.attributes.position.array);
        expect(high!.attributes.position.array.length, `${tag} high>mid`)
          .toBeGreaterThan(mid!.attributes.position.array.length);
        expect(mid!.attributes.position.array.length, `${tag} mid>low`)
          .toBeGreaterThan(low!.attributes.position.array.length);
      }
    }
  });

  it('materialDomains 第四文件单源：几何侧冻结导出与 materialDomains 恒等（阶段 1 同型）', () => {
    expect(HEMEROCALLIS_DOMAINS_FROM_GEOMETRY).toBe(HEMEROCALLIS_CARD_V_DOMAINS);
    expect(HEMEROCALLIS_CARD_V_DOMAINS).toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      scapeCard: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      flower: { vBase: 7.0, vTip: 9.95 },
    });
    expect(HEMEROCALLIS_FLOWER_CARD_W_MID).toBe(0.125);
    expect(OPHIOPOGON_DOMAINS_FROM_GEOMETRY).toBe(OPHIOPOGON_CARD_V_DOMAINS);
    expect(OPHIOPOGON_CARD_V_DOMAINS).toEqual({
      fanLeaf: { vBase: 0.0, vTip: 2.97 },
      scapeCard: { vBase: 3.0, vTip: 5.95 },
      tube: { vBase: 6.0, vTip: 6.97 },
      fruit: { vBase: 7.0, vTip: 9.95 },
    });
  });
});

/**
 * generation.worker 模块在首次 import 时捕获 self 并挂 onmessage——模块缓存后
 * 后续 stub 不再生效，故本文件的 Worker 直调测试共享同一 scope 对象、惰性
 * 加载一次（workerClient.test.ts 同款 harness；vitest 按文件隔离模块注册表）。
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
  assetId: Migration2AssetId,
  // 合法请求用 migration2Presets 成员；非法预设用例（显式报错守卫）传表外
  // 字符串——形参放宽为 string，窄化归 AssetInstance 的 preset 契约面。
  preset: string,
  seed: number,
  levels?: readonly ProceduralLevel[],
): GenerateRequest {
  return {
    taskId: `t5a-${assetId}-${preset}-${seed}-${levels?.join('+') ?? 'all'}`,
    owner: { kind: 'asset', id: `t5a-${assetId}` },
    sourceRevision: 1,
    operation: 'asset',
    asset: {
      id: `t5a-${assetId}`, kind: 'asset', assetId, name: '迁移定向', preset, seed,
      layerId: 'layer-assets', position: [0, 0, 0], rotationY: 0, scale: 1,
    },
    ...(levels ? { levels: [...levels] } : {}),
  };
}

describe('Task 5a Worker 三档构建（萱草＋麦冬，零错）', () => {
  it('两属 × 双预设缺省 levels：单次执行返回三档 lods 单 artifact，零错误', async () => {
    const scope = await loadWorkerOnce();
    for (const assetId of migration2Ids) {
      for (const preset of migration2Presets) {
        const seed = morphSeedOf(assetId, 0);
        const request = assetRequest(assetId, preset, seed);
        scope.postMessage.mockClear();
        scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
        expect(scope.postMessage, `${assetId}/${preset} 恰一次回传`).toHaveBeenCalledTimes(1);
        const success = scope.postMessage.mock.calls[0]![0] as GenerateSuccess;
        expect(success.type, `${assetId}/${preset} 零错`).toBe('result');
        expect(success.taskId).toBe(request.taskId);
        expect(success.owner).toEqual(request.owner);
        expect(success.artifacts).toHaveLength(1);
        const artifact = success.artifacts[0]!;
        expect(artifact.id, `${assetId}/${preset} 多档单 Artifact id`).toBe(`plant:${assetId}:${preset}:${seed}`);
        expect(artifact.geometry, `${assetId}/${preset} 实例类只以 lods 承载几何`).toBeUndefined();
        expect('level' in artifact, `${assetId}/${preset} 无语义不明 level 标量`).toBe(false);
        expect(Object.keys(artifact.lods ?? {}).sort(), `${assetId}/${preset} 三档齐`)
          .toEqual(['high', 'low', 'mid']);
        // 单位实例矩阵：位置/旋转/缩放归主线程设计源投影，不进 Worker。
        expect(Array.from(artifact.instances!)).toEqual([
          1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
        ]);
        const { high, mid, low } = artifact.lods!;
        const tag = `${assetId}/${preset}`;
        expect(high!.attributes.position.array.length, `${tag} high>mid`)
          .toBeGreaterThan(mid!.attributes.position.array.length);
        expect(mid!.attributes.position.array.length, `${tag} mid>low`)
          .toBeGreaterThan(low!.attributes.position.array.length);
        // seed 确定性：同请求重放逐位恒等。
        scope.postMessage.mockClear();
        scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
        const replay = (scope.postMessage.mock.calls[0]![0] as GenerateSuccess).artifacts[0]!;
        expect(replay.lods!.high!.attributes.position.array).toEqual(high!.attributes.position.array);
        expect(replay.lods!.low!.attributes.position.array).toEqual(low!.attributes.position.array);
      }
    }
  });

  it('显式部分档请求只返回所请求档（缺省全三档契约的另一半）', async () => {
    const scope = await loadWorkerOnce();
    const request = assetRequest('asset_herb_ophiopogon', 'default', morphSeedOf('asset_herb_ophiopogon', 1), ['low']);
    scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
    const success = scope.postMessage.mock.calls[0]![0] as GenerateSuccess;
    expect(success.type).toBe('result');
    expect(Object.keys(success.artifacts[0]?.lods ?? {})).toEqual(['low']);
  });

  it('未知预设显式失败（零错口径＝合法请求零错、非法请求显式报错）', async () => {
    const scope = await loadWorkerOnce();
    const request = assetRequest('asset_herb_hemerocallis', 'blossom', 12345);
    scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
    expect(scope.postMessage).toHaveBeenCalledWith({
      type: 'error', taskId: request.taskId, owner: request.owner,
      sourceRevision: request.sourceRevision,
      message: '资产 asset_herb_hemerocallis 不支持预设 blossom',
    });
  });
});
