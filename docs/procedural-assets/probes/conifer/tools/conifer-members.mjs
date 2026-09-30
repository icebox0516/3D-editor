// conifer 族成员表（族级 Visual Probe 共享）——默认 = T031 冻结态 4 成员；
// 轻轨新成员（第五成员龙柏起）经 --extra 追加，全部族级探针零改写纳入。
// 用法（CDP 探针参数，经 cdp.mjs 透传）：--extra asset_tree_kaizuka[,asset_tree_xxx]
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

export const BASE_MEMBERS = [
  { id: 'asset_tree_cedrus', label: '雪松 cedrus' },
  { id: 'asset_tree_metasequoia', label: '水杉 metasequoia' },
  { id: 'asset_tree_juniperus', label: '圆柏 juniperus' },
  { id: 'asset_tree_bungeana', label: '白皮松 bungeana' },
];

/** 探针参数解析（cdp.mjs 把自身 argv[3+] 留给探针）：--extra 追加成员 */
export function parseMembers(argv) {
  const idx = argv.indexOf('--extra');
  if (idx === -1 || !argv[idx + 1]) return [...BASE_MEMBERS];
  const extras = argv[idx + 1].split(',').map((s) => s.trim()).filter(Boolean).map((raw) => {
    const id = raw.startsWith('asset_') ? raw : 'asset_' + raw;
    return { id, label: raw };
  });
  return [...BASE_MEMBERS, ...extras];
}

/** 输出目录解析：--out <dir>（相对 cwd）；默认 = probes/conifer/out（临时产物，正式取证请 --out 到 docs/acceptance/...） */
export function parseOutDir(argv) {
  const idx = argv.indexOf('--out');
  return idx !== -1 && argv[idx + 1] ? resolve(process.cwd(), argv[idx + 1]) : resolve(here, '..', 'out');
}

/** species 短名（asset_tree_cedrus → cedrus）——页面动态 import 几何/资产模块用 */
export const speciesOf = (assetId) => assetId.replace(/^asset_tree_/, '');
