// 五轮 E6：14 视图 × 33 楼体取样框——新截图 vs 归档件逐框均值对照。
// 用法：node temp/building-probe-r5-compare.mjs <新截图目录> <归档目录> <boxes.json>
// 判定：全部楼体框各通道均值差 ≤ 2 级。
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const [newDir, archiveDir, boxesPath] = process.argv.slice(2);
const boxes = JSON.parse(readFileSync(boxesPath, 'utf8'));
const specOf = (entries) => entries.map(([name, x0, y0, x1, y1]) => `${name}:${x0},${y0},${x1},${y1}`).join(' ');

const sample = (png, spec) => {
  const out = execFileSync('node', ['temp/office-sample.mjs', png, ...spec.split(' ')], { encoding: 'utf8' });
  const means = {};
  for (const line of out.trim().split('\n')) {
    const name = line.slice(0, 14).trim();
    const rgb = line.match(/rgb\(([\d]+),([\d]+),([\d]+)/);
    means[name] = [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  }
  return means;
};

let worst = 0;
let worstAt = '';
let failures = 0;
let boxesTotal = 0;
for (const [view, entries] of Object.entries(boxes)) {
  const spec = specOf(entries);
  const left = sample(`${newDir}/${view}.png`, spec);
  const right = sample(`${archiveDir}/${view}.png`, spec);
  for (const [name] of entries) {
    boxesTotal += 1;
    const a = left[name];
    const b = right[name];
    const diff = a.map((v, i) => v - b[i]);
    const maxChannel = Math.max(...diff.map(Math.abs));
    if (maxChannel > worst) { worst = maxChannel; worstAt = `${view}/${name}`; }
    const bad = maxChannel > 2;
    if (bad) failures += 1;
    console.log(`${bad ? 'FAIL' : 'ok  '} ${view}/${name.padEnd(15)} new rgb(${a.join(',')})  arch rgb(${b.join(',')})  d[${diff.map((v) => (v > 0 ? `+${v}` : `${v}`)).join(',')}]`);
  }
}
console.log(`\n框数 ${boxesTotal}，超 2 级 ${failures} 框；最大通道差 ${worst} 级 @ ${worstAt}`);
if (failures > 0) process.exitCode = 1;
