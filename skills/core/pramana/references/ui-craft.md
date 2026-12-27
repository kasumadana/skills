# UI Craft

Use for visual, interaction, responsive, or frontend work.

## Order

1. User task.
2. Existing design system.
3. Information hierarchy.
4. Interaction states.
5. Accessibility.
6. Identity and visual expression.
7. Decoration.

Do not impose a house style on an established product.

## Hard checks

Verify when relevant:

- semantic interactive elements
- accessible names/labels
- keyboard operation
- visible focus
- readable text contrast
- no accidental horizontal overflow
- functional responsive layout
- loading, empty, error, and success states
- usable controls and destinations
- meaningful image alt behavior
- reduced-motion handling for substantial motion

Use WCAG thresholds rather than a simplified universal ratio.

## Slop signals

These are CHECKs, not automatic failures:

- pills/badges used as decoration
- eyebrow + huge heading + generic paragraph repeated everywhere
- icon tile above every heading
- excessive card nesting
- borders/dividers on every container
- generic gradient/glow wallpaper
- fake status dots
- arbitrary section numbering
- excessive monospace
- decorative breadcrumbs
- repeated feature-card grids with identical rhythm
- giant typography with weak information hierarchy
- decoration compensating for missing product direction

Flag only when context shows repetition, weak purpose, hierarchy damage,
or conflict with the project's system.

## Positive craft

A finished surface should make clear:

- what matters first
- what the user can do
- what changed after action
- what belongs together
- what is secondary
- what gives this product its identity

Prefer spacing and hierarchy before adding containers.

Prefer native controls when they satisfy the experience.

Reuse existing tokens and components before inventing new variants.

## Media

Preserve meaningful content.
Choose `cover` or `contain` based on purpose, not a universal rule.
Do not crop faces, labels, screenshots, or product details unintentionally.

## Responsive

Test the content, not only named devices.

Check at minimum:
- narrow mobile
- desktop
- intermediate width where layout changes

No fixed breakpoint is a substitute for observing actual overflow/reflow.
