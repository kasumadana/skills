---
name: grill
description: Question a plan until it holds. Use when an idea, request or decision is vague or risky, or the user says grill me.
license: MIT
---

# Grill

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

The output is a **decision**. Nothing gets built until the user confirms it.

## Ladder

1. **Skip** the grilling when the request is clear and cheap to undo. Say your assumption and start.
2. **Look it up.** Facts live in the code, docs, data and web. Finding them is your job.
3. **Recommend.** Every question carries your answer and one reason, worded so "yes" accepts it.
4. **Ask** only what is a decision and only the user can make.

## Rounds

Treat the plan as a tree: some decisions depend on others. Each round, ask every question whose prerequisites are settled, numbered, riskiest first. Hold back a question that hangs on one still open. After the answers, redraw the tree and go again.

```
1. <question>
   My pick: <answer>, because <reason>.
```

Push back when an answer conflicts with the evidence, and show the evidence. Settled stays settled.

For a new product or feature, cover: who has the problem and how often, what they do today, why they would switch, the belief that kills the idea if false, the cheapest test of that belief, the number that means go, the result that means stop, and what gets given up.

If the person who can answer is someone else, turn the open questions into a short message they can answer without you.

**Done when** no open decision could change what gets built, and the user has confirmed the summary.

## Never cut

The riskiest assumption, even when it is awkward. The stop condition.

## Report

```
Decision: <go / change / stop>
Assumptions: <riskiest first, tested or untested>
Next test: <what, by when, the number that means go>
Open: <question, who decides>
```
