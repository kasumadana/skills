---
name: data-analysis
description: Numbers people can act on. Use when pulling metrics, writing analytics SQL, making charts or dashboards, or a number moved.
license: MIT
---

# Data analysis

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

A number without a definition is a rumour.

## Ladder

1. **The dashboard or metric that exists.** Use its definition.
2. **One number** with its comparison.
3. **One chart.**
4. **A short written answer.**
5. **A dashboard**, for a decision made again and again by someone you can name.

## Steps

1. Ask what decision waits on this, and what they expect to see.
2. **Define it:** who counts, which event, which window, time zone, what is excluded. Rates divide a closed group by itself, not this month's wins by last month's visits.
3. Write the query in named steps. Check row counts after each join; a join that multiplies rows is the usual error.
4. **Tie out** to a number someone trusts. Off by more than a rounding? Explain it before going on.
5. Compare with something: last period, target, another group.
6. Read ten raw rows.

**A number moved?** In order: tracking or data broke, the mix changed, calendar, a release or campaign, real behaviour. Split by one dimension at a time until the change sits in one place.

## Chart

The title is the finding. Line for time, bar for compare, scatter for relation, table for lookup. Bars start at zero. Direct labels, few colours, never colour alone. Show the sample size and the date.

**Dashboard:** one question per view, the main number first with its trend and target, definitions one click away, an owner.

**Done when** the number ties out and a colleague could repeat it from what you wrote.

## Never cut

Sample size. The definition. A caveat that would change the decision.

## Report

The finding in one sentence with its number, what to do, then the chart, the definition and the query.
