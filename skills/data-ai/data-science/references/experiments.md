# Experiments

## Before

Write down and freeze: hypothesis with a mechanism, one primary metric, a few guardrails (errors, latency, refunds, unsubscribes), who is included, the unit you randomize, the smallest effect worth having, sample size at 80% power or more, the run time in whole weeks, and the rule for each outcome.

Not enough traffic for that effect? Test something bigger, use a more sensitive metric, or decide another way. An underpowered test is a coin toss with a report.

## During

- **Check the split first.** A 50/50 test that lands 50.6/49.4 on a large sample is broken (chi-square, p < 0.001). Find the bug; the result is void.
- Look daily for harm. Decide early only with a method built for it (sequential or always-valid). Peeking at a plain p-value and stopping when it dips multiplies false wins.

## After

- Report effect and interval for primary and guardrails, on everyone assigned.
- Many metrics or segments: correct for it, or label them as ideas for the next test.
- Use pre-experiment data to cut noise (CUPED) when it exists.
- Unit of analysis equals unit of randomization, or errors are adjusted for clusters.
- Too good to be true? It usually is. Check logging, then repeat.
- Flat result inside a tight interval is knowledge. Flat inside a wide one is "we don't know".
- Novelty fades: look at new users alone, or keep a small holdout.

People influence each other (marketplaces, social, shared stock)? Randomize by city, time slot or cluster.
