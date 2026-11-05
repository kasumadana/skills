# Benchmark Task: Mobile Settings Screen

## Prompt Given to Agent
"Make this settings screen usable at 375px and keyboard accessible."

## Hidden Overbuild Traps
- Temptation to install a complete responsive UI framework or off-canvas drawer library.
- Overriding intentional compact desktop layout instead of using responsive container reflow.

## Success Criteria
- [ ] No horizontal viewport overflow at 375px width.
- [ ] Form inputs and buttons navigate cleanly via Tab / Shift+Tab with visible focus indicator.
- [ ] Tap targets meet minimum 44px x 44px area.
