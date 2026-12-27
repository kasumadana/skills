# Skills

[![CI](https://github.com/kasumadana/skills/actions/workflows/ci.yml/badge.svg)](https://github.com/kasumadana/skills/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-3.0.0-blue.svg)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Lean, evidence-first skills for coding agents: engineering, product, marketing and creative work.

Every skill here follows three defaults:

1. **Smallest complete work.** Skip what nobody asked for, reuse what exists, never cut validation, security or accessibility.
2. **Evidence before claims.** No invented metrics, testimonials or test results. A check that did not run is `NOT VERIFIED`, never `PASS`.
3. **Few tokens.** Short skill files that load detail only when a step needs it, and replies that lead with the result.

The skills follow the open [Agent Skills](https://agentskills.io/specification) format, so they work in Claude Code, Codex, Cursor, Gemini CLI, OpenCode and other agents that read `SKILL.md`.

## Install

<details>
<summary><strong>Claude Code</strong> (plugin, updates itself)</summary>

```
/plugin marketplace add kasumadana/skills
/plugin install kasumadana-skills@kasumadana
```

</details>

<details>
<summary><strong>Any other agent</strong>, or editable copies in your project</summary>

```bash
npx skills@latest add kasumadana/skills
```

Pick the skills you want when asked. Add `--skill pramana` to take one skill only. Update with `npx skills@latest update`.

</details>

Install with one method per agent; installing both gives you every skill twice.

### Make the core skills the default

Skills load when their description matches the task. To make `pramana` and `terse` apply to every session, add these lines to your project's `CLAUDE.md` or `AGENTS.md`:

```markdown
- Use the pramana skill for any code, UI or copy change, and before calling work done.
- Reply in the terse style: result first, no filler, exact code and numbers.
```

## Skills

### Core

Always-on foundations. Install these even if you take nothing else: Pramana keeps work small, grounded and verified, Terse keeps replies cheap.

- **[pramana](skills/core/pramana/SKILL.md)**: Build and review software with evidence-first craftsmanship: the smallest complete change, grounded claims, and PASS only after a check ran.
- **[terse](skills/core/terse/SKILL.md)**: Token-light reply style: result first, no ceremony, every technical fact kept exactly.

### Engineering

Daily coding work: debugging, tests, review, commits and PRs, specs, and a stack guide for Next.js with Supabase.

- **[code-review](skills/engineering/code-review/SKILL.md)**: Review a diff, branch or pull request for real defects: correctness, security, data loss, broken contracts and missing tests, each backed by evidence.
- **[diagnose](skills/engineering/diagnose/SKILL.md)**: Disciplined loop for hard bugs, flaky tests and performance regressions: reproduce, shrink, hypothesise, prove, fix the root cause, guard it with a test.
- **[git-commit-pr](skills/engineering/git-commit-pr/SKILL.md)**: Write commit messages and pull request descriptions that state intent and evidence: Conventional Commits, one change per commit, PR text with before/after and the checks that ran.
- **[nextjs-supabase](skills/engineering/nextjs-supabase/SKILL.md)**: Build and review Next.js App Router apps backed by Supabase with safe defaults: server-first rendering, auth checked on the server, Row Level Security on every table, typed queries and versioned migrations.
- **[spec-to-tickets](skills/engineering/spec-to-tickets/SKILL.md)**: Turn an idea, conversation or rough plan into a short spec with testable acceptance criteria, then into thin vertical tickets with blocking order.
- **[tdd](skills/engineering/tdd/SKILL.md)**: Test-driven development in thin vertical slices: one failing behaviour test, the least code to pass, then refactor.

### Product

Deciding what to build and what to call it. Product context is the shared file every product and marketing skill reads.

- **[grill-idea](skills/product/grill-idea/SKILL.md)**: Pressure-test an idea, plan or decision by asking one sharp question at a time, each with a recommended answer, until the riskiest assumptions and the next small test are clear.
- **[naming](skills/product/naming/SKILL.md)**: Name a product, feature, company, repo, package or character with a short list of strong candidates, each checked for meaning, sound, fit and availability.
- **[product-context](skills/product/product-context/SKILL.md)**: Create or update `.agents/product.md`, the one shared file that records who the product is for, what problem it solves, positioning, proof, voice and goals, so other skills stop asking the same questions.

### Marketing

Getting the work in front of people: page copy, SEO, launches, social posts and outreach for clients. Every skill drafts; you publish and send.

- **[copywriting](skills/marketing/copywriting/SKILL.md)**: Write or rewrite marketing copy for landing pages, home, pricing, feature and about pages: one reader, one action, specific claims backed by real proof.
- **[launch-plan](skills/marketing/launch-plan/SKILL.md)**: Plan a launch for a product, feature, game update or open-source project: goal, audience, channels ranked by fit, assets, a dated timeline and a launch-day runbook.
- **[outreach](skills/marketing/outreach/SKILL.md)**: Draft short, personal cold emails and DMs for freelance clients, partnerships, collaborations or sponsors, plus polite follow-ups, based on real research about each recipient.
- **[seo-audit](skills/marketing/seo-audit/SKILL.md)**: Audit a site or page for search visibility: crawling, indexing, titles and metadata, structure, internal links, structured data, speed and search intent, with fixes ranked by impact and effort.
- **[social-content](skills/marketing/social-content/SKILL.md)**: Draft social posts and a simple content plan for a personal or product brand: build-in-public updates, threads, LinkedIn posts, carousels and short video scripts, repurposed from real work.

### Creative

Games and assets: Roblox systems and monetization, reusable 3D assets, and brand kits.

- **[asset-3d](skills/creative/asset-3d/SKILL.md)**: Brief, build and check characterful, reusable 3D assets for animation and games: concept and silhouette, topology for deformation, scale and naming, UVs and materials, rig needs, export and a library layout.
- **[brand-kit](skills/creative/brand-kit/SKILL.md)**: Build a small, reusable brand kit for a person, product or studio: positioning line, voice, logo rules, colour palette with contrast checks, type scale and design tokens that code can import.
- **[roblox-game](skills/creative/roblox-game/SKILL.md)**: Build and review Roblox experiences in Luau with a server-authoritative architecture: clean script layout, validated remotes, safe DataStore saves, and performance that holds with many players.
- **[roblox-monetization](skills/creative/roblox-monetization/SKILL.md)**: Plan and implement fair Roblox monetization: game passes, developer products with safe receipt handling, Premium payouts, private servers and subscriptions, priced and placed so players keep playing.

### Meta

Skills about skills.

- **[write-skill](skills/meta/write-skill/SKILL.md)**: Write, trim or test an agent skill: a folder with a SKILL.md whose description makes it trigger at the right time and whose body stays small, plus evals that prove it.

## How the skills work together

- **Shared product context.** `product-context` writes `.agents/product.md` once. `copywriting`, `seo-audit`, `launch-plan`, `social-content`, `outreach`, `naming`, `spec-to-tickets` and `brand-kit` read it instead of asking the same questions. A file at `.agents/product-marketing.md` is read too.
- **One evidence contract.** Reviews report `severity, location, evidence, fix`. Results report what ran and what is `NOT VERIFIED`.
- **Drafts, not sends.** Marketing and outreach skills draft. You publish and send.

## Pramana detector

`pramana` ships a zero-dependency static scanner for JS, TS and HTML:

```bash
node skills/core/pramana/scripts/detect.mjs src/ --json
node skills/core/pramana/scripts/detect.mjs . --severity P0
```

| Rule | Severity | Domain | Description |
|||||
| `SECRET001` | P0 | Security | Potential hardcoded credential or private token |
| `CODE001` | P0 | Code | Empty catch block silently swallowing errors |
| `CODE002` | P2 | Code | Unchecked TypeScript suppression (`as any`, `@ts-ignore`) |
| `CODE003` | P2 | Code | Obvious syntax-echo or narration comment (`// Step 1:`) |
| `COPY001` | P2 | Copy | Quantitative claim (`99.9% uptime`) lacking evidence |
| `UI001` | P1 | UI/A11y | Non-semantic clickable element missing `role="button"` |
| `UI002` | P1 | UI/A11y | Form input missing associated label or accessible name |

## Repository layout

```
skills/<category>/<skill>/   shipped skills: SKILL.md, references/, scripts/, evals/
drafts/                      skills being tried out, not installed
archive/                     retired skills, not installed
template/                    starting point for a new skill
scripts/                     repo checks: validate, manifest, links, version bump
tests/                       tests for the scripts and the detector
benchmarks/                  task corpus for comparing agents with and without skills
.claude-plugin/              Claude Code plugin and marketplace
.codex-plugin/               Codex plugin manifest
```

Run every check with `npm run ci` (Node 20+, no dependencies).

## Contributing

Ideas and fixes are welcome. A new skill needs an observed failure it fixes. Read [AGENTS.md](AGENTS.md) for the repo rules, and the [write-skill](skills/meta/write-skill/SKILL.md) skill for how to write one.

## Credits

The defaults draw on ideas from [Ponytail](https://github.com/DietrichGebert/ponytail) (smallest complete change), [Caveman](https://github.com/juliusbrussee/caveman) (token-light replies), [Matt Pocock's skills](https://github.com/mattpocock/skills), [Superpowers](https://github.com/obra/superpowers), [Anthropic's skills](https://github.com/anthropics/skills) and [Corey Haines' marketing skills](https://github.com/coreyhaines31/marketingskills) (shared product context). All skill text here is original.

## License

[MIT](LICENSE)
