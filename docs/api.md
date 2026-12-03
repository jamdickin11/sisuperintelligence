# REST API

The API is resource-oriented: bots, their routes, their simulations and their ledger. Every write respects the bot's guards, so an integration cannot exceed them without a PATCH.

## Bots

| Method | Path | Effect |
|---|---|---|
| GET | /bots | List bots, filterable by chain and status |
| POST | /bots | Create a bot (idempotent with a key) |
| GET | /bots/{id} | One bot with guards and current route |
| PATCH | /bots/{id} | Change guards, paper flag, pause |
| DELETE | /bots/{id} | Delete; the ledger stays readable for 90 days |

## Simulation

| Method | Path | Effect |
|---|---|---|
| POST | /bots/{id}/simulate | Queue a simulation over a block window |
| GET | /bots/{id}/simulations | List simulations |
| GET | /bots/{id}/simulations/{sid} | Summary and per-event rows |

## Ledger

| Method | Path | Effect |
|---|---|---|
| GET | /bots/{id}/ledger | Events with running totals |
| GET | /bots/{id}/ledger?format=csv | CSV export |
| GET | /accounts/{id}/summary | Roll-up across bots |

## Keys

| Method | Path | Effect |
|---|---|---|
| GET | /keys | List keys and scopes |
| POST | /keys | Create a key; the secret is returned once |
| DELETE | /keys/{kid} | Revoke immediately |

## Status codes

- **200**: OK
- **201**: Created
- **202**: Queued (simulation)
- **400**: Bad payload — the error names the field
- **401**: Missing or bad key
- **403**: Scope or plan does not allow it
- **404**: Not on this account
- **409**: Idempotency conflict
- **429**: Rate limited, see Retry-After
- **500**: Server error, retry with the request id

## Guard interaction

A PATCH can lower a guard freely. Raising the gas ceiling or the slippage guard returns a preview of the effect on the current route, which you must acknowledge with acknowledge_guard_raise=true.

[Webhooks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/docs/webhooks/) — Set up webhooks for landed and reverted hits.
