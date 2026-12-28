// The installer edits other people's files, so these tests guard what it must
// never do. Everything runs in a temporary home.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  chmodSync, existsSync, lstatSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { harnesses } from '../bin/harnesses.mjs';
import { END, START, addBlock, removeBlock } from '../bin/rules.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const rules = readFileSync(join(root, 'rules', 'global.md'), 'utf8');
const posix = process.platform !== 'win32';

function inHome(files, fn) {
  const home = mkdtempSync(join(tmpdir(), 'skills-home-'));
  const env = { PATH: process.env.PATH, HOME: home, USERPROFILE: home };
  const at = (rel) => join(home, rel);
  const run = (...args) => spawnSync(process.execPath, [join(root, 'bin', 'install.mjs'), ...args], { encoding: 'utf8', env });
  try {
    for (const [rel, text] of Object.entries(files)) {
      if (rel.endsWith('/')) { mkdirSync(at(rel), { recursive: true }); continue; }
      mkdirSync(dirname(at(rel)), { recursive: true });
      writeFileSync(at(rel), text);
    }
    return fn({ at, run, env, home, read: (rel) => readFileSync(at(rel), 'utf8') });
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

test('writes every known harness, twice without change, and cleans up after itself', () => {
  inHome({}, ({ run, home }) => {
    const all = harnesses({ home });
    const only = ['--rules-only', '--only', all.map((h) => h.id).join(',')];
    const first = run('install', ...only);
    assert.equal(first.status, 0, first.stderr);
    for (const h of all) {
      const text = readFileSync(h.file, 'utf8');
      assert.ok(text.includes(START) && text.includes(END), h.id);
      assert.equal(text.split(START).length, 2, `${h.id} has one block`);
      if (h.maxChars) assert.ok(text.length <= h.maxChars, h.id);
    }
    const before = all.map((h) => readFileSync(h.file, 'utf8'));
    const second = run('install', ...only);
    assert.equal(second.stdout.match(/: unchanged/g).length, all.length);
    assert.deepEqual(all.map((h) => readFileSync(h.file, 'utf8')), before);
    assert.equal(run('uninstall').status, 0);
    for (const h of all) assert.ok(!existsSync(h.file), h.id);
  });
});

test('writes only to harnesses found on this machine', () => {
  inHome({ '.qwen/': '' }, ({ run, at, home }) => {
    assert.equal(run('--rules-only').status, 0);
    assert.ok(existsSync(at('.qwen/QWEN.md')));
    assert.deepEqual(readdirSync(home), ['.qwen']);
  });
});

test('says so when no harness is found', () => {
  inHome({}, ({ run }) => {
    const r = run('--rules-only');
    assert.equal(r.status, 1);
    assert.match(r.stderr, /--only/);
  });
});

test('dry run changes nothing', () => {
  inHome({ '.claude/CLAUDE.md': 'mine\n', '.gemini/': '' }, ({ run, at, read }) => {
    const r = run('--dry-run');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /Would run: npx .*skills@latest add kasumadana\/skills/);
    assert.equal(read('.claude/CLAUDE.md'), 'mine\n');
    assert.ok(!existsSync(at('.gemini/GEMINI.md')));
  });
});

for (const [name, text] of Object.entries({
  'plain text': '# Mine\n\nkeep this\n',
  'Windows line ends': '# Mine\r\n\r\nkeep this\r\n',
  'a byte order mark': '\uFEFF# Mine\n',
  'trailing blank lines': 'mine\n\n\n',
  'non-Latin text': 'Selalu jawab dalam bahasa Indonesia. 日本語 👋\n',
})) {
  test(`adding and removing the block restores ${name}`, () => {
    const added = addBlock(text, rules);
    assert.ok(added.startsWith(text));
    if (text.includes('\r\n')) assert.doesNotMatch(added, /[^\r]\n/);
    assert.equal(removeBlock(added), text);
  });
}

test('text the user adds around the block survives an update and an uninstall', () => {
  const text = `above\n\n${START}\nold rules\n${END}\n\nbelow\n`;
  const updated = addBlock(text, rules);
  assert.ok(updated.startsWith('above\n') && updated.endsWith('\nbelow\n'));
  assert.ok(!updated.includes('old rules'));
  const removed = removeBlock(updated);
  assert.ok(removed.includes('above') && removed.includes('below') && !removed.includes(START));
});

for (const [name, text] of Object.entries({
  'a missing end marker': `mine\n${START}\nrules\n`,
  'two blocks': `${START}\n${END}\n${START}\n${END}\n`,
  'swapped markers': `${END}\n${START}\n`,
})) {
  test(`refuses to touch a file with ${name}`, () => {
    inHome({ '.claude/CLAUDE.md': text, '.qwen/': '' }, ({ run, read, at }) => {
      for (const command of ['install', 'uninstall']) {
        const r = run(command, ...(command === 'install' ? ['--rules-only'] : []));
        assert.equal(r.status, 1);
        assert.match(r.stdout, /Claude Code: FAILED/);
        assert.equal(read('.claude/CLAUDE.md'), text);
      }
      assert.ok(!existsSync(at('.qwen/QWEN.md')), 'the healthy file was still handled');
    });
  });
}

test('leaves a file alone when it is not UTF-8', () => {
  inHome({ '.claude/CLAUDE.md': Buffer.from([0xff, 0xfe, 0x41, 0x00]) }, ({ run, at }) => {
    assert.equal(run('--rules-only').status, 1);
    assert.deepEqual([...readFileSync(at('.claude/CLAUDE.md'))], [0xff, 0xfe, 0x41, 0x00]);
  });
});

test('follows a symlink and keeps the file mode', { skip: !posix }, () => {
  inHome({ 'dotfiles/claude.md': 'mine\n', '.claude/': '' }, ({ run, at, read }) => {
    chmodSync(at('dotfiles/claude.md'), 0o600);
    symlinkSync(at('dotfiles/claude.md'), at('.claude/CLAUDE.md'));
    assert.equal(run('--rules-only').status, 0);
    assert.ok(lstatSync(at('.claude/CLAUDE.md')).isSymbolicLink());
    assert.ok(read('dotfiles/claude.md').includes(START));
    assert.equal(statSync(at('dotfiles/claude.md')).mode & 0o777, 0o600);
    run('uninstall');
    assert.equal(read('dotfiles/claude.md'), 'mine\n');
    assert.ok(lstatSync(at('.claude/CLAUDE.md')).isSymbolicLink());
  });
});

test('Codex: writes the override file when that is the one Codex reads', () => {
  inHome({ '.codex/AGENTS.md': 'base\n', '.codex/AGENTS.override.md': 'override\n' }, ({ run, read }) => {
    run('--rules-only');
    assert.ok(read('.codex/AGENTS.override.md').includes(START));
    assert.equal(read('.codex/AGENTS.md'), 'base\n');
  });
});

test('OpenCode: does not hide the Claude file it falls back to', () => {
  inHome({ '.claude/CLAUDE.md': 'mine\n', '.config/opencode/': '' }, ({ run, at }) => {
    const r = run('--rules-only');
    assert.match(r.stdout, /OpenCode: reads .*CLAUDE\.md/);
    assert.ok(!existsSync(at('.config/opencode/AGENTS.md')));
  });
});

test('OpenCode: writes its own file when it already has one', () => {
  inHome({ '.claude/CLAUDE.md': 'mine\n', '.config/opencode/AGENTS.md': 'oc\n' }, ({ run, read }) => {
    run('--rules-only');
    assert.ok(read('.config/opencode/AGENTS.md').includes(START));
  });
});

test('Windsurf: refuses to pass the size limit', () => {
  const long = 'x'.repeat(5900);
  inHome({ '.codeium/windsurf/memories/global_rules.md': long }, ({ run, read }) => {
    const r = run('--rules-only');
    assert.equal(r.status, 1);
    assert.match(r.stdout, /6000 characters/);
    assert.equal(read('.codeium/windsurf/memories/global_rules.md'), long);
  });
});

test('keeps skills of the same name that came from elsewhere', () => {
  inHome({
    '.claude/skills/tdd/SKILL.md': 'my own tdd',
    '.agents/skills/spec/SKILL.md': 'ours',
    '.agents/.skill-lock.json': JSON.stringify({ skills: { spec: { source: 'kasumadana/skills' } } }),
  }, ({ run }) => {
    const r = run('--dry-run', '--only', 'claude-code');
    assert.match(r.stdout, /same name: tdd\n/);
    assert.match(r.stdout, /--exclude tdd\n/);
  });
});

test('gives Claude Code no second copy when the plugin is there', () => {
  inHome({
    '.claude/plugins/installed_plugins.json': '{"plugins":{"kasumadana-skills@kasumadana":[]}}',
    '.codex/': '',
  }, ({ run }) => {
    const r = run('--dry-run');
    assert.match(r.stdout, /already has the plugin/);
    assert.match(r.stdout, /--agent codex\n/);
  });
});

test('rejects unknown commands, options and harnesses', () => {
  inHome({}, ({ run }) => {
    for (const args of [['nope', '--only', 'codex'], ['--nope'], ['--only', 'nope'], ['--only'], ['--rules-only', '--skills-only']]) {
      assert.equal(run(...args).status, 2, args.join(' '));
    }
  });
});

test('session hook prints the rules, and stays quiet once they are in CLAUDE.md', () => {
  inHome({ '.claude/CLAUDE.md': 'mine\n' }, ({ run, env }) => {
    const hook = () => spawnSync(process.execPath, [join(root, 'hooks', 'session-start.mjs')], { encoding: 'utf8', env }).stdout;
    assert.equal(hook(), rules);
    run('--rules-only');
    assert.equal(hook(), '');
  });
});

test('every harness is documented with its id', () => {
  const docs = readFileSync(join(root, 'docs', 'global-rules.md'), 'utf8');
  for (const h of harnesses({ home: '/home/x', platform: 'linux' })) assert.ok(docs.includes(`| \`${h.id}\` |`), h.id);
});
