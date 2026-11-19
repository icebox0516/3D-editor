import type { ParkProject } from '../domain/project';

/**
 * IndexedDB 原子恢复点（计划 Task 10 Step 2）：
 * - 数据库 `park-editor-recovery` version 1，object store `records` 以项目 ID 为键；
 * - 记录为 `{ project, revision, savedAt, formatVersion: 1 }` 的完整新记录——
 *   每次 put 整条替换，IndexedDB 事务保证要么整份可见、要么维持上一份，
 *   因此防抖窗口内刷新只会读到上一份完整事务，绝不出现半份记录；
 * - 本模块不做防抖与串行编排（见 `recoveryService.ts`），只提供原子读写原语。
 */

export const RECOVERY_DB_NAME = 'park-editor-recovery';
export const RECOVERY_DB_VERSION = 1;
export const RECOVERY_STORE_NAME = 'records';
export const RECOVERY_FORMAT_VERSION = 1;

export interface RecoveryRecord {
  project: ParkProject;
  revision: number;
  savedAt: number;
  formatVersion: 1;
}

let dbPromise: Promise<IDBDatabase> | null = null;

export function openRecoveryDb(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(RECOVERY_DB_NAME, RECOVERY_DB_VERSION);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(RECOVERY_STORE_NAME)) {
          request.result.createObjectStore(RECOVERY_STORE_NAME);
        }
      };
      request.onsuccess = () => {
        const db = request.result;
        // 浏览器异常关闭连接（如版本变更被其他标签页抢占）时允许下次重开。
        db.onclose = () => {
          dbPromise = null;
        };
        resolve(db);
      };
      request.onerror = () => reject(request.error ?? new Error('恢复数据库打开失败'));
      request.onblocked = () => reject(new Error('恢复数据库被其他标签页阻塞'));
    });
    // 打开失败时清掉缓存，让后续调用可以重试。
    dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

function isRecoveryRecord(value: unknown): value is RecoveryRecord {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Partial<RecoveryRecord>;
  return record.formatVersion === RECOVERY_FORMAT_VERSION
    && typeof record.savedAt === 'number' && Number.isFinite(record.savedAt)
    && typeof record.revision === 'number' && Number.isFinite(record.revision)
    && typeof record.project === 'object' && record.project !== null
    && typeof record.project.id === 'string'
    && typeof record.project.name === 'string';
}

/** 写入完整新记录；`transaction.oncomplete` 才 resolve，`onerror/onabort` reject 并保留库内上一份。 */
export async function writeRecovery(record: RecoveryRecord): Promise<void> {
  const db = await openRecoveryDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(RECOVERY_STORE_NAME, 'readwrite');
    tx.objectStore(RECOVERY_STORE_NAME).put(record, record.project.id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('自动保存失败'));
    tx.onabort = () => reject(tx.error ?? new Error('自动保存事务已中止'));
  });
}

/** 读取指定项目的恢复点；无记录或形态不完整时返回 null。 */
export async function readRecovery(projectId: string): Promise<RecoveryRecord | null> {
  const db = await openRecoveryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(RECOVERY_STORE_NAME, 'readonly');
    const request = tx.objectStore(RECOVERY_STORE_NAME).get(projectId);
    request.onsuccess = () => {
      const value = request.result;
      resolve(isRecoveryRecord(value) ? value : null);
    };
    request.onerror = () => reject(request.error ?? new Error('恢复点读取失败'));
  });
}

/** 只读 cursor 遍历全部记录，取 `savedAt` 最新的完整记录（启动发现上一份恢复点）。 */
export async function readLatestRecovery(): Promise<RecoveryRecord | null> {
  const db = await openRecoveryDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(RECOVERY_STORE_NAME, 'readonly');
    const request = tx.objectStore(RECOVERY_STORE_NAME).openCursor();
    let latest: RecoveryRecord | null = null;
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) {
        resolve(latest);
        return;
      }
      const value: unknown = cursor.value;
      if (isRecoveryRecord(value) && (latest === null || value.savedAt > latest.savedAt)) {
        latest = value;
      }
      cursor.continue();
    };
    request.onerror = () => reject(request.error ?? new Error('恢复点遍历失败'));
  });
}

/** 删除指定项目的恢复点（「忽略」与恢复成功后的消费语义）。 */
export async function deleteRecovery(projectId: string): Promise<void> {
  const db = await openRecoveryDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(RECOVERY_STORE_NAME, 'readwrite');
    tx.objectStore(RECOVERY_STORE_NAME).delete(projectId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('恢复点删除失败'));
    tx.onabort = () => reject(tx.error ?? new Error('恢复点删除事务已中止'));
  });
}
