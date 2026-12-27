---
name: product-context
description: >-
  Create or update `.agents/product.md`, the one shared file that records who
  the product is for, what problem it solves, positioning, proof, voice and
  goals, so other skills stop asking the same questions. Use when starting
  marketing, copy, launch or product work in a repo that has no product
  context file, or when the user wants to define or update positioning, ICP,
  audience, voice or pricing.
license: MIT
---

# Product context

Write it once, read it everywhere. Never invent a fact to fill a field.

## Steps

1. **Look before asking.** Read, in order: `.agents/product.md`,
   `.agents/product-marketing.md` (same purpose, other tools use it),
   `README.md`, the landing page source, `package.json`, docs, and pricing
   code. Fill every field you can from what you read.
2. **Ask for the gaps**, at most 5 questions per round, most important first,
   each with your best guess for the user to confirm or fix.
3. **Write** `.agents/product.md` using `references/template.md`. Keep it under
   ~150 lines. Mark anything unknown as `TODO:` with the question.
4. **Date it** at the top. When updating, change only what changed and keep
   the user's own wording.

## Rules

- Proof is only what exists: real metrics, real customers, real quotes with
  permission. No placeholders that look real.
- Use the customer's words for the problem where you have them (reviews,
  support messages, interviews).
- One primary audience. Others go under "Secondary".
- Write in the language the product speaks to its users.

## Output

The file path, the fields you filled from sources (with the source), and the
open TODO questions.
