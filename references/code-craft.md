# Code Craft

Use for implementation, fixes, refactors, and reviews.

## Scope first

Trace the affected path before editing:
- callers
- tests
- fixtures
- config
- exports
- persistence/API contracts
- user-visible failure modes

Fix the root cause at the narrowest correct seam.

## Minimal ladder

Take the first option that fully solves the requirement:

1. No change needed.
2. Existing project helper/component/service.
3. Native language, browser, database, or platform feature.
4. Already-installed dependency.
5. Small local implementation.
6. New abstraction/dependency only when justified by real repeated need.

Shortest is better only after correctness and readability.

## Do not add

Unless required:
- speculative abstractions
- one-implementation interfaces
- configurable options with one real value
- wrappers around direct APIs
- duplicate state
- parallel data representations
- new dependencies for trivial behavior
- comments that restate syntax
- unrelated cleanup

## Never minimize away

- trust-boundary validation
- authorization/authentication
- data-loss protection
- required error handling
- accessibility
- requested behavior
- concurrency/integrity safeguards
- tests for meaningful new logic

## Tests

Add or update the smallest useful test when new logic contains meaningful
branching, parsing, money, permissions, security, data transformation,
or a regression-prone bug fix.

Prefer behavior tests over implementation-detail tests.

## Comments

Keep comments only for non-obvious intent, constraints, compatibility,
or deliberate shortcuts.

Delete narration such as:
- `Initialize count`
- `Step 1`
- `Helper function`
- `Core logic`
- block-end comments

Document deliberate shortcuts as:

`shortcut: <limit>; upgrade when <condition>`
