import type { GeneratedArtifact, GenerateSuccess, OwnerRef } from '../domain/generation';
import type { TaskLedger } from './taskLedger';

const keyOf = (owner: OwnerRef) => `${owner.kind}:${owner.id}`;

/**
 * 同修订号部分档合并（Task 3 LOD 缓存规则，2026-11-20 裁定）：同 artifact id
 * 的 lods 表按档合并——新档覆盖同档、其余有效档原对象保留；非 lods artifact
 * 同修订整体替换；缓存中不存在的 artifact id 追加。实例矩阵取新值，新值缺省
 * 时保留旧值（部分档补齐请求通常不带实例变更）。
 */
function mergeLeveledArtifact(existing: GeneratedArtifact, incoming: GeneratedArtifact): GeneratedArtifact {
  if (!existing.lods || !incoming.lods) return incoming;
  return {
    ...incoming,
    lods: { ...existing.lods, ...incoming.lods },
    ...(incoming.instances === undefined && existing.instances !== undefined
      ? { instances: existing.instances }
      : {}),
  };
}

function mergeLeveledSuccess(previous: GenerateSuccess, next: GenerateSuccess): GenerateSuccess {
  const artifacts = [...previous.artifacts];
  for (const incoming of next.artifacts) {
    const index = artifacts.findIndex((entry) => entry.id === incoming.id);
    if (index === -1) artifacts.push(incoming);
    else artifacts[index] = mergeLeveledArtifact(artifacts[index]!, incoming);
  }
  return { ...next, artifacts };
}

export class ArtifactCache {
  private accepted = new Map<string, GenerateSuccess>();
  private ledger: TaskLedger;

  constructor(ledger: TaskLedger) {
    this.ledger = ledger;
  }

  get(owner: OwnerRef): GenerateSuccess | undefined {
    return this.accepted.get(keyOf(owner));
  }

  /**
   * 结果唯一入口（ledger.isLatest 之外再无写入路径）：
   * - 同 Owner 同设计源修订号（N022）＝同一设计对象的同一版本——部分档更新
   *   只合并新档、保留其余有效档（缺失档可再请求补齐）；
   * - 修订号变化＝设计源已改版——旧版本档位全部失效，整体替换，禁止混合
   *   新旧版本几何。
   */
  accept(success: GenerateSuccess): GenerateSuccess | undefined {
    if (!this.ledger.isLatest(success)) return undefined;
    const key = keyOf(success.owner);
    const previous = this.accepted.get(key);
    const entry = previous !== undefined && previous.sourceRevision === success.sourceRevision
      ? mergeLeveledSuccess(previous, success)
      : success;
    this.accepted.set(key, entry);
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
