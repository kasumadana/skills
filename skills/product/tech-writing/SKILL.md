---
name: tech-writing
description: Docs people can follow. Use when writing or fixing READMEs, guides, API reference, release notes, help pages or runbooks.
license: MIT
---

# Technical writing

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

The reader is stuck, in a hurry, and skims. Get them unstuck.

## Ladder

1. **Fix the product** so nothing needs explaining: a better name, default or error message.
2. **Fix the page** they already land on.
3. **Delete** what is wrong or doubled.
4. **Generate** reference from the code.
5. **A new page.**

## One page, one job

| Reader wants | Write | Shape |
|---|---|---|
| to learn | tutorial | one safe path that always works |
| to get something done | how-to | numbered steps to one goal |
| to look something up | reference | complete, dry, same order every time |
| to understand | explanation | why, trade-offs, no steps |

Mixing two makes both worse ([Diátaxis](https://diataxis.fr/)).

## Write

1. Name the reader, what they know, and what they can do after reading.
2. Title in the words they would search. First lines: what this is, who it is for, what it gets them.
3. Steps start with a verb, one action each, with what they should see.
4. Examples are complete and copyable, with realistic values and no secrets. **Run each one.**
5. Say the warning before the step it protects.
6. One term per thing. Short sentences. Present tense. "You".
7. Errors and limits get their own place, findable by the exact message.

**README:** one line on what it is, why it beats the alternative, install, smallest working example, where to go next.

**Release notes:** what a user can now do or must now change. Breaking first, with the exact step to take.

**Test it:** give the page to someone (or a fresh agent) who has never seen the project. Watch where they stop. Fix that.

**Done when** every command ran as written on a clean setup, and the cold reader reached the goal.

## Never cut

Prerequisites. Version it applies to. How to undo.

## Report

Pages changed, what was run to check them, claims you could not confirm.
