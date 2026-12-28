---
name: write-skill
description: Write instructions agents follow. Use when creating, trimming or testing a skill, AGENTS.md or CLAUDE.md, or one misfires.
license: MIT
---

# Write a skill

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

A good skill is **predictable**: the agent follows the same process every run, whatever the task looks like.

## Ladder

1. **No skill.** The agent already does it unprompted. Run the task without one to find out.
2. **A line in an existing skill** that almost covers it.
3. **A check that runs by itself**, for a rule a machine can test.
4. **A new skill**, for a process that failed in a real session and nothing covers.

## Steps

1. **Watch it fail.** Give a fresh agent the task and save what went wrong. That record is the spec.
2. **Write the description** (below), then the least body that fixes the failure.
3. **Run it** in a fresh session on the same task, then on two different ones.
4. **Prune.** Delete a sentence, run again. If nothing changes, it was a **no-op** and stays deleted.
5. **Save the cases** in `evals/evals.json`: prompts that should fire it, near misses that should not, and what a reviewer can check.

**Done when** the failure is gone, near misses stay quiet, and no sentence can be removed without losing behaviour.

## Description

Always loaded, so it costs every session. Agents drop descriptions when the list is too long (Claude Code gives the whole list about 1% of the context window).

- First words: the idea the model already knows (`Red, green, refactor.`).
- Then `Use when` with one trigger per distinct situation. Two synonyms are one trigger.
- The body explains how. The description only decides whether.

Skill never fires: its triggers miss the words people use. Fires too often: they are broader than the job. Two skills compete: give each its own territory, or merge them.

## Body

Read `references/principles.md` for how to order, sharpen and cut. In short: steps in order, each ending in a condition anyone can check; rules stated as what to do; one home for each idea; rarely needed detail in `references/`, named at the step that needs it.

## In this repo

`AGENTS.md` holds the rules. Every skill has a Ladder (what lazy means for this job) and a Report (what to say, in what order). `npm run ci` checks shape, budget and manifests. New ideas start in `drafts/`.

## Report

What failed before, what happens now, prompts run, what is `NOT VERIFIED`.
