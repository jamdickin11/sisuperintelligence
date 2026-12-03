# Bundles and private relays

A public mempool bot sees your bid the moment you submit it and outbids you. A private relay holds the bundle until the block is built, so the only thing that matters is the bid you already committed.

## What a bundle is

A bundle is an ordered group of transactions that must land together in one block. If any transaction reverts, the whole bundle is discarded. Validators are paid a share of the block's value to include a chosen bundle ahead of others.

## What a relay gives you

|  | Public mempool | Private relay |
|---|---|---|
| Visibility of your bid | Immediate | Hidden until the block |
| Outbid window | Seconds | None after submission |
| Atomicity | None — legs can land apart | Guaranteed by the bundle |
| Cost | Gas only | Gas + relay share |

## What a relay does not give you

- It does not make you faster than another searcher who also sees the victim.
- It does not guarantee inclusion — an uncompetitive bid is dropped.
- It does not protect against a validator running its own searcher.
- It does not hide the victim's transaction from anyone else.

## When a relay is worth it

When the value at stake is larger than the relay share plus the gas. On a $200 opportunity a 5% relay share is $10 and the gas is $30: still worth it, because a public bid would be outbid. On a $20 opportunity on BSC, a public bid with cheap gas is often fine.

## Relay selection

ArbAI relays to the builder set with the best inclusion over the trailing 1,000 blocks, per chain, and rotates on misses. Relay choice is automatic on Pro and above; a manual endpoint is available on Scale.

[How it executes](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/mev-sandwich/how-it-works/) — Read the failure modes before you bid.
