---
name: qa
description: Prove a release works. Use when planning tests, writing browser or end-to-end tests, or deciding if it is safe to ship.
license: MIT
---

# QA

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

Find the expensive failure before a user does. Tests for one piece of logic belong to `tdd`.

## Ladder

1. **Make the bug impossible:** a type, a constraint, a simpler flow.
2. **A check that runs by itself:** types, lint, contract, accessibility scan.
3. **A unit or integration test.**
4. **A browser test**, for a journey that earns or loses money, data or trust.
5. **A person exploring**, for what nobody thought of.

## Plan

1. List the journeys. Rate each by harm if broken times how likely this change breaks it.
2. Per risky journey pick the lowest rung that would catch it. Say what stays uncovered and why that is fine.
3. Data: each test makes its own and cleans up. Real customer data stays out.

## Explore

Timeboxed, with a mission ("break checkout with coupons"). Try: nothing, too much, twice, backwards, two tabs, slow network, back button, expired session, other language, other time zone, huge text. Note what you did as you go.

Automating a browser: follow `references/browser-tests.md`.

**Flaky test:** same day, fix it or take it out of the gate with an owner. Load `diagnose`. A suite people re-run until green protects nothing.

**Done when** each high-risk journey has a check that ran on this build.

## Never cut

The build under test is the build that ships. Accessibility by keyboard. The upgrade path with old data.

## Report

Ship, ship with known issues, or hold, and why in one line. Bugs: steps, expected, actual, how often, evidence, harm. Then what was not tested.
