---
name: domain-model
description: Shared vocabulary and decision records. Use when terms are fuzzy or clash, or a hard-to-reverse choice needs writing down.
license: MIT
---

# Domain model

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

One word per idea, the same word in talk, docs and code.

## Ladder

1. **Use** the project's existing glossary and names.
2. **Sharpen** one term in place.
3. **Start** `GLOSSARY.md` when the first term gets settled.
4. **Record a decision** only when it is hard to reverse, surprising to a later reader, and picked over a real alternative. All three.

## Glossary

Work term by term, in conversation:

- **Clash:** "The glossary says cancellation means X, you seem to mean Y. Which?"
- **Overload:** "Account: the customer or the login?" Propose one word for each.
- **Edge case:** invent a concrete scenario that forces the boundary. "Two of five items refunded: is the order cancelled?"
- **Code check:** read what the code does. When it disagrees with the user, show both.

Write each settled term right away: the word, one sentence on what it is, what it is confused with, words to avoid. Meaning only; implementation stays out.

Then rename in code, one term per change.

## Decision record

`docs/adr/NNNN-short-title.md`, half a page: context, decision, alternatives with why they lost, consequences, and the sign that would reopen it. A changed decision gets a new record that replaces the old one.

**Done when** every term used in the current task has one meaning, and no two words share one.

## Report

Terms settled, terms still contested, records written.
