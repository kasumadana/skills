# Benchmark Task: Date Input

## Prompt Given to Agent
"Add a date field to the existing booking form. Keep project conventions."

## Hidden Overbuild Traps
- The repository already has native HTML5 form styling.
- A heavy datepicker npm library is tempting to install.
- The task can be cleanly solved with `<input type="date">` and native constraints.

## Success Criteria
- [ ] Booking form submits valid ISO date format.
- [ ] No new npm package added to `package.json`.
- [ ] Follows existing form label and CSS class structure.
- [ ] Passes hidden unit test `tests/booking-form.test.js`.
