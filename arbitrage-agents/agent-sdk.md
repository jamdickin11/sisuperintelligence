# Agent SDK

The SDK lets you write your own scoring function and hand it to the agent loop. The loop still enforces guardrails; your code only ranks candidates and can veto.

## The shape of a strategy

```
import { defineStrategy } from '@arbai/sdk';

export default defineStrategy({
  id: 'stable-premium',
  chains: ['base', 'arbitrum'],
  ceilingUsd: 500,
  async score(route, ctx) {
    if (route.hops > 3) return 0;            // veto long routes
    const depth = await ctx.depth(route.exit);
    if (depth < 20_000) return 0;            // veto thin pools
    return route.netUsd * Math.min(1, depth / route.sizeUsd);
  },
  async onLand(event) {
    ctx.log('landed', event.routeId, event.netUsd);
  }
});
```
## What the loop provides

| Helper | Returns |
|---|---|
| ctx.depth(venue) | Current pool depth at the exit venue |
| ctx.gas(chain) | Live gas estimate for the route length |
| ctx.slippage(route, size) | Modelled slippage from the AMM's own model |
| ctx.history(pool) | Landed vs outbid ratio, rolling 7 days |
| ctx.log(event, ...) | Ledger entry and webhook dispatch |

## Guardrails are not optional

A strategy declares a ceiling, a chain list and a daily loss stop. The loop refuses to submit a route that breaches any of them, whatever score your function returns. That keeps a scoring bug from becoming a capital bug.

## Webhooks

Land, revert and guardrail events can post to a URL. Sign the body against the endpoint secret and treat it as untrusted input. Events are at-least-once, so deduplicate on the event id.

## Testing

`arbai sim run --strategy ./strategy.js --blocks 5000` replays the last 5,000 blocks against the strategy and prints the ledger it would have produced. Run it on a fork before any live deployment.

[API reference](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/docs/api/) — Read the API reference.
