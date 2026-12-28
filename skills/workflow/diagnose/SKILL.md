---
name: diagnose
description: Find a root cause. Use when something is broken, throws, is flaky or got slow, before proposing a fix.
license: MIT
---

# Diagnose

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

**Red first.** No theory until one command shows the bug on demand.

## 1. Ladder to red

Take the first rung that reproduces the user's exact symptom:

1. A failing test at the seam that reaches the bug.
2. A script or request against a running instance.
3. A browser script that asserts on the page, console or network.
4. A captured real input, replayed.
5. The old version against the new one on the same input, or `git bisect run`.
6. A loop of hundreds of runs, for a bug that comes and goes. Raise the failure rate until it is workable.

Then tighten it: seconds to run, same verdict each time, asserting the symptom itself. Slowness counts as a symptom: record the baseline number.

No way to red? Stop. Say what you tried and ask for the log, input, version or access that would get you there.

## 2. Shrink

Cut inputs, config and steps one at a time, re-running after each. Done when removing any remaining piece turns it green.

## 3. Explain

Write three to five causes, likeliest first, each with a prediction: "If X, then changing Y turns it green." Read the full error and the recent changes before ranking. Show the list, keep going.

Test one at a time, one change per run. A probe exists to separate two causes. Tag temporary logs with a unique prefix so cleanup is one grep. Three causes ruled out in a row means the reproduction or the model of the system is wrong: go back to step 1.

## 4. Fix

1. Turn the shrunk case into a regression test and see it red.
2. Fix the shared cause, after reading every caller.
3. See the test green, then the original unshrunk case green.
4. Remove probes. Run the neighbouring tests.

If no seam can hold a regression test, that is a finding about the design. Report it.

## Never cut

The reproduction. Secrets in logs and captures become `<REDACTED>`. An empty catch, a blind retry or a skipped test hides the symptom and leaves the cause.

## Report

Cause in one sentence. Proof: command, red, green. The fix and its test. What stays `NOT VERIFIED`.
