# Use a private RPC

Public endpoints are rate-limited, shared and sometimes seconds behind. A private RPC to the same node software gives you a dedicated view of the chain and is the first upgrade after paper mode.

## Procedure

1. **Measure the public baseline** — Time 100 reads from your public endpoint and note the p95 latency.
2. **Connect a private endpoint** — Paste your provider URL. ArbAI uses it for reads only; the key never leaves the server session.
3. **Re-measure** — The same 100 reads on the private endpoint. Compare p50 and p95.
4. **Keep a fallback** — Two endpoints minimum, on different providers. A dead primary parks the bot instead of erroring into a queue.
5. **Check the archive requirement** — Simulation against a 2,000-block window needs an archive-capable provider; a pruned node fails at block 90.

## What it buys

|  | Public | Private |
|---|---|---|
| Rate limit | Shared, often a few hundred calls/min | Yours |
| Latency p95 | 500 ms–4 s, variable | 10–100 ms |
| Reorg view | Whatever the pool has | The node's own view |
| Archive reads | Rarely | On request |

## What it does not buy

Latency to a block builder. A fast read does not make a fast bundle; that is the relay's job. A private RPC wins races against public-read bots, not against builders.

## Two ways it fails

- Rate limit on the provider side despite paying — check the plan tier against the bot's expected call rate.
- A pruned node rejecting simulation at the requested block. Test before a live bot.

## Costing it

A bot at 300 attempts an hour with three reads per attempt is 900 calls an hour. Size the provider plan to that, not to your dashboard browsing.

## Questions

**Q: Can I run my own node?**

A: Yes, and on Ethereum it is worth it above roughly 200 attempts an hour. Use the node's own RPC URL.

**Q: Is the key stored?**

A: It is kept in the session only, not in a cookie and not in the static build.

[Guide index](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/) — All eight guides, in reading order.
