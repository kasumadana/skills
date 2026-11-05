#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const skillPath = resolve(rootDir, 'SKILL.md');

console.log('🔍 Validating Pramana SKILL.md...');

if (!existsSync(skillPath)) {
  console.error('❌ Error: SKILL.md does not exist at root');
  process.exit(1);
}

const content = readFileSync(skillPath, 'utf8');
const lines = content.split(/\r?\n/);

// 1. Line count check
if (lines.length > 500) {
  console.error(`❌ Error: SKILL.md exceeds 500 lines (${lines.length} lines)`);
  process.exit(1);
}

// 2. Frontmatter extraction
const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!frontmatterMatch) {
  console.error('❌ Error: SKILL.md does not have valid YAML frontmatter (--- ... ---)');
  process.exit(1);
}

const rawYaml = frontmatterMatch[1];

// Simple YAML parser for standard key-value and multiline strings
function parseSimpleYaml(yaml) {
  const result = {};
  const yamlLines = yaml.split(/\r?\n/);
  let currentKey = null;
  let multilineVal = [];
  let isMultiline = false;

  for (const line of yamlLines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    if (isMultiline) {
      if (line.startsWith('  ') || line.startsWith('\t')) {
        multilineVal.push(line.trim());
        continue;
      } else {
        result[currentKey] = multilineVal.join(' ');
        isMultiline = false;
        currentKey = null;
      }
    }

    const kvMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (kvMatch) {
      const key = kvMatch[1];
      const val = kvMatch[2].trim();
      if (val === '>-' || val === '|' || val === '>') {
        currentKey = key;
        isMultiline = true;
        multilineVal = [];
      } else {
        result[key] = val.replace(/^["'](.*)["']$/, '$1');
      }
    }
  }

  if (isMultiline && currentKey) {
    result[currentKey] = multilineVal.join(' ');
  }

  return result;
}

const frontmatter = parseSimpleYaml(rawYaml);

// 3. Required fields
if (!frontmatter.name) {
  console.error('❌ Error: Frontmatter missing required "name" field');
  process.exit(1);
}

if (!frontmatter.description) {
  console.error('❌ Error: Frontmatter missing required "description" field');
  process.exit(1);
}

// 4. Verify referenced files in SKILL.md
const refMatches = content.matchAll(/`references\/([a-zA-Z0-9_-]+\.md)`/g);
const checkedRefs = new Set();
let refErrors = 0;

for (const match of refMatches) {
  const refFile = match[1];
  if (checkedRefs.has(refFile)) continue;
  checkedRefs.add(refFile);

  const fullRefPath = resolve(rootDir, 'references', refFile);
  if (!existsSync(fullRefPath)) {
    console.error(`❌ Error: Referenced file "references/${refFile}" does not exist`);
    refErrors++;
  } else {
    const refContent = readFileSync(fullRefPath, 'utf8');
    if (!refContent.trim()) {
      console.error(`❌ Error: Referenced file "references/${refFile}" is empty`);
      refErrors++;
    }
  }
}

if (refErrors > 0) {
  process.exit(1);
}

console.log(`✅ Frontmatter valid (${frontmatter.name})`);
console.log(`✅ Size check: ${lines.length} lines (~${Math.round(content.length / 4)} tokens)`);
console.log(`✅ Verified ${checkedRefs.size} referenced files in references/`);
console.log('🎉 SKILL.md validation passed successfully.');
