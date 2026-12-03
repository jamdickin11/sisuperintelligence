# Approve a token safely

A bot needs an allowance to swap. ArbAI requests an exact amount by default. Infinite approvals save gas but leave a standing allowance that a router bug or a stale contract can draw on later.

## Procedure

1. **Pick the approval mode** — Exact-amount (default) or infinite (per-wallet switch on Pro).
2. **Approve the minimum** — For a first bot, approve only the amount of one hit at your size.
3. **Reuse where possible** — An arb bot on the same pair reuses the allowance; re-approving every execution costs 21k gas each time.
4. **Review approvals monthly** — The wallet page lists every live allowance with the spender and the remaining amount.
5. **Revoke what you do not use** — Set to zero from the wallet page; there is no fee beyond gas.

## What an allowance is

An ERC-20 allowance lets a spender address move up to N tokens from your wallet without another signature. The bot's router is the spender. An exact-amount approval expires when the amount is used up.

## The trade

| Mode | Gas | Risk |
|---|---|---|
| Exact amount | 21k per approval | Bounded — a bug can only take what is approved |
| Infinite | 21k once | Unbounded until revoked — anything with the allowance can drain the token |

## The number that matters

Approve for one hit's worth at your size, not the whole balance. A flashloan arbitrage bot needs no user capital at all, so its approval can be tiny.

## Revocation

Revoke from the wallet page, or set the allowance to 1 wei as the standard trick if the token does not support zero. Revocation costs gas — do it in a cheap window.

## Questions

**Q: Do I approve every pair?**

A: No. An approval is per token, not per pair. Approve the token you trade and the bot reuses it on every pair that token appears in.

**Q: What if a token has a fee on transfer?**

A: Approvals still work, but the transferred amount is less than approved. The bot sizes against the net amount.

[Guide index](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/) — All eight guides, in reading order.
