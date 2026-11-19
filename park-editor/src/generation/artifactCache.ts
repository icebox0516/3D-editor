import type { GenerateSuccess, OwnerRef } from '../domain/generation';
import type { TaskLedger } from './taskLedger';

const keyOf = (owner: OwnerRef) => `${owner.kind}:${owner.id}`;

export class ArtifactCache {
  private accepted = new Map<string, GenerateSuccess>();
  private ledger: TaskLedger;

  constructor(ledger: TaskLedger) {
    this.ledger = ledger;
  }

  get(owner: OwnerRef): GenerateSuccess | undefined {
    return this.accepted.get(keyOf(owner));
  }

  accept(success: GenerateSuccess): GenerateSuccess | undefined {
    if (!this.ledger.isLatest(success)) return undefined;
    const key = keyOf(success.owner);
    const previous = this.accepted.get(key);
    this.accepted.set(key, success);
    return previous;
  }

  remove(owner: OwnerRef): GenerateSuccess | undefined {
    const previous = this.accepted.get(keyOf(owner));
    this.accepted.delete(keyOf(owner));
    return previous;
  }

  /**
   * 只替换已存在 artifact 的矩阵副本（Task 7）：资产变换在主线程投影，
   * geometry / seed / sourceRevision 保持不变，导出与画面共享同一实例矩阵。
   * owner 或 artifactId 不存在时静默忽略（在途/已删除）。
   */
  updateInstances(owner: OwnerRef, artifactId: string, instances: Float32Array): void {
    const success = this.accepted.get(keyOf(owner));
    if (!success) return;
    const artifact = success.artifacts.find((entry) => entry.id === artifactId);
    if (!artifact) return;
    artifact.instances = new Float32Array(instances);
  }

  entries(): GenerateSuccess[] {
    return [...this.accepted.entries()]
      .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
      .map(([, success]) => success);
  }

  clear(): void {
    this.accepted.clear();
  }
}
