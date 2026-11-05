import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

test('validate-skill.mjs succeeds on SKILL.md', () => {
  const stdout = execFileSync('node', [resolve(rootDir, 'scripts/validate-skill.mjs')], {
    cwd: rootDir,
    encoding: 'utf8'
  });
  assert.match(stdout, /SKILL\.md validation passed successfully/);
});

test('check-links.mjs succeeds across repository markdown files', () => {
  const stdout = execFileSync('node', [resolve(rootDir, 'scripts/check-links.mjs')], {
    cwd: rootDir,
    encoding: 'utf8'
  });
  assert.match(stdout, /All links valid/);
});

test('detect.mjs reports 0 findings on pass fixtures', () => {
  const passDir = resolve(rootDir, 'tests/fixtures/pass');
  const stdout = execFileSync('node', [resolve(rootDir, 'scripts/detect.mjs'), passDir, '--json'], {
    cwd: rootDir,
    encoding: 'utf8'
  });
  const findings = JSON.parse(stdout);
  assert.equal(findings.length, 0, 'Expected zero findings in pass fixtures');
});

test('detect.mjs catches SECRET001 in secret.js', () => {
  const target = resolve(rootDir, 'tests/fixtures/fail/secret.js');
  let stdout = '';
  try {
    execFileSync('node', [resolve(rootDir, 'scripts/detect.mjs'), target, '--json'], {
      cwd: rootDir,
      encoding: 'utf8'
    });
  } catch (err) {
    stdout = err.stdout;
  }
  const findings = JSON.parse(stdout);
  assert.ok(findings.some(f => f.rule === 'SECRET001'), 'Expected SECRET001 finding');
});

test('detect.mjs catches CODE001 in empty-catch.js', () => {
  const target = resolve(rootDir, 'tests/fixtures/fail/empty-catch.js');
  let stdout = '';
  try {
    execFileSync('node', [resolve(rootDir, 'scripts/detect.mjs'), target, '--json'], {
      cwd: rootDir,
      encoding: 'utf8'
    });
  } catch (err) {
    stdout = err.stdout;
  }
  const findings = JSON.parse(stdout);
  assert.ok(findings.some(f => f.rule === 'CODE001'), 'Expected CODE001 finding');
});

test('detect.mjs catches CODE002 in ts-suppression.ts', () => {
  const target = resolve(rootDir, 'tests/fixtures/fail/ts-suppression.ts');
  let stdout = '';
  try {
    execFileSync('node', [resolve(rootDir, 'scripts/detect.mjs'), target, '--json'], {
      cwd: rootDir,
      encoding: 'utf8'
    });
  } catch (err) {
    stdout = err.stdout;
  }
  const findings = JSON.parse(stdout);
  assert.ok(findings.some(f => f.rule === 'CODE002'), 'Expected CODE002 finding');
});

test('detect.mjs catches CODE003 in narration.js', () => {
  const target = resolve(rootDir, 'tests/fixtures/fail/narration.js');
  let stdout = '';
  try {
    execFileSync('node', [resolve(rootDir, 'scripts/detect.mjs'), target, '--json'], {
      cwd: rootDir,
      encoding: 'utf8'
    });
  } catch (err) {
    stdout = err.stdout;
  }
  const findings = JSON.parse(stdout);
  assert.ok(findings.some(f => f.rule === 'CODE003'), 'Expected CODE003 finding');
});

test('detect.mjs catches COPY001 in fake-stats.html', () => {
  const target = resolve(rootDir, 'tests/fixtures/fail/fake-stats.html');
  let stdout = '';
  try {
    execFileSync('node', [resolve(rootDir, 'scripts/detect.mjs'), target, '--json'], {
      cwd: rootDir,
      encoding: 'utf8'
    });
  } catch (err) {
    stdout = err.stdout;
  }
  const findings = JSON.parse(stdout);
  assert.ok(findings.some(f => f.rule === 'COPY001'), 'Expected COPY001 finding');
});

test('detect.mjs catches UI001 in div-button.jsx', () => {
  const target = resolve(rootDir, 'tests/fixtures/fail/div-button.jsx');
  let stdout = '';
  try {
    execFileSync('node', [resolve(rootDir, 'scripts/detect.mjs'), target, '--json'], {
      cwd: rootDir,
      encoding: 'utf8'
    });
  } catch (err) {
    stdout = err.stdout;
  }
  const findings = JSON.parse(stdout);
  assert.ok(findings.some(f => f.rule === 'UI001'), 'Expected UI001 finding');
});

test('detect.mjs catches UI002 in unlabeled-input.html', () => {
  const target = resolve(rootDir, 'tests/fixtures/fail/unlabeled-input.html');
  let stdout = '';
  try {
    execFileSync('node', [resolve(rootDir, 'scripts/detect.mjs'), target, '--json'], {
      cwd: rootDir,
      encoding: 'utf8'
    });
  } catch (err) {
    stdout = err.stdout;
  }
  const findings = JSON.parse(stdout);
  assert.ok(findings.some(f => f.rule === 'UI002'), 'Expected UI002 finding');
});
