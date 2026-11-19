import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { expect, it } from 'vitest';

const scannerPath = resolve('scripts/check-isolation.mjs');

it('has no cross-zone dependency', () => {
  expect(() => execFileSync(process.execPath, ['scripts/check-isolation.mjs'], {
    cwd: process.cwd(), stdio: 'pipe',
  })).not.toThrow();
});

const posixLegacyPath = ['..', '..', 'src', 'legacy'].join('/');
const windowsLegacyPath = ['..', '..', 'src', 'legacy'].join('\\');
const isolationCases = [
  {
    name: 'side-effect import',
    source: `import '${posixLegacyPath}';`,
  },
  {
    name: 'CommonJS require',
    source: `require('${posixLegacyPath}');`,
  },
  {
    name: 'browser URL',
    source: `new URL('${posixLegacyPath}/foo.png', import.meta.url);`,
  },
  {
    name: 'side-effect import with Windows separators',
    source: `import '${windowsLegacyPath}';`,
  },
  {
    name: 'CommonJS require with Windows separators',
    source: `require('${windowsLegacyPath}');`,
  },
  {
    name: 'browser URL with Windows separators',
    source: `new URL('${windowsLegacyPath}\\foo.png', import.meta.url);`,
  },
];

function runIsolationFixture(files: Record<string, string>) {
  const fixtureRoot = mkdtempSync(join(tmpdir(), 'park-editor-isolation-'));
  try {
    // viewer-template 自 Task 12 起是隔离扫描 root，最小复刻需包含其目录。
    for (const directory of ['src', 'scripts', 'tests', 'viewer-template/src']) {
      mkdirSync(join(fixtureRoot, directory), { recursive: true });
    }
    for (const file of [
      'vite.config.ts',
      'playwright.config.ts',
      'package.json',
      'tsconfig.json',
      'tsconfig.app.json',
      'tsconfig.node.json',
      'index.html',
    ]) {
      writeFileSync(join(fixtureRoot, file), files[file] ?? '');
    }
    for (const [file, source] of Object.entries(files)) {
      if (file.startsWith('src/') || file.startsWith('scripts/') || file.startsWith('tests/')) {
        mkdirSync(dirname(join(fixtureRoot, file)), { recursive: true });
        writeFileSync(join(fixtureRoot, file), source);
      }
    }
    return spawnSync(process.execPath, [scannerPath], { cwd: fixtureRoot, encoding: 'utf8' });
  } finally {
    rmSync(fixtureRoot, { recursive: true, force: true });
  }
}

function expectProbeRejected(source: string, file = 'src/__isolation_probe.ts') {
  const result = runIsolationFixture({ [file]: source });
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('__isolation_probe.ts');
}

it.each(isolationCases)('rejects a cross-zone $name', ({ source }) => {
  expectProbeRejected(source);
});

const internalSourcePath = ['..', '..', 'src', 'domain', 'project'].join('/');
const laterLegacyPath = ['..', '..', '..', 'src', 'legacy'].join('/');
const internalConfigPath = ['..', '..', 'tsconfig.app.json'].join('/');
const laterConfigPath = ['..', '..', '..', 'tsconfig.legacy.json'].join('/');
const mixedReferenceCases = [
  {
    name: 'static import',
    source: `import { project } from '${internalSourcePath}'; import { legacy } from '${laterLegacyPath}';`,
  },
  {
    name: 'dynamic import',
    source: `import('${internalSourcePath}'); import('${laterLegacyPath}');`,
  },
  {
    name: 'side-effect import',
    source: `import '${internalSourcePath}'; import '${laterLegacyPath}';`,
  },
  {
    name: 'CommonJS require',
    source: `require('${internalSourcePath}'); require('${laterLegacyPath}');`,
  },
  {
    name: 'browser URL',
    source: `new URL('${internalSourcePath}', import.meta.url); new URL('${laterLegacyPath}', import.meta.url);`,
  },
  {
    name: 'resource property',
    source: `const first = { url: '${internalSourcePath}' }; const second = { href: '${laterLegacyPath}' };`,
  },
  {
    name: 'configuration reference',
    source: `const first = '${internalConfigPath}'; const second = '${laterConfigPath}';`,
  },
];

