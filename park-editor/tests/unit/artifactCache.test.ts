import { beforeEach, describe, expect, it } from 'vitest';
import type { GenerateSuccess, OwnerRef } from '../../src/domain/generation';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { TaskLedger } from '../../src/generation/taskLedger';

const region: OwnerRef = { kind: 'region', id: 'r1' };
function success(owner: OwnerRef, taskId: string, sourceRevision: number): GenerateSuccess {
  return { type: 'result', owner, taskId, sourceRevision, artifacts: [], elapsedMs: 1 };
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
