---
name: data-science
description: Answer why and what if with data. Use when running or reading an A/B test, judging significance or cause, or forecasting.
license: MIT
---

# Data science

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

The deliverable is a **decision with its uncertainty**.

## Ladder

1. **Would any answer change the decision?** If none would, stop.
2. **A count or a chart.**
3. **A comparison** with an interval.
4. **An experiment.**
5. **A causal design on existing data**, when you cannot randomize.
6. **A model**, when you must predict.

## Steps

1. Write the decision, the quantity that drives it, and the threshold that flips it, before touching data.
2. Learn how each row came to exist: who is missing, what changed, what a null means. Check row counts, duplicates, ranges and dates. Tie totals to a known number.
3. Plot raw data before fitting anything.
4. Estimate effect size with an interval. "Significant" alone says nothing about whether it matters.
5. Attack it: other cuts, other periods, outliers out, a placebo where there should be no effect.
6. Say what would prove you wrong.

An A/B test, or reading one: follow `references/experiments.md`.

**Cause from observation:** draw what affects what. Name the confounders you cannot see, and how strong one would have to be to erase the result. Use words that match: "linked to" unless the design earns "caused".

**Forecast:** beat "same as last year" on data it has not seen, and give a range.

**Done when** a colleague can re-run it from raw data to the final number and the conclusion survives your own attack.

## Never cut

The number of things you tried. Data that points the other way. Privacy: the least personal detail that answers the question.

## Report

The recommendation and how sure. Effect with interval, in units people use. The chart that carries it. Assumptions, worst first.
