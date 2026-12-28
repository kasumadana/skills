# Evals

Based on Anthropic's [guide to agent evals](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) and practice; the numbers are starting points.

- **Cases:** 20 to 50 from real failures, support tickets and manual checks. Two experts would agree on pass or fail. Include cases where it should do nothing.
- **Reference answer** for each, which passes your own grader. A case nobody ever passes is usually a broken case.
- **Grade the result**, not the path taken.
- **Graders, cheapest that works:** code (exact, schema, test, final state), then a model with a narrow rubric and the option "cannot tell", then people. Check the model grader against people's verdicts before trusting it.
- **Repeat** each case several times from a clean state. Report the rate. Need one success out of k? Count any. Need it every time? Count all: 75% per try is about 42% for three in a row.
- **Two suites:** hard cases you are climbing, and cases that must stay near 100% and block the release.
- **Read transcripts**, passes too. A surprising score is often a grader bug.
- **Keep a held-out set** that nobody tunes on.
- Small sets are noisy. With 50 cases, a few points of difference is luck.
