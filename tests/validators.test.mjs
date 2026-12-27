import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSkillFile } from '../scripts/lib/skills.mjs';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const detect = resolve(rootDir, 'skills/core/pramana/scripts/detect.mjs');
const fixtures = resolve(rootDir, 'tests/fixtures/pramana');

const run = (script, args = []) =>
  spawnSync('node', [resolve(rootDir, script), ...args], { cwd: rootDir, encoding: 'utf8' });

// Builds a throwaway repo with one skill, so bad skills never live in this repo.
function withSkill({ name = 'demo', folder = name, frontmatter, body = '# Demo\n\nDo the thing.\n', evals, files = {} }, fn) {
  const dir = mkdtempSync(join(tmpdir(), 'skills-test-'));
  try {
    const skillDir = join(dir, 'skills', 'core', folder);
    mkdirSync(join(skillDir, 'evals'), { recursive: true });
    const fm = frontmatter ?? `name: ${name}\ndescription: Does a demo thing. Use when testing the validator.`;
    writeFileSync(join(skillDir, 'SKILL.md'), `---\n${fm}\n---\n\n${body}`);
    const evalsData = evals ?? {
      skill_name: name,
      evals: [
        { id: 1, prompt: 'demo please', should_trigger: true, assertions: ['does the demo'] },
        { id: 2, prompt: 'unrelated', should_trigger: false, assertions: [] },
      ],
    };
    if (evals !== null) writeFileSync(join(skillDir, 'evals', 'evals.json'), JSON.stringify(evalsData));
    for (const [rel, content] of Object.entries(files)) {
      mkdirSync(dirname(join(skillDir, rel)), { recursive: true });
      writeFileSync(join(skillDir, rel), content);
    }
    return fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const validate = (dir) => run('scripts/validate-skills.mjs', ['--root', dir]);

test('every skill in this repo passes validation', () => {
  const r = run('scripts/validate-skills.mjs');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /skills valid/);
});

test('manifests and READMEs match the skills folder', () => {
  const r = run('scripts/check-manifest.mjs');
  assert.equal(r.status, 0, r.stderr);
});

test('markdown links resolve', () => {
  const r = run('scripts/check-links.mjs');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /All links valid/);
});

test('validator accepts a minimal good skill', () => {
  withSkill({}, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 0, r.stderr);
  });
});

test('validator rejects a name that differs from its folder', () => {
  withSkill({ name: 'demo', folder: 'other' }, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /does not match its folder/);
  });
});

test('validator rejects a description without "Use when"', () => {
  withSkill({ frontmatter: 'name: demo\ndescription: Does a demo thing.' }, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /Use when/);
  });
});

test('validator rejects uppercase names', () => {
  withSkill({ name: 'Demo', folder: 'Demo' }, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /lowercase/);
  });
});

test('validator rejects a missing referenced file', () => {
  withSkill({ body: '# Demo\n\nRead `references/missing.md` first.\n' }, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /references\/missing\.md/);
  });
});

test('validator accepts a referenced file that exists', () => {
  withSkill({
    body: '# Demo\n\nRead `references/here.md` first.\n',
    files: { 'references/here.md': '# Here\n' },
  }, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 0, r.stderr);
  });
});

test('validator rejects a SKILL.md over 500 lines', () => {
  withSkill({ body: '# Demo\n' + 'line\n'.repeat(520) }, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /lines \(limit 500\)/);
  });
});

test('validator rejects missing evals', () => {
  withSkill({ evals: null }, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /missing evals\/evals\.json/);
  });
});

test('validator rejects evals without a should-not-trigger case', () => {
  withSkill({
    evals: {
      skill_name: 'demo',
      evals: [
        { id: 1, prompt: 'a', should_trigger: true, assertions: ['x'] },
        { id: 2, prompt: 'b', should_trigger: true, assertions: ['y'] },
      ],
    },
  }, (dir) => {
    const r = validate(dir);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /should_trigger: false/);
  });
});

test('frontmatter parser reads folded blocks and nested maps', () => {
  const { data, error } = parseSkillFile(
    '---\nname: x\ndescription: >-\n  first line\n  second line\nmetadata:\n  version: "1.0"\n---\nbody\n',
  );
  assert.equal(error, undefined);
  assert.equal(data.description, 'first line second line');
  assert.deepEqual(data.metadata, { version: '1.0' });
});

test('frontmatter parser reports a missing block', () => {
  assert.match(parseSkillFile('# no frontmatter').error, /no YAML frontmatter/);
});

test('detect reports 0 findings on pass fixtures', () => {
  const r = spawnSync('node', [detect, join(fixtures, 'pass'), '--json'], { cwd: rootDir, encoding: 'utf8' });
  assert.equal(JSON.parse(r.stdout).length, 0);
});

const failCases = [
  ['SECRET001', 'secret.js'],
  ['CODE001', 'empty-catch.js'],
  ['CODE002', 'ts-suppression.ts'],
  ['CODE003', 'narration.js'],
  ['COPY001', 'fake-stats.html'],
  ['UI001', 'div-button.jsx'],
  ['UI002', 'unlabeled-input.html'],
];

for (const [rule, file] of failCases) {
  test(`detect catches ${rule} in ${file}`, () => {
    const r = spawnSync('node', [detect, join(fixtures, 'fail', file), '--json'], { cwd: rootDir, encoding: 'utf8' });
    const findings = JSON.parse(r.stdout);
    assert.ok(findings.some((f) => f.rule === rule), `expected ${rule}`);
  });
}
