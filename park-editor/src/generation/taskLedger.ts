import type { OwnerRef } from '../domain/generation';

const keyOf = (owner: OwnerRef) => `${owner.kind}:${owner.id}`;

export class TaskLedger {
  private latest = new Map<string, { taskId: string; sourceRevision: number }>();

  begin(owner: OwnerRef, taskId: string, sourceRevision: number): void {
    this.latest.set(keyOf(owner), { taskId, sourceRevision });
  }

  isLatest(message: { owner: OwnerRef; taskId: string; sourceRevision: number }): boolean {
    const current = this.latest.get(keyOf(message.owner));
    return current?.taskId === message.taskId && current.sourceRevision === message.sourceRevision;
  }
}
