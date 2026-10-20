// T014.13 族门 ③ 拼接生成器：**T013.9 gate-contact-montage.mjs 结构逐字派生**——
// 差异：8→12 成员（族谱序）、4×2→4×3 网格、第二卡位映射换灌木族（euonymus
// clipped / pittosporum·viburnum blossom / nandina autumn / 其余 foliage）。
// 两份 montage-src-<card>.html（本地 node，零依赖）；帧源 = frames/contact-<member>-<card>.png
// （同源基线协议逐帧实拍——各成员自己的主距离档，非统一 M25：灌木族三档并存记档）。
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

const members = [
  ['euonymus', '冬青卫矛'],
  ['pittosporum', '海桐'],
  ['viburnum', '珊瑚树'],
  ['nandina', '南天竹'],
  ['hibiscus', '木槿'],
  ['rosa', '月季'],
  ['rhododendron', '杜鹃'],
  ['camellia', '山茶'],
  ['cercis', '紫荆'],
  ['gardenia', '栀子'],
  ['syringa', '紫丁香'],
  ['nerium', '夹竹桃'],
];

const secondCardOf = (m) =>
  m === 'euonymus' ? 'clipped' : (m === 'pittosporum' || m === 'viburnum') ? 'blossom' : m === 'nandina' ? 'autumn' : 'foliage';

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
build('second', (m) => `contact-${m}-${secondCardOf(m)}.png`);
