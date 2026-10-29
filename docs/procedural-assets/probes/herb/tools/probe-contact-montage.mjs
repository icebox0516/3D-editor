// T015.10 族门 ③ 拼接生成器：**T014.13 gate-contact-montage.mjs 结构逐字派生**——
// 差异：12 灌木 → 9 草本（族谱序 iris→cosmos）、4×3 → **3×3 网格**、第二卡位恒
// foliage（015 族全成员恰 [default, foliage] 双卡——无特例卡位映射）。
// 两份 montage-src-<card>.html（本地 node，零依赖）；帧源 = frames/contact-<member>-<card>.png
// （同源基线协议逐帧实拍——各成员自己的主距离档 M3/M7/M8 三档并存记档）。
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

const members = [
  ['iris', '鸢尾'],
  ['hemerocallis', '萱草'],
  ['ophiopogon', '麦冬'],
  ['hosta', '玉簪'],
  ['zephyranthes', '葱兰'],
  ['hylotelephium', '八宝'],
  ['miscanthus', '芒草'],
  ['coreopsis', '金鸡菊'],
  ['cosmos', '秋英'],
];

function build(cardLabel) {
  const cells = members.map(([m, cn]) => `
    <figure>
      <img src="../frames/contact-${m}-${cardLabel}.png" loading="eager">
      <figcaption>${m} ${cn}</figcaption>
    </figure>`).join('\n');
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    body { margin: 0; background: #d8d8d8; font-family: sans-serif; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; padding: 8px; }
    figure { margin: 0; background: #eee; }
    img { width: 100%; height: 470px; object-fit: contain; background: #cfd4d8; display: block; }
    figcaption { font-size: 15px; padding: 4px 6px; color: #222; text-align: center; }
  </style></head><body><div class="grid">${cells}</div></body></html>`;
  const out = resolve(here, `montage-src-${cardLabel}.html`);
  writeFileSync(out, html);
  console.log(`written ${out}`);
}

build('default');
build('foliage');
