/**
 * 场地地面预设词汇表（「默认场地、机位与铺装」改造第 6 包）：取值单源、零依赖叶子。
 *
 * 设计源类型（domain/project.ts）、工程文件校验（persistence/projectFile.ts）、
 * 快照 manifest 的类型与校验（snapshot/manifest.ts）、查看器加载器的类型与校验
 * （viewer-template/src/snapshotLoader.ts）、项目底座的设置类型（runtime/
 * projectBase.ts）一律引用本模块，禁止各处私写取值字面量：新增取值只改这里，
 * 保存与打开两侧随即编译期同源（少改一处，存了新取值的工程下次就打不开）。
 *
 * 放成零依赖叶子而不并进设计源 domain/project.ts，与 domain/materialRole.ts
 * 同例：底座与查看器加载器被原样打入查看器 ZIP 闭包（禁携带设计源
 * domain/project.ts），却要与设计源同源。本模块因此不 import 任何模块。
 *
 * 现有取值：maintained-lawn 养护草坪（阶段 1 既有）；concrete-slab、granite-paver、
 * permeable-brick、asphalt 四种场地铺装（第 6 包扩入）。
 */
export const GROUND_PRESETS = [
  'maintained-lawn',
  'concrete-slab',
  'granite-paver',
  'permeable-brick',
  'asphalt',
] as const;

export type GroundPreset = (typeof GROUND_PRESETS)[number];

/** 场地铺装预设：GROUND_PRESETS 去掉草坪。 */
export type SitePavingPreset = Exclude<GroundPreset, 'maintained-lawn'>;

export function isGroundPreset(value: unknown): value is GroundPreset {
  return typeof value === 'string' && (GROUND_PRESETS as readonly string[]).includes(value);
}

export function isSitePavingPreset(value: unknown): value is SitePavingPreset {
  return isGroundPreset(value) && value !== 'maintained-lawn';
}

/** 预设的中文名（界面展示用），键与 GROUND_PRESETS 一一对应。 */
export const GROUND_PRESET_LABELS: Readonly<Record<GroundPreset, string>> = {
  'maintained-lawn': '养护草坪',
  'concrete-slab': '混凝土大板',
  'granite-paver': '花岗岩小方砖',
  'permeable-brick': '透水砖',
  'asphalt': '沥青',
};
