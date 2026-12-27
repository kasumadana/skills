---
name: write-skill
description: >-
  Write, trim or test an agent skill: a folder with a SKILL.md whose
  description makes it trigger at the right time and whose body stays small,
  plus evals that prove it. Use when creating a new skill, editing or
  shortening an existing one, fixing a skill that triggers too often or not
  at all, or adding a skill to this repository.
license: MIT
---

# Write a skill

A skill earns its place when an agent fails a repeated task without it.

## 1. Prove the need

Run the task without the skill and note what went wrong. No observed
failure, no skill. If an existing skill almost covers it, extend that one.

## 2. Folder

```
<name>/
├── SKILL.md          # required
├── references/       # detail loaded only when a step needs it
├── scripts/          # code the agent runs instead of re-deriving it
└── evals/evals.json  # trigger and behaviour cases
```

`name`: lowercase, digits and single hyphens, max 64 characters, same as
the folder.

## 3. Description (the trigger)

Pattern: `<what it does, with key nouns>. Use when <situations and phrases
users actually type>.` Max 1024 characters. Include synonyms users say.
Do not describe the workflow here; the body does that.

## 4. Body

- Under ~200 lines; the spec hard limit is 500. Instructions, not essays.
- Imperative steps and checkable rules. Cut motivation the model does not
  need.
- Anything needed only sometimes goes into `references/`, named from the
  step that needs it, one level deep.
- Repeated exact procedures become a script with clear errors.
- End with an Output section: what to report, result first, gaps last.

## 5. Evals

At least 3 cases in `evals/evals.json`: 2+ prompts that should trigger it
(one phrased casually), 1+ that should not (a near miss). Each triggering
case lists assertions a reviewer can check.

```json
{
  "skill_name": "<name>",
  "evals": [
    { "id": 1, "prompt": "...", "should_trigger": true, "assertions": ["..."] },
    { "id": 2, "prompt": "...", "should_trigger": false, "assertions": [] }
  ]
}
```

Run the evals by hand or with a harness: start a fresh session with the
skill installed, send each prompt, and check the assertions.

## In the kasumadana/skills repo

Start new skills in `drafts/<name>/`. To ship one, move it to
`skills/<category>/<name>/`, add it to `.claude-plugin/plugin.json`, the
category README and the top README, add a CHANGELOG line, and run
`npm run ci`.
