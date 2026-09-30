// T012.5 族门——四树基线帧拼图（contact sheet）：file:// HTML 网格 → CDP 截图
// 4 帧复用各树取证目录 baseline.png（012.1 校准后终态 / 012.2 / 012.3 材质轮终态 / 012.4）
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

const members = [
  ['雪松 cedrus', '012.1/baseline.png'],
  ['水杉 metasequoia', '012.2/baseline.png'],
  ['圆柏 juniperus', '012.3/baseline.png'],
  ['白皮松 bungeana', '012.4/baseline.png'],
];

const cells = members.map(([label, rel]) => `
  <figure>
    <img src="../../${rel}" loading="eager">
    <figcaption>${label}</figcaption>
  </figure>`).join('\n');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  body { margin: 0; background: #d8d8d8; font-family: sans-serif; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; padding: 8px; }
  figure { margin: 0; background: #eee; }
  img { width: 100%; height: 420px; object-fit: contain; background: #cfd4d8; display: block; }
  figcaption { font-size: 16px; padding: 4px 6px; color: #222; text-align: center; }
</style></head><body><div class="grid">${cells}</div></body></html>`;

mkdirSync(here, { recursive: true });
writeFileSync(resolve(here, 'montage-src.html'), html);
console.log('montage-src.html written (2x2 grid, 4 cells)');
