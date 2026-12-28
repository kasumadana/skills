#!/usr/bin/env node
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

// Parse CLI args
const args = process.argv.slice(2);
const targetPaths = [];
let jsonOutput = false;
let filterSeverity = null;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--json') {
    jsonOutput = true;
  } else if (args[i] === '--severity' && args[i + 1]) {
    filterSeverity = args[++i].toUpperCase();
  } else if (!args[i].startsWith('-')) {
    targetPaths.push(args[i]);
  }
}

const fullTargets = (targetPaths.length > 0 ? targetPaths : ['.']).map((p) => resolve(process.cwd(), p));

// Rule definitions
const RULES = [
  {
    id: 'SECRET001',
    severity: 'P0',
    description: 'Potential secret or credential in source code',
    impact: 'Security vulnerability and credential leakage',
    action: 'Move secret to environment variables or secret manager',
    verification: 'static-regex-secrets',
    fileExts: ['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.json', '.env', '.yaml', '.yml'],
    test: (line, content, lineNum) => {
      // Ignore comments or tests
      if (/^\s*\/\//.test(line) || /test|fixture/i.test(line)) return null;
      if (/(?:AKIA[0-9A-Z]{16})|(?:sk_live_[0-9a-zA-Z]{24})|(?:ghp_[0-9a-zA-Z]{36})|(?:-----BEGIN (?:RSA )?PRIVATE KEY-----)/.test(line)) {
        return 'Matched known credential token pattern';
      }
      if (/const\s+(?:[A-Z_]*SECRET|API_KEY)\s*=\s*['"][a-zA-Z0-9_-]{20,}['"]/.test(line)) {
        return 'Hardcoded API secret assignment';
      }
      return null;
    }
  },
  {
    id: 'CODE001',
    severity: 'P0',
    description: 'Empty catch block swallowing errors',
    impact: 'Silent application failure and impossible debugging',
    action: 'Record structured telemetry and render fallback or rethrow',
    verification: 'ast-error-handling',
    fileExts: ['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs'],
    test: (line, content, lineNum) => {
      if (/catch\s*(?:\([^)]*\))?\s*\{\s*\}/.test(line)) {
        return 'Empty catch block found';
      }
      return null;
    }
  },
  {
    id: 'CODE002',
    severity: 'P2',
    description: 'Unchecked TypeScript suppression',
    impact: 'Erosion of type safety and hidden runtime bugs',
    action: 'Model explicit types or use runtime validation with narrowing',
    verification: 'ast-typecheck',
    fileExts: ['.ts', '.tsx'],
    test: (line) => {
      if (/@ts-ignore\b/.test(line)) return 'Stray @ts-ignore directive';
      if (/\bas\s+any\b/.test(line)) return 'Unchecked "as any" cast';
      if (/Record<string,\s*any>/.test(line)) return 'Generic Record<string, any> dictionary';
      return null;
    }
  },
  {
    id: 'CODE003',
    severity: 'P2',
    description: 'Obvious narration comment in code',
    impact: 'Noise in code comments restating obvious syntax',
    action: 'Delete narration comment; explain non-obvious why if needed',
    verification: 'comment-filter',
    fileExts: ['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.py', '.go'],
    test: (line) => {
      const match = line.match(/\/\/\s*(Step \d+|Initialize\b|Helper function\b|Core logic\b|Error handling\b|User class\b)/i);
      if (match) {
        return `Narration comment "${match[1]}"`;
      }
      return null;
    }
  },
  {
    id: 'COPY001',
    severity: 'P2',
    description: 'Objective statistical or quantitative claim without evidence',
    impact: 'Potential hallucinated metric or ungrounded marketing claim',
    action: 'Verify with repository metrics or mark with explicit evidence',
    verification: 'copy-grounding',
    fileExts: ['.html', '.jsx', '.tsx', '.md'],
    test: (line) => {
      if (/<!--|^\s*\/\//.test(line)) return null;
      // Skip markdown table documentation or code backticks
      if (/\|.*COPY001.*\||`[^`]*\b(?:99\.9% uptime|\d+%\s+(?:faster|more|reduction|better)|500k\+\s+downloads|10,000\+\s+customers)\b[^`]*`/.test(line)) return null;
      const match = line.match(/\b(99\.9% uptime|\d{2,3}(?:\.\d+)?%\s+(?:faster|more|reduction|better)|500k\+\s+downloads|10,000\+\s+customers)\b/i);
      if (match && !/REAL DATA|verified|fixture/i.test(line)) {
        return `Ungrounded statistical claim "${match[1]}"`;
      }
      return null;
    }
  },
  {
    id: 'UI001',
    severity: 'P1',
    description: 'Interactive non-semantic element candidate',
    impact: 'Broken keyboard accessibility and assistive technology semantics',
    action: 'Use native <button> or add role="button" with keyboard handlers',
    verification: 'a11y-semantics',
    fileExts: ['.html', '.jsx', '.tsx'],
    test: (line) => {
      if (/<(div|span)[^>]*onClick\s*=[^>]*>/i.test(line) && !/role=["']button["']/i.test(line)) {
        return 'Non-semantic clickable element without role="button"';
      }
      return null;
    }
  },
  {
    id: 'UI002',
    severity: 'P1',
    description: 'Form input missing label or accessible name',
    impact: 'Field purpose is unavailable to screen-reader users',
    action: 'Associate an explicit <label> or aria-label/aria-labelledby',
    verification: 'a11y-label',
    fileExts: ['.html', '.jsx', '.tsx'],
    test: (line) => {
      if (/<input\b[^>]*>/i.test(line) && !/type=["'](hidden|submit|button|reset)["']/i.test(line)) {
        if (!/aria-label|aria-labelledby|id=["'][^"']+["']/i.test(line)) {
          return 'Form input without id, aria-label, or aria-labelledby';
        }
      }
      return null;
    }
  }
];

function getFiles(dir, ignores = ['node_modules', '.git']) {
  const files = [];
  if (!existsSync(dir)) return files;

  const stat = statSync(dir);
  if (!stat.isDirectory()) {
    return [dir];
  }

  // If scanning root/whole project, ignore test fail fixtures by default
  const effectiveIgnores = [...ignores];
  if (dir === rootDir || dir === '.' || dir === process.cwd()) {
    effectiveIgnores.push('fail');
  }

  const entries = readdirSync(dir);
  for (const entry of entries) {
    if (effectiveIgnores.includes(entry)) continue;
    const full = join(dir, entry);
    const s = statSync(full);
    if (s.isDirectory()) {
      files.push(...getFiles(full, effectiveIgnores));
    } else {
      files.push(full);
    }
  }
  return files;
}

// Collect findings
const findings = [];
const scannedFiles = fullTargets.flatMap((target) => getFiles(target));

for (const file of scannedFiles) {
  let content;
  try {
    content = readFileSync(file, 'utf8');
  } catch {
    continue; // binary or unreadable
  }

  const lines = content.split(/\r?\n/);
  const relPath = relative(process.cwd(), file).replace(/\\/g, '/');

  for (const rule of RULES) {
    if (!rule.fileExts.some(ext => file.endsWith(ext))) continue;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const evidence = rule.test(line, content, i + 1);
      if (evidence) {
        if (filterSeverity && rule.severity !== filterSeverity) continue;

        findings.push({
          severity: rule.severity,
          rule: rule.id,
          location: `${relPath}:${i + 1}`,
          line: i + 1,
          evidence,
          impact: rule.impact,
          action: rule.action,
          verification: rule.verification
        });
      }
    }
  }
}

// Output
if (jsonOutput) {
  console.log(JSON.stringify(findings, null, 2));
} else {
  if (findings.length === 0) {
    console.log(`✅ Pramana detect: 0 findings across ${scannedFiles.length} scanned file(s). All clear!`);
  } else {
    console.log(`⚠️ Pramana detect: ${findings.length} finding(s) across ${scannedFiles.length} file(s):\n`);
    for (const f of findings) {
      console.log(`${f.severity} ${f.rule} ${f.location} | ${f.evidence} | ${f.impact} | ${f.action}`);
    }
  }
}

if (findings.some(f => f.severity === 'P0')) {
  process.exit(2);
} else if (findings.length > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
