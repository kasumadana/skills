---
name: sre
description: Keep services up. Use when production is down or degraded, or for alerts, SLOs, observability, capacity and postmortems.
license: MIT
---

# SRE

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

**Users hurting right now?** Go straight to `references/incident.md`.

## Ladder

1. **Drop the alert** nobody acts on.
2. **Remove the cause** of the page.
3. **Let it fail softly:** cached data, a queue, a hidden feature.
4. **Automate** the runbook step.
5. **Add redundancy**, priced against what the downtime costs.

## Promise

Pick one to three journeys users care about. For each: **SLI**, good events over valid events, measured near the user. **SLO**, a target over 28 or 30 days, a little below what users would complain about. 100% is the wrong target. The gap is the **error budget**: spend it on shipping, and when it is gone, reliability work goes first. Agree on that rule before you need it.

## Alert

Page a person only for user pain that needs a human now. Page on how fast the budget burns. Starting point for a 99.9% SLO, both windows over the line ([SRE Workbook](https://sre.google/workbook/alerting-on-slos/)):

| Action | Long window | Short window | Burn rate |
|---|---|---|---|
| Page | 1 h | 5 min | 14.4 |
| Page | 6 h | 30 min | 6 |
| Ticket | 3 d | 6 h | 1 |

Low traffic makes ratios jump; use longer windows or synthetic checks. Every page links to a runbook: what it means, how to check, what to do first.

## See

Traces, metrics and logs share one request id. Use OpenTelemetry names so tools stay swappable. For each service: rate, errors, duration. For each resource: use, saturation, errors. Mark deploys on every chart. Keep high-cardinality values out of metric labels; keep personal data and secrets out of everything.

## Hold

Know the first thing to run out and when. Load test to that point. Practise one failure per quarter: kill an instance, lose a zone, restore the backup, and time it.

**Done when** each journey has an SLO, each page has an owner and a runbook, and a restore was timed.

## Never cut

Tested restore. A way to reach someone.

## Report

Current state against the target, the biggest risk, the next cheapest improvement.
