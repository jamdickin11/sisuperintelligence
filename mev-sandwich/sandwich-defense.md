# Protect your own swaps

You will be sandwiched less if you cut the value on offer. That means tight slippage, sized trades and, for large orders, a private RPC.

## The tolerance is the ceiling

A sandwich bot can only extract up to your slippage tolerance. Setting 1% on a $5,000 swap offers up to $50. Setting 0.2% offers $10, and the trade may fail if price moves first — a trade-off, not a free lunch.

## What actually helps

| Defence | Effect | Cost |
|---|---|---|
| Tight slippage | Caps the extractable value | More reverts on volatile pairs |
| Price-impact preview | Shows the pool's own move before signing | None |
| Split the order | Each leg offers less value | More gas, more latency |
| Private RPC | Bid stays hidden | Relay fee, possible slower landing |
| Limit order via an AMM | No mempool exposure at all | Fill uncertainty |

## The pattern to avoid

A 2% tolerance on a thin pair with a $10,000 swap. Every searcher sees a fat, easy target, and one of them will take most of it. On thin pairs, tolerance under 0.5% or a limit order is usually better.

## Rollups and the sequencer

On Arbitrum, OP and Base the sequencer orders transactions first-come, so a public mempool race turns into a queue. Sandwiching there is less profitable per hit and, for you, less likely — but the sequencer can still reorder within its window.

## Check it yourself

Compare the pool price before and after your trade. If the execution price is worse than the pool price by roughly the tolerance, you were the victim of someone's sandwich, or of your own price impact on a thin pool.

[Open the creator](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/#cross-slot) — Run a sandwich bot and watch the victims.
