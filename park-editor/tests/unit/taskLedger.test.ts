import { describe, expect, it } from 'vitest';
import type { OwnerRef } from '../../src/domain/generation';
import { TaskLedger } from '../../src/generation/taskLedger';

const region: OwnerRef = { kind: 'region', id: 'r1' };

describe('TaskLedger', () => {
  it('只接受同 owner 的最新 taskId 和当前 sourceRevision', () => {
    const ledger = new TaskLedger();
    ledger.begin(region, 't1', 1);
    ledger.begin(region, 't2', 2);
    expect(ledger.isLatest({ owner: region, taskId: 't1', sourceRevision: 1 })).toBe(false);
    expect(ledger.isLatest({ owner: region, taskId: 't2', sourceRevision: 2 })).toBe(true);
    expect(ledger.isLatest({ owner: region, taskId: 't2', sourceRevision: 1 })).toBe(false);
  });

  it('无关 owner 的新任务不会使旧任务失效', () => {
    const ledger = new TaskLedger();
    ledger.begin(region, 'r1-task', 3);
    ledger.begin({ kind: 'path-network', id: 'main' }, 'p1-task', 8);
    expect(ledger.isLatest({ owner: region, taskId: 'r1-task', sourceRevision: 3 })).toBe(true);
  });
});
