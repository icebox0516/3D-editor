import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const roots = [
  'src',
  'scripts',
  'tests',
  'viewer-template',
  'vite.config.ts',
  'playwright.config.ts',
  'package.json',
  'tsconfig.json',
  'tsconfig.app.json',
  'tsconfig.node.json',
  'index.html',
];
const forbidden = [
  /(?:from\s*|import\s*\()\s*['"]((?:\.\.\/)+(?:src|tests|assets)\/[^'"]*)/g,
  /\bimport\s*['"]((?:\.\.\/)+(?:src|tests|assets)\/[^'"]*)/g,
  /\brequire\s*\(\s*['"]((?:\.\.\/)+(?:src|tests|assets)\/[^'"]*)/g,
  /\bnew\s+URL\s*\(\s*['"]((?:\.\.\/)+(?:src|tests|assets)\/[^'"]*)/g,
  /(?:url|href|src)\s*[:=(]\s*['"]((?:\.\.\/)+(?:src|tests|assets)\/[^'"]*)/g,
  /['"]((?:\.\.\/)+(?:tsconfig|vite\.config|playwright\.config)[^'"]*)/g,
  /['"]((?:\.\.\/)+[^'"]*)['"]/g,
  /(?:^|[\s=])((?:\.\.\/)+[^\s'"]+)/gm,
];
// 绝对路径与 file:// URL（2026-11-19 裁决补齐「URL 与资源引用」覆盖面）：盘符绝对
// 路径或本地 file:// URL 指向旧区目录（src/tests/assets）即视为跨区——相对 ../
// 模式扫不到的绕过面。POSIX 根相对 URL（dev server 的 '/src/…'）非绝对路径，
// 不在此列。
const absoluteForbidden = [
  /['"]([A-Za-z]:\/[^'"]*\/(?:src|tests|assets)\/[^'"]*)['"]/g,
  /['"](file:\/\/[^'"]*\/(?:src|tests|assets)\/[^'"]*)['"]/g,
];
const files = [];
function visit(path) {
  if (!statSync(path).isDirectory()) return files.push(path);
  for (const name of readdirSync(path)) visit(join(path, name));
}
for (const root of roots) visit(root);
const violations = [];
const projectRoot = process.cwd();
function isCrossZoneReference(file, specifier) {
  const target = resolve(dirname(resolve(file)), specifier);
  const pathFromRoot = relative(projectRoot, target);
  return pathFromRoot === '..' || pathFromRoot.startsWith(`..${sep}`) || isAbsolute(pathFromRoot);
}
/** 绝对路径候选（盘符或 file:// URL）是否逃出工程根；跨盘符按界外处理。 */
function escapesProjectRoot(candidate) {
  const target = candidate.startsWith('file://') ? fileURLToPath(candidate) : candidate;
  try {
    const pathFromRoot = relative(projectRoot, resolve(target));
    return pathFromRoot === '..' || pathFromRoot.startsWith(`..${sep}`) || isAbsolute(pathFromRoot);
  } catch {
    return true;
  }
}
for (const file of files) {
  if (file.endsWith('check-isolation.mjs')) continue;
  const text = readFileSync(file, 'utf8').replace(/\\+/g, '/');
  for (const pattern of forbidden) {
    for (const match of text.matchAll(pattern)) {
      if (isCrossZoneReference(file, match[1])) violations.push(relative('.', file));
    }
  }
  for (const pattern of absoluteForbidden) {
    for (const match of text.matchAll(pattern)) {
      if (escapesProjectRoot(match[1])) violations.push(relative('.', file));
    }
  }
}
if (violations.length) {
  console.error(`Cross-zone references:\n${violations.join('\n')}`);
  process.exit(1);
}
console.log('Isolation scan passed');
