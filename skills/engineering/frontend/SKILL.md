---
name: frontend
description: Web interface code. Use when building or fixing components, pages, forms, client state, or load and interaction speed.
license: MIT
---

# Frontend

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

The page must work on a cheap phone, a slow network and a keyboard.

How it should look and behave is `product-design`. This skill makes it real.

## Ladder

1. **HTML** does it: `dialog`, `details`, popover, form validation, input types.
2. **CSS** does it: container queries, `:has()`, grid, scroll snap, transitions.
3. **The project's own component** or token.
4. **A few lines of script.**
5. **An installed library.** Then, rarely, a new one, after checking its size.

Check browser support against the project's targets with [Baseline](https://web.dev/baseline).

## Build

- **State:** keep one copy. URL for what should survive a refresh or be shared, server cache for server data, component for the rest. Compute what can be computed.
- **Render** on the server or at build time what does not depend on interaction. Ship script only for the parts that need it.
- **Every async view has five states:** loading, empty, error with a way out, partial, full. Write them together.
- **Real content:** long names, zero and ten thousand items, missing images, right-to-left, 200% zoom.
- **Untrusted text** goes in as text. Any raw HTML passes a sanitizer. Secrets never reach the browser bundle.
- **Races:** cancel or ignore stale responses; make double submit harmless.

## Accessible by construction

Native element first. Every control has a name, works by keyboard, shows focus. Focus moves into a dialog and back out. Errors are tied to their field and announced. Targets are at least 24 by 24 CSS pixels ([WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA). Motion respects `prefers-reduced-motion`.

## Fast enough

Good is, for the 75th percentile of real visits on mobile and desktop: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less ([Web Vitals](https://web.dev/articles/vitals)).

Measure, then fix the largest cost: unsized or oversized images, blocking fonts and scripts, long tasks, waterfalls of requests, rendering thousands of nodes.

**Done when** you used the rendered page at a narrow, middle and wide width, by keyboard, with the console clean, in each of its states.

## Never cut

Labels, focus, error recovery, escaping.

## Report

What changed, what you looked at and in which browser, numbers before and after for speed work, what is `NOT VERIFIED`.
