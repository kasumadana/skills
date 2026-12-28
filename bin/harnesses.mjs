// Where each AI harness reads user-level instructions, from its own docs
// (links in docs/global-rules.md, checked December 2026).
import { join } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';

const nonEmpty = (file) => existsSync(file) && readFileSync(file, 'utf8').trim() !== '';

const MDC_HEADER = '---\ndescription: Working rules from kasumadana-skills\nalwaysApply: true\n---\n\n';

// id        name used with --only
// agent     id of the same harness in the `skills` CLI
// detect    any of these paths means the harness is on this machine
// file      the file to write
// also      other files to clean on uninstall
// header    text a new file needs above the block
// maxChars  size limit the harness puts on the file
export function harnesses({ home, env = {}, platform = process.platform }) {
  const h = (...parts) => join(home, ...parts);
  const win = platform === 'win32';
  const claude = env.CLAUDE_CONFIG_DIR || h('.claude');
  const codex = env.CODEX_HOME || h('.codex');
  const copilot = env.COPILOT_HOME || h('.copilot');
  const pi = env.PI_CODING_AGENT_DIR || h('.pi', 'agent');
  const opencode = join(env.XDG_CONFIG_HOME || h('.config'), 'opencode');
  const zed = win ? join(env.APPDATA || h('AppData', 'Roaming'), 'Zed') : h('.config', 'zed');
  const codexOverride = join(codex, 'AGENTS.override.md');
  const codexMain = join(codex, 'AGENTS.md');

  return [
    { id: 'claude-code', name: 'Claude Code', agent: 'claude-code', detect: [claude], file: join(claude, 'CLAUDE.md') },
    {
      id: 'codex', name: 'Codex', agent: 'codex', detect: [codex],
      // Codex reads only the first non-empty one of these two.
      file: nonEmpty(codexOverride) ? codexOverride : codexMain,
      also: [codexMain, codexOverride],
    },
    { id: 'gemini', name: 'Gemini CLI and Antigravity', agent: 'gemini-cli', detect: [h('.gemini')], file: h('.gemini', 'GEMINI.md') },
    {
      id: 'cursor', name: 'Cursor', agent: 'cursor', detect: [h('.cursor')],
      file: h('.cursor', 'rules', 'kasumadana-skills.mdc'), header: MDC_HEADER,
      note: 'Cursor documents this folder but not its file format. If the rule is missing under Customize > Rules, paste the output of `print` there.',
    },
    { id: 'copilot', name: 'GitHub Copilot', agent: 'github-copilot', detect: [copilot], file: join(copilot, 'copilot-instructions.md') },
    // These two read ~/.claude/CLAUDE.md until they get a global AGENTS.md of their own.
    { id: 'opencode', name: 'OpenCode', agent: 'opencode', detect: [opencode], file: join(opencode, 'AGENTS.md'), fallback: h('.claude', 'CLAUDE.md') },
    { id: 'kilo', name: 'Kilo Code', agent: 'kilo', detect: [h('.config', 'kilo')], file: h('.config', 'kilo', 'AGENTS.md'), fallback: h('.claude', 'CLAUDE.md') },
    {
      id: 'windsurf', name: 'Windsurf (Devin Desktop)', agent: 'windsurf', detect: [h('.codeium', 'windsurf')],
      file: h('.codeium', 'windsurf', 'memories', 'global_rules.md'), maxChars: 6000,
    },
    { id: 'amp', name: 'Amp', agent: 'amp', detect: [h('.config', 'amp')], file: h('.config', 'amp', 'AGENTS.md') },
    { id: 'augment', name: 'Augment', agent: 'augment', detect: [h('.augment')], file: h('.augment', 'rules', 'kasumadana-skills.md') },
    { id: 'droid', name: 'Factory Droid', agent: 'droid', detect: [h('.factory')], file: h('.factory', 'AGENTS.md') },
    ...(win ? [] : [{ id: 'goose', name: 'Goose', agent: 'goose', detect: [h('.config', 'goose')], file: h('.config', 'goose', '.goosehints') }]),
    { id: 'grok', name: 'Grok Build', agent: 'grok', detect: [h('.grok')], file: h('.grok', 'AGENTS.md') },
    { id: 'junie', name: 'Junie', agent: 'junie', detect: [h('.junie')], file: h('.junie', 'AGENTS.md') },
    { id: 'kiro', name: 'Kiro', agent: 'kiro-cli', detect: [h('.kiro')], file: h('.kiro', 'steering', 'kasumadana-skills.md') },
    { id: 'pi', name: 'Pi', agent: 'pi', detect: [pi], file: join(pi, 'AGENTS.md') },
    { id: 'qoder', name: 'Qoder', agent: 'qoder', detect: [h('.qoder')], file: h('.qoder', 'AGENTS.md') },
    { id: 'qwen', name: 'Qwen Code', agent: 'qwen-code', detect: [h('.qwen')], file: h('.qwen', 'QWEN.md') },
    { id: 'roo', name: 'Roo Code', agent: 'roo', detect: [h('.roo')], file: h('.roo', 'rules', 'kasumadana-skills.md') },
    { id: 'rovodev', name: 'Rovo Dev', agent: 'rovodev', detect: [h('.rovodev')], file: h('.rovodev', 'AGENTS.md') },
    { id: 'zed', name: 'Zed', agent: 'zed', detect: [zed], file: join(zed, 'AGENTS.md') },
    // Warp and Cline both read this shared file.
    {
      id: 'shared', name: 'Warp and Cline', agent: ['warp', 'cline'],
      detect: [h('.warp'), h('.cline'), h('Documents', 'Cline')], file: h('.agents', 'AGENTS.md'),
    },
  ];
}
