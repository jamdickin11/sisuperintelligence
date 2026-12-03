# How a sandwich executes

A sandwich is three transactions in one bundle: buy, then the victim's swap, then sell. Each step has a failure mode. This page walks the sequence so you can see where a bot loses.

## Step 1 — detection

The bot watches for a pending swap above a size threshold on a pool it is pinned to. Size is estimated from the transaction's input amount and the pool reserves; the extractable value is capped by the victim's slippage tolerance, not by their size alone.

## Step 2 — sizing the front-run

The front-run must be big enough to move the price to the victim's limit, and small enough that the exit still clears. Oversizing pushes the victim's fill past their tolerance and the victim's transaction reverts, which reverts the whole bundle. The bot solves for the size that maximises profit inside the tolerance, then rounds down.

## Step 3 — the bid

The bid is set against the value at stake. A $12 opportunity does not justify a 200 gwei bid. The creator's gas ceiling is the hard stop; the bidder stays under it and under a fraction of expected profit.

## Step 4 — back-run and exit

The exit sells the front-run amount back. If the victim's swap consumed a different tick range than modelled — a V3 pool crossing a tick, an aggregator splitting the route — the exit slippage can exceed the guard. The bundle reverts and the bot loses only the RPC work.

## Where sandwiches fail

| Step | Failure | Who pays |
|---|---|---|
| Detection | Threshold too low — trivial victims | Gas on every hit |
| Sizing | Over-size — victim reverts inside the bundle | Nothing on-chain |
| Bid | Outbid by a faster searcher | Nothing, the bundle is dropped |
| Exit | Slippage above guard | Nothing on-chain |
| Timing | Victim lands in a different block | Nothing on-chain, the bundle is stale |

Notice that most failures cost nothing on-chain: the bundle simply does not land. The real cost of a losing sandwich bot is opportunity and RPC latency, not gas burned.

## Reading a sandwich ledger

The ledger records hits attempted, hits landed, gross extracted, gas paid and net. A profitable week has a low attempted-to-landed ratio guard — the guard is what stops the bot chasing marginal victims while gas is high.

[Bundles and relays](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/mev-sandwich/bundles-and-relays/) — See how bundles and private relays change the race.
