# Audit a route

A route quote is a model, not a fact. Before you raise a bot's size onto a route, check the inputs the model used — especially depth, which is what makes a small profitable route fail at scale.

## Procedure

1. **Check the block of the quote** — A quote older than three blocks on a fast chain is stale; re-quote.
2. **Check depth on the exit venue** — The exit is where slippage lands. Depth above 20× route size or drop the route.
3. **Check both fee tiers** — Total fee on the two legs should be under half the spread at the minimum.
4. **Check the loan fee** — A 5 bps Aave fee against a 7 bps spread leaves 2 bps before gas.
5. **Check gas in USD** — Route length × current gas price. If gas is more than a third of the spread, the route is marginal.
6. **Check the slippage model** — V3 needs tick-boundary checks, bins need step checks, StableSwap needs imbalance checks.
7. **Check the exit for competition** — Landed-to-outbid on the exit pool. A hot exit pool closes the route before you land.

## Why depth is the trap

A bot quotes a route at the size you gave it and reports it profitable. Raise the size and the same route loses. The quote is correct at the size; the profitability is not scale-invariant.

## The arithmetic

Spread must exceed loan fee + two pool fees + gas + slippage at size. At 20 bps spread, 5 bps loan and 10 bps of fees, the spread is gone before gas — the route needs a wider spread or lower fees, not a bigger loan.

## When a route is worth a manual look

- Net above five times gas.
- Depth above 20× size on the exit.
- Exit pool outbid rate under 40%.
- Both venues modelled with the right AMM version.

## A route that fails one check

Do not lower the guard to make it pass. Lower the size or pick another exit venue.

## Questions

**Q: Can the bot re-check automatically?**

A: Yes — on Scale, the guard set can include a depth re-check at submission.

**Q: What is a reasonable spread?**

A: Above 40 bps on a two-hop route at affordable gas; below that, fees eat it.

[Guide index](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/) — All eight guides, in reading order.
