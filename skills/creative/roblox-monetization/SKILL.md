---
name: roblox-monetization
description: >-
  Plan and implement fair Roblox monetization: game passes, developer
  products with safe receipt handling, Premium payouts, private servers and
  subscriptions, priced and placed so players keep playing. Use when adding
  purchases to a Roblox experience, writing ProcessReceipt or game pass
  checks, pricing items, or planning how a Roblox game earns Robux.
license: MIT
---

# Roblox monetization

Players pay for fun they already feel. Sell more of that, never a way out
of a punishment you built.

## Pick the product type

- **Game pass:** permanent perk (VIP area, double jump, cosmetic trail).
  Check with `MarketplaceService:UserOwnsGamePassAsync` on join, and grant on
  `PromptGamePassPurchaseFinished`.
- **Developer product:** consumable (coins, revives, boosts). Bought many
  times. Needs `ProcessReceipt` (below).
- **Premium payouts:** Roblox pays by Premium members' engagement time.
  Earned by retention, not by prompts; a small Premium perk helps.
- **Private servers, subscriptions, ads:** check the current Creator Hub
  docs for eligibility and rules before planning around them.

## ProcessReceipt (developer products)

- Set `MarketplaceService.ProcessReceipt` once, on the server.
- Look up the handler by `receiptInfo.ProductId`; find the player by
  `receiptInfo.PlayerId`. Player gone? Return `NotProcessedYet`.
- Make it idempotent: record `receiptInfo.PurchaseId` in the player's save
  and skip grants already recorded.
- Grant, save, and only then return
  `Enum.ProductPurchaseDecision.PurchaseGranted`. Any error returns
  `NotProcessedYet` so Roblox retries.
- Prices and rewards live on the server. Never trust the client.

## Design and pricing

- Put purchase prompts at moments of desire (after a win, near a locked
  area), not on every screen.
- Offer a cheap first purchase, a mid option and a big bundle. Change one
  price at a time and compare conversion over the same period.
- Random paid items must show their odds before purchase, and follow
  Roblox's current policy for paid random items; check it first.
- Keep the game fun for free players: they are the audience paying players
  want to show off to.
- Use the experience's analytics in Creator Hub (retention, monetization,
  economy) to decide, not guesses.

## Output

The product list (type, price, what it grants, where it is prompted), the
server code with receipt handling, and a test plan: buy in Studio test mode,
leave mid-purchase, rejoin, confirm no double grant and no lost grant.
