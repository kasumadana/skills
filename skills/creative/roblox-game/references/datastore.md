# DataStore saves

## Shape

- One key per player, for example `player_<UserId>`, holding one table with
  a `version` field so old saves can be migrated.
- Keep defaults in one module. Merge loaded data over defaults so new fields
  appear for old players.

## Reading and writing

- Wrap every call in `pcall`. Retry with backoff (for example 1 s, 2 s, 4 s),
  then give up and tell the player their data could not load. Do not let
  them play on unsaved defaults and overwrite real data later.
- Write with `UpdateAsync`, not `SetAsync`, so you see the current value and
  can refuse stale writes.
- Check the request budget (`DataStoreService:GetRequestBudgetForRequestType`)
  before bursts, and save on a timer (every few minutes) rather than on every
  change.

## When to save

- `Players.PlayerRemoving`: save that player.
- `game:BindToClose`: save everyone still in the server; the server waits a
  short time for these to finish, so start them in parallel.
- After purchases: save right away (see the roblox-monetization skill for
  receipts).

## Two servers, one player

A player who rejoins fast can be loaded by a new server before the old one
saved. Use a session lock (store the job id and a timestamp in the save and
refuse to load while another live server holds it), or use a maintained
library such as ProfileStore that does this for you.

## Test

- Leave and rejoin: data matches.
- Shut down the server from Studio while playing: data saved.
- Simulate failures by forcing the save function to error: the player is
  told, and nothing is overwritten with defaults.
