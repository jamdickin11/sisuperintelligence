# Atomic revert

If a flashloan route cannot repay the loan plus fee at execution, the whole transaction reverts: the loan never existed, the swaps never happened, nothing was spent on-chain. The loss is bounded to the RPC work and the missed block.

## What atomicity guarantees

- The loan is never outstanding between blocks.
- A partially executed route cannot exist.
- A price move against you reverts the bundle instead of leaving you long.
- Gas is only paid when the route lands.

## What it does not guarantee

| Cost | Where it lands | Size |
|---|---|---|
| RPC simulation | Your endpoint quota | One call per candidate route |
| Latency | Opportunity | Every reverted block |
| Missed hits | Ledger | The routes you did not take |
| Approval gas | On-chain, once per asset | 21k per approval, not per hit |

## Why a revert breaker matters

A bot that reverts 400 times an hour is burning RPC quota and its own patience. The revert breaker pauses it after five consecutive reverts and resumes after the next block with a fresh quote. Consecutive reverts usually mean the pool moved, the fee changed or the route is dead.

## The honest framing

Atomic revert makes flashloan arbitrage cheap to learn and cheap to run badly. It does not make it profitable. Profit comes from route discovery and gas discipline, and a bot with a permissive profit floor can land hundreds of tiny winning routes and still lose money to gas.

## Reading a revert-heavy ledger

A high revert rate with a positive net is fine on a cheap chain. On Ethereum, if more than about 60% of attempts revert, the route is too thin to cover the gas of the rare wins — raise the profit floor or move the bot.

[Compare strategies](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/compare/sandwich-vs-flashloan/) — Compare flashloan arbitrage against the other three strategies.
