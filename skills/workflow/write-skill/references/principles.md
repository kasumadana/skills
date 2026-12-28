# Principles

Adapted, in our own words, from Matt Pocock's *writing-for-agents* (formerly *writing-great-skills*, MIT). Read the original for the full argument.

## Two budgets

Whatever loads every session costs the **agent** attention: descriptions, global rules. Whatever must be remembered costs the **human**. Let the agent find a skill by itself only when it should act without being told; otherwise set `disable-model-invocation: true` and let people call it by name.

## Order by need

1. Steps every run takes: in the file, in order.
2. Rules consulted on every run: in the file, grouped, so reading one brings its neighbours.
3. Detail only some runs need: its own file in `references/`, with the condition for opening it written at the branch.

A must-read behind a vague pointer gets skipped. Sharpen the pointer before moving the text back.

## Finish lines

End each step with a condition that is **checkable** (yes or no) and **exhaustive** ("every changed file", not "the main files"). A fuzzy finish line invites stopping early. If the later steps still pull the agent ahead, split them into another skill.

## Strong words

A word the model already knows does the work of a paragraph: *red*, *tracer bullet*, *seam*, *lazy*. Repeat the word, never its definition. A weak word ("be thorough") changes nothing; replace it or drop it.

## Say what to do

Naming the unwanted thing puts it in view. Write the wanted behaviour. Keep a prohibition only as a hard guardrail, next to the thing to do instead.

## Cut

- **Duplicate:** one meaning, one home. Elsewhere, point.
- **Cache:** what one command or config file shows. Keep only what cannot be found by looking: the reason, the trap, the unwritten rule.
- **Stale:** no longer true. Dated facts carry their date and source.
- **No-op:** the agent already does it. Remove the whole sentence.

Silence is a choice too. Read the draft for what it leaves open, and decide each one on purpose.
