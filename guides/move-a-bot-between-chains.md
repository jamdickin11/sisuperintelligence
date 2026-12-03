# Move a bot between chains

A bot configuration exports as JSON and imports elsewhere, but a chain change is not a copy: gas units, token decimals, DEX addresses and slippage models all differ. Import and review, never import and start.

## Procedure

1. **Export the bot as JSON** — Wallet page, bot detail, Export.
2. **Import on the target chain** — Fields that are chain-specific are blanked for review: DEX, pair addresses, gas ceiling.
3. **Re-pick the venue** — A DEX on one chain does not exist on another. Pick from the target chain's list.
4. **Rescale the gas ceiling** — Copying a BSC ceiling to Ethereum gives a bot that never lands; the reverse overpays by 50×.
5. **Re-check the slippage model** — The AMM version may not exist on the target chain — V3 pairs need a different guard than V2.
6. **Re-paper for a week** — Real blocks on the new chain are not the same blocks. The ledger from the old chain does not transfer evidence.

## Fields that do not transfer

- DEX and venue addresses.
- Pair addresses (a namesake token on another chain has a different contract).
- Gas ceiling and tip strategy.
- Loan source — a source may not exist on the target chain.
- Slippage guard when the AMM model changes.

## Fields that do transfer

Strategy type, profit floor in USD, revert breaker, route allow-list intent, wallet and approval mode. The intent is portable; the addresses are not.

## Why re-paper

A BSC pool at 3 gwei and an Ethereum pool at 40 gwei are different economics even for the same pair and token. The ledger that justified the bot on chain one has no bearing on chain two.

> Namesake tokens. A token with the same ticker on another chain is a different contract. Confirm the address before importing a pair.

## Questions

**Q: Can one bot run on two chains?**

A: Not a single bot — nonce and gas collide. Two bots, one per chain, or an agent with per-leg bots.

**Q: Does the wallet move too?**

A: No. The wallet must hold the destination chain's native token for gas.

[Guide index](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/) — All eight guides, in reading order.
