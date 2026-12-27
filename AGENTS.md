# Repo rules for agents and contributors

This repo ships agent skills. Keep them small, correct and in step with the
manifests. `npm run ci` checks most of the rules below; run it before every
commit.

## Layout

- `skills/<category>/<name>/` holds only shipped skills. Categories: `core`,
  `engineering`, `product`, `marketing`, `creative`, `meta`.
- `drafts/<name>/` holds skills being tried. `archive/<name>/` holds retired
  ones. Neither is listed in a manifest or a README catalog.
- Codex installs everything under `skills/`, so nothing unshipped may live
  there.

## A skill

- `SKILL.md` with `name` (same as the folder) and `description`
  (`<what>. Use when <triggers>.`, max 1024 characters). `license: MIT`.
- Body under ~200 lines; 500 lines and 20,000 bytes are hard limits. Detail
  needed only sometimes goes in `references/`, one level deep, named from
  the step that needs it.
- Every file the body names in backticks (`references/...`, `scripts/...`)
  must exist.
- `evals/evals.json` with at least 2 cases, including one that should not
  trigger.
- Instructions are imperative and checkable. End with an Output section:
  result first, gaps last.
- Skill text is original. Do not copy text from other skill repos; credit
  ideas in the README.

## Shipping a skill

When you add, rename or remove a shipped skill, update in the same commit:

1. `.claude-plugin/plugin.json` `skills` array
2. the category `skills/<category>/README.md`
3. the catalog in the top `README.md`
4. `CHANGELOG.md`

## Versions

One version for the whole repo, in `package.json`, `.claude-plugin/plugin.json`,
`.claude-plugin/marketplace.json` and `.codex-plugin/plugin.json`. Change it
only with `npm run bump -- <version>`, and add a CHANGELOG entry. Semver:
a removed or renamed skill is a major bump, a new skill is minor, a fix is
a patch.

## Writing style

Plain words, short sentences, no em dashes, no marketing filler. Numbers and
claims in skills must be checkable or marked as something to check.

## Pull requests

Target `main` from a branch. Describe what changed, which checks ran, and
what is not verified. Do not merge your own PR.
