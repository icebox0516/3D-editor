// 治理文档检查。三项：
//   ① 链接与行内路径能解析（文件不在工作树、只在 V1 上时，同一行必须写明 V1）；
//   ② TASKS.md、PROGRESS.md 没有过期状态词；
//   ③ 常驻文件不超预算。
// 用法：node scripts/check-docs.mjs（在仓库根执行）。不碰工程文件的任务，轻门只跑这一条。
// 口径：预算 = 整份文件的字符数，CRLF 折成 LF，按 JS 字符串长度计，注释也算。
// 退出码：任一项不通过 = 1。只读：不改文件；git 只用 cat-file -e。
// 已知盲区：
//   - 裸文件名只查整个反引号片段就是一个 ASCII 名的 .md / .mjs；带命令前缀的只查以约定目录开头的路径。
//   - 带标题或含空格的链接、引用式链接不查。
//   - 同一个相对路径在仓库根和 park-editor/ 下都有时（如 docs/acceptance/），任一处存在就算通过；
//     指的是 park-editor/ 里的路径时写全前缀。
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const budget = { 'AGENTS.md': 2400, 'TASKS.md': 2500, 'PROGRESS.md': 1200 };
// 过期状态词：换锚后不该再出现在状态文件里的写法。发现新的就加一条。
const stale = [
  [/worktree/i, 'worktree'],
  [/park-editor-rebuild/, '旧分支名'],
  [/未\s*(?:push|推送)/i, '未 push'],
  [/未提交/, '未提交'],
];
const core = [
  'AGENTS.md', 'TASKS.md', 'PROGRESS.md', 'DECISIONS.md', 'README.md', 'docs/history/README.md',
  'docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md',
  'docs/superpowers/specs/2026-11-17-park-editor-architecture-design.md',
];

const existsAny = p => { try { fs.statSync(p); return true; } catch { return false; } };
const onV1 = p => { try { execFileSync('git', ['cat-file', '-e', `V1:${p}`], { cwd: root, stdio: 'ignore' }); return true; } catch { return false; } };
const linesOf = rel => {
  const full = path.join(root, rel);
  if (!existsAny(full)) return null;
  return fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n').split('\n');
};

let failed = 0;

// ① 引用。反引号片段里查两类：以约定目录开头的路径（可带命令前缀，如 `node scripts/check-docs.mjs`；
// 也可以只有目录名，如 `park-editor/`），以及整个片段就是一个裸文件名。
const codeSpan = /`([^`]+)`/g;
const slashPath = /(?:docs|tasks|park-editor|src|tests|scripts|assets|\.zcode)\/[^\s*<>{}|$`]*/g;
const bareName = /^[\w.\-]+\.(?:md|mjs)$/;
console.log('== ① 引用可解析');
let refCount = 0;
let badCount = 0;
for (const rel of core) {
  const lines = linesOf(rel);
  if (!lines) { console.log(`  ${rel}：文件不存在`); failed++; continue; }
  const dir = path.dirname(path.join(root, rel));
  const seen = new Set();
  lines.forEach((line, i) => {
    const targets = [];
    for (const m of line.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(m[1])) continue;
      const p = decodeURIComponent(m[1].split('#')[0]);
      if (p) targets.push(p);
    }
    for (const span of line.matchAll(codeSpan)) {
      if (bareName.test(span[1])) targets.push(span[1]);
      for (const m of span[1].matchAll(slashPath)) targets.push(m[0].replace(/[.,:;]+$/, ''));
    }
    for (const t of targets) {
      refCount++;
      const ok = [path.resolve(dir, t), path.resolve(root, t), path.resolve(root, 'park-editor', t)].some(existsAny);
      if (ok) continue;
      const v1 = onV1(t);
      if (v1 && /V1/.test(line)) continue;
      const key = `${rel}|${i + 1}|${t}`;
      if (seen.has(key)) continue;
      seen.add(key);
      badCount++;
      console.log(`  ${rel}:L${i + 1}  ${t}${v1 ? '（只在 V1 上，且本行未写明 V1）' : ''}`);
    }
  });
}
console.log(`  引用 ${refCount} 处，无法解析 ${badCount} 处`);
if (badCount) failed++;

// ② 状态词
console.log('== ② 状态文件无过期状态词');
let staleCount = 0;
for (const rel of ['TASKS.md', 'PROGRESS.md']) {
  const lines = linesOf(rel) || [];
  lines.forEach((line, i) => {
    for (const [re, name] of stale) {
      if (re.test(line)) { staleCount++; console.log(`  ${rel}:L${i + 1}  ${name}：${line.slice(0, 50)}…`); }
    }
  });
}
console.log(`  命中 ${staleCount} 处`);
if (staleCount) failed++;

// ③ 预算
console.log('== ③ 常驻文件预算');
for (const [rel, limit] of Object.entries(budget)) {
  const lines = linesOf(rel);
  if (!lines) { console.log(`  ${rel}：文件不存在`); failed++; continue; }
  const chars = lines.join('\n').length;
  const ok = chars <= limit;
  if (!ok) failed++;
  console.log(`  ${rel}：${chars} / ${limit}${ok ? '' : '  超出 ' + (chars - limit)}`);
}

console.log(failed ? `\n不通过（${failed} 项）` : '\n通过');
process.exit(failed ? 1 : 0);
