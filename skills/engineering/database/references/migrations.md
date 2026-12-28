# Changing a live table

Old and new code run side by side during every deploy, so each step must work with both.

## Expand, migrate, contract

1. **Expand:** add the new column, table or index. Nothing reads it yet.
2. **Write both** from the app.
3. **Backfill** in small batches by key, with a pause, resumable, watching replication lag.
4. **Check** that old and new agree. Count and compare.
5. **Read new.** Leave it a full business cycle.
6. **Contract:** stop writing the old, then drop it in a later release.

A rename is this whole list. A pure addition is step 1.

## Locks (Postgres; look up the equivalent elsewhere)

- Set `lock_timeout` to a few seconds and retry. A migration waiting for a lock blocks everyone behind it.
- `CREATE INDEX CONCURRENTLY`, outside a transaction. If it fails it leaves an invalid index to drop.
- Foreign keys and checks: add `NOT VALID`, then `VALIDATE CONSTRAINT` in a second step.
- `NOT NULL` on a big table: prove it with a validated constraint first, so the final step need not scan.
- A type change or a volatile default may rewrite the whole table. Check the docs for your version, then time it on a copy.
- Rebuilding a bloated table: Postgres 19 has `REPACK (CONCURRENTLY)` ([release notes](https://www.postgresql.org/docs/current/release-19.html)). Older versions need an extension or a window.

## Before you run it

Timed on production-sized data. Way back written: "roll the code back, the schema still fits". A step that loses data has a fresh backup and the user's explicit yes.
