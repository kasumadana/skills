#!/usr/bin/env node
// Installs the skills for every AI harness on this machine and writes the
// working rules into each one's user-level instructions.
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { harnesses } from './harnesses.mjs';
import { hasBlock, installRules, uninstallRules } from './rules.mjs';
import { listSkills } from '../scripts/lib/skills.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = 'kasumadana/skills';
const PLUGIN = 'kasumadana-skills@';
const HELP = `Usage: kasumadana-skills [command] [options]

Commands
  install     install the skills and write the global rules (default)
  uninstall   take the global rules out again
  status      show each harness, its file and its state
  print       print the rules, to paste where no file exists

Options
  --only a,b      only these harnesses, found or not (ids: see status)
  --rules-only    write the rules, leave the skills
  --skills-only   install the skills, leave the rules
  --source <src>  where the skills come from (default ${SOURCE})
  --dry-run       show what would change, change nothing
  -h, --help      this text
`;

function parse(argv) {
  const opts = { command: 'install', source: SOURCE };
  const args = [...argv];
  const value = (flag) => {
    const v = args.shift();
    if (!v || v.startsWith('-')) throw new Error(`${flag} needs a value`);
    return v;
  };
  if (args[0] && !args[0].startsWith('-')) opts.command = args.shift();
  while (args.length > 0) {
    const flag = args.shift();
    if (flag === '--only') opts.only = value(flag).split(',').map((s) => s.trim()).filter(Boolean);
    else if (flag === '--source') opts.source = value(flag);
    else if (flag === '--rules-only') opts.rulesOnly = true;
    else if (flag === '--skills-only') opts.skillsOnly = true;
    else if (flag === '--dry-run') opts.dryRun = true;
    else if (flag === '-h' || flag === '--help') opts.command = 'help';
    else throw new Error(`unknown option ${flag}`);
  }
  if (opts.rulesOnly && opts.skillsOnly) throw new Error('--rules-only and --skills-only exclude each other');
  return opts;
}

function hasClaudePlugin(claudeDir) {
  try {
    return readFileSync(join(claudeDir, 'plugins', 'installed_plugins.json'), 'utf8').includes(`"${PLUGIN}`);
  } catch {
    return false; // no plugin list, so no plugin
  }
}

// Skills that carry our name but came from somewhere else stay untouched.
function foreignSkills(home, source, claudeDir) {
  let tracked = {};
  try {
    tracked = JSON.parse(readFileSync(join(home, '.agents', '.skill-lock.json'), 'utf8')).skills ?? {};
  } catch {
    tracked = {}; // no lock file: every existing folder counts as someone else's
  }
  const dirs = [join(home, '.agents', 'skills'), join(claudeDir, 'skills')];
  return listSkills(ROOT)
    .map((s) => s.name)
    .filter((name) => dirs.some((d) => existsSync(join(d, name))))
    .filter((name) => tracked[name]?.source !== source);
}

function installSkills(targets, opts, home, claudeDir) {
  let agents = targets.flatMap((t) => t.agent);
  if (agents.includes('claude-code') && hasClaudePlugin(claudeDir)) {
    agents = agents.filter((a) => a !== 'claude-code');
    console.log('  Claude Code already has the plugin, so it gets no second copy.');
  }
  if (agents.length === 0) return true;
  const skip = foreignSkills(home, opts.source, claudeDir);
  if (skip.length > 0) {
    console.log(`  Kept your own skills with the same name: ${skip.join(', ')}`);
  }
  const args = ['--yes', 'skills@latest', 'add', opts.source, '--global', '--yes', '--skill', '*', '--agent', ...agents];
  if (skip.length > 0) args.push('--exclude', skip.join(','));
  if (opts.dryRun) {
    console.log(`  Would run: npx ${args.join(' ')}`);
    return true;
  }
  const win = process.platform === 'win32';
  const run = spawnSync(win ? 'npx.cmd' : 'npx', win ? args.map((a) => `"${a}"`) : args, { stdio: 'inherit', shell: win });
  return run.status === 0;
}

function main() {
  const opts = parse(process.argv.slice(2));
  if (opts.command === 'help') { console.log(HELP); return 0; }
  const rules = readFileSync(join(ROOT, 'rules', 'global.md'), 'utf8');
  if (opts.command === 'print') { console.log(rules.trim()); return 0; }

  const home = homedir();
  const all = harnesses({ home, env: process.env });
  const claudeDir = dirname(all.find((h) => h.id === 'claude-code').file);
  const unknown = (opts.only ?? []).filter((id) => !all.some((h) => h.id === id));
  if (unknown.length > 0) throw new Error(`unknown harness ${unknown.join(', ')}. Known: ${all.map((h) => h.id).join(', ')}`);
  const found = (h) => h.detect.some((p) => existsSync(p));
  const targets = all.filter((h) => (opts.only ? opts.only.includes(h.id) : found(h)));
  let failed = false;
  const attempt = (h, fn) => {
    try { return fn(); } catch (err) { failed = true; return `FAILED: ${err.message}`; }
  };

  if (opts.command === 'status') {
    for (const h of all) {
      const state = attempt(h, () => ((h.also ?? [h.file]).some(hasBlock) ? 'rules installed' : found(h) ? 'no rules' : 'not found'));
      console.log(`${h.id.padEnd(12)} ${state.padEnd(16)} ${h.file}`);
    }
    return failed ? 1 : 0;
  }

  if (opts.command === 'uninstall') {
    let any = false;
    for (const h of opts.only ? targets : all) {
      const state = attempt(h, () => uninstallRules(h, opts));
      if (state === 'absent') continue;
      any = true;
      console.log(`  ${h.name}: ${opts.dryRun && state === 'removed' ? 'would be removed' : state}  ${h.file}`);
    }
    if (!any) console.log('  No rules found.');
    console.log('\nThe skills are still there. Remove the ones you want gone with: npx skills remove --global');
    return failed ? 1 : 0;
  }

  if (opts.command !== 'install') throw new Error(`unknown command ${opts.command}`);
  if (targets.length === 0) {
    console.error('No AI harness found in your home folder. Name one with --only, for example: --only claude-code');
    return 1;
  }

  if (!opts.rulesOnly) {
    console.log('Skills');
    if (!installSkills(targets, opts, home, claudeDir)) {
      failed = true;
      console.error(`  FAILED. The skills CLI needs Node 22.20 or later (this is ${process.version}). Try: npx skills@latest add ${opts.source} --global`);
    }
  }
  if (!opts.skillsOnly) {
    console.log('Global rules');
    for (const h of targets) {
      // Creating its own file would make this harness stop reading the shared one.
      const usesFallback = h.fallback && !existsSync(h.file)
        && (existsSync(h.fallback) || targets.some((t) => t.file === h.fallback));
      if (usesFallback && !opts.only) {
        console.log(`  ${h.name}: reads ${h.fallback}`);
        continue;
      }
      const state = attempt(h, () => installRules(h, rules, opts));
      console.log(`  ${h.name}: ${opts.dryRun ? `would be ${state}` : state}  ${h.file}`);
      if (usesFallback) console.log(`    ${h.name} now reads this file and no longer ${h.fallback}.`);
      if (h.note && !state.startsWith('FAILED')) console.log(`    ${h.note}`);
    }
    console.log('\nStart a new session to load them. Undo with: uninstall');
  }
  return failed ? 1 : 0;
}

try {
  process.exitCode = main();
} catch (err) {
  console.error(`error: ${err.message}\n\n${HELP}`);
  process.exitCode = 2;
}
