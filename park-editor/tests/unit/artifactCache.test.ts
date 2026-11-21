import { beforeEach, describe, expect, it } from 'vitest';
import type { GenerateSuccess, GeometryData, OwnerRef } from '../../src/domain/generation';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { TaskLedger } from '../../src/generation/taskLedger';

const region: OwnerRef = { kind: 'region', id: 'r1' };
function success(owner: OwnerRef, taskId: string, sourceRevision: number): GenerateSuccess {
  return { type: 'result', owner, taskId, sourceRevision, artifacts: [], elapsedMs: 1 };
}

/** 每档互异的最小几何（marker 进 position 首元，断言以对象身份/内容区分档位）。 */
function lodGeometry(marker: number): GeometryData {
  return {
    attributes: { position: { array: new Float32Array([marker, 0, 0]), itemSize: 3 } },
    groups: [],
    bounds: { min: [0, 0, 0], max: [1, 1, 1] },
  };
}

/** 同一设计对象（同 artifact id）的多档 lods 成功结果——Task 3 LOD 契约载荷。 */
function lodSuccess(
  owner: OwnerRef,
  taskId: string,
  sourceRevision: number,
  lods: Partial<Record<'high' | 'mid' | 'low', GeometryData>>,
): GenerateSuccess {
  return {
    type: 'result',
    owner,
    taskId,
    sourceRevision,
    elapsedMs: 1,
    artifacts: [{
      id: 'plant:asset_tree_camphor:default:42',
      role: 'plant',
      assetId: 'asset_tree_camphor',
      preset: 'default',
      lods,
      instances: new Float32Array(16),
    }],
  };
}

describe('ArtifactCache', () => {
  let ledger: TaskLedger;
  let cache: ArtifactCache;

  beforeEach(() => {
    ledger = new TaskLedger();
    cache = new ArtifactCache(ledger);
  });

  it('过期结果不覆盖，新结果原子替换并返回旧值', () => {
    const first = success(region, 't1', 1);
    const second = success(region, 't2', 2);
    ledger.begin(region, 't1', 1);
    expect(cache.accept(first)).toBeUndefined();
    expect(cache.get(region)).toBe(first);

    ledger.begin(region, 't2', 2);
    expect(cache.accept(second)).toBe(first);
    expect(cache.get(region)).toBe(second);
    expect(cache.accept(first)).toBeUndefined();
    expect(cache.get(region)).toBe(second);
  });

  it('删除和清空不影响无关 owner，entries 按 owner key 排序', () => {
    const owners: OwnerRef[] = [
      { kind: 'region', id: 'r2' },
      { kind: 'asset', id: 'a1' },
      { kind: 'path-network', id: 'main' },
    ];
    for (const [index, owner] of owners.entries()) {
      ledger.begin(owner, `t${index}`, index + 1);
      cache.accept(success(owner, `t${index}`, index + 1));
    }
    expect(cache.entries().map((entry) => entry.owner)).toEqual([owners[1], owners[2], owners[0]]);

    const removed = cache.remove(owners[1]);
    expect(removed?.owner).toBe(owners[1]);
    expect(cache.get(owners[1])).toBeUndefined();
    expect(cache.get(owners[0])).toBeDefined();
    expect(cache.get(owners[2])).toBeDefined();

    cache.clear();
    expect(cache.entries()).toEqual([]);
  });
});

describe('ArtifactCache LOD 档位规则（2026-11-20 裁定）', () => {
  let ledger: TaskLedger;
  let cache: ArtifactCache;

  beforeEach(() => {
    ledger = new TaskLedger();
    cache = new ArtifactCache(ledger);
  });

  it('同 Owner 同设计源修订号的部分档更新合并新档并保留其余有效档', () => {
    const high = lodGeometry(1);
    const mid = lodGeometry(2);
    const low = lodGeometry(3);
    ledger.begin(region, 't1', 7);
    cache.accept(lodSuccess(region, 't1', 7, { high, mid }));
    ledger.begin(region, 't2', 7);
    cache.accept(lodSuccess(region, 't2', 7, { low }));

    const merged = cache.get(region);
    expect(merged?.taskId).toBe('t2');
    const lods = merged?.artifacts[0]?.lods ?? {};
    expect(Object.keys(lods).sort()).toEqual(['high', 'low', 'mid']);
    expect(lods.high).toBe(high);
    expect(lods.mid).toBe(mid);
    expect(lods.low).toBe(low);
  });

  it('修订号变化时旧版本档位全部失效，禁止混合新旧版本几何', () => {
    ledger.begin(region, 't1', 7);
    cache.accept(lodSuccess(region, 't1', 7, { high: lodGeometry(1), mid: lodGeometry(2) }));
    const newLow = lodGeometry(9);
    ledger.begin(region, 't2', 8);
    cache.accept(lodSuccess(region, 't2', 8, { low: newLow }));

    const replaced = cache.get(region);
    expect(replaced?.sourceRevision).toBe(8);
    const lods = replaced?.artifacts[0]?.lods ?? {};
    expect(Object.keys(lods)).toEqual(['low']);
    expect(lods.low).toBe(newLow);
    expect(lods.high).toBeUndefined();
    expect(lods.mid).toBeUndefined();
  });

  it('缓存内缺失档可再请求补齐（多次部分档更新累积成全档）', () => {
    const mid = lodGeometry(2);
    ledger.begin(region, 't1', 7);
    cache.accept(lodSuccess(region, 't1', 7, { mid }));
    const high = lodGeometry(1);
    ledger.begin(region, 't2', 7);
    cache.accept(lodSuccess(region, 't2', 7, { high }));
    const low = lodGeometry(3);
    ledger.begin(region, 't3', 7);
    cache.accept(lodSuccess(region, 't3', 7, { low }));

    const lods = cache.get(region)?.artifacts[0]?.lods ?? {};
    expect(Object.keys(lods).sort()).toEqual(['high', 'low', 'mid']);
    expect(lods.high).toBe(high);
    expect(lods.mid).toBe(mid);
    expect(lods.low).toBe(low);
  });

  it('部分档更新对缓存内不存在的 artifact 追加，非 lods artifact 同修订整体替换', () => {
    const first = success(region, 't1', 7);
    ledger.begin(region, 't1', 7);
    cache.accept(first);
    ledger.begin(region, 't2', 7);
    cache.accept(lodSuccess(region, 't2', 7, { low: lodGeometry(3) }));

    const merged = cache.get(region);
    expect(merged?.artifacts).toHaveLength(1);
    expect(merged?.artifacts[0]?.id).toBe('plant:asset_tree_camphor:default:42');

    const replacementGeometry = lodGeometry(7);
    ledger.begin(region, 't3', 7);
    cache.accept({
      type: 'result',
      owner: region,
      taskId: 't3',
      sourceRevision: 7,
      elapsedMs: 1,
      artifacts: [{ id: 'flowerbed:r1:soil', role: 'soil', geometry: replacementGeometry }],
    });
    expect(cache.get(region)?.artifacts).toHaveLength(2);
    expect(cache.get(region)?.artifacts[0]?.id).toBe('plant:asset_tree_camphor:default:42');
    expect(cache.get(region)?.artifacts[1]?.geometry).toBe(replacementGeometry);
  });
});
