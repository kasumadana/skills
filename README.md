# Skills

[![CI](https://github.com/kasumadana/skills/actions/workflows/ci.yml/badge.svg)](https://github.com/kasumadana/skills/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-3.0.0-blue.svg)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Lazy, proven, terse.** 46 skills that let an AI agent work like a good specialist in every role on a product team.

- **Lazy:** each skill has a *ladder* for its job. The agent takes the first rung that fully does the work: skip it, reuse, use the platform, and only then build.
- **Proven:** "done" means a check ran. Everything else says `NOT VERIFIED`.
- **Terse:** the answer first, every fact kept, no filler. The skills are short too: the names and descriptions of all of them fit in the 8,000 characters or so that Claude Code gives a skill list on a 200k model.

No stack, no platform, no harness is assumed. The skills follow the open [Agent Skills](https://agentskills.io/specification) format.

## Install

One command installs the skills and writes the working rules into the user-level instructions of every AI harness it finds. After that the skills are used without being named.

```bash
npx --allow-git=root github:kasumadana/skills
```

Look first with `--dry-run`. Needs Node 22.20 or later. (npm 12 stopped fetching from GitHub by default; `--allow-git=root` allows this one package.)

It covers Claude Code, Codex, Gemini CLI and Antigravity, Cursor, GitHub Copilot, OpenCode, Kilo Code, Windsurf, Amp, Augment, Factory Droid, Goose, Grok Build, Junie, Kiro, Pi, Qoder, Qwen Code, Roo Code, Rovo Dev, Zed, Warp and Cline. It adds one marked block, leaves the rest of each file alone, and can run again safely. Which file it uses for each, and why: [docs/global-rules.md](docs/global-rules.md).

```bash
npx --allow-git=root github:kasumadana/skills status      # what is where
npx --allow-git=root github:kasumadana/skills uninstall   # take the rules out
npx --allow-git=root github:kasumadana/skills print       # rules to paste elsewhere
```

<details>
<summary><strong>Claude Code plugin</strong> (updates itself)</summary>

```
/plugin marketplace add kasumadana/skills
/plugin install kasumadana-skills@kasumadana
```

A plugin cannot write to your `CLAUDE.md`. It gives Claude the same rules through a hook at the start of each session instead.

</details>

<details>
<summary><strong>Skills only</strong>, or one skill</summary>

```bash
npx skills@latest add kasumadana/skills
npx skills@latest add kasumadana/skills --skill frontend
```

This tool only copies skill files, so no global rules are written. Add them with `npx --allow-git=root github:kasumadana/skills --rules-only`.

</details>

## How a task finds its skills

**One workflow skill** says how to work. **One role skill** says what good looks like for the thing being changed. "The orders page got slow" loads `diagnose` and `database`. "Plan a referral programme" loads `spec` and `growth`. `pramana` and `terse` sit under all of them.

Rare detail lives in a skill's `references/` and is opened only on the branch that needs it.

## Skills

### Core

The base every other skill builds on. Install these even if you take nothing else.

| Skill | Does |
|---|---|
| [pramana](skills/core/pramana/SKILL.md) | The smallest change that fully does the job, and proof before any claim. |
| [terse](skills/core/terse/SKILL.md) | Short replies that keep every fact. |

### Workflow

How to work, whatever your role. Usually one of these plus one role skill.

| Skill | Does |
|---|---|
| [code-review](skills/workflow/code-review/SKILL.md) | Find what would break, or act on comments you got. |
| [commit-pr](skills/workflow/commit-pr/SKILL.md) | Commits, pull requests and finishing a branch. |
| [delegate](skills/workflow/delegate/SKILL.md) | Split work across agents and check what comes back. |
| [diagnose](skills/workflow/diagnose/SKILL.md) | Reproduce first, then find the root cause. |
| [domain-model](skills/workflow/domain-model/SKILL.md) | One word per idea, and a record of hard-to-reverse choices. |
| [grill](skills/workflow/grill/SKILL.md) | Question a plan until it holds. |
| [handoff](skills/workflow/handoff/SKILL.md) | Pass work to a fresh session, or look back on one. |
| [prototype](skills/workflow/prototype/SKILL.md) | A throwaway build that answers one question. |
| [research](skills/workflow/research/SKILL.md) | Answers from primary sources, with links. |
| [spec](skills/workflow/spec/SKILL.md) | Agreed idea to spec, plan and thin tickets. |
| [tdd](skills/workflow/tdd/SKILL.md) | Red, green, refactor. |
| [write-skill](skills/workflow/write-skill/SKILL.md) | Write, trim and test skills and agent instructions. |

### Engineering

Building and running software.

| Role | Skill | Covers |
|---|---|---|
| Software architect, tech lead | [architecture](skills/engineering/architecture/SKILL.md) | Structure, boundaries, build or buy, untangling. |
| Backend engineer | [backend](skills/engineering/backend/SKILL.md) | Endpoints, jobs, webhooks, integrations, API contracts. |
| Database engineer, DBA | [database](skills/engineering/database/SKILL.md) | Modelling, slow queries, live migrations, row access. |
| DevOps, platform engineer | [devops](skills/engineering/devops/SKILL.md) | CI, deploys, containers, infrastructure code, cost. |
| Frontend engineer | [frontend](skills/engineering/frontend/SKILL.md) | Components, state, accessibility, speed. |
| Game developer | [game-dev](skills/engineering/game-dev/SKILL.md) | Feel, multiplayer, saves, frame rate, in any engine. |
| Mobile engineer | [mobile](skills/engineering/mobile/SKILL.md) | Lifecycle, offline, devices, store releases. |
| QA, test engineer | [qa](skills/engineering/qa/SKILL.md) | Test plans, browser tests, ship or hold. |
| Security engineer | [security](skills/engineering/security/SKILL.md) | Threat models, audits, login, AI systems. |
| SRE, on-call engineer | [sre](skills/engineering/sre/SKILL.md) | Incidents, SLOs, alerts, observability, capacity. |

### Data and AI

Models, experiments, pipelines and numbers.

| Role | Skill | Covers |
|---|---|---|
| AI engineer | [ai-engineering](skills/data-ai/ai-engineering/SKILL.md) | Prompts, retrieval, agents, tools, MCP, evals. |
| Data analyst | [data-analysis](skills/data-ai/data-analysis/SKILL.md) | Metrics, SQL, charts, dashboards, why a number moved. |
| Data engineer | [data-engineering](skills/data-ai/data-engineering/SKILL.md) | Pipelines you can re-run, contracts, quality. |
| Data scientist | [data-science](skills/data-ai/data-science/SKILL.md) | Experiments, cause, forecasts, uncertainty. |
| ML engineer | [ml-engineering](skills/data-ai/ml-engineering/SKILL.md) | Baselines, leakage, serving, drift. |

### Product

Deciding, learning, explaining and helping.

| Role | Skill | Covers |
|---|---|---|
| Support, customer success | [customer-support](skills/product/customer-support/SKILL.md) | Replies that end the problem, and patterns worth fixing. |
| Everyone who writes for the product | [product-context](skills/product/product-context/SKILL.md) | One file with audience, positioning, proof and voice that other skills read. |
| Product manager | [product-management](skills/product/product-management/SKILL.md) | What to build next, what loses, how you will know. |
| Product, UX and user researcher | [product-research](skills/product/product-research/SKILL.md) | Interviews, surveys, usability tests, making sense of feedback. |
| Project, delivery and engineering manager | [project-management](skills/product/project-management/SKILL.md) | Plans, estimates, risks, status updates. |
| Technical writer, developer advocate | [tech-writing](skills/product/tech-writing/SKILL.md) | READMEs, guides, reference, release notes. |

### Design

Interfaces, brands, games and 3D.

| Role | Skill | Covers |
|---|---|---|
| 3D artist, animator | [3d-art](skills/design/3d-art/SKILL.md) | Brief, model, rig, animate, export. |
| Brand, graphic and visual designer | [brand-design](skills/design/brand-design/SKILL.md) | Identity, naming, colour, type, tokens. |
| Game designer | [game-design](skills/design/game-design/SKILL.md) | Loops, balance, playtests, fair monetization. |
| Product, UI and UX designer, UX writer | [product-design](skills/design/product-design/SKILL.md) | Flows, layout, states, interface words, critique. |

### Marketing and sales

Getting the right people to notice, buy and stay. Every skill drafts; you publish, send and pay.

| Role | Skill | Covers |
|---|---|---|
| Content, social, PR and community | [content-marketing](skills/marketing/content-marketing/SKILL.md) | Posts, video, newsletters, PR, partners, community. |
| Copywriter | [copywriting](skills/marketing/copywriting/SKILL.md) | Pages and headlines that sell honestly. |
| Growth, lifecycle and CRO marketer | [growth](skills/marketing/growth/SKILL.md) | Conversion, onboarding, retention, email, referrals. |
| Performance marketer | [paid-ads](skills/marketing/paid-ads/SKILL.md) | Campaigns, creative, tracking, budget. |
| Product marketer, founder | [product-marketing](skills/marketing/product-marketing/SKILL.md) | Positioning, pricing, competitors, launches. |
| Sales, freelancer, business development | [sales](skills/marketing/sales/SKILL.md) | Prospects, outreach, calls, proposals. |
| SEO specialist | [seo](skills/marketing/seo/SKILL.md) | Search, AI answers, app stores. |

**Not covered yet:** legal, HR, finance and accounting, medical, hardware and embedded. They depend on local law or on equipment a skill cannot check.

## Pramana detector

A zero-dependency scanner for JS, TS and HTML:

```bash
node skills/core/pramana/scripts/detect.mjs src/ --json
```

| Rule | Severity | Finds |
|---|---|---|
| `SECRET001` | P0 | Hardcoded credential or token |
| `CODE001` | P0 | Empty catch that swallows an error |
| `CODE002` | P2 | `as any`, `@ts-ignore` |
| `CODE003` | P2 | Comment that narrates the code |
| `COPY001` | P2 | Number in copy without evidence |
| `UI001` | P1 | Clickable `div` without a role |
| `UI002` | P1 | Input without a label |

## Repository

```
skills/<category>/<skill>/   SKILL.md, references/, evals/
rules/global.md              the working rules, one source for installer and hook
bin/                         installer
hooks/                       Claude Code session hook
scripts/  tests/             checks: npm run ci (no dependencies)
template/  drafts/  archive/ start, try and retire skills
benchmarks/                  tasks for comparing agents with and without skills
```

## Contributing

A new skill starts from something an agent got wrong. Read [AGENTS.md](AGENTS.md) for the rules and [write-skill](skills/workflow/write-skill/SKILL.md) for the method.

## Credits

The text here is original. The ideas stand on:

- [Ponytail](https://github.com/DietrichGebert/ponytail) (MIT): the ladder and what must never be cut.
- [Caveman](https://github.com/JuliusBrussee/caveman) (Apache 2.0): answer first, exact payload, clarity over compression.
- [Matt Pocock's skills](https://github.com/mattpocock/skills) (MIT): how to write for agents, question rounds, tracer-bullet tickets, a red signal before debugging, deep modules, glossary.
- [Superpowers](https://github.com/obra/superpowers) (MIT): evidence before claims, handling review comments, running plans with helpers, skills that load by themselves.
- [Anthropic's skills](https://github.com/anthropics/skills): folder format, testing skills, testing documents on a cold reader.
- [Marketing skills](https://github.com/coreyhaines31/marketingskills) by Corey Haines (MIT): a shared product context and the map of marketing work.
- [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus (Apache 2.0): design by mode, naming the marks of default design, critique and hardening as separate jobs.

Facts that change carry a link to their source inside the skill, checked December 2026.

## License

[MIT](LICENSE)
