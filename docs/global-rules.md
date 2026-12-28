# Global rules

`rules/global.md` is the one source. The installer writes it, between two markers, into the file each harness reads in every session:

```
<!-- kasumadana-skills:start -->
...
<!-- kasumadana-skills:end -->
```

Outside the markers nothing changes. Running it again replaces the block. `uninstall` removes the block, and the file too when nothing else was in it.

## What each way of installing can do

| Way | Skills | Global rules |
|---|---|---|
| `npx --allow-git=root github:kasumadana/skills` | yes, through the `skills` CLI | yes, every harness it finds |
| Claude Code plugin | yes | at session start through a hook. Plugins get no moment to write your files, and Claude Code [does not load a plugin's `CLAUDE.md`](https://code.claude.com/docs/en/plugins/components) |
| `npx skills add` | yes | no. It copies skill files and runs nothing from the repo |
| Codex plugin | yes | no. Run the installer with `--rules-only` |

## Files

Checked in each harness's own documentation in December 2026. A harness is "found" when its folder exists in your home.

| `--only` | File | Notes |
|---|---|---|
| `claude-code` | `~/.claude/CLAUDE.md` | or `CLAUDE_CONFIG_DIR` ([docs](https://code.claude.com/docs/en/memory)) |
| `codex` | `~/.codex/AGENTS.md` | `AGENTS.override.md` when it has text, since Codex reads only the first ([docs](https://learn.chatgpt.com/docs/agent-configuration/agents-md)); or `CODEX_HOME` |
| `gemini` | `~/.gemini/GEMINI.md` | read by [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) and [Antigravity](https://antigravity.google/docs/rules) |
| `cursor` | `~/.cursor/rules/kasumadana-skills.mdc` | folder named in the [help page](https://cursor.com/help/customization/rules), file format not. **Unconfirmed** |
| `copilot` | `~/.copilot/copilot-instructions.md` | or `COPILOT_HOME` ([docs](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-custom-instructions)) |
| `opencode` | `~/.config/opencode/AGENTS.md` | see below ([docs](https://opencode.ai/docs/instructions)) |
| `kilo` | `~/.config/kilo/AGENTS.md` | see below ([docs](https://kilo.ai/docs/customize/custom-instructions)) |
| `windsurf` | `~/.codeium/windsurf/memories/global_rules.md` | refused above 6,000 characters ([docs](https://docs.devin.ai/desktop/cascade/memories)) |
| `amp` | `~/.config/amp/AGENTS.md` | ([docs](https://ampcode.com/docs/customize/agents-md)) |
| `augment` | `~/.augment/rules/kasumadana-skills.md` | ([docs](https://docs.augmentcode.com/cli/rules)) |
| `droid` | `~/.factory/AGENTS.md` | docs name the folder; the file name is inferred ([docs](https://docs.factory.com/harness/agents-md)) |
| `goose` | `~/.config/goose/.goosehints` | macOS and Linux ([docs](https://goose-docs.ai/docs/guides/context-engineering/using-goosehints)) |
| `grok` | `~/.grok/AGENTS.md` | docs name the folder and the file names it accepts ([docs](https://docs.x.ai/build/features/project-rules)) |
| `junie` | `~/.junie/AGENTS.md` | ([docs](https://junie.jetbrains.com/docs/guidelines-and-memory.html)) |
| `kiro` | `~/.kiro/steering/kasumadana-skills.md` | ([docs](https://kiro.dev/docs/steering/)) |
| `pi` | `~/.pi/agent/AGENTS.md` | or `PI_CODING_AGENT_DIR` ([docs](https://pi.dev/docs/latest/configuration)) |
| `qoder` | `~/.qoder/AGENTS.md` | ([docs](https://docs.qoder.com/en/cli/memory)) |
| `qwen` | `~/.qwen/QWEN.md` | ([docs](https://qwenlm.github.io/qwen-code-docs/en/users/features/memory/)) |
| `roo` | `~/.roo/rules/kasumadana-skills.md` | ([docs](https://roocodeinc.github.io/Roo-Code/features/custom-instructions/)) |
| `rovodev` | `~/.rovodev/AGENTS.md` | ([docs](https://support.atlassian.com/rovo/docs/use-memory-in-rovo-dev-cli/)) |
| `zed` | `~/.config/zed/AGENTS.md` | `%APPDATA%\Zed\AGENTS.md` on Windows ([docs](https://zed.dev/docs/ai/instructions)) |
| `shared` | `~/.agents/AGENTS.md` | read by [Warp](https://docs.warp.dev/agent-platform/capabilities/rules) and [Cline](https://docs.cline.bot/customization/cline-rules) |

**OpenCode and Kilo Code** read `~/.claude/CLAUDE.md` as long as they have no global `AGENTS.md`. Creating one would switch that off and hide your own Claude rules from them. So when `~/.claude/CLAUDE.md` is there, the installer leaves it at that. Force a separate file with `--only opencode`.

**No file to write:** harnesses that keep user rules in an account or a settings screen, such as Cursor's synced user rules, Trae, and the ChatGPT and Claude apps. Run `print` and paste the result there.

## Your own skills

If you already have a skill with the same name from somewhere else, the installer keeps yours and says so.
