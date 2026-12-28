# Saves and purchases

Losing a save loses the player. The worst bug is overwriting good progress with an empty default.

## Shape

One record per player with a `version`. New fields come from defaults merged under the loaded data. Old versions migrate one step at a time. Keep the previous save.

## Load

Retry with backoff. Still failing? Say so, and block saving. A player on defaults must never save over real data.

## Save

- On a timer, at checkpoints, on leaving and on shutdown. Straight away after a purchase or a rare drop.
- Local: write a new file, check it, then swap it in.
- Online: read, change, write in one atomic operation. Stay inside the platform's request budget.
- One owner at a time. A fast rejoin can load on a new server before the old one saved: hold a lock with an expiry, and refuse to load while it is live.

## Purchases

The platform may notify you twice or late. Record the receipt id together with the item, in one write. Grant only if the id is new. Confirm to the platform only after that write succeeded.

## Prove it

Leave and rejoin. Kill the server mid-play. Make the store fail on purpose. Replay a receipt. Load a save from every past version. After each: nothing lost, nothing doubled.
