#!/usr/bin/env node
// Sets one version in every file that carries it.
// Usage: node scripts/bump-version.mjs 3.1.0
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const next = process.argv[2];
if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/.test(next || '')) {
  console.error('usage: node scripts/bump-version.mjs <major.minor.patch>');
  process.exit(1);
}

const targets = [
  ['package.json', (j) => { j.version = next; }],
  ['.claude-plugin/plugin.json', (j) => { j.version = next; }],
  ['.claude-plugin/marketplace.json', (j) => { j.plugins[0].version = next; }],
  ['.codex-plugin/plugin.json', (j) => { j.version = next; }],
];

for (const [rel, update] of targets) {
  const file = join(rootDir, rel);
  const json = JSON.parse(readFileSync(file, 'utf8'));
  update(json);
  writeFileSync(file, JSON.stringify(json, null, 2) + '\n');
  console.log(`${rel} -> ${next}`);
}
console.log('Add a CHANGELOG.md entry for this version.');
