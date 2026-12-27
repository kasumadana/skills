---
name: roblox-game
description: >-
  Build and review Roblox experiences in Luau with a server-authoritative
  architecture: clean script layout, validated remotes, safe DataStore saves,
  and performance that holds with many players. Use when writing or
  reviewing Roblox Luau code, RemoteEvents, DataStores, game systems,
  anti-exploit checks, or setting up a Roblox project with Rojo.
license: MIT
compatibility: Roblox Studio; Rojo optional for file-based workflows.
---

# Roblox game

The client is the player's machine. Anything it sends can be forged.

## Layout

- `ServerScriptService`: game rules, economy, saves. Server only.
- `ServerStorage`: server-only assets and modules.
- `ReplicatedStorage`: shared modules, remotes, config read by both sides.
- `StarterPlayerScripts` / `StarterCharacterScripts`: input, camera, UI,
  effects.
- One ModuleScript per system (Combat, Inventory, Round). Scripts only wire
  modules together.
- Use Rojo to keep code in git, and a linter/formatter (Selene, StyLua) if
  the project has them. Add `--!strict` to new modules and type public
  functions.

## Remotes

- The server decides outcomes. The client asks; the server checks and acts.
- In every `OnServerEvent` / `OnServerInvoke`: check argument types and
  ranges, check the player may do this now (alive, in range, owns the item,
  cooldown passed), and rate-limit per player.
- Never accept prices, damage, rewards, positions or cooldowns from the
  client as truth.
- Avoid `InvokeClient`; a client can hang it forever.

## Saves

See `references/datastore.md`. Short version: one save key per player,
`UpdateAsync` in `pcall` with retries, save on leave and on `BindToClose`,
and guard against two servers writing the same player at once.

## Performance

- No per-frame loops on the server for things events can trigger.
- Prefer `task.wait`, `task.spawn`, `task.defer` over the deprecated `wait`,
  `spawn`, `delay`.
- Disconnect connections you no longer need; clean up on `PlayerRemoving`.
- Turn on StreamingEnabled for large maps; pool frequently spawned parts.
- Measure with the MicroProfiler and the Developer Console before
  optimising.

## Test

Studio: Test > Clients and Servers with 2+ players. Try the exploit path:
fire each remote with wrong types, huge numbers and spam. Leave and rejoin
to confirm saves.

## Output

Lead with what changed. List every remote added or changed with the checks
it does, and any save path not tested by leave and rejoin as NOT VERIFIED.
