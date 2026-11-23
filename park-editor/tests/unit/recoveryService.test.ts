import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { createDefaultProject } from '../../src/domain/project';
import { deleteRecovery, writeRecovery } from '../../src/persistence/recoveryDb';
import {
  RECOVERY_DEBOUNCE_MS, RecoveryService, recoveryService,
} from '../../src/persistence/recoveryService';

/**
 * recovery 多项目与单例（计划 Task 13 项 2）：
 * - IndexedDB 原语全部 mock（node 环境无 IndexedDB，也不引入新依赖），
 *   只测服务编排：按项目 ID 隔离的 pending/落盘/删除时序；
 * - 模块级单例：重复导入（静态/动态）必须拿到同一实例。
 */

vi.mock('../../src/persistence/recoveryDb', () => ({
  RECOVERY_DB_NAME: 'park-editor-recovery',
  RECOVERY_DB_VERSION: 1,
  RECOVERY_STORE_NAME: 'records',
  RECOVERY_FORMAT_VERSION: 1,
  writeRecovery: vi.fn(async () => {}),
  readRecovery: vi.fn(async () => null),
  readLatestRecovery: vi.fn(async () => null),
  deleteRecovery: vi.fn(async () => {}),
}));

const projectOf = (id: string) => ({ ...createDefaultProject(id), name: `项目-${id}` });

const writeCalls = () => vi.mocked(writeRecovery).mock.calls.map((call) => call[0].project.id);
const deleteCalls = () => vi.mocked(deleteRecovery).mock.calls.map((call) => call[0]);

beforeEach(() => {
  vi.useFakeTimers();
  vi.mocked(writeRecovery).mockClear();
  vi.mocked(deleteRecovery).mockClear();
  vi.mocked(writeRecovery).mockResolvedValue(undefined);
  vi.mocked(deleteRecovery).mockResolvedValue(undefined);
});

afterEach(() => {
  vi.useRealTimers();
});

describe('recoveryService 模块级单例（计划 Task 13 项 2）', () => {
  test('静态导入与动态重复导入拿到同一实例', async () => {
    expect(recoveryService).toBeInstanceOf(RecoveryService);
    const reimported = await import('../../src/persistence/recoveryService');
    expect(reimported.recoveryService).toBe(recoveryService);
    expect(reimported.recoveryService).toBeInstanceOf(RecoveryService);
  });
});

describe('dropProject：项目替换时按项目 ID 消费恢复点（计划 Task 13 项 2）', () => {
  test('取消被替换项目的 pending 防抖——400ms 后不得迟到落盘', async () => {
    const service = new RecoveryService();
    const abandoned = projectOf('abandoned');
    service.schedule(abandoned, 1);
    await service.dropProject('abandoned');
    await vi.advanceTimersByTimeAsync(RECOVERY_DEBOUNCE_MS * 3);
    expect(writeCalls(), '被替换项目的 pending 不得落盘').toEqual([]);
    expect(deleteCalls(), '库内记录按项目 ID 删除').toEqual(['abandoned']);
  });

  test('正对照：不 drop 时防抖照常落盘（mock 未失真）', async () => {
    const service = new RecoveryService();
    service.schedule(projectOf('kept'), 1);
    await vi.advanceTimersByTimeAsync(RECOVERY_DEBOUNCE_MS * 3);
    expect(writeCalls()).toEqual(['kept']);
  });

  test('在途写事务后排入删除——不得先删后写复活记录', async () => {
    const service = new RecoveryService();
    const order: string[] = [];
    let releaseWrite: (() => void) | null = null;
    vi.mocked(writeRecovery).mockImplementationOnce(() => new Promise<void>((resolve) => {
      releaseWrite = () => { order.push('write'); resolve(); };
    }));
    vi.mocked(deleteRecovery).mockImplementationOnce(async () => {
      order.push('delete');
    });
    service.schedule(projectOf('replaced'), 1);
    const flushing = service.flush();
    await Promise.resolve(); // flush 进入写事务等待
    const dropping = service.dropProject('replaced');
    await Promise.resolve();
    expect(order, '在途写未 settle 前不得删除').toEqual([]);
    releaseWrite!();
    await Promise.resolve();
    await flushing;
    await dropping;
    expect(order).toEqual(['write', 'delete']);
  });

  test('只消费目标项目：他项目 pending 与记录不受影响', async () => {
    const service = new RecoveryService();
    const other = projectOf('other');
    service.schedule(projectOf('replaced'), 1);
    await vi.advanceTimersByTimeAsync(RECOVERY_DEBOUNCE_MS * 3); // replaced 落盘
    expect(writeCalls()).toEqual(['replaced']);
    service.schedule(other, 2); // other 进入 pending
    await service.dropProject('replaced');
    await vi.advanceTimersByTimeAsync(RECOVERY_DEBOUNCE_MS * 3);
    expect(deleteCalls()).toEqual(['replaced']);
    expect(writeCalls(), '他项目 pending 照常落盘').toEqual(['replaced', 'other']);
  });

  test('内存 latest 属于被替换项目时一并清空', async () => {
    const service = new RecoveryService();
    service.schedule(projectOf('replaced'), 1);
    await vi.advanceTimersByTimeAsync(RECOVERY_DEBOUNCE_MS * 3);
    expect(service.peekLatest()?.project.id).toBe('replaced');
    await service.dropProject('replaced');
    expect(service.peekLatest()).toBeNull();
  });
});
