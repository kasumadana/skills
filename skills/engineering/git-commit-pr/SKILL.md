---
name: git-commit-pr
description: >-
  Write commit messages and pull request descriptions that state intent and
  evidence: Conventional Commits, one change per commit, PR text with
  before/after and the checks that ran. Use when committing, splitting
  commits, writing or updating a PR description, or preparing a branch for
  review.
license: MIT
---

# Commits and pull requests

The diff says what changed. The message says why and how it was checked.

## Commits

- Follow the repo's convention first (`git log --oneline -20`). Otherwise
  Conventional Commits: `type(scope): imperative summary`.
- Types: feat, fix, refactor, perf, docs, test, build, ci, chore, revert.
- Subject under 72 characters, no trailing period.
- Body only for a non-obvious why, a breaking change, or a migration note.
  `BREAKING CHANGE:` footer for breaking changes.
- One intent per commit. Moves and renames go in their own commit so the
  history stays readable.
- Never commit secrets, `.env` files or generated build output.

## Pull requests

Use the repo's PR template if it has one. Otherwise:

```
Before: what a user or caller saw.

After: what they see now.

How: the approach in 2-4 sentences, and why not the obvious alternative.

Checks: each command you ran and its result. Anything not run is listed
as NOT VERIFIED.

Risk: what could break, and how to roll back.
```

- Title: same form as a commit subject.
- Keep tracking labels and ticket numbers out of the opening lines.
- Open as draft while checks are unverified.
- Link the issue it closes: `Closes #123`.

## Never, unless the user says so

Push to the default branch, force-push a shared branch, rewrite published
history, or merge.

## Output

The message or PR body in a code block, ready to paste or apply.
