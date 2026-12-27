---
name: spec-to-tickets
description: >-
  Turn an idea, conversation or rough plan into a short spec with testable
  acceptance criteria, then into thin vertical tickets with blocking order.
  Use when the user wants a spec, PRD, plan, backlog, tickets or issues, or
  says "break this down".
license: MIT
---

# Spec to tickets

A spec is done when someone else could build it and know when they are done.

## 1. Gather

- Read `.agents/product.md` if it exists, and the code the work touches.
- Look facts up instead of asking. Ask only what changes the plan, one
  question at a time, each with your recommended answer.

## 2. Write the spec

Keep it to one page:

- **Problem:** who hurts, how, and how we know.
- **Goal:** the outcome, with one measurable signal.
- **Non-goals:** what this deliberately does not do.
- **Behaviour:** user stories as "As a <user>, I can <action> so that
  <outcome>", each with acceptance criteria written as checkable statements.
- **Constraints:** tech, data, legal, deadlines.
- **Open questions:** each with an owner.

## 3. Cut tickets

- First ticket: the thinnest end-to-end slice that a user could touch,
  even if ugly. It proves the path.
- Each ticket is vertical (UI to data as needed), demoable, and small enough
  for one focused session.
- Each ticket has: title, why, acceptance criteria, `blocked by`, size
  (S, M, L). Split anything L.
- Order by dependency, then by risk: the riskiest unknown goes early.

## Where it goes

Use the repo's issue tracker if the user set one up (GitHub Issues via `gh`,
for example). Otherwise write `docs/specs/<slug>.md` with the spec and a
ticket list. Never create issues on a tracker the user did not name.

## Output

The spec, then the ticket list as a numbered list with blocking edges, then
open questions.
