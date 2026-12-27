---
name: diagnose
description: >-
  Disciplined loop for hard bugs, flaky tests and performance regressions:
  reproduce, shrink, hypothesise, prove, fix the root cause, guard it with a
  test. Use when something is broken, throws, fails intermittently, got slower,
  or the user says "debug", "diagnose" or "why does this happen".
license: MIT
---

# Diagnose

No fix without a reproduction. No claim without evidence.

## Loop

1. **Build a red signal.** Get a command, test or script that shows the bug
   on demand. For performance, record a baseline number first.
   Cannot reproduce? Say so, list what you tried, and ask for logs, inputs,
   versions or steps. Do not patch blind.
2. **Shrink it.** Remove inputs, code paths and config until the smallest case
   still fails. Note what made it pass.
3. **List 2-4 hypotheses**, ranked by likelihood x cost to test. Write each as
   "if X, then changing Y makes the signal go green".
4. **Test one hypothesis at a time.** Add the cheapest instrument (a log line,
   an assert, a breakpoint, a timer). Record ruled-out causes in one line each.
5. **Fix the root cause** in the shared code, not at each symptom. Grep every
   caller of what you change.
6. **Guard it.** Turn the red signal into a regression test that fails before
   the fix and passes after. Run the nearby suite.
7. **Clean up.** Remove temporary logs and asserts. Leave one comment only if
   the cause is non-obvious.

## Rules

- Change one thing per run, or you learn nothing.
- Read the actual error and stack trace before forming a theory.
- Check recent changes first: `git log -p`, `git bisect` for regressions.
- Flaky? Run it 20+ times and look for shared state, time, order or network.
- Timebox each hypothesis. Stuck after three? Re-check the reproduction.
- Never silence the symptom (empty catch, retry loop, skipped test).

## Output

Lead with the cause in one sentence. Then: evidence (the command and its
result before and after), the fix, the regression test, and anything still
NOT VERIFIED.