it.each(mixedReferenceCases)('rejects a later external $name after an internal reference', ({ source }) => {
  expectProbeRejected(source, 'tests/unit/__isolation_probe.ts');
});

// 运行时拼接：完整绝对路径字面量会让自己成为真树扫描的「违规源」。
const windowsAbsoluteLegacyPath = ['D:/legacy-root', 'src', 'legacy'].join('/');
const fileUrlLegacyPath = ['file:///D:/legacy-root', 'tests/legacy/foo.png'].join('/');
const absoluteReferenceCases = [
  {
    name: 'Windows drive-letter absolute path',
    source: `import { legacy } from '${windowsAbsoluteLegacyPath}';`,
  },
  {
    name: 'resource property with drive-letter absolute path',
    source: `const resource = { src: '${windowsAbsoluteLegacyPath}/foo.png' };`,
  },
  {
    name: 'file URL into a legacy directory',
    source: `const resource = '${fileUrlLegacyPath}';`,
  },
];

it.each(absoluteReferenceCases)('rejects a cross-zone $name', ({ source }) => {
  expectProbeRejected(source);
});

it('allows dev-server root-relative URLs and unrelated drive-letter strings', () => {
  const source = [
    `await import('/src/state/editorStore.ts');`,
    `const label = 'D:/tools/读我.md';`,
  ].join('\n');
  const result = runIsolationFixture({ 'tests/unit/__isolation_probe.ts': source });
  expect(result.status).toBe(0);
  expect(result.stdout).toContain('Isolation scan passed');
});

it('allows project-internal references in every supported source family', () => {
  const source = [
    `import { project } from '${internalSourcePath}';`,
    `import('${internalSourcePath}');`,
    `require('${internalSourcePath}');`,
    `new URL('${internalSourcePath}', import.meta.url);`,
    `const resource = { src: '${internalSourcePath}' };`,
    `const config = '${internalConfigPath}';`,
  ].join('\n');
  const result = runIsolationFixture({ 'tests/unit/__isolation_probe.ts': source });
  expect(result.status).toBe(0);
  expect(result.stdout).toContain('Isolation scan passed');
});

it('rejects a TypeScript path alias whose target escapes the project root', () => {
  const externalAlias = ['..', 'src', '*'].join('/');
  const tsconfig = JSON.stringify({
    compilerOptions: { paths: { '@domain/*': ['./src/domain/*'], '@legacy/*': [externalAlias] } },
  });
  const result = runIsolationFixture({ 'tsconfig.json': tsconfig });
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('tsconfig.json');
});

const externalScriptConfig = ['..', 'tsconfig.legacy.json'].join('/');
const externalViteScriptConfig = ['..', 'vite.config.legacy.ts'].join('/');
const scriptCases = [
  { name: 'typecheck', key: 'typecheck', script: `tsc -p ${externalScriptConfig}` },
  { name: 'build', key: 'build', script: `vite build --config ${externalScriptConfig}` },
  { name: 'unit test', key: 'test:unit', script: `vitest run --config ${externalScriptConfig}` },
  { name: 'equals-form typecheck', key: 'typecheck:equals', script: `tsc --project=${externalScriptConfig}` },
  { name: 'equals-form build', key: 'build:equals', script: `vite build --config=${externalViteScriptConfig}` },
];

it.each(scriptCases)('rejects an external config argument in a $name package script', ({ key, script }) => {
  const packageJson = JSON.stringify({ scripts: { [key]: script } });
  const result = runIsolationFixture({ 'package.json': packageJson });
  expect(result.status).toBe(1);
  expect(result.stderr).toContain('package.json');
});

it('allows project-internal TypeScript aliases and package script arguments', () => {
  const result = runIsolationFixture({
    'tsconfig.json': JSON.stringify({ compilerOptions: { paths: { '@domain/*': ['./src/domain/*'] } } }),
    'package.json': JSON.stringify({ scripts: {
      typecheck: 'tsc -p tsconfig.json',
      build: 'vite build --config vite.config.ts',
      'test:unit': 'vitest run --config vite.config.ts',
      'typecheck:equals': 'tsc --project=tsconfig.app.json',
      'build:equals': 'vite build --config=vite.config.ts',
    } }),
  });
  expect(result.status).toBe(0);
  expect(result.stdout).toContain('Isolation scan passed');
});
