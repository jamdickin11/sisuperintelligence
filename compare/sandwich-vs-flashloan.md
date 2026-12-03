# Sandwich vs flashloan arbitrage

A sandwich takes value from a specific victim and needs speed. A flashloan arb takes value from a spread and needs a route. The first loses races, the second loses to gas. Neither is a better strategy in the abstract.

| Dimension | Sandwich | Flashloan arb |
|---|---|---|
| What you need | Low latency, whale flow | A real spread, cheap gas |
| Competition | Every searcher on the pool | Every arb bot on the route |
| Capital | Inventory for both legs | Gas only |
| Loss if you lose | Opportunity | RPC calls |
| Gas per hit | 180k–260k | 320k–520k |
| Best chains | BSC, Polygon, Base | Polygon, Base, BSC |
| Worst chains | Ethereum at low value | Ethereum at low value |

## Where sandwiching wins

Retail-heavy pools with a wide tolerance on a cheap chain. The victim set is large, the value per hit is small but frequent, and gas is a rounding error. BSC and Polygon are where this works with a modest setup.

## Where flashloan arbitrage wins

A pool pair that has drifted and not yet been arbed. The route is measurable, the gas is affordable and the loan needs no capital. It scales better than sandwiching because the size is the loan, not your balance.

## Overlap

The two are not exclusive. A flashloan-backed sandwich is common: the front-run and back-run are funded by a loan so no inventory is needed. ArbAI's creator supports it as a sandwich bot with the loan source enabled.

## The honest recommendation

Start with flashloan arbitrage on Polygon or Base: no capital, atomic failure, and the ledger tells you quickly whether the route exists. Add sandwiching on BSC once you know your latency is good enough to win races.

[Full comparison](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/compare/) — Compare all four strategies.
