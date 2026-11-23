import type { ParkProject } from '../domain/project';
import {
  RECOVERY_FORMAT_VERSION, deleteRecovery, readLatestRecovery, readRecovery, writeRecovery,
  type RecoveryRecord,
} from './recoveryDb';

/**
 * 串行防抖恢复服务（计划 Task 10 Step 3）：
 * - `schedule(project, revision)` 只保留 pending 最新快照并重置 400ms timer；
 * - `writeChain` 串行执行写事务：同一时刻库中只有一份完整记录（原子性由
 *   IndexedDB 事务保证，`writeRecovery` 在 `oncomplete` 后才更新内存 latest）；
 * - `flush()` 供显式保存/导出前 await——把 pending 立即落盘而不是丢弃；
 * - `readLatest(projectId?)`：带参只读指定项目；无参用只读 cursor 遍历
 *   `records` 按 `savedAt` 取最新完整记录，刷新后即使新默认项目 ID 不同
 *   也能发现上一份恢复点；
 * - `discard(projectId)`：删除该记录（「忽略」与恢复成功后的消费语义）；
 * - `dropProject(projectId)`（Task 13 项 2）：项目被替换/删除时按项目 ID 消费
 *   恢复点——取消 pending 防抖防迟到落盘复活，删除排队在写链之后；
 * - 按「项目 ID」在 localStorage 持久记录最近显式保存时间，供恢复对话框
 *   比较「恢复点是否晚于最近显式保存」；无法比较时同样交给用户选择。
 * - 刻意不在 `beforeunload`/`pagehide` 强制 flush 或写恢复点：延迟窗口内
 *   刷新必须自然保留上一完整事务，才能满足回退语义。
 */

export const RECOVERY_DEBOUNCE_MS = 400;

const lastExplicitSaveKey = (projectId: string) => `park-editor:last-explicit-save:${projectId}`;

export interface RecoveryServiceCallbacks {
  /** 写事务 oncomplete 后的回调（内存 latest 已更新）。 */
  onSaved?(record: RecoveryRecord): void;
  /** 写事务 onerror/onabort 的回调：上一份恢复点仍在库中，由 UI 显示失败。 */
  onError?(cause: unknown): void;
}

export class RecoveryService {
  private pending: { project: ParkProject; revision: number } | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  /** 写事务串行链：后一次 flush 排队等前一次 settle（无论成败）。 */
  private writeChain: Promise<unknown> = Promise.resolve();
  /** 内存 latest：仅在 transaction.oncomplete 之后更新（计划 Step 2 语义）。 */
  private latest: RecoveryRecord | null = null;
  private callbacks: RecoveryServiceCallbacks = {};

  /** 接线处（TopBar）注入写失败 → 状态栏等回调；StrictMode 重复调用直接覆盖。 */
  configure(callbacks: RecoveryServiceCallbacks): void {
    this.callbacks = callbacks;
  }

  /** 防抖调度：清掉旧 timer，400ms 后 flush；pending 始终是最新快照。 */
  schedule(project: ParkProject, revision: number): void {
    this.pending = { project, revision };
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.timer = null;
      void this.flush();
    }, RECOVERY_DEBOUNCE_MS);
  }

  /** 立即写入 pending（若有一致快照则已含其中）；显式保存/导出前必须 await。 */
  async flush(): Promise<void> {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    const snapshot = this.pending;
    if (!snapshot) return;
    this.pending = null;
    const record: RecoveryRecord = {
      project: snapshot.project,
      revision: snapshot.revision,
      savedAt: Date.now(),
      formatVersion: RECOVERY_FORMAT_VERSION,
    };
    const write = this.writeChain.catch(() => {}).then(() => writeRecovery(record));
    this.writeChain = write;
    try {
      await write;
      this.latest = record;
      this.callbacks.onSaved?.(record);
    } catch (cause) {
      // 失败时库中保留上一份完整记录；pending 不回填，下一次 schedule 会带最新快照重试。
      this.callbacks.onError?.(cause);
    }
  }

  /** 内存 latest 只读视图（写事务 oncomplete 后才更新；测试与诊断用）。 */
  peekLatest(): RecoveryRecord | null {
    return this.latest;
  }

  /** 带参只读指定项目；无参 cursor 遍历取 savedAt 最新的完整记录。 */
  async readLatest(projectId?: string): Promise<RecoveryRecord | null> {
    if (projectId !== undefined) return readRecovery(projectId);
    return readLatestRecovery();
  }

  /** 删除指定项目的恢复点。 */
  async discard(projectId: string): Promise<void> {
    return deleteRecovery(projectId);
  }

  /**
   * 项目替换/删除时按项目 ID 消费其恢复点（计划 Task 13 项 2）：
   * - 同步取消该项目的 pending 防抖与定时器——否则 400ms 后迟到落盘会把
   *   已放弃项目的恢复点写回复活；
   * - 删除排队在 `writeChain` 之后（在途写事务 settle 后才删），杜绝
   *   「先删后写」把刚删除的记录写回；内存 latest 属于该项目时一并清空。
   */
  async dropProject(projectId: string): Promise<void> {
    if (this.pending && this.pending.project.id === projectId) {
      this.pending = null;
      if (this.timer !== null) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }
    const drop = this.writeChain.catch(() => {}).then(() => deleteRecovery(projectId));
    this.writeChain = drop;
    await drop;
    if (this.latest?.project.id === projectId) this.latest = null;
  }

  /** 显式保存成功后记录时间（打开外部文件传 `File.lastModified`）。 */
  noteExplicitSave(projectId: string, at: number = Date.now()): void {
    try {
      localStorage.setItem(lastExplicitSaveKey(projectId), String(at));
    } catch {
      // 隐私模式等 localStorage 不可用时静默降级为「无法比较」。
    }
  }

  /** 最近显式保存时间；无记录（无法可靠比较）返回 null。 */
  lastExplicitSaveAt(projectId: string): number | null {
    try {
      const raw = localStorage.getItem(lastExplicitSaveKey(projectId));
      if (raw === null) return null;
      const value = Number(raw);
      return Number.isFinite(value) ? value : null;
    } catch {
      return null;
    }
  }
}

/** 编辑器全局唯一实例（测试按 context 隔离，浏览器内单例足够）。 */
export const recoveryService = new RecoveryService();
