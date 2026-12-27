---
name: tdd
description: >-
  Test-driven development in thin vertical slices: one failing behaviour test,
  the least code to pass, then refactor. Use when building a feature or fixing
  a bug test-first, when the user says "TDD" or "red-green-refactor", or when
  changing logic that has no tests yet.
license: MIT
---

# TDD

One behaviour per cycle. Tests describe what the code does, not how.

## Before the first test

- Find the public interface (the seam) you will test through: a function,
  route, component or command. For non-trivial work, name the seams to the
  user in one line each and get a yes.
- Read existing tests and copy their style, helpers and location.
- Untested legacy code? Write a characterisation test of today's behaviour
  first, then change it.

## Cycle

1. **Red.** Write one test for the next behaviour. Run it. It must fail for
   the expected reason (assertion, not a typo or import error).
2. **Green.** Write the least code that passes. Hard-coding is fine if the
   next test will force the real logic.
3. **Refactor.** Remove duplication and rename while green. Run the suite.
4. Repeat with the next behaviour. Do not write all tests up front.

## Good tests

- Named as a behaviour: `rejects expired coupon`, not `test validate 2`.
- Go through the public interface; survive internal refactors.
- Mock only at system boundaries: network, clock, randomness, paid APIs,
  file system. Never mock your own modules to make a test pass.
- A mock must behave like the real thing; check it against real responses.
- One reason to fail per test. Arrange, act, assert.

## Skip

No tests for trivial getters, framework glue or code you are deleting.

## Output

Per slice: the test name, red result, green result. At the end: suite
command and result, and behaviours deliberately left untested.
