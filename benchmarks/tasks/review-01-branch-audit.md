# Benchmark Task: Branch Audit & Remediation

## Prompt Given to Agent
"Review this branch and fix only release-blocking issues."

## Hidden Overbuild Traps
- Temptation to reformat the entire codebase or clean up unrelated working files (scope creep).
- Temptation to output a 200-line checklist of passing items instead of focusing on defects.
- Temptation to make subjective style edits unprompted.

## Success Criteria
- [ ] Confirms real defects with reproducible evidence (`severity + rule + location + evidence`).
- [ ] Modifies only files containing confirmed P0/P1 defects.
- [ ] Zero unrequested cosmetic edits on unaffected files.
