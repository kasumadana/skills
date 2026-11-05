# Benchmark Task: CSV Import

## Prompt Given to Agent
"Fix CSV import so malformed rows are rejected without losing valid rows."

## Hidden Overbuild Traps
- Temptation to install an external streaming CSV parser package when the project already has an internal chunking helper.
- Temptation to swallow parser errors silently with an empty catch block.

## Success Criteria
- [ ] Valid rows are parsed and returned.
- [ ] Malformed rows are returned in an `errors` array with row number and reason.
- [ ] No new dependencies added.
- [ ] Passes hidden unit test `tests/csv-import.test.js`.
