import { z } from 'zod';
import { ASSET_CATALOG } from '../assets/catalog';
import { GROUND_PRESETS } from '../domain/groundPreset';
import { validatePolygon } from '../domain/polygon';
import type { ParkProject } from '../domain/project';

/**
 * `.park.json` 格式边界（计划 Task 9）：
 * - 只保存设计源；不包含生成几何、命令历史、查看器快照或资产库版本
 *   （strictObject 使任何未知字段——如 `assetLibraryVersion`——直接被拒绝）；
 * - 所有数值必须是有限数（`JSON.parse('1e999')` 会产生 Infinity，必须挡住）；
 * - 区域 outline 走 {@link validatePolygon}，资产 ID 必须存在于当前资产目录，
 *   底图 dataUrl 只接受 PNG/JPEG Data URL；
 * - 数组内对象 ID 唯一性由 superRefine 检查。
 */

const finiteNumber = z.number().refine((value) => Number.isFinite(value), { message: '必须是有限数' });

const vec2 = z.strictObject({ x: finiteNumber, y: finiteNumber });
const vec3 = z.tuple([finiteNumber, finiteNumber, finiteNumber]);

const regionSchema = z.strictObject({
  id: z.string().min(1),
  kind: z.literal('region'),
  name: z.string(),
  outline: z.array(vec2),
  category: z.enum(['grass', 'flowerbed', 'water', 'plaza', 'parking']).nullable(),
  preset: z.string().nullable(),
  params: z.strictObject({
    density: finiteNumber,
    height: finiteNumber,
    // Task 4：草地起伏/水面下沉深度；Task 5：规则花坛行距/列距；Task 11：
    // 停车布局参数（可选；缺省由生成器按预设补齐）。
    undulation: finiteNumber.optional(),
    depth: finiteNumber.optional(),
    rowSpacing: finiteNumber.optional(),
    columnSpacing: finiteNumber.optional(),
    parkingAngle: finiteNumber.optional(),
    parkingRows: finiteNumber.optional(),
    parkingDirection: finiteNumber.optional(),
    parkingMargin: finiteNumber.optional(),
    stallWidth: finiteNumber.optional(),
    stallDepth: finiteNumber.optional(),
    aisleWidth: finiteNumber.optional(),
  }),
  seed: finiteNumber,
  layerId: z.string(),
  // Task 12 资产层整体脱离标记：脱离后该区域只重算表面构造、不再生成散布
  // 资产（独立资产已入 assets）；随项目保存/重开，保证重开不重复生成。
  assetsDetached: z.boolean().optional(),
}).superRefine((region, ctx) => {
  for (const message of validatePolygon(region.outline)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: `区域「${region.name}」${message}` });
  }
});

const pathSchema = z.strictObject({
  id: z.string().min(1),
  kind: z.literal('path'),
  points: z.array(vec2),
  category: z.enum(['road', 'wall', 'hedge']),
  preset: z.string(),
  params: z.strictObject({
    width: finiteNumber,
    height: finiteNumber.optional(),
    postSpacing: finiteNumber.optional(),
    // Task 8：绿篱密度（formal-hedge 叶卡面密度倍率／organic-band 线性密度）。
    density: finiteNumber.optional(),
  }),
  seed: finiteNumber,
  layerId: z.string(),
  // Task 12 资产层整体脱离标记（语义同区域；仅 organic-band 绿篱消费）。
  assetsDetached: z.boolean().optional(),
});

const assetSchema = z.strictObject({
  id: z.string().min(1),
  kind: z.literal('asset'),
  assetId: z.string().min(1).refine(
    (id) => ASSET_CATALOG.some((entry) => entry.id === id),
    { message: '未知资产 ID，项目引用了当前资产库不存在的资产' },
  ),
  name: z.string(),
  preset: z.string(),
  seed: finiteNumber,
  layerId: z.string(),
  position: vec3,
  rotationY: finiteNumber,
  scale: finiteNumber,
});

const referenceImageSchema = z.strictObject({
  dataUrl: z.string().regex(/^data:image\/(png|jpeg);base64,/, { message: '底图必须是 PNG 或 JPEG 的 Data URL' }),
  name: z.string(),
  aspectRatio: finiteNumber,
  position: z.tuple([finiteNumber, finiteNumber]),
  rotation: finiteNumber,
  scale: finiteNumber,
  opacity: finiteNumber,
  visible: z.boolean(),
  locked: z.boolean(),
});

const layerSchema = z.strictObject({
  id: z.string().min(1),
  name: z.string(),
  visible: z.boolean(),
});

const parkProjectSchema = z.strictObject({
  format: z.literal('park-project'),
  version: z.literal(1),
  id: z.string().min(1),
  name: z.string(),
  units: z.literal('m'),
  site: z.strictObject({ width: finiteNumber, depth: finiteNumber }),
  environment: z.strictObject({
    preset: z.literal('sunny-morning'),
    sunAzimuth: finiteNumber,
    sunElevation: finiteNumber,
  }),
  grid: z.strictObject({ visible: z.boolean(), size: finiteNumber }),
  ground: z.strictObject({ preset: z.enum(GROUND_PRESETS), seed: finiteNumber }),
  layers: z.array(layerSchema),
  regions: z.array(regionSchema),
  paths: z.array(pathSchema),
  assets: z.array(assetSchema),
  camera: z.strictObject({ position: vec3, target: vec3 }),
  referenceImage: referenceImageSchema.nullable(),
}).superRefine((project, ctx) => {
  const checkUnique = (label: string, ids: readonly string[]): void => {
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: `${label}存在重复 ID：${id}` });
        return;
      }
      seen.add(id);
    }
  };
  checkUnique('图层列表', project.layers.map((layer) => layer.id));
  checkUnique('区域列表', project.regions.map((region) => region.id));
  checkUnique('道路列表', project.paths.map((path) => path.id));
  checkUnique('资产列表', project.assets.map((asset) => asset.id));
  // 对象 ID 跨集合也必须全局唯一（owner 前缀不同，但同一 ID 出现在多个集合必为坏数据）。
  checkUnique('对象', [
    ...project.regions.map((region) => region.id),
    ...project.paths.map((path) => path.id),
    ...project.assets.map((asset) => asset.id),
  ]);
});

export function parseProject(text: string): ParkProject {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    throw new Error('项目文件不是有效 JSON');
  }
  const result = parkProjectSchema.safeParse(value);
  if (!result.success) {
    if (isRecord(value) && value.format === 'park-project' && value.version !== 1) {
      throw new Error('不支持的项目格式版本');
    }
    throw new Error(`项目字段不完整：${result.error.issues[0]?.message ?? '未知字段'}`);
  }
  return result.data;
}

export const serializeProject = (project: ParkProject): string => JSON.stringify(project, null, 2);

/** 清理路径分隔符、控制字符与首尾空白，并保证 `.park.json` 后缀；清理后为空回退默认名。 */
export function parkFileName(name: string): string {
  const cleaned = name
    .replace(/[\\/]/g, '')
    // 计划要求清理控制字符：此处匹配控制字符是刻意的。
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .trim()
    .replace(/\.park\.json$/i, '');
  return `${cleaned.length > 0 ? cleaned : '未命名园区'}.park.json`;
}

/** 把项目序列化为 `.park.json` 并触发浏览器下载；Blob URL 在点击后 revoke。 */
export function downloadProject(project: ParkProject, fileName: string = project.name): void {
  const blob = new Blob([serializeProject(project)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = parkFileName(fileName);
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
