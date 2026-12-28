---
name: handoff
description: Pass work to a fresh session or person. Use when pausing, switching agent or context is running out, or for a retro.
license: MIT
---

# Handoff

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

The next reader starts cold. Give them the state, the reasons and the next move.

## Ladder

1. **Nothing**, when the ticket, commit and tests already tell the story.
2. **A comment** on the ticket or PR.
3. **A handoff note**, one page at most.

## Note

- **Written at** date and time. Everything below was true then; check branches, PRs and services before relying on it.
- **Goal**, in the user's words.
- **State:** done with proof, in progress with the exact file and line, not started.
- **Decisions** and why. **Dead ends** and why, so nobody walks them again.
- **Traps:** what looks fine and is not.
- **Next move:** one concrete action, and which skills to load.
- **Waiting on:** who, for what.

Point to specs, tickets, commits and diffs by link; copy nothing that lives elsewhere. Save it where the next reader will look, outside the committed tree unless the user wants it in.

**Done when** someone could start the next move from the note alone.

## Retro

When a session went badly or taught something: list the moments that cost time, find what in the environment let them happen (missing check, unclear instruction, undocumented trap), and propose the smallest fix for each, worst first. A check that runs by itself beats a rule someone must remember.

## Never cut

Unverified work labelled as such. Secrets and personal data stay out.

## Report

Path to the note and the next move.
