# Managed platform vs DIY bot

A DIY bot gives you the last millisecond and full control. A managed platform gives you a working bot today. The trade is real: latency and control against time and maintenance.

|  | DIY bot | Managed platform |
|---|---|---|
| Time to first bot | Days to weeks | Minutes |
| Latency ceiling | Your node and your block builder | Shared relay, good but not best |
| Maintenance | You: forks, routers, gas, RPC | Vendor |
| Custom logic | Unlimited | SDK on Scale |
| Cost | Node, RPC, engineering time | Plan fee |
| Failure mode | You debug it at 3am | You report it |

## You should DIY if

- You need sub-50 ms latency and run your own node.
- Your strategy is unusual enough that no preset fits.
- You already maintain a searcher and only want another venue.

## You should use a platform if

- You want to learn the strategies on real data first.
- You cannot commit to node upkeep and router forks.
- You need the ledger, the guards and the relay more than the last millisecond.

## The middle ground

Start on a platform to learn which strategy and pool are worth it. If the ledger says you are losing to latency rather than to gas, that is the signal to move to your own infrastructure — not before.

## What a platform cannot fix

A bad pool. If the pool is over-arbed or the flow is thin, no dashboard will make a bot profitable there. The pool choice is the largest single variable and it stays yours.

[Security](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/security/) — Read the security model before you connect a wallet.
