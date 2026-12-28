# Incident

**Stop the pain first, explain it later.**

1. **Declare.** One person leads, one fixes, one talks to users. Alone, say which hat you wear. Start a timeline with times in UTC.
2. **Size it:** who is affected, since when, getting worse?
3. **What changed?** Deploy, flag, config, migration, certificate, traffic, provider status page.
4. **Mitigate** with the fastest reversible move: roll back, turn the flag off, fail over, shed load, scale up. Ask the user before anything that can lose data or cannot be undone.
5. **One change at a time**, said out loud before and after. Save evidence (logs, dumps, graphs) before restarting.
6. **Tell users** early, in plain words: what is broken, what still works, when the next update comes. Keep that promise even with no news.
7. **Close** when the user-facing number is back to normal and stays there.

## Afterwards, within days

Blameless write-up: impact in numbers, timeline, why it made sense to the people involved at the time, what slowed detection and recovery, where you got lucky. Causes are plural. Then a few actions, each with an owner and a date, strongest kind first: make it impossible, make it harmless, detect it faster, write it down.

Use `diagnose` for the root cause once the pressure is off.
