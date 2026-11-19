import type * as THREE from 'three';

type TimeBridgedMaterial = THREE.Material & {
  uniforms?: Record<string, { value: number }>;
};

type MaterialInput = THREE.Material | undefined | Array<THREE.Material | undefined>;

function flatten(inputs: MaterialInput[]): THREE.Material[] {
  const materials: THREE.Material[] = [];
  for (const input of inputs) {
    if (Array.isArray(input)) {
      for (const material of input) if (material) materials.push(material);
    } else if (input) materials.push(input);
  }
  return materials;
}

export class MaterialClock {
  private registered = new Set<THREE.Material>();
  private frozenSeconds: number | null = null;

  register(...inputs: MaterialInput[]): void {
    for (const material of flatten(inputs)) this.registered.add(material);
  }

  unregister(...inputs: MaterialInput[]): void {
    for (const material of flatten(inputs)) this.registered.delete(material);
  }

  /** 冻结/解冻 uTime（DEV 取证用）：null 恢复跟随真实时钟。 */
  freeze(seconds: number | null): void {
    this.frozenSeconds = seconds;
    this.update(seconds ?? this.lastSeconds);
  }

  update(seconds: number): void {
    this.lastSeconds = seconds;
    const effective = this.frozenSeconds ?? seconds;
    for (const material of this.registered) {
      const bridged = material as TimeBridgedMaterial;
      if (bridged.uniforms?.uTime) bridged.uniforms.uTime.value = effective;
    }
  }

  clear(): void {
    this.registered.clear();
  }

  private lastSeconds = 0;
}

export const materialClock = new MaterialClock();
