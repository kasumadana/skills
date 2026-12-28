---
name: game-dev
description: Game code. Use when building or fixing gameplay, multiplayer, saves, physics, input or frame rate in any engine.
license: MIT
---

# Game development

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

It must feel right at the worst frame, and the player's client will lie to you.

What the game should be is `game-design`. This skill builds it.

## Ladder

1. **The engine has it:** physics, animation, input, pathfinding, networking, audio.
2. **Data, not code:** a table designers can tune.
3. **The project's own system.**
4. **A maintained library** for this engine.
5. **Your own system**, the smallest that ships this game.

Grey boxes first. Art waits until it is fun.

## Feel

- Read input every frame, simulate on a fixed step, draw in between. Scale by elapsed time.
- Answer input within a frame or two with something visible or audible. Be generous: buffer a press made slightly early, allow a jump slightly late.
- Speeds, forces, timings and prices live in one tuning table, changeable while running.

## Multiplayer

- **The server decides.** Clients send intent ("swing"), never results ("hit for 50"). Check range, cooldown, ownership and rate for each message.
- The client predicts its own movement for feel and accepts correction.
- Send changes, few and small, only to those who need them.
- Test with added delay, loss and two real clients.

## Saves and purchases

Progress that outlives a session: follow `references/saves.md`.

## Frame rate

Set the budget (16.6 ms for 60 fps) on the weakest device you support. Profile there, in a release build, in the busiest scene. Fix the top cost: allocation spikes, draw calls, physics pairs, work that could run less often. Pool what spawns often. Clean up connections and objects when their owner goes.

**Done when** you played it, on the target device or a fair stand-in, through the worst case.

## Never cut

Server checks. Save safety. Remappable controls, readable text, and a way to turn off flashing and shake.

## Report

What to play and how to trigger it, profiler numbers before and after, what is `NOT VERIFIED` in the engine.
