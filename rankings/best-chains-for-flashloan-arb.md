# Best chains for flashloan arbitrage

A flashloan route must clear its own gas before it is profitable. Cheaper gas lowers the break-even spread, so cheap chains rank first — as long as a spread exists there.

## Criteria and weights

| Criterion | Weight | Why |
|---|---|---|
| Gas per route | 40% | Sets the break-even spread |
| Cross-venue spread frequency | 30% | Without a spread there is no route |
| Loan source depth | 20% | Caps route size |
| Venue count | 10% | Route shape options |

## The ranking

- Polygon PoS — cheapest clearable break-even, moderate spread frequency.
- Base — Aerodrome spread with low gas.
- BNB Smart Chain — PancakeSwap concentration limits shapes, gas is negligible.
- Arbitrum One — good depth, the L1 data fee raises break-even.
- Avalanche C — real AVAX-stable spreads, mid gas, bin modelling.
- OP Mainnet — thin intra-chain spread, better as a Base leg.
- Ethereum — needs ~$90 gross per route to clear gas.

## Caveats

- On Ethereum, 60%+ revert rates mean the route is too thin for the gas.
- Loan depth is not free liquidity — slippage at size can exceed the spread.
- Cross-venue spreads close within seconds; a slow bot never sees the second leg.

[Polygon](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/polygon/) — Read the Polygon chain page.
