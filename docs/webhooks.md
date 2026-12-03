# Webhooks

Webhooks post bot events to your URL. Delivery is at-least-once and signed; deduplicate on the event id and verify the signature before parsing.

## Events

| Event | Fires when |
|---|---|
| bot.landed | A hit landed and the ledger row is final |
| bot.reverted | An attempt reverted |
| bot.paused | A guard tripped the breaker |
| bot.resumed | The breaker cleared |
| simulation.complete | A simulation finished |

## Payload

```
{
  "id": "evt_01HX...",
  "type": "bot.landed",
  "created_at": "2026-12-03T09:20:11Z",
  "bot_id": "bot_7fk2",
  "chain": "bsc",
  "net_usd": 4.18,
  "tx": "0x9c..."
}
```
## Signature

The X-ArbAI-Signature header is t=&lt;unix&gt;,v1=&lt;hex&gt;, an HMAC-SHA256 over t + '.' + body with your endpoint secret. Reject anything older than five minutes.

```
const sig = req.headers['x-arbai-signature'];
const [t, v1] = sig.split(',').map(s => s.split('=')[1]);
const expected = crypto.createHmac('sha256', SECRET).update(`${t}.${req.rawBody}`).digest('hex');
if (expected !== v1) return res.status(401).end();
```
## Retries

A non-2xx response is retried six times with backoff over about an hour, then dropped. The event stays readable in the dashboard for seven days.

## Deduplicate

Delivery can repeat. Key on event.id and ignore a repeat. Do not key on the transaction — one bundle can produce several events.

[API](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/docs/api/) — See the endpoint that lists events.
