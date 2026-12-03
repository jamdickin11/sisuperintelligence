# Quickstart

This walks the shortest path to a simulated ledger. It is safe: paper mode is on and nothing is broadcast.

1. **Create a key** — Dashboard, Developers, New key. Choose write scope. Copy it — it is shown once.
2. **Create a bot** — POST /bots with chain, dex, amm, strategy and the guards. Paper is the default.
3. **Run a simulation** — POST /bots/{id}/simulate with a block window. This replays real blocks against the bot.
4. **Read the result** — GET /bots/{id}/ledger and GET /bots/{id}/simulations/{sid} for the summary.
5. **Go live when the ratios are good** — PATCH the bot with paper=false once outbid and revert rates are inside your limits.

## Create the bot

```
curl -sS https://ai-mev-arbitrage.example.com/api/v1/bots \
  -H "Authorization: Bearer $ARBAI_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "chain": "bsc",
    "dex": "pancakeswap-v2",
    "amm": "v2",
    "strategy": "sandwich",
    "gas_ceiling_gwei": 4,
    "slippage_guard_bps": 50,
    "profit_floor_usd": 1,
    "paper": true
  }'
```
## The response

```
{
  "id": "bot_7fk2",
  "chain": "bsc",
  "status": "paper",
  "created_at": "2026-12-03T09:14:02Z",
  "guards": { "gas_ceiling_gwei": 4, "slippage_guard_bps": 50, "profit_floor_usd": 1 },
  "route": { "quoted_at_block": 41208881, "hops": 2, "expected_gas": 231400 }
}
```
## Simulate

```
curl -sS https://ai-mev-arbitrage.example.com/api/v1/bots/bot_7fk2/simulate \
  -H "Authorization: Bearer $ARBAI_KEY" \
  -H 'Content-Type: application/json' \
  -d '{ "blocks": 2000 }'
```
The simulation is queued and usually completes inside two minutes for 2,000 blocks. Poll the simulation id.

## Reading the ledger

The ledger is a list of events with a running summary. GET /bots/{id}/ledger?format=csv returns the same rows as the CSV export.

> Paper is a field, not a mode switch. paper=false starts broadcasting on the next block. Set the profit floor before you flip it.

[API reference](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/docs/api/) — Read the full endpoint map.
