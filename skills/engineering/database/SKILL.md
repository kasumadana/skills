---
name: database
description: Schemas, queries and migrations. Use when modelling data, changing a live table, a query is slow, or rows need access rules.
license: MIT
---

# Database

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Code can be redeployed. Lost data cannot.

## Ladder

1. **The database already guards it:** type, `NOT NULL`, unique, foreign key, check.
2. **Rewrite the query.**
3. **Add or change an index.**
4. **Change the schema.**
5. **A copy:** materialized view, cache, summary table. Now something can be stale; name its owner and refresh.
6. **Another datastore**, after the numbers say the first five failed.

## Model

Start from the questions the app asks. One fact in one place. Constraints for every rule that must always hold. Real types for time (with zone), money (exact decimal or minor units) and enums. A surrogate key, plus the natural unique one. Decide now how rows get deleted, kept or anonymized.

## Slow query

1. Get the real query with real parameters, and its plan with real row counts (`EXPLAIN (ANALYZE, BUFFERS)` in Postgres) on production-sized data.
2. Read the plan from where the time goes: rows estimated against rows seen, scans of big tables, sorts on disk, loops run thousands of times.
3. Fix one thing: fetch fewer rows and columns, remove the query-per-row loop, make the filter usable by an index, put equality columns before range columns.
4. Compare plans. Check what the index costs on writes, and drop the ones nothing uses.

## Live change

Any change to a table that holds data: follow `references/migrations.md`.

## Access rules per row

Multi-tenant data or a database reachable by clients: follow `references/row-security.md`.

**Done when** the change ran against a copy with realistic size, was timed, and its way back was tried.

## Never cut

A backup you have restored at least once. `WHERE` checked with a `SELECT` before any manual `UPDATE` or `DELETE`. Parameterized queries.

## Report

Plan or timing before and after, locks taken, order of deploy, way back.
