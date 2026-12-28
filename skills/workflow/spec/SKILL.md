---
name: spec
description: Turn an agreed idea into a spec, plan and tickets. Use when work spans several steps or people, before building it.
license: MIT
---

# Spec

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

A stranger with no access to this conversation can build it and tell when it is done.

## Ladder

1. **One-session change?** Write three lines (goal, acceptance check, out of scope) and start.
2. **Existing ticket or doc?** Sharpen it in place.
3. **New spec**, one page.
4. **Spec plus tickets**, when the work outlives one session or one person.

Decisions still open? Load `grill` first.

## Spec

- **Problem** and who has it, in their words.
- **Outcome**: what is true for them afterwards, with a number if one exists.
- **Acceptance criteria**: `Given / when / then`, each checkable by someone who did not write it. Include the empty, wrong, slow and forbidden cases.
- **Decided**: choices with their reason, exact names, values and limits.
- **Out of scope**: what a reader would otherwise assume is in.
- **Unknowns**: what the spec is silent on, and who settles it.

## Tickets

Cut **tracer bullets**: each ticket is a thin slice through every layer it needs, and leaves something a user or test can see working. First the slice that proves the riskiest part.

Each ticket names its goal, files or areas, the interface it consumes and the one it produces (exact names and types), its test, and what blocks it. A step for setup, config or docs belongs to the ticket that needs it.

Size: one agent session or one working day, whichever is smaller.

**Done when** every acceptance criterion belongs to exactly one ticket, and every ticket can be checked on its own.

## Never cut

Failure cases, data migration, permissions, rollback.

## Report

Link or path to the spec, the tickets in build order with blockers, and the unknowns.
