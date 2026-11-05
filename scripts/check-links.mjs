#!/usr/bin/env node
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

console.log('🔍 Checking markdown links across repository...');

// Find all markdown files recursively
function getMarkdownFiles(dir) {
  const files = [];
  const entries = readdirSync(dir);
  for (const entry of entries) {
    if (entry === 'node_modules' || entry === '.git') continue;
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      files.push(...getMarkdownFiles(fullPath));
    } else if (entry.endsWith('.md')) {
      files.push(fullPath);
    }
  }
  return files;
}

const mdFiles = getMarkdownFiles(rootDir);
let totalLinksChecked = 0;
let errors = 0;

for (const filePath of mdFiles) {
  const content = readFileSync(filePath, 'utf8');
  const fileDir = dirname(filePath);

  // Match [text](link) - excluding http/https/mailto
  const linkMatches = content.matchAll(/\[([^\]]+)\]\(([^)#]+)(?:#([^)]*))?\)/g);

  for (const match of linkMatches) {
    const rawLink = match[2].trim();
    if (rawLink.startsWith('http://') || rawLink.startsWith('https://') || rawLink.startsWith('mailto:')) {
      continue;
    }

    totalLinksChecked++;
    const targetPath = resolve(fileDir, rawLink);

    if (!existsSync(targetPath)) {
      console.error(`❌ Broken link in ${relative(rootDir, filePath)}: "${rawLink}" not found`);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error(`\n❌ Found ${errors} broken link(s) across ${mdFiles.length} markdown files.`);
  process.exit(1);
}

console.log(`✅ Checked ${totalLinksChecked} relative links across ${mdFiles.length} markdown files. All links valid!`);
