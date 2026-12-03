# Arbitrage and MEV bots on Ethereum mainnet

Ethereum mainnet is where the largest opportunities live and where the most bots compete for them. A sandwich hit costs 180k–260k gas against a $25–$35 gas bill at 40 gwei, and every searcher on the pool sees the same target, so private bundle submission is not optional.

## Gas profile

- **Base fee range, typical**: 8–60 gwei
- **Priority tip**: 1–3 gwei
- **Cheap window**: Sunday 02:00–06:00 UTC
- **Expensive window**: US market open, 14:00–17:00 UTC

## Strategy fit on this chain

| Strategy | Verdict | Note |
|---|---|---|
| MEV sandwich | Marginal | Works above about $200 of extracted value per hit. Below that gas wins. |
| Flashloan arbitrage | Marginal | Needs a margin of roughly $90 gross to clear gas and loan fee. |
| Liquidation | Works | Viable on Aave positions above ~$50k of debt; smaller calls do not pay. |
| Agents | Marginal | Tripangular routes under $1,000 rarely clear gas. Larger routes only. |

## Venues available

| Venue | AMM | Depth note |
|---|---|---|
| Uniswap V3 | V3 | Deepest pool set; fee tiers 5–100 bps |
| Uniswap V2 | V2 | Legacy pairs; linear slippage |
| SushiSwap | V2 | Secondary liquidity, thinner |
| Curve | StableSwap | Stable pairs; near-flat until imbalance |
| Balancer | Weighted | Multi-asset pools; zero-fee flashloans on some |

## Lending markets

| Protocol | Parameters |
|---|---|
| Aave V3 | 5–15% bonus by asset, eMode supported |
| Compound V3 | Single-asset books, 100% close factor |
| Euler V2 | Vault model, rising in depth |

## Block space is the constraint

At 12-second slots, a sandwich bundle must be ready inside roughly 100 ms of the victim appearing, or the block is gone. That is why Ethereum sandwiching is a relay and latency business, not a parameter-tweaking business.

## Chain-specific quirks

- Base fee moves in 12.5% steps per block; a bid set at 40 gwei can be stale in three blocks.
- Revert protection: simulate against the latest block header, never a cached state.
- Bundles go to a builder through a relay; a public mempool bid is seen and outbid in seconds.

## Setting up on this chain

1. **Fund the native token** — Gas is paid in the chain's native token. A bot cannot run from a wallet holding only stablecoins.
2. **Pick a venue and pair** — Use the venue list above; pairs outside it are not modelled correctly.
3. **Paper for a week** — The ledger will show whether gas or competition is the limit on this chain.
4. **Set the ceiling to the gas profile** — The profile above gives the band; start at its top and lower it once a week of paper shows wins.

## Questions

**Q: Can I sandwich small trades on Ethereum?**

A: Only with a flashloan and low gas. A $500 victim at 40 gwei offers about $1.50 of extractable value against $30 of gas.

**Q: Is Ethereum the right first chain?**

A: For learning, no — gas is too expensive. For a bot that has already proven a pool, yes, because the value per hit is larger.

[All networks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/) — Compare this chain against the others before committing.
