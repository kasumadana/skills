# Repo rules for agents and contributors

This repo ships agent skills for every role. `npm run ci` checks most of what follows; run it before each commit.

## Layout

- `skills/<category>/<name>/` holds only shipped skills. Categories: `core` (the base), `workflow` (how to work), and by role `engineering`, `data-ai`, `product`, `design`, `marketing`.
- `drafts/<name>/` holds skills being tried, `archive/<name>/` retired ones. Neither ships. Codex installs everything under `skills/`, so nothing else may live there.
- `rules/global.md` is the single source of the working rules. The installer (`bin/`) and the Claude Code hook (`hooks/`) read it. Keep it under 2,000 characters: it loads in every session of every harness.

## A skill

Method: `skills/workflow/write-skill/`. Shape: `template/`.

- **Universal.** Names, descriptions and steps name the job, never a stack or platform. A product may appear as a marked example or as the source of a fact.
- **Description:** at most 200 characters, `<leading idea>. Use when <one trigger per situation>.` All names and descriptions together stay under 8,000 characters, because agents drop descriptions beyond that.
- **Territory:** one skill owns each trigger. Before adding one, read the neighbours and say in the body who owns the border cases.
- **Base line** under the title, word for word as in `template/`. The full rules live only in `pramana` and `terse`.
- **Ladder:** what lazy means for this job, cheapest rung first.
- **Steps** end in something checkable, with a **Done when**.
- **Never cut:** what laziness may not touch in this job.
- **Report:** what to say, in which order.
- Body under 100 lines. Detail for one branch goes in `references/`, named at that branch.
- Say what to do. Keep a prohibition only as a guardrail.
- Facts that change carry a link to the owner's page and the month they were checked.
- `evals/evals.json`: two or more prompts that should fire it, worded as people talk, and a near miss with `expected_skill`.
- Text is original. Ideas from others are credited in the README.

## Shipping a skill

In the same commit: `.claude-plugin/plugin.json`, the category README, the top README, `CHANGELOG.md`. `rules/global.md` names only examples; change it when a workflow skill comes or goes.

## The installer

It edits files that belong to other people. Every change to `bin/` keeps these true, with a test: text outside the markers is untouched, a second run changes nothing, uninstall restores the file, damaged markers stop it, a symlink survives. Tests use a temporary home, never the real one. A new harness needs a link to its own docs in `docs/global-rules.md`.

## Versions

One version everywhere, set only with `npm run bump -- <version>`, plus a CHANGELOG entry. Removed or renamed skill: major. New skill: minor. Fix: patch.

## Style

Plain words, short sentences, no em dashes, no filler.

## Pull requests

Branch to `main`. Say what changed, which checks ran, what is not verified. Someone else merges.
