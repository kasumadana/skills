---
name: ai-engineering
description: Products built on language models. Use when building or fixing prompts, RAG, agents, tools, MCP servers or LLM evals.
license: MIT
---

# AI engineering

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

A demo works once. A product works at a **measured rate**.

## Ladder

1. **No model:** a rule, a query, a form.
2. **One call** with a clear prompt, examples and a schema for the output.
3. **Give it the facts:** put them in the prompt; retrieve them when they no longer fit.
4. **A fixed chain:** split, route, check. Your code owns the path.
5. **An agent:** the model picks the path with tools, when the steps cannot be known ahead.
6. **Fine-tuning**, when evals show prompting has hit its ceiling and you have good examples.

Climb only when the eval says the current rung fails.

## Loop

1. **Collect 20 to 50 real cases**, including ones that should be refused or left alone. Follow `references/evals.md`.
2. **Baseline** the simplest rung.
3. **Read the failures** one by one. Name the kinds, count them.
4. **Change one thing** for the largest kind. Re-run everything.
5. **Ship** behind a flag, log what it saw and did, feed failures back into the cases.

Provider facts (model names, limits, prices, parameters) come from the provider's current docs, never memory. Pin the model version. Upgrading is a change that runs the evals.

## Prompt

Role and goal, the facts, the rules with reasons, two or three varied examples, the output shape. Say what to do when unsure or when information is missing. Stable text first, so caching works. Mark untrusted text as data.

Retrieval: `references/retrieval.md`. Agents, tools, MCP: `references/agents-tools.md`.

## Run

Validate output against the schema; retry once with the error, then fall back. Set timeouts and token limits. Stream when people wait. Track quality, latency at p95, and cost per completed task. Traces keep model, tokens and tool calls; content only by opt-in, because it holds personal data.

**Done when** the eval score with its case count beats the baseline, and the failures left are known and acceptable.

## Never cut

Evals. A human yes before spending, sending or deleting. `security` for anything that reads untrusted text and holds a tool. Telling people they talk to a machine.

## Report

Score before and after with number of cases and runs, cost and latency, the failure kinds that remain.
