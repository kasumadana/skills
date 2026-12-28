---
name: code-review
description: Find what would break. Use when reviewing a diff, branch or PR, or when acting on review comments.
license: MIT
---

# Code review

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Report defects, each with proof. Style belongs to the linter.

Acting on comments someone left you? Follow `references/receiving.md` instead.

## Ladder

1. **Is the change needed?** Something in the repo or platform may already do it. That finding outranks the rest.
2. **Can it shrink?** Code nobody asked for, an option with one value, a wrapper around one call.
3. **Does it work?** The two passes below.

## Set up

Base: the PR's target, a commit the user named, or `git merge-base HEAD <default branch>`. Read the intent (description, issue, commits), then each changed function whole, its callers and its tests.

## Two passes

**Does it do what was asked?** Walk the request line by line: missing, wrong, extra.

**Would it break?**

1. Logic: empty, null, zero, one, many, huge; order, time zones, concurrency.
2. Failure paths: what the user sees, what is left half-done.
3. Trust: input reaching a query, shell, path, template or prompt; a missing permission check; a secret in code or logs.
4. Data: a migration or write that cannot be undone.
5. Contracts: changed signatures, responses, events, config; who still expects the old shape?
6. Tests: would they fail if the change were wrong? Break it and see.

Run the tests and the type check yourself.

**Done when** every changed file was read and every finding has proof.

## Findings

`P0-P3 | file:line | what breaks | proof | smallest fix`

- **P0** security, data loss, crash. **P1** required behaviour broken. **P2** will cost real time later. **P3** taste, optional.
- Proof is a failing input, a traced path or command output. Without it, ask a question.

## Report

Findings, worst first. Then one line: verdict, checks run, what you did not review. Nothing found is one line.
