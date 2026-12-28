---
name: backend
description: Server code and APIs. Use when building or changing endpoints, services, jobs, webhooks, queues or integrations.
license: MIT
---

# Backend

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Everything arrives twice, late, malformed or from someone who should not be calling. Build for that.

## Ladder

1. **Configuration** of what already runs.
2. **The framework's own way:** routing, validation, auth, jobs.
3. **The database** enforces it: a constraint, a transaction, a unique index.
4. **A function** in the existing service.
5. **A job or queue**, when the caller should not wait.
6. **A new service** is an `architecture` question.

## An endpoint, in order

1. **Contract first:** inputs, outputs, errors, who may call it. New HTTP API or changed contract: read `references/api.md`.
2. **Parse the input** into a typed value at the door. Reject early, bound every size and count.
3. **Authenticate**, then **authorize this caller for this record**. Deny by default, on the server, on every path including jobs and exports.
4. **Do the work** in one transaction that protects the invariant.
5. **Side effects after commit:** mail, events, payments. Store the intent with the data (outbox) when losing it matters.
6. **Answer** with only the fields the caller needs.

## Calls that leave the process

Timeout on each one. Retry only what is safe to repeat, with backoff, jitter and a limit. Give repeatable writes an idempotency key. Decide what the user gets when the other side is down.

Webhooks: verify the signature on the raw body, store the event id, answer fast, process later, expect duplicates and wrong order.

Jobs: safe to run twice, resumable, bounded, and loud when they give up.

**Done when** a test covers success, bad input, no login, wrong owner, and the dependency being down.

## Never cut

The record-level permission check. Timeouts. Structured logs with a request id and no secrets or personal data.

## Report

The contract, the failure behaviour, tests run, and any migration or config needed before deploy.
