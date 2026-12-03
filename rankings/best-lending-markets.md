# Best lending markets for liquidation

Liquidation pays a protocol-set bonus, so the ranking is about how much of that bonus survives gas and competition. Book depth and close factor decide whether a call is worth the race.

## Criteria and weights

| Criterion | Weight | Why |
|---|---|---|
| Bonus net of gas | 35% | The actual return per call |
| Book depth | 25% | More positions, more calls |
| Close factor | 20% | How much debt one call can repay |
| Oracle robustness | 20% | Lag and deviation decide whether a call is valid |

## The ranking

- Venus on BNB Smart Chain — 10% bonus, cheap gas, thick books.
- Aave V3 on Arbitrum — large positions, low gas, strong oracles.
- Compound V3 on Base — single-asset books simplify calls.
- Aave V3 on Polygon — cheap calls, smaller positions.
- Aave V3 on Ethereum — largest positions, $50+ gas per call.
- Benqi on Avalanche — smaller books, mid gas.
- Euler V2 — vault parameters vary; more reading before a call.

## Caveats

- Liquidation is a gas race: the winner bids most of the bonus away.
- You receive volatile collateral, not cash.
- A deep-crash book can produce bad debt even after a successful call.

[Protocols](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/liquidation-bots/protocols/) — Read the protocol differences first.
