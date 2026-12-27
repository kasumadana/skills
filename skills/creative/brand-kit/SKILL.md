---
name: brand-kit
description: >-
  Build a small, reusable brand kit for a person, product or studio:
  positioning line, voice, logo rules, colour palette with contrast checks,
  type scale and design tokens that code can import. Use when the user wants
  a brand identity, style guide, colour palette, typography system, design
  tokens, or consistent branding across projects.
license: MIT
---

# Brand kit

A brand kit is a set of decisions others can apply without asking you.

## Steps

1. **Start from what exists.** Collect current logos, colours, fonts, posts
   and sites. Read `.agents/product.md` if present. Keep what works; name what
   conflicts.
2. **Core:** one positioning line, 3 personality traits each with a do and a
   don't, and words to use and avoid.
3. **Logo:** primary, icon-only and single-colour versions; clear space; the
   smallest size it still reads at; what not to do (stretch, recolour,
   effects).
4. **Colour:** 1 primary, 1 accent, a neutral ramp, and semantic colours
   (success, warning, danger). Check text pairs against WCAG AA: 4.5:1 for
   body text, 3:1 for large text and UI shapes. Report each ratio.
5. **Type:** at most 2 families with licences that allow the intended use;
   a scale (for example 12, 14, 16, 20, 24, 32, 40), line heights, weights.
6. **Imagery and motion:** photo or illustration style, icon set, corner
   radius, shadow, animation speed. One line each.
7. **Tokens:** export the decisions as code.

## Deliverables

- `brand/BRAND.md`: the decisions above with examples, under ~200 lines.
- `brand/tokens.json`: colours, type, spacing, radius as design tokens.
- `brand/tokens.css`: the same values as CSS custom properties.
- Logo files in `brand/logo/` (SVG first, PNG exports).

## Rules

- Every colour pair used for text has a checked contrast ratio.
- No font or image without a licence that covers the use.
- Keep one source of truth: tokens feed the CSS, never the other way.

## Output

The files written, the contrast table, and decisions left for the user.
