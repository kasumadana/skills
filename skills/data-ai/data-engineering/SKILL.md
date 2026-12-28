---
name: data-engineering
description: Move and shape data reliably. Use when building or fixing pipelines, ETL, warehouse models, streaming or data quality.
license: MIT
---

# Data engineering

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Someone will decide something from this table. Late, doubled or wrong data does more harm than none.

## Ladder

1. **Query the source** or a replica.
2. **A view.**
3. **A scheduled query** in the warehouse.
4. **A managed connector** for a common source.
5. **A batch pipeline.**
6. **Streaming**, when a decision truly happens within seconds.

## Build

1. **Contract with the producer:** columns, types, meaning, keys, freshness, who to call. Check it where data enters, and stop bad data there.
2. **Keep raw data** as it arrived, append-only, with load time and source. Everything after can be rebuilt.
3. **Idempotent:** a re-run of any day gives the same rows. Replace a partition or merge on a key.
4. **Incremental** by a trustworthy change marker, with a look-back window for late rows. Know how deletes arrive.
5. **State the grain** of every table in a sentence: "one row per order line per day". Test that it is unique.
6. **Layers:** raw, cleaned, then business tables. Each metric is defined once.
7. **Event time and load time** are different columns, both UTC.

## Watch

Fresh, complete (row count against source), unique, valid, linked. Alert the owner with the failed rows. Block downstream when the error would mislead; warn when it would not.

**Backfill:** one slice first, compare with the old numbers, then the rest in batches. Tell the people whose charts will move.

**Cost:** partition and cluster by how people filter; read only needed columns; drop tables nobody has queried in months after asking.

**Done when** you ran it twice with the same result, fed it a late and a malformed row, and matched a total with the source.

## Never cut

Raw copy. Uniqueness test. Personal data minimized, masked and deletable on request through every layer.

## Report

What lands where, how fresh, how to re-run a day, checks and their results, cost.
