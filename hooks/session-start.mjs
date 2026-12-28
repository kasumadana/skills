// Gives Claude Code the working rules at the start of a session.
// Prints nothing when the installer already put them in CLAUDE.md.
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { hasBlock } from '../bin/rules.mjs';

let installed = false;
try {
  installed = hasBlock(join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude'), 'CLAUDE.md'));
} catch {
  installed = false; // unreadable or damaged file: the rules are better shown twice than not at all
}
if (!installed) process.stdout.write(readFileSync(new URL('../rules/global.md', import.meta.url), 'utf8'));
