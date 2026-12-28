// Puts one marked block into a rules file and takes it out again.
// Everything outside the markers belongs to the user and stays as it is.
import {
  chmodSync, existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, renameSync, rmSync, statSync, writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';

export const START = '<!-- kasumadana-skills:start -->';
export const END = '<!-- kasumadana-skills:end -->';

export class RulesError extends Error {}

const eolOf = (text) => (/\r\n/.test(text) ? '\r\n' : '\n');
const count = (text, mark) => text.split(mark).length - 1;

// Returns [start, end) of the block, or null when there is none.
function findBlock(text) {
  const starts = count(text, START);
  const ends = count(text, END);
  if (starts === 0 && ends === 0) return null;
  const from = text.indexOf(START);
  const to = text.indexOf(END);
  if (starts !== 1 || ends !== 1 || to < from) {
    throw new RulesError('the kasumadana-skills markers are damaged; fix or remove them by hand, then run this again');
  }
  return [from, to + END.length];
}

export function addBlock(text, rules, header = '') {
  const eol = eolOf(text);
  const block = [START, rules.trim(), END].join('\n').replace(/\r?\n/g, eol);
  const found = findBlock(text);
  if (found) return text.slice(0, found[0]) + block + text.slice(found[1]);
  if (text.replace(/^\uFEFF/, '').trim() === '') return text.trimEnd() + header + block + eol;
  return text + (text.endsWith(eol) ? eol : eol + eol) + block + eol;
}

export function removeBlock(text, header = '') {
  const found = findBlock(text);
  if (!found) return text;
  const eol = eolOf(text);
  let before = text.slice(0, found[0]);
  let after = text.slice(found[1]);
  if (after.startsWith(eol)) after = after.slice(eol.length);
  if (before.endsWith(eol + eol)) before = before.slice(0, -eol.length);
  const rest = before + after;
  return rest.trim() === header.trim() ? '' : rest;
}

export function readText(file) {
  if (!existsSync(file)) return null;
  const bytes = readFileSync(file);
  const text = bytes.toString('utf8');
  if (!Buffer.from(text, 'utf8').equals(bytes)) throw new RulesError('the file is not UTF-8 text');
  return text;
}

// Writes beside the target, then swaps, so a crash never leaves half a file.
// A symlink keeps pointing where it did; its target gets the new text.
export function writeText(file, text) {
  mkdirSync(dirname(file), { recursive: true });
  const target = existsSync(file) ? realpathSync(file) : file;
  const temp = join(dirname(target), `.kasumadana-skills-${process.pid}.tmp`);
  try {
    writeFileSync(temp, text, { flag: 'wx' });
    if (existsSync(target)) chmodSync(temp, statSync(target).mode);
    renameSync(temp, target);
  } finally {
    rmSync(temp, { force: true });
  }
}

export function hasBlock(file) {
  const text = readText(file);
  return text !== null && findBlock(text) !== null;
}

export function installRules(harness, rules, { dryRun = false } = {}) {
  const current = readText(harness.file);
  const next = addBlock(current ?? '', rules, harness.header);
  if (next === current) return 'unchanged';
  if (harness.maxChars && next.length > harness.maxChars) {
    throw new RulesError(`the file would pass ${harness.name}'s limit of ${harness.maxChars} characters`);
  }
  const status = current === null ? 'created' : findBlock(current) ? 'updated' : 'added';
  if (!dryRun) writeText(harness.file, next);
  return status;
}

export function uninstallRules(harness, { dryRun = false } = {}) {
  let removed = false;
  for (const file of harness.also ?? [harness.file]) {
    const current = readText(file);
    if (current === null || !findBlock(current)) continue;
    const next = removeBlock(current, harness.header);
    if (!dryRun) {
      // Only our block was in it: the file goes. A symlink stays, emptied.
      if (next === '' && !lstatSync(file).isSymbolicLink()) rmSync(file);
      else writeText(file, next);
    }
    removed = true;
  }
  return removed ? 'removed' : 'absent';
}
