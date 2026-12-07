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
// ── 大气与云的数据文件规矩（三条）────────────────────────────────────────────────
// 与上面的跨区规则扫同一批文件：tests 与 scripts 不设目录豁免，所以测试里的反例夹具必须
// 运行时拼接字面量（tests/unit/scaffold.test.ts 的既有先例），注释里也不得写全。
// 夹具里不存在的文件一律跳过（最小夹具只有空壳）。本脚本自身含这些字样，照上面的判断跳过。
const assetViolations = [];
const posixPath = (file) => relative(projectRoot, file).split(sep).join('/');
const scannedText = (path) => {
  const entry = files.find((file) => posixPath(file) === path);
  return entry === undefined ? null : readFileSync(entry, 'utf8');
};
// ① 库默认的取数地址，以及写死 node_modules 层级的字面路径。
const remoteAssetPattern = /media\.githubusercontent\.com\/media\/takram-design-engineering|github\.com\/takram-design-engineering|raw\.githubusercontent\.com\/takram/i;
const literalPackagePath = 'node_modules' + '/@takram';
// ② 别名：带斜杠的用法形式只许出现在单点文件；键形式另许出现在两份 vite.config.ts 的声明处。
const aliasTokenPattern = /@(?:atmosphere|clouds)-assets(?![\w-])/;
const aliasSlashPattern = /@(?:atmosphere|clouds)-assets\//;
const ALIAS_SINGLE_POINT = 'src/runtime/atmosphereAssets.ts';
const ALIAS_CONFIGS = ['vite.config.ts', 'viewer-template/vite.config.ts'];
const ALIAS_NAMES = ['@atmosphere-assets', '@clouds-assets'];
// 只认对象字面量的字符串键：'<name>': 或 "<name>":（冒号前允许一个空格）。
const aliasDeclared = (text, name) => [`'${name}':`, `'${name}' :`, `"${name}":`, `"${name}" :`]
  .some((key) => text.includes(key));
let aliasUsed = false;
for (const file of files) {
  if (file.endsWith('check-isolation.mjs')) continue;
  const path = posixPath(file);
  const text = readFileSync(file, 'utf8');
  // npm 锁文件的 packages 键就是安装路径；锁文件是生成物，不构成引用。所以字面路径一项不查锁文件，取数地址照查。
  const isLockfile = path.endsWith('package-lock.json');
  if (remoteAssetPattern.test(text) || (!isLockfile && text.includes(literalPackagePath))) {
    assetViolations.push(`${path}：出现库默认的取数地址或 ${literalPackagePath} 字面路径`);
  }
  if (!aliasTokenPattern.test(text)) continue;
  if (path === ALIAS_SINGLE_POINT) {
    aliasUsed = true;
  } else if (ALIAS_CONFIGS.includes(path)) {
    if (aliasSlashPattern.test(text)) assetViolations.push(`${path}：别名键不得写成带斜杠的用法形式`);
  } else {
    assetViolations.push(`${path}：别名只能出现在 ${ALIAS_SINGLE_POINT}`);
  }
}
if (aliasUsed) {
  for (const configPath of ALIAS_CONFIGS) {
    const text = scannedText(configPath);
    for (const name of ALIAS_NAMES) {
      if (text === null || !aliasDeclared(text, name)) assetViolations.push(`${configPath}：未声明别名 ${name}`);
    }
  }
}
// ③ 两份 package.json 里四个包的说明符逐字相同；只在编辑器声明了这些包时才生效。
const dependenciesOf = (path) => {
  const text = scannedText(path);
  if (text === null || text.trim() === '') return null;
  try {
    return JSON.parse(text).dependencies ?? {};
  } catch {
    return null;
  }
};
const ASSET_PACKAGES = ['@takram/three-atmosphere', '@takram/three-clouds', '@takram/three-geospatial', 'postprocessing'];
const editorDependencies = dependenciesOf('package.json');
const templateDependencies = dependenciesOf('viewer-template/package.json');
if (editorDependencies !== null
  && Object.keys(editorDependencies).some((name) => name.startsWith('@takram/') || name === 'postprocessing')) {
  if (templateDependencies === null) {
    assetViolations.push('viewer-template/package.json：缺失或不是含 dependencies 的合法 JSON');
  } else {
    for (const name of ASSET_PACKAGES) {
      if (editorDependencies[name] !== templateDependencies[name]) {
        assetViolations.push(`package.json 与 viewer-template/package.json：${name} 的说明符不一致（${editorDependencies[name]} / ${templateDependencies[name]}）`);
      }
    }
  }
}
if (assetViolations.length) {
  console.error(`Atmosphere asset rules:\n${assetViolations.join('\n')}`);
  process.exit(1);
}

if (violations.length) {
  console.error(`Cross-zone references:\n${violations.join('\n')}`);
  process.exit(1);
}
console.log('Isolation scan passed');
