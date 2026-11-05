// T027.7 件④ 重验：9 帧 contact 拼图（半分辨率 cell + 文件名角标）——单图送判读用。
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng, encodePng } from './gate-abc-png.mjs'; // 复用代理 A 工具（只读 import）

const ROOT = process.cwd().replace(/\\/g, '/');
const FR = ROOT + '/docs/acceptance/t027/027.7/frames';
const FILES = [
  'gate-mixed-treestone.png', 'gate-mixed-treestone-side.png', 'gate-mixed-treestone-near.png',
  'gate-mixed-domains-stone.png', 'gate-mixed-domains-stone-side.png', 'gate-mixed-domains-wood.png',
  'gate-mixed-domains-wood-side.png', 'gate-mixed-human-scale.png', 'gate-mixed-human-scale-az35.png',
];
const CW = 960, CH = 540, GAP = 8;
const cols = 3, rows = 3;
const W = cols * CW + (cols + 1) * GAP, H = rows * (CH + 26) + (rows + 1) * GAP;
const rgb = Buffer.alloc(W * H * 3, 20);

// 3x5 点阵字模（数字/字母/连字符/点——文件名字符集够用）
const FONT = {
  a: ['010','101','111','101','101'], b: ['110','101','110','101','110'], c: ['010','101','100','101','010'],
  d: ['110','101','101','101','110'], e: ['111','100','110','100','111'], f: ['111','100','110','100','100'],
  g: ['010','101','101','011','010'], h: ['101','101','111','101','101'], i: ['111','010','010','010','111'],
  k: ['101','101','110','101','101'], l: ['100','100','100','100','111'], m: ['101','111','111','101','101'],
  n: ['101','111','111','111','101'], o: ['010','101','101','101','010'], p: ['110','101','110','100','100'],
  r: ['110','101','110','101','101'], s: ['011','100','010','001','110'], t: ['111','010','010','010','010'],
  u: ['101','101','101','101','111'], v: ['101','101','101','101','010'], w: ['101','101','111','111','101'],
  x: ['101','101','010','101','101'], y: ['101','101','010','010','010'], z: ['111','001','010','100','111'],
  '-': ['000','000','111','000','000'], '.': ['000','000','000','000','010'], '/': ['001','001','010','100','100'],
};
const drawText = (txt, ox, oy) => {
  let cx = ox;
  for (const chRaw of txt) {
    const ch = FONT[chRaw];
    if (ch) for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) if (ch[r][c] === '1') {
      for (let dy = 0; dy < 3; dy++) for (let dx = 0; dx < 3; dx++) {
        const px = cx + c * 3 + dx, py = oy + r * 3 + dy;
        const i = (py * W + px) * 3; rgb[i] = 255; rgb[i + 1] = 230; rgb[i + 2] = 120;
      }
    }
    cx += 12;
  }
};

for (const [idx, f] of FILES.entries()) {
  const img = decodePng(readFileSync(`${FR}/${f}`));
  const sx = idx % cols, sy = Math.floor(idx / cols);
  const ox = GAP + sx * (CW + GAP), oy = GAP + sy * (CH + 26 + GAP);
  // 半采样贴入 cell
  for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
    const [r, g, b] = img.get(Math.round(x * 2), Math.round(y * 2));
    const i = ((oy + y) * W + ox + x) * 3; rgb[i] = r; rgb[i + 1] = g; rgb[i + 2] = b;
  }
  // 底部条 + 文件名（gate-mixed- 前缀省略）
  const label = f.replace('gate-mixed-', '').replace('.png', '');
  for (let y = CH; y < CH + 24; y++) for (let x = 0; x < CW; x++) {
    const i = ((oy + y) * W + ox + x) * 3; rgb[i] = 40; rgb[i + 1] = 42; rgb[i + 2] = 46;
  }
  drawText(label, ox + 8, oy + CH + 4);
}
writeFileSync(`${FR}/_reverify/gate-mixed-reverify-montage.png`, encodePng(W, H, rgb));
console.log(JSON.stringify({ file: 'frames/_reverify/gate-mixed-reverify-montage.png', W, H }));
