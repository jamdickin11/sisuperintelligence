# Cheapest chains for agents

Agents make many attempts, so gas per attempt dominates the ranking. Depth and venue count break ties: a cheap chain with no triangles is cheap for no reason.

## Criteria and weights

| Criterion | Weight | Why |
|---|---|---|
| Gas per route | 40% | Multiplied by attempts, it is the largest cost |
| Triangle depth | 25% | Without depth, cheap is irrelevant |
| Venue count | 20% | More venues, more route shapes |
| Bridge connectivity | 15% | Agents benefit from a cheap cross-chain pair |

## The ranking

- Base — cheapest routes with real Aerodrome spread and a bridge to OP.
- BNB Smart Chain — negligible gas, many venues, cheap triangle attempts.
- Polygon PoS — sub-cent gas with moderate depth.
- Arbitrum One — moderate gas, good depth, L1 data fee is the limit.
- OP Mainnet — cheap but thin; best as half of a Base route.
- Avalanche C — mid gas, concentrated liquidity, bin modelling constraints.
- Ethereum — 50–500× the cost per attempt of the leaders.

## Caveats

- A cheap chain with a saturated pair is worse than an expensive chain with room.
- Agent attempts scale with the goal, so the cost difference compounds.
- Bridge latency makes the cheap cross-chain pair non-atomic.

[Base](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/base/) — Read the Base chain page before starting there.
