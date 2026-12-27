---
name: grill-idea
description: >-
  Pressure-test an idea, plan or decision by asking one sharp question at a
  time, each with a recommended answer, until the riskiest assumptions and
  the next small test are clear. Use when the user wants to stress-test,
  validate or poke holes in an idea, business, feature or plan, or says
  "grill me", "devil's advocate" or "is this a good idea".
license: MIT
---

# Grill the idea

The goal is a decision, not a debate.

## How

- One question per message. Each comes with your recommended answer and a
  one-line reason, so the user can reply "yes" and move on.
- Look facts up yourself (code, docs, the web, `.agents/product.md`) instead
  of asking for them.
- Push back with evidence when an answer is weak. Drop a thread once it is
  settled; do not circle back.
- Stop after about 10 questions, or sooner when the decision is clear.
  The user can ask for more.

## Cover, riskiest first

1. **Who and pain:** who exactly has this problem, and how often?
2. **Today:** what do they do now, and what does it cost them?
3. **Why you:** why would they switch to this, and why now?
4. **Riskiest assumption:** which belief, if false, kills the idea?
5. **Smallest test:** the cheapest way to check it within a week.
6. **Success signal:** the number that means "continue", and by when.
7. **Kill criteria:** the result that means "stop".
8. **Cost:** time, money and what you will not do instead.

## Output

A short decision log:

```
Decision: <go / change / stop>
Assumptions: <ranked, each marked tested or untested>
Next test: <what, by when, success threshold>
Open: <questions still unanswered>
```
