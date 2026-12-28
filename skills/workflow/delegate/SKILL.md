---
name: delegate
description: Split work across agents. Use when parts are independent, or a plan is long enough to run through subagents.
license: MIT
---

# Delegate

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

A helper knows only what its brief says, and its "done" is a claim.

## Ladder

1. **Do it yourself.** One context, no handover cost.
2. **One helper** for noisy digging whose details you do not need to keep.
3. **Parallel helpers** when parts share no files, no state and no order.
4. **A pipeline** (build, review, fix) for a long plan with checkable tasks.

Two helpers editing the same file is rung 1. Helpers that change one repo side by side each get their own checkout, such as `git worktree`.

## Brief

Goal and why. What is already known, with paths. Boundaries: files it owns, files to leave. The exact interface it must match. How to check itself. What to return and in what size: ask for conclusions and evidence, under a page. Ask for the constraint in the user's own words.

## Run

1. Order tasks by what blocks what. Start everything unblocked.
2. When one returns, read its diff and re-run its check. Then mark it done.
3. A task that fails twice needs a better brief or a smaller cut, then a fresh helper.
4. When the plan is silent, decide, log `Ruling: <choice>, <why>, <cost if wrong>`, and continue. Stop for the user on: destructive steps, security-sensitive steps, anything that reaches people or shared systems, or a plan that no longer makes sense.
5. After the last merge, review the whole change once with fresh eyes.

Keep a small ledger file (task, state, evidence, rulings) so the run survives a lost context.

**Done when** every task has evidence you checked and the combined result passes its suite.

## Report

Outcome, rulings the user may want to reverse, what failed or was skipped.
