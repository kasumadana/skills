---
name: commit-pr
description: Commits, branches and pull requests. Use when saving, splitting, describing or finishing a branch of work.
license: MIT
---

# Commit and PR

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

A reader a year from now learns why, and a reviewer today learns what to worry about.

## Ladder

1. **The repo's own way:** its template, recent `git log`, contributing guide.
2. **Conventional Commits** when it has none: `type(scope): imperative summary`.
3. **Split** when the summary needs an "and".

## Commit

- One idea per commit; it builds on its own. Refactor and behaviour change go separately.
- Summary under about 70 characters. Body says why, what else was considered, what it costs.
- Read `git diff --staged` before committing: only what belongs, no secrets, no leftovers.
- Someone else's shared history stays as it is.

## Pull request

- **Title:** the change as a user or caller would notice it.
- **Before / after:** two short paragraphs, or a screenshot pair for anything visible.
- **How it was checked:** commands that ran and their result. The rest is `NOT VERIFIED`.
- **Risk:** what could break, for whom, and how to undo it. Say plainly when it cannot be undone.
- **Look here first:** the one or two spots that deserve the reviewer's attention.

Under roughly 400 changed lines, or explain why it cannot be split.

## Finishing a branch

1. Run the full suite. Red stops here.
2. Offer: merge locally, open a PR, or leave it. Merging, pushing to a shared branch and deleting wait for the user's word.
3. List files that were never committed (`git status --porcelain`). They exist nowhere else, so they stay until the user names them.

**Done when** the tree is clean or every leftover is accounted for, and the description matches the final diff.

## Never cut

The check for secrets in the diff. The way back.

## Report

Branch, commit or PR link, checks, risk.
