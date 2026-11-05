# Pramana (प्रमाण)

> **Pramāṇa** (Sanskrit: *the valid measure of truth, authoritative proof, reality over hallucination*).  
> An evidence-first craftsmanship and verification skill for autonomous coding agents.

[![CI](https://github.com/kasumadana/pramana/actions/workflows/ci.yml/badge.svg)](https://github.com/kasumadana/pramana/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)

Pramana ensures autonomous AI coding agents build software with the smallest complete implementation, grounded in reality, without generic AI defaults (gratuitous pastel gradients, ghost-card stacking, melodramatic buzzword copy, speculative over-engineering, and brittle runtime assumptions).

---

## The Core Contract

Every decision in Pramana adheres to eight fundamental invariants:

1. **Intent before implementation:** Formulate the user task and design intent before writing code.
2. **Evidence before claims:** Zero fabricated metrics, fake testimonials, or hallucinated system capabilities.
3. **Context before style rules:** Respect project-established conventions over abstract taste.
4. **Existing code before new code:** Reuse repository helpers and components before building new ones.
5. **Native/platform capability before dependencies:** Standard library, HTML5, CSS, and native DB constraints before adding external packages.
6. **Minimal implementation after correctness:** The shortest working diff wins, but never at the expense of validation, security, accessibility, or error recovery.
7. **Real behavior before polish:** Functional completeness outranks superficial visual or stylistic refinement.
8. **Never report PASS without verification:** An unexecuted check is `NOT VERIFIED`, never `PASS`.

---

## Architecture: Progressive Disclosure

Pramana separates lightweight agent instructions from deep domain references and executable validation scripts. This keeps the core prompt compact (~870 tokens / ~130 lines) so it preserves the agent's context window.

```
pramana/
├── SKILL.md                 # Primary core: 6-step workflow & 8-point contract
├── references/              # Loaded on-demand via progressive disclosure
│   ├── product-intent.md    # User, job, priority, and 1-sentence design intent
│   ├── code-craft.md        # Scope discipline, minimal ladder, tests, comments
│   ├── ui-craft.md          # Hierarchy, WCAG contrast thresholds, responsive
│   ├── copy-hygiene.md      # Grounded copy, concrete action verbs, claim checks
│   ├── naming-doctrine.md   # Product, feature, package evaluation (recall, fit)
│   ├── runtime-boundary.md  # Client/server boundaries, secrets, trust inputs
│   └── quality-gate.md      # PASS/FAIL/NOT VERIFIED states & evidence schema
├── scripts/                 # Deterministic, zero-dependency Node.js CLI tools
│   ├── validate-skill.mjs   # Frontmatter, specification, and link validator
│   ├── check-links.mjs      # Relative markdown link integrity checker
│   └── detect.mjs           # Static source scanner emitting Pramana findings
├── tests/                   # Fixture corpus and automated test runner
│   ├── fixtures/pass/       # Compliant reference implementations
│   ├── fixtures/fail/       # Negative test cases for detector rules
│   └── validators.test.mjs  # Native Node.js test suite
└── benchmarks/              # Multi-arm comparative evaluation harness
    ├── README.md            # Methodology, metrics, and execution protocol
    └── tasks/               # Standardized task prompts and overbuild traps
```

---

## Workflow: 6 Deterministic Phases

```
┌────────────┐     ┌──────────┐     ┌─────────┐     ┌───────────┐     ┌──────────┐     ┌──────────┐
│  Discover  │ ──> │  Design  │ ──> │  Craft  │ ──> │  Inspect  │ ──> │  Refine  │ ──> │  Verify  │
└────────────┘     └──────────┘     └─────────┘     └───────────┘     └──────────┘     └──────────┘
```

1. **Discover:** Read only what the task touches. Determine the user, primary task, affected callers, and project conventions. Consult `references/product-intent.md` for new surfaces.
2. **Design:** Prioritize project conventions first. Review `references/ui-craft.md`, `references/copy-hygiene.md`, or `references/naming-doctrine.md` as needed.
3. **Craft:** Implement the narrowest complete solution using `references/code-craft.md` and `references/runtime-boundary.md`.
4. **Inspect:** Categorize findings using the standard Evidence Contract (`severity + rule + location + evidence + impact + action`).
5. **Refine:** Apply minimal, coherent fixes to confirmed defects. Avoid open-ended subjective polish loops without evidence.
6. **Verify:** Check against `references/quality-gate.md`. Record verifiable outcomes: `PASS`, `FAIL`, or `NOT VERIFIED`.

---

## Static Detector CLI (`pramana detect`)

Pramana includes a built-in static scanner that detects anti-patterns and generates findings formatted according to the Pramana Evidence Contract:

```bash
# Scan current repository
node scripts/detect.mjs .

# Scan specific directory and output JSON
node scripts/detect.mjs src/ --json

# Filter by severity level
node scripts/detect.mjs . --severity P0
```

### Detector Rule Catalog

| Rule | Severity | Domain | Description |
|---|---|---|---|
| `SECRET001` | P0 | Security | Potential hardcoded credential or private token |
| `CODE001` | P0 | Code | Empty catch block silently swallowing errors |
| `CODE002` | P2 | Code | Unchecked TypeScript suppression (`as any`, `@ts-ignore`) |
| `CODE003` | P2 | Code | Obvious syntax-echo or narration comment (`// Step 1:`) |
| `COPY001` | P2 | Copy | Quantitative claim (`99.9% uptime`) lacking evidence |
| `UI001` | P1 | UI/A11y | Non-semantic clickable element missing `role="button"` |
| `UI002` | P1 | UI/A11y | Form input missing associated label or accessible name |

---

## Installation & Setup

### Universal Skill Installer (Recommended)
Install directly into your AI coding assistant (Claude Code, Cursor, Codex, Antigravity) with a single command:
```bash
npx skills add https://github.com/kasumadana/pramana --skill pramana
```

### Manual / Git Clone
Clone directly into your global agent skills configuration:
```bash
git clone https://github.com/kasumadana/pramana.git ~/.gemini/config/skills/pramana
```
Or into a local project repository:
```bash
git submodule add https://github.com/kasumadana/pramana.git .agent/skills/pramana
```

### Standalone CLI & Validator Tooling
Verify repositories and run tests using Node.js (v20+):
```bash
npm test
npm run validate
npm run check-links
npm run detect
```

---

## Comparative Positioning

| Dimension | Pramana v2 | Ponytail | Anti-Slop | Impeccable | Matt Pocock Skills |
|---|---|---|---|---|---|
| **Primary Focus** | Evidence-first craftsmanship & verification | Minimal complete diff | AI-slop filtering | UI/UX design tooling | Broad SDLC workflows |
| **Domain Scope** | Full-stack: code, UI, copy, runtime | Code & architecture | UI, copy, accessibility | Frontend / Design | Git, review, TDD, bug triage |
| **Deterministic Layer** | Zero-dependency scripts (`detect`, `validate`) | Prompt-only | Prompt-only | CLI detector (62 rules) | Workflow plugins |
| **Context Load** | ~870 tokens (progressive disclosure) | Compact | Medium/Modular | Command-specific | Modular |
| **Benchmark Standard** | 2-track multi-arm harness ($N \ge 5$) | 39 tasks ($N=5$) | Anecdotal | Rule fixtures | Anecdotal |

---

## License

Pramana is open-source software licensed under the [MIT License](LICENSE).
