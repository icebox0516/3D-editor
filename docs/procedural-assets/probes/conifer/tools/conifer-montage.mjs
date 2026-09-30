// conifer 族级基线帧拼图（contact sheet）HTML 生成：file:// 网格 → conifer-montage-shot.mjs 截图
// 成员来源：--manifest <json>（[{label, path}]，path 相对仓库根）；缺省 = 冻结态 4 成员历史基线帧
// （t012 各取证目录 baseline.png——历史帧拼图；轻轨试点/族门请先经 conifer-baseline-shot 拍新帧后传自定义 manifest）
// 用法：node conifer-montage.mjs [--manifest <manifest.json>]
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

const DEFAULT_MANIFEST = [
  { label: '雪松 cedrus', path: 'docs/acceptance/t012/012.1/baseline.png' },
  { label: '水杉 metasequoia', path: 'docs/acceptance/t012/012.2/baseline.png' },
  { label: '圆柏 juniperus', path: 'docs/acceptance/t012/012.3/baseline.png' },
  { label: '白皮松 bungeana', path: 'docs/acceptance/t012/012.4/baseline.png' },
];

const argv = process.argv.slice(2);
const mIdx = argv.indexOf('--manifest');
const members = mIdx !== -1 && argv[mIdx + 1]
  ? JSON.parse(readFileSync(resolve(process.cwd(), argv[mIdx + 1]), 'utf8'))
  : DEFAULT_MANIFEST;

const repoRoot = resolve(here, '..', '..', '..', '..');
const cells = members.map(({ label, path }) => `
  <figure>
    <img src="${resolve(repoRoot, path).replace(/\\/g, '/')}" loading="eager">
    <figcaption>${label}</figcaption>
  </figure>`).join('\n');

const cols = Math.ceil(Math.sqrt(members.length));
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  body { margin: 0; background: #d8d8d8; font-family: sans-serif; }
  .grid { display: grid; grid-template-columns: repeat(${cols}, 1fr); gap: 8px; padding: 8px; }
  figure { margin: 0; background: #eee; }
  img { width: 100%; height: 420px; object-fit: contain; background: #cfd4d8; display: block; }
  figcaption { font-size: 16px; padding: 4px 6px; color: #222; text-align: center; }
</style></head><body><div class="grid">${cells}</div></body></html>`;

writeFileSync(resolve(here, 'montage-src.html'), html);
console.log(`montage-src.html written (${cols} cols × ${members.length} cells)`);
