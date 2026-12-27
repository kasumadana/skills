---
name: code-review
description: >-
  Review a diff, branch or pull request for real defects: correctness,
  security, data loss, broken contracts and missing tests, each backed by
  evidence. Use when the user asks to review code, a PR, a branch or changes
  since a commit, or before merging or releasing.
license: MIT
---

# Code review

Find what would break. Skip what a linter or formatter would catch.

## Scope

1. Pick the base: the PR's base branch, a commit the user named, or
   `git merge-base HEAD main`. Review `git diff <base>...HEAD`.
2. Read the intent: PR description, linked issue, commit messages.
3. Read each changed function in full, plus its callers and tests.

## Check, in this order

1. **Correctness:** wrong logic, off-by-one, null and empty cases, async and
   ordering bugs, error paths that swallow failures.
2. **Security:** untrusted input reaching queries, shell, HTML or file paths;
   missing auth or permission checks; secrets in code or logs.
3. **Data:** migrations that lose data, irreversible writes without guard,
   missing transactions.
4. **Contracts:** changed signatures, API responses, config keys or events
   whose callers were not updated.
5. **Tests:** new behaviour without a test; tests that cannot fail.
6. **Intent:** does the diff do what the PR says, and nothing extra?
7. **Maintainability:** only issues that will cost real time later.

Run the tests and type check when you can. A claim you did not run is
NOT VERIFIED.

## Finding format

`P0-P3 | file:line | what is wrong | evidence | fix`

- P0 security, data loss, crash. P1 broken behaviour. P2 maintainability.
  P3 optional.
- Evidence is a failing input, a code path, or a command output. No
  evidence, no finding: ask a question instead.
- No praise padding, no restating the diff.

## Output

Findings first, highest severity first. Then one line: checks run, and what
you did not review. If there are no findings, say so in one line.
