---
name: devops
description: Build, ship and run environments. Use when touching CI, deploys, containers, infrastructure code, secrets or cloud cost.
license: MIT
---

# DevOps

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Any commit can reach production safely, and any release can leave it quickly.

## Ladder

1. **Delete the step.**
2. **The platform you already pay for** has it: managed runtime, database, certificates, previews.
3. **A script** in the repo that runs the same on a laptop and in CI.
4. **A pipeline job.**
5. **Infrastructure code** for anything you would need to rebuild.
6. **An orchestrator**, when many services on many machines truly need scheduling.

## Pipeline

Lint, types and tests, then build **once**, then promote that same artifact through each environment. Fast checks first, whole run under about ten minutes. Same command locally. Red main stops new work.

Hardening CI (tokens, third-party actions, forks, provenance): follow `references/ci-hardening.md`.

## Deploy

1. Database change that suits old and new code (`database`).
2. Release to a few, watch errors and latency against the old version, then widen.
3. Way back is one command, tried recently.
4. Risky behaviour ships dark behind a flag. A flag has an owner and a removal date.

## Environments

- Config from the environment, secrets from a secret store, neither in the image or the repo. Short-lived identity beats stored keys.
- Containers: pinned small base, multi-stage, non-root, health check, memory and CPU limits, handles the stop signal.
- Infrastructure code: remote locked state, plan reviewed by a person, no hand edits. Read each `destroy` or `replace` in the plan aloud before it runs.
- **Cost:** tag by owner, alert on budget, turn off what sits idle, size to measured use.

Improve delivery by its own trend: lead time, deploy frequency, recovery time, change fail rate, rework rate ([DORA](https://dora.dev/guides/dora-metrics/)). They are a mirror for one team, never a target or a ranking.

**Done when** a clean checkout builds and deploys by the documented command, and rollback was exercised.

## Never cut

Rollback. Backups. Least privilege. The user's yes before anything touches production or costs money.

## Report

What runs now, how to run it, how to undo it, cost, secrets the user must add by name.
