#!/usr/bin/env node
// Checks every skills/<category>/<name>/SKILL.md against the Agent Skills
// spec (agentskills.io/specification) plus this repo's house rules.
// Usage: node scripts/validate-skills.mjs [--root <repo dir>]
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listSkills, parseSkillFile } from './lib/skills.mjs';

const args = process.argv.slice(2);
const rootFlag = args.indexOf('--root');
const rootDir = rootFlag >= 0
  ? resolve(args[rootFlag + 1])
  : resolve(dirname(fileURLToPath(import.meta.url)), '..');

const MAX_LINES = 500;          // spec recommendation for SKILL.md
const MAX_BYTES = 20000;        // Claude Code re-attaches skills cut at 20k chars after compaction
const WARN_LINES = 100;         // house budget for the body
const MAX_DESCRIPTION = 200;    // house budget: descriptions load in every session
// Claude Code gives the whole skill list about 1% of the context window
// (code.claude.com/docs/en/skills), roughly 8,000 characters on a 200k model.
const MAX_LISTING = 8000;
const PLUGIN_PREFIX = 'kasumadana-skills:';
const BASE_LINE = 'Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.';
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const KNOWN_KEYS = new Set([
  'name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools',
  'disable-model-invocation', 'argument-hint',
]);

const errors = [];
const warnings = [];
const seenNames = new Map();
const skills = listSkills(rootDir);
const shippedNames = new Set(skills.map((s) => s.name));
let listing = 0;

if (skills.length === 0) errors.push('no skills found under skills/<category>/<name>/');

for (const skill of skills) {
  const where = relative(rootDir, skill.file);
  const fail = (msg) => errors.push(`${where}: ${msg}`);

  if (!skill.exists) { fail('missing SKILL.md'); continue; }

  const content = readFileSync(skill.file, 'utf8');
  const { data, body, error } = parseSkillFile(content);
  if (error) { fail(error); continue; }

  const lineCount = content.split(/\r?\n/).length;
  const bytes = Buffer.byteLength(content, 'utf8');
  if (lineCount > MAX_LINES) fail(`${lineCount} lines (limit ${MAX_LINES}); move detail into references/`);
  if (bytes >= MAX_BYTES) fail(`${bytes} bytes (limit under ${MAX_BYTES}); move detail into references/`);
  if (lineCount > WARN_LINES) warnings.push(`${where}: ${lineCount} lines, above the ${WARN_LINES}-line house budget`);

  for (const key of Object.keys(data)) {
    if (!KNOWN_KEYS.has(key)) warnings.push(`${where}: unknown frontmatter key "${key}"`);
  }

  const { name, description, compatibility, metadata } = data;
  if (typeof name !== 'string' || !name) {
    fail('missing `name`');
  } else {
    if (name.length > 64) fail('`name` is longer than 64 characters');
    if (!NAME_RE.test(name)) fail('`name` must be lowercase letters, digits and single hyphens');
    if (name !== skill.name) fail(`\`name\` "${name}" does not match its folder "${skill.name}"`);
    if (seenNames.has(name)) fail(`\`name\` "${name}" is also used by ${seenNames.get(name)}`);
    seenNames.set(name, where);
  }

  if (typeof description !== 'string' || !description.trim()) {
    fail('missing `description`');
  } else {
    if (description.length > 1024) fail(`\`description\` is ${description.length} characters (limit 1024)`);
    if (description.length > MAX_DESCRIPTION) fail(`\`description\` is ${description.length} characters (house limit ${MAX_DESCRIPTION}); one trigger per situation`);
    listing += PLUGIN_PREFIX.length + skill.name.length + description.length + 4;
    if (!/\bUse when\b/.test(description)) fail('`description` must say when to use the skill ("Use when ...")');
  }

  if (compatibility !== undefined && (typeof compatibility !== 'string' || compatibility.length > 500)) {
    fail('`compatibility` must be a string of at most 500 characters');
  }
  if (metadata !== undefined && (typeof metadata !== 'object' || Array.isArray(metadata))) {
    fail('`metadata` must be a map of string keys to string values');
  }

  if (!body || !body.trim()) fail('empty body after the frontmatter');

  // Core defines the base; every other skill builds on it the same way.
  if (skill.category !== 'core') {
    if (!(body || '').includes(BASE_LINE)) fail('missing the base line that points to pramana and terse (see template/)');
    if (!/^## .*ladder/im.test(body || '')) fail('missing a "Ladder" section: what lazy means for this job');
    if (!/^## Report$/m.test(body || '')) fail('missing a "## Report" section: what to say, in what order');
  }

  // Every file the body names by relative path must exist, one level from the skill.
  const referenced = new Set();
  for (const m of (body || '').matchAll(/`((?:references|scripts|assets|templates)\/[A-Za-z0-9_.\/-]+)`/g)) {
    referenced.add(m[1]);
  }
  for (const ref of referenced) {
    const target = join(skill.dir, ref);
    if (!existsSync(target)) fail(`names \`${ref}\`, which does not exist`);
    else if (!readFileSync(target, 'utf8').trim()) fail(`names \`${ref}\`, which is empty`);
  }

  // Each skill ships trigger and behaviour evals.
  const evalsFile = join(skill.dir, 'evals', 'evals.json');
  if (!existsSync(evalsFile)) {
    fail('missing evals/evals.json');
    continue;
  }
  let evals;
  try {
    evals = JSON.parse(readFileSync(evalsFile, 'utf8'));
  } catch (err) {
    fail(`evals/evals.json is not valid JSON: ${err.message}`);
    continue;
  }
  if (evals.skill_name !== skill.name) fail('evals/evals.json `skill_name` does not match the folder');
  const cases = Array.isArray(evals.evals) ? evals.evals : [];
  if (cases.length < 2) fail('evals/evals.json needs at least 2 cases');
  cases.forEach((c, n) => {
    if (typeof c.prompt !== 'string' || !c.prompt.trim()) fail(`eval ${n + 1} has no prompt`);
    if (typeof c.should_trigger !== 'boolean') fail(`eval ${n + 1} needs should_trigger true or false`);
    if (!Array.isArray(c.assertions) || (c.should_trigger && c.assertions.length === 0)) {
      fail(`eval ${n + 1} needs an assertions array (non-empty when it should trigger)`);
    }
    if (c.should_trigger === false && c.expected_skill !== null && !shippedNames.has(c.expected_skill)) {
      fail(`eval ${n + 1} needs expected_skill: the skill that should fire instead, or null`);
    }
  });
  if (!cases.some((c) => c.should_trigger === false)) {
    fail('evals/evals.json needs at least one should_trigger: false case');
  }
}

if (listing > MAX_LISTING) errors.push(`all names and descriptions take ${listing} characters (limit ${MAX_LISTING}); agents would drop some`);

for (const w of warnings) console.warn(`warning: ${w}`);
if (errors.length > 0) {
  for (const e of errors) console.error(`error: ${e}`);
  console.error(`\n${errors.length} problem(s) in ${skills.length} skill(s).`);
  process.exit(1);
}
console.log(`All ${skills.length} skills valid. The list costs ${listing} of ${MAX_LISTING} characters.`);
