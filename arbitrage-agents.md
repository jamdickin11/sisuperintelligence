# Autonomous arbitrage agents

An agent takes a goal — "earn $40 a day on Base without holding more than $500" — and searches routes to meet it. It scores triangles and cross-chain hops against gas, fee and slippage, then executes the best net candidate.

## Goal, not parameters

A parameterised bot needs you to pick the pool and the size. An agent picks both. You give it a target, a capital ceiling and a chain budget; it does the search and reports what it found.

## How a route is scored

| Input | Direction | Source |
|---|---|---|
| Gross spread | Higher is better | Pool state on both legs |
| Pool fee | Higher is worse | On-chain fee tier |
| Loan fee | Higher is worse | Loan source |
| Gas | Higher is worse | Live gas oracle + route length |
| Slippage at size | Higher is worse | Slippage model per AMM |
| Competition history | Higher is worse | Landed vs outbid ratio on that pool |

## Triangular and cross-chain

A triangle closes inside one chain and one block. A cross-chain route opens on one chain and closes on another, which needs a bridge or a message in the middle and settles over minutes, not one transaction. That makes it non-atomic: a bridge leg can fail while the first leg already landed.

## Where autonomy adds risk

- Route discovery can surface a route with a thin pool that looks profitable and is not.
- A goal can be met by taking more risk than you intended — the agent does not know your tolerance unless told.
- Agents compound: each landed route changes balances, which changes the next route.
- Cross-chain routes cannot revert as a whole.

## Guardrails

Every agent carries a capital ceiling, a chain budget, a per-hop slippage guard and a daily loss stop. Exceed any of them and it parks and reports. The guardrails are the point: an agent without them is a bot that will eventually do something you did not authorise.

## Deep pages

- [Cross-chain routes and why they cannot be atomic](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/arbitrage-agents/cross-chain/)
- [Agent SDK: custom strategies and webhooks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/arbitrage-agents/agent-sdk/)

**Q: Do agents need a paid plan?**

A: Agents on one chain run on Pro. Cross-chain agents need Scale.

**Q: Can an agent lose money?**

A: Yes. A landed route with worse slippage than modelled loses money; a cross-chain route can lose on a failed bridge leg.

**Q: Do agents learn?**

A: The scorer reweights pools by landed-to-outbid ratio over a rolling window. It is adaptive scoring, not a trained model.

[Create an agent](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/#cross-slot) — Create an agent with a goal and a ceiling.
