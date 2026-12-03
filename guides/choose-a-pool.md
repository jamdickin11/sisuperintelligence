# Choose a pool worth running

Pool choice is the largest single variable in whether a bot makes money, and it is the one most people pick by fame. A famous pool is deep and contested; a good pool for a new bot is busy but not saturated.

## Procedure

1. **Check depth against size** — Depth should be at least 10× your intended size on an arb route, 20× ideally.
2. **Check flow** — Transactions in the trailing 24 hours. A quiet pool is cheap to quote and rarely pays.
3. **Check the fee tier** — A 30 bps pool eats more of an arb than a 5 bps pool. For triangles, prefer the lowest tier that has depth.
4. **Check the tolerance distribution** — For sandwiching, high tolerance victims. A pool of tight-tolerance router traffic pays less.
5. **Check competition** — Number of distinct searchers landing in the pool over seven days. Above ten on a small pool, look elsewhere.

## Why deep pools are hard

Depth cuts price impact, which cuts extraction. A $50M pool barely moves on a $5,000 swap, so the victim's slippage tolerance is the only margin, and every bot in DeFi is watching it.

## The middle-depth sweet spot

For a new bot, a pool with $1M–$10M of depth and steady retail flow gives enough move to extract and few enough searchers to win. That is the band to look in first.

## Signals a pool is saturated

- Your paper ledger shows outbid above 60%.
- Gross per landed hit falls week over week at constant gas.
- The same three addresses land nearly every hit.

## When to leave a pool

When net falls under twice gas for three consecutive weeks. That is not a tuning problem — it is a pool whose edge has been competed away.

## Questions

**Q: Can I use a pair address instead of a name?**

A: Yes, on Pro and above a pair can be pinned by address so a created token is not confused with a namesake.

**Q: Do stable pairs ever pay?**

A: Rarely for sandwiches — the price barely moves. They can pay as one leg of a stable triangle.

[Guide index](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/) — All eight guides, in reading order.
