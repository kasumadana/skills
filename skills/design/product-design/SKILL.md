---
name: product-design
description: How an interface looks and works. Use when designing, redesigning, critiquing or polishing screens, flows, forms or UI text.
license: MIT
---

# Product design

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

People come to do something. Make that obvious, easy and unmistakably yours.

Code quality of the result belongs to `frontend` or `mobile`. Reads `.agents/product.md` when present.

## Ladder

1. **Remove it.** A step, a field, a choice, a screen.
2. **Default it.** Choose well for them.
3. **The pattern they know**, with the project's own components.
4. **Rearrange:** order, size, space, grouping.
5. **A new component**, when the task has no known pattern.

## Pick the mode

- **Work** (apps, dashboards, forms): speed, density, familiar controls. Character lives in type, colour and one signature detail.
- **Win** (landing, pricing, campaign): one idea, one action, a point of view, real images of the real thing.
- **Read** (docs, articles): structure and calm, 65 to 75 characters a line.
- **Show** (portfolio, showcase): the work leads and the frame steps back.

## Design

1. **One sentence:** "For <who, where, in what mood>, make <task> <quality>, using <existing identity or a reason for a new one>."
2. **Flow before screens.** Every step from entry to done, including wrong turns. Cut steps.
3. **Order on the page** is order of importance. Squint: is the first thing you see the main thing? One main action per view.
4. **Direction:** the brief and the existing brand win. When free, write three directions that differ in kind, reject the one any product could wear, commit to one.
5. **Set a small system:** type scale, spacing scale, colours by role, corner and shadow rules. Reuse everywhere.
6. **Words** with the layout: buttons say what happens, errors say what went wrong and how to fix it, empty screens say what goes here and start it.
7. **Motion** only to show what changed, where it went, or that a press landed. Short, interruptible, and calm for people who ask for less.
8. **All states**, with real and ugly content. Follow `references/states.md`.
9. **Look at it rendered**, at three widths, and check it against `references/slop.md`.

Refining keeps the identity and touches only what was named. Redesign keeps the facts and functions, and replaces the look on purpose.

Asked for an opinion on an existing screen? Follow `references/critique.md`.

**Done when** someone new completes the main task without help, by touch and by keyboard.

## Never cut

Contrast 4.5:1 for text, 3:1 for large text and controls. Visible focus. Labels. Undo or confirm for what cannot be undone. Colour is never the only signal.

## Report

The design intent, what changed and why it helps the task, renders looked at, open questions.
