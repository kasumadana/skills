# Quality Gate

Use before declaring implementation complete.

Verify requirements that can materially fail.
Do not spend tokens listing irrelevant PASS checks.

## States

PASS:
Executed evidence confirms the requirement.

FAIL:
Executed evidence confirms a defect.

NOT VERIFIED:
The check could not be executed or evidence is insufficient.

Never infer PASS from absence of evidence.

## Verification order

1. Run the project's relevant tests/checks.
2. Build/typecheck/lint when applicable.
3. Exercise changed behavior.
4. Inspect rendered UI when UI changed and browser tools exist.
5. Re-run checks affected by fixes.

Subjective polishing may be bounded.
Correctness verification is not bounded by an arbitrary pass count.

## Code

Check as relevant:
- requested behavior
- regression tests
- affected callers/contracts
- validation/security boundaries
- errors/data loss
- dependency and scope changes

## UI

Check as relevant:
- required interactions
- keyboard access
- accessible names
- contrast
- focus
- overflow/reflow
- loading/error/empty/success states
- meaningful responsive widths

Do not require every text element to use 4.5:1 when the applicable
accessibility standard permits another threshold.

## Copy

Verify:
- factual claims have evidence
- capabilities exist
- metrics/testimonials/certifications are real
- instructions match actual behavior

## Evidence report

For failures:

`P? RULE location | evidence | impact | action`

Completion report:

`Verified: <commands/behavior>`
`Not verified: <only unresolved items>`
`Risk: <only material remaining risk>`

If everything required was verified, keep the completion report brief.
