# Cross-chain routes

A cross-chain route buys on chain A and sells on chain B. The two legs cannot share a transaction, so the route settles over minutes and the second leg is exposed until it lands.

## Why it is not atomic

Atomicity requires one execution environment. A bridge is a separate trust boundary with its own latency and failure modes, so the best a route can do is hedge: hold the asset in flight, or pre-position inventory on chain B so the sell leg is immediate and the buy leg refills it later.

## Three ways to structure it

| Structure | Exposure | Capital |
|---|---|---|
| Bridge then sell | Minutes of price exposure on the in-flight asset | Low |
| Pre-positioned inventory | None during the trade, refilled later | Inventory on both chains |
| Hedged with a perp | Funding and basis risk | Margin on the hedge |

## What the agent prices

Bridge fee, bridge latency in minutes, the volatility over that latency, the capital lock duration and the depth on the destination venue. A route that clears by 12 bps on a pair that moves 40 bps in ten minutes is not a route, it is a coin flip.

## Failure modes

- Bridge delayed past the agent's window — the asset lands at a worse price.
- Destination liquidity pulled before the sell lands.
- Bridge fee change between quote and execution.
- A reorg on either chain invalidating a leg.

## When it is worth it

When the same asset trades at a persistent premium on a destination venue and the premium exceeds fee, latency cost and volatility over the transit. Persistent premiums usually survive on illiquid assets where bridged supply is constrained.

[Agents](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/arbitrage-agents/) — Read the agent guardrails.
