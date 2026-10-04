// T013.9 族门 ③ 拼接生成器：两份 4×2 网格 montage-src-<card>.html（本地 node，零依赖）
// 成员序 = 族谱序；格内标注资产名 + 中文名；帧源 = frames/contact-<member>-<card>.png
// （同源基线协议逐帧实拍——非各成员取证目录旧帧拼接：族门双卡横向对照需同会话同源）。
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

const members = [
  ['yedoensis', '东京樱花'],
  ['cerasifera', '紫叶李'],
  ['persica', '桃花'],
  ['mume', '梅花'],
  ['spectabilis', '海棠'],
  ['micromalus', '西府海棠'],
  ['lagerstroemia', '紫薇'],
  ['osmanthus', '桂花'],
];

function build(cardLabel, fileOf) {
  const cells = members.map(([m, cn]) => `
    <figure>
      <img src="../frames/${fileOf(m)}" loading="eager">
      <figcaption>${m} ${cn}</figcaption>
    </figure>`).join('\n');
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    body { margin: 0; background: #d8d8d8; font-family: sans-serif; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 8px; }
    figure { margin: 0; background: #eee; }
    img { width: 100%; height: 420px; object-fit: contain; background: #cfd4d8; display: block; }
    figcaption { font-size: 15px; padding: 4px 6px; color: #222; text-align: center; }
  </style></head><body><div class="grid">${cells}</div></body></html>`;
  const out = resolve(here, `montage-src-${cardLabel}.html`);
  writeFileSync(out, html);
  console.log(`written ${out}`);
}

build('default', (m) => `contact-${m}-default.png`);
build('second', (m) => `contact-${m}-${['yedoensis', 'persica', 'mume'].includes(m) ? 'foliage' : 'blossom'}.png`);
