---
name: ml-engineering
description: Trained models in production. Use when building, serving, monitoring or debugging predictive models and their features.
license: MIT
---

# ML engineering

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Most of the value is in the data, the metric and the pipe. The model comes last.

## Ladder

1. **A rule or a sorted list.** Ship it, collect data, keep it as the baseline.
2. **A pre-trained model** or an API.
3. **Linear or gradient-boosted trees** on a few honest features.
4. **A deep network**, when images, audio, text or scale beat the rungs above on held-out data.

Move up only for a gain a user or the business would notice.

## Before training

1. What decision changes with the prediction, and what does each kind of mistake cost? That picks the metric and threshold.
2. When is the prediction made, and what is known at that moment? A feature that arrives later is **leakage**.
3. Split the way the future arrives: by time, and by user or group. Keep one test set closed until the end.
4. Look at a hundred rows and their labels yourself.

## Train

Version code, data snapshot, config and seed together. Compare to the baseline with an interval, not one number. Check slices: region, device, new users, protected groups. A result that looks too good is leakage until shown otherwise.

## Serve

- One implementation of each feature for training and serving. Log features at serving time and train on those logs. **Skew** between the two is the classic silent failure ([Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml)).
- Batch if the answer can be ready ahead. Online needs a latency budget and a fallback when the model is late or down.
- Release: shadow, then a small share, then an experiment on the real outcome.
- Watch input ranges and missing values, prediction distribution, and true quality once labels arrive. Alert on the ones someone will act on. Retrain on a trigger, gated by the same evaluation.

**Done when** it beats the baseline on the closed test set, and training and serving give the same features for the same rows.

## Never cut

The baseline. The closed test set. Rollback to the previous model. A route for people harmed by a wrong decision.

## Report

Metric against baseline with interval, worst slice, cost and latency, known limits, owner, what triggers a retrain.
