---
name: prototype
description: Throwaway build that answers one question. Use when a design, flow or technical bet should be tried before committing.
license: MIT
---

# Prototype

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

A prototype answers **one question**, then dies.

## Ladder

1. **Sketch in text:** a state table, an ASCII screen, five lines of pseudocode.
2. **One self-contained file** someone can double-click.
3. **A throwaway route or script** inside the real project, when the answer depends on real data or components.

Stop at the first rung that can answer the question.

## Steps

1. Write the question and what each answer would make you do. No difference in action means no prototype.
2. Pick the kind:
   - **Does the logic hold?** Drive the states by hand. Print the full state after every action. Try the ugly sequences.
   - **What should it look like?** Build three or more variants that differ in structure (layout, order, density), switchable on one page, with real content.
   - **Can it be done?** Hit the scariest part first: the real API, the real file, the real device.
3. Mark it `PROTOTYPE` in its name and at the top. Keep state in memory, and data fake or in a scratch store.
4. Show it and record the verdict in the ticket or commit.
5. Rebuild the winner properly and delete the prototype, or park it on its own branch.

**Done when** the question has an answer the user agreed to.

## Skip on purpose

Tests, polish, error handling, abstractions.

## Never cut

The label that says it is a prototype. Real secrets and real customer data stay out of it.

## Report

Question, answer, what to build now, where the prototype is.
