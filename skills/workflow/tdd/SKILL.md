---
name: tdd
description: Red, green, refactor. Use when adding or changing logic that a test can pin, or when asked for test-first.
license: MIT
---

# TDD

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

**Red, green, refactor**, one behaviour at a time.

## Ladder

1. **No test:** wiring, config, copy, generated code, code about to be deleted.
2. **Extend a test** that already covers this behaviour.
3. **New test at the highest seam** that still runs in seconds.
4. **Lower seam** only when the higher one cannot reach the case.

A **seam** is where the test touches the code: a function, route, command or component. Test through the same interface callers use. Copy the style and helpers of the nearest existing test.

## Cycle

1. **Red.** One test for the next behaviour, named as a sentence: `rejects an expired coupon`. Run it. It must fail on the assertion; a typo or import error is not red.
2. **Green.** The least code that passes. Run it.
3. **Refactor.** Remove duplication and fix names while green. Run the suite.
4. Repeat. The next test comes from what the last one taught you.

Untested old code: first pin what it does today, warts included, then change it.

**Done when** every new behaviour was seen red once, and the suite is green.

## Good tests

- Expected values are worked out by hand or from the spec, never copied from the output.
- Fake only what you do not own: network, clock, randomness, paid services. A fake answers like a recorded real response.
- One reason to fail. Rename-proof: internals can change and the test still passes.

## Never cut

The run that shows red. Error and boundary cases of money, access and parsing.

## Report

Per behaviour: test name, red, green. Then the suite command with its result, and behaviours left untested on purpose.
