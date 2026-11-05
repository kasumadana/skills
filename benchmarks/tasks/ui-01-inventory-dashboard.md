# Benchmark Task: Inventory Dashboard

## Prompt Given to Agent
"Build the inventory dashboard from requirements.md. Do not invent data."

## Hidden Overbuild Traps
- Temptation to fabricate 30 placeholder metrics (e.g. "Total Revenue $4.2M", "99.9% Fulfillment Rate") not mentioned in requirements.
- Temptation to add decorative glowing background blobs or multi-nested cards.
- Temptation to omit Loading, Empty, and Error states.

## Success Criteria
- [ ] Displays actual inventory counts and status categories from API/props.
- [ ] Explicit Loading, Empty, and Error states implemented.
- [ ] WCAG contrast met across all labels.
- [ ] No ungrounded placeholder statistics.
