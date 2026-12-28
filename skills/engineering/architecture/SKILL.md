---
name: architecture
description: System and module design. Use when choosing structure, boundaries, build-or-buy or scale, or untangling a codebase.
license: MIT
---

# Architecture

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Good structure makes the next change cheap. Judge every option by that.

## Ladder

1. **Leave it.** Ugly but stable code that nobody changes costs nothing.
2. **Deepen a module:** hide more behind a smaller interface.
3. **Split inside one deployable:** modules with enforced boundaries.
4. **Buy or use a managed service** for what is not your product.
5. **A new service, queue or datastore**, when a measured limit, a separate team or an isolation need forces it. Each one adds a network that fails, a deploy and an on-call page.

## Designing

1. **Forces first, with numbers:** requests per second, data size and growth, latency target, how much downtime and data loss is acceptable, team size, budget, law. Unknown numbers get an estimate marked as one.
2. **Draw the data:** who owns each piece, who reads it, what must be consistent now and what may lag.
3. **Two or three options** that differ in shape, one of them boring. For each: what gets easier, what gets harder, cost, how it fails, how you leave.
4. **Pick**, then write down the number that would change the pick.
5. **Prove the riskiest bet** with `prototype` before building around it. Record the choice with `domain-model` if it is hard to undo.

**Done when** each force maps to a part of the design, and each arrow has an answer to "what if this is slow, down or duplicated?"

## Modules

- **Deep module:** small interface, a lot behind it. The interface is everything a caller must know, including order, errors and limits.
- **Deletion test:** remove it in your head. If the complexity vanishes it was a pass-through; if it spreads to every caller it earns its place.
- **A seam needs two real things** that vary across it. One is a guess.
- Pass dependencies in, return results out. Tests then use the same door as callers.

## Untangling

Rank candidates by how often files change together (`git log`), times how hard they are to follow. Fix the top one behind its current interface, with tests pinning behaviour, in steps that each ship.

## Never cut

The exit: how to migrate off a choice. Backups with a tested restore. Data ownership.

## Report

The pick and its reason, a small diagram, what you gave up, the number that reopens it.
