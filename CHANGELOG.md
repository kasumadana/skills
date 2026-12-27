# Changelog

All notable changes to this repository will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.0] - 2026-12-28

### Summary

The repository is now a collection of skills (renamed from `pramana` to
`skills`). Pramana stays as the core skill, joined by 20 new skills across
engineering, product, marketing, creative and meta work. The repo installs
as a Claude Code plugin and through `npx skills`.

### Changed

- **Breaking:** Pramana moved from the repo root to `skills/core/pramana/`.
  The detector is now `skills/core/pramana/scripts/detect.mjs`. Install a
  single skill with `npx skills@latest add kasumadana/skills --skill pramana`.
- Pramana's description now says when to use it, and its version lives in
  the repo manifests instead of the skill frontmatter.
- `scripts/validate-skill.mjs` became `scripts/validate-skills.mjs`, which
  checks every skill against the Agent Skills spec and the house rules.

### Added

- Core: `terse` (token-light replies).
- Engineering: `diagnose`, `tdd`, `code-review`, `git-commit-pr`,
  `spec-to-tickets`, `nextjs-supabase`.
- Product: `product-context`, `grill-idea`, `naming`.
- Marketing: `copywriting`, `seo-audit`, `launch-plan`, `social-content`,
  `outreach`.
- Creative: `roblox-game`, `roblox-monetization`, `asset-3d`, `brand-kit`.
- Meta: `write-skill`.
- `evals/evals.json` for every skill: trigger and behaviour cases.
- Claude Code plugin and marketplace (`.claude-plugin/`) and a Codex plugin
  manifest (`.codex-plugin/`).
- `scripts/check-manifest.mjs` keeps skills, manifests and READMEs in step.
- `scripts/bump-version.mjs` sets one version across all manifests.
- `AGENTS.md` (also `CLAUDE.md`) with the repo rules, `drafts/`, `archive/`
  and `template/`.

### Removed

- The comparison table with other skill repos from the README.

## [2.0.0] - 2026-11-05

### Summary

Pramana v2.0 transforms Pramana from an anti-slop manifesto into a lightweight,
evidence-first craftsmanship and verification layer with minimal context cost.
It separates deterministic checks into lightweight scripts, adopts the Agent
Skills specification standards for progressive disclosure, introduces an
explicit Evidence Contract, and establishes comparative benchmark infrastructure.

### Added

- **Product Intent reference** (`references/product-intent.md`): Formulates
  user, job, context, priority, and one-sentence design intent before coding or
  designing to avoid inventing decorative placeholders for empty briefs.
- **Evidence Contract**: Standardized finding schema
  (`severity + rule + location + evidence + impact + action`) requiring
  reproducible evidence for all reported defects.
- **Deterministic Validators & CLI Scripts**:
  - `scripts/validate-skill.mjs`: Validates Agent Skills frontmatter, token/line
    bounds, and referenced files.
  - `scripts/check-links.mjs`: Verifies integrity of all relative markdown links
    across `SKILL.md` and references.
  - `scripts/detect.mjs`: Static source scanner detecting secrets, empty catches,
    unchecked TypeScript suppressions, narration comments, ungrounded copy
    claims, and non-semantic interactive controls.
- **Test Suite & Fixtures**:
  - `tests/validators.test.mjs`: Node native test runner suite.
  - `tests/fixtures/pass/` and `tests/fixtures/fail/`: Positive, negative, and
    false-positive fixtures.
- **Comparative Benchmark Harness** (`benchmarks/`):
  - Two-track benchmark design (Track A: baseline vs v1 vs v2; Track B: specialist
    competition vs Ponytail, Anti-Slop, and Impeccable).
  - Standardized metrics (hidden tests, security, LOC, gzip size, output tokens,
    false positive rate, cost, wall time).
- **CI Workflow** (`.github/workflows/ci.yml`): Automated skill validation, link
  checking, test suite, and source detection.
- **Package Manifest** (`package.json`) and **License** (`LICENSE` - MIT).

### Changed

- **`SKILL.md` Refactored for Minimal Context Cost**:
  - Compressed to ~130 lines, keeping core skill well below context limits (~800 tokens).
  - Adopted portable Agent Skills specification frontmatter (`version: "2.0.0"`,
    `license: MIT`, `compatibility`).
  - Structured deterministic workflow: Discover -> Design -> Craft -> Inspect ->
    Refine -> Verify.
- **Minimal Ladder Reordered**:
  - Evaluates repository reuse, platform capabilities, and installed dependencies
    before writing minimal new code, while safeguarding validation, security, and
    error handling.
- **Verification States Clarified**:
  - Replaced ambiguous passes with three strict states: `PASS`, `FAIL`,
    `NOT VERIFIED`. Forbids inferring `PASS` from absence of evidence.
- **Heuristics Disentangled from Invariants**:
  - Replaced universal 2–8px radius and single-level card bans with context-aware
    slop signals (CHECKs, not automatic failures).
  - Encoded true WCAG contrast standards (3:1 for large text, 4.5:1 for normal)
    rather than flat oversimplifications.
  - Replaced vocabulary bans with claim verification and grounded copy tests.
  - Broadened product naming from Sanskrit-only doctrine to comprehensive
    evaluation (fit, distinctiveness, pronunciation, recall, collision).
- **Ghost Filter Clarified**:
  - Keeps generated product artifacts, code, and comments strictly unbranded.

### Removed

- Removed rigid universal deployment assumptions (e.g., blanket `0.0.0.0` binding
  independent of local vs. container environments).
- Removed redundant prompt prose that restated common engineering knowledge.

## [1.0.0] - 2026-10-15

### Added

- Initial release of Pramana core skill and initial reference documents.
- Five leading concepts: Ground Truth, Purpose Gate, Prompt the Positive,
  Bounded Pass, and Progressive Disclosure.
- Initial reference files for UI craft, copy hygiene, naming doctrine, runtime
  boundaries, and quality gates.
