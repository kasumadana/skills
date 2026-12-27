---
name: launch-plan
description: >-
  Plan a launch for a product, feature, game update or open-source project:
  goal, audience, channels ranked by fit, assets, a dated timeline and a
  launch-day runbook. Use when the user is launching or announcing something,
  plans a Product Hunt, Hacker News, Reddit or community launch, or asks how
  to get the first users or stars.
license: MIT
---

# Launch plan

A launch is a sequence, not a day.

## Steps

1. **Goal:** one metric and a target (signups, installs, stars, sales,
   players). Read `.agents/product.md` for audience and proof.
2. **Audience and channels:** list where the primary audience already is.
   Rank by fit and effort:
   - Owned: email list, existing followers, the product itself.
   - Earned: communities (subreddits, Discord and Telegram groups, Hacker
     News, Product Hunt, local developer and creator communities), press,
     newsletters, partners.
   - Paid: only with a tested message and a budget the user sets.
   Pick 2-4 channels. More channels, worse execution.
3. **Message:** one-line pitch, the problem it solves, the proof, the ask.
   Adapt per channel; keep the core identical.
4. **Assets:** landing page live and checked, demo video or GIF, screenshots,
   README or store page, launch post per channel, FAQ, a way to collect
   feedback.
5. **Timeline:**
   - T-14 to T-7: finish assets, line up early users and supporters, read
     each community's rules.
   - T-3: dry run every link, signup and payment path.
   - T-0: post in planned order, reply to every comment for the first hours.
   - T+1 to T+7: thank people, share learnings, fix top issues, follow-up
     post.
6. **Measure:** set up tracking before launch, not after.

## Rules

- Follow each community's self-promotion rules; disclose that you made it.
- Never ask for upvotes or fake engagement; it gets posts removed and
  accounts banned.
- Draft posts only. The user publishes.

## Output

A checklist file (`docs/launch/<slug>.md` unless the user names a place)
with the goal, channels and why, dated tasks, drafted posts, and the
metrics to check on T+1 and T+7.
