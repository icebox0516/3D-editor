// conifer 族级拼图截图：file:// montage-src.html → contact-sheet.png
// 前置：node conifer-montage.mjs 生成 montage-src.html
// 用法：node cdp.mjs conifer-montage-shot.mjs [--out <file>]（默认 <probes>/../out/contact-sheet.png）
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseOutDir } from './conifer-members.mjs';

export default async ({ navigate, setViewport, screenshot, sleep }) => {
  const argv = process.argv.slice(3);
  const outIdx = argv.indexOf('--out');
  const outFile = outIdx !== -1 && argv[outIdx + 1]
    ? resolve(process.cwd(), argv[outIdx + 1])
    : resolve(parseOutDir(argv), 'contact-sheet.png');
  mkdirSync(dirname(outFile), { recursive: true });

  await setViewport(1920, 920);
  await navigate('file:///D:/3D-editor/docs/procedural-assets/probes/conifer/tools/montage-src.html');
  await sleep(2500);
  await screenshot(outFile);
  return { shot: outFile };
};
