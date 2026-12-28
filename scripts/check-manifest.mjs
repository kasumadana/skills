#!/usr/bin/env node
// Keeps skills/, the plugin manifests and the READMEs in step:
// every shipped skill is in plugin.json and linked from both READMEs,
// nothing else is, and every manifest carries the package.json version.
// Usage: node scripts/check-manifest.mjs [--root <repo dir>]
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listSkills, listCategories, readJson } from './lib/skills.mjs';

const args = process.argv.slice(2);
const rootFlag = args.indexOf('--root');
const rootDir = rootFlag >= 0
  ? resolve(args[rootFlag + 1])
  : resolve(dirname(fileURLToPath(import.meta.url)), '..');

const errors = [];
const skills = listSkills(rootDir);
const skillPaths = new Set(skills.map((s) => s.path));

const load = (rel) => {
  const file = join(rootDir, rel);
  if (!existsSync(file)) { errors.push(`missing ${rel}`); return null; }
  try { return readJson(file); }
  catch (err) { errors.push(`${rel} is not valid JSON: ${err.message}`); return null; }
};

const pkg = load('package.json');
const plugin = load('.claude-plugin/plugin.json');
const marketplace = load('.claude-plugin/marketplace.json');
const codexPlugin = load('.codex-plugin/plugin.json');

if (plugin) {
  const listed = Array.isArray(plugin.skills) ? plugin.skills : [];
  const listedSet = new Set(listed);
  if (listed.length !== listedSet.size) errors.push('.claude-plugin/plugin.json lists a skill twice');
  for (const p of skillPaths) {
    if (!listedSet.has(p)) errors.push(`.claude-plugin/plugin.json is missing ${p}`);
  }
  for (const p of listedSet) {
    if (!skillPaths.has(p)) errors.push(`.claude-plugin/plugin.json lists ${p}, which is not a skill folder`);
  }
}

if (codexPlugin && codexPlugin.skills !== './skills/') {
  errors.push('.codex-plugin/plugin.json `skills` must be "./skills/" (Codex takes one path)');
}

const version = pkg?.version;
const versions = {
  '.claude-plugin/plugin.json': plugin?.version,
  '.claude-plugin/marketplace.json plugins[0]': marketplace?.plugins?.[0]?.version,
  '.codex-plugin/plugin.json': codexPlugin?.version,
};
for (const [where, v] of Object.entries(versions)) {
  if (v !== version) errors.push(`${where} version is ${v}, package.json is ${version}`);
}
if (marketplace && plugin && marketplace.plugins?.[0]?.name !== plugin.name) {
  errors.push('marketplace plugins[0].name does not match plugin.json name');
}

// READMEs: the top one and each category one link every skill's SKILL.md.
const readText = (rel) => (existsSync(join(rootDir, rel)) ? readFileSync(join(rootDir, rel), 'utf8') : null);
const topReadme = readText('README.md');
if (topReadme === null) errors.push('missing README.md');

for (const category of listCategories(rootDir)) {
  const rel = `skills/${category}/README.md`;
  const catReadme = readText(rel);
  if (catReadme === null) { errors.push(`missing ${rel}`); continue; }
  for (const skill of skills.filter((s) => s.category === category)) {
    if (!catReadme.includes(`](./${skill.name}/SKILL.md)`)) {
      errors.push(`${rel} does not link ./${skill.name}/SKILL.md`);
    }
  }
}
if (topReadme !== null) {
  for (const skill of skills) {
    const link = `](${skill.path.slice(2)}/SKILL.md)`;
    if (!topReadme.includes(link)) errors.push(`README.md does not link ${skill.path.slice(2)}/SKILL.md`);
  }
}

if (errors.length > 0) {
  for (const e of errors) console.error(`error: ${e}`);
  process.exit(1);
}
console.log(`Manifests and READMEs list all ${skills.length} skills at version ${version}.`);
