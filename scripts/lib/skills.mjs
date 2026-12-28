// Shared helpers for the repo scripts: find skills and read their frontmatter.
// Zero dependencies on purpose, so the scripts run with a bare Node install.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

// A skill is a folder at skills/<category>/<name>/ holding a SKILL.md.
export function listSkills(rootDir) {
  const skillsDir = join(rootDir, 'skills');
  if (!existsSync(skillsDir)) return [];
  const skills = [];
  for (const category of readdirSync(skillsDir).sort()) {
    const categoryDir = join(skillsDir, category);
    if (!statSync(categoryDir).isDirectory()) continue;
    for (const name of readdirSync(categoryDir).sort()) {
      const dir = join(categoryDir, name);
      if (!statSync(dir).isDirectory()) continue;
      const file = join(dir, 'SKILL.md');
      skills.push({
        category,
        name,
        dir,
        file,
        exists: existsSync(file),
        // Posix-style path as plugin manifests and README links use it.
        path: './' + relative(rootDir, dir).split(sep).join('/'),
      });
    }
  }
  return skills;
}

export function listCategories(rootDir) {
  const skillsDir = join(rootDir, 'skills');
  if (!existsSync(skillsDir)) return [];
  return readdirSync(skillsDir)
    .filter((entry) => statSync(join(skillsDir, entry)).isDirectory())
    .sort();
}

// Parses the YAML subset skills use: scalars, quoted scalars, folded or
// literal blocks (>, >-, |, |-) and one level of nested string maps.
// Returns { data, body, error }.
export function parseSkillFile(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { error: 'no YAML frontmatter block (--- ... ---) at the top' };
  const [, yaml, body] = match;
  const data = {};
  const lines = yaml.split(/\r?\n/);
  let i = 0;

  const unquote = (value) => {
    const quoted = value.match(/^"(.*)"$/) || value.match(/^'(.*)'$/);
    return quoted ? quoted[1] : value;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) { i++; continue; }
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) return { error: `cannot parse frontmatter line ${i + 1}: "${line}"` };
    const [, key, rawValue] = kv;
    if (key in data) return { error: `duplicate frontmatter key "${key}"` };
    const value = rawValue.trim();
    i++;

    if (/^[>|]-?$/.test(value)) {
      const block = [];
      while (i < lines.length && (/^\s+\S/.test(lines[i]) || !lines[i].trim())) {
        block.push(lines[i].trim());
        i++;
      }
      data[key] = value.startsWith('>')
        ? block.join(' ').replace(/\s+/g, ' ').trim()
        : block.join('\n').trim();
    } else if (value === '') {
      const map = {};
      while (i < lines.length && /^\s+\S/.test(lines[i])) {
        const nested = lines[i].trim().match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
        if (!nested) return { error: `cannot parse nested line under "${key}": "${lines[i]}"` };
        map[nested[1]] = unquote(nested[2].trim());
        i++;
      }
      data[key] = map;
    } else {
      data[key] = unquote(value);
    }
  }
  return { data, body };
}

export function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}
