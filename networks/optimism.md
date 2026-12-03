# Arbitrage and MEV bots on OP Mainnet

OP Mainnet shares Arbitrum's sequencer trade-off with thinner liquidity. Intra-chain sandwiching is marginal; the durable route is cross-rollup arbitrage against Base, where the same assets diverge across two cheap chains.

## Gas profile

- **L2 execution gas**: 0.01–0.05 gwei
- **L1 data fee**: Dominated by calldata bytes
- **Cost per sandwich hit**: 0.0002–0.0006 ETH
- **Cross-rollup route cost**: Bridge fee + both legs

## Strategy fit on this chain

| Strategy | Verdict | Note |
|---|---|---|
| MEV sandwich | Marginal | Marginal — thin flow and sequencer ordering. |
| Flashloan arbitrage | Works | Works intra-chain on Uniswap V3 and Velodrome pairs. |
| Liquidation | Marginal | Small books; Aave positions exist but are few. |
| Agents | Works | Best fit: cross-rollup routes OP ↔ Base. |

## Venues available

| Venue | AMM | Depth note |
|---|---|---|
| Uniswap V3 | V3 | Deepest venue |
| Velodrome V2 | V2 | ve(3,3) venue, volatile pools |
| SushiSwap | V2 | Secondary liquidity |

## Lending markets

| Protocol | Parameters |
|---|---|
| Aave V3 | 5–15% bonus, eMode |

## A two-chain business

Very little on OP Mainnet is worth a single-chain bot. The opportunities are differences between OP and Base on the same asset, which needs inventory on both chains or a bridge leg with exposure. That makes it an agent business, not a bot business.

## Chain-specific quirks

- The sequencer is centralised; outages pause the chain — park the bot.
- Velodrome's volatile pools produce wide spreads that close fast.
- Cross-rollup legs settle over minutes and cannot be atomic.

## Setting up on this chain

1. **Fund the native token** — Gas is paid in the chain's native token. A bot cannot run from a wallet holding only stablecoins.
2. **Pick a venue and pair** — Use the venue list above; pairs outside it are not modelled correctly.
3. **Paper for a week** — The ledger will show whether gas or competition is the limit on this chain.
4. **Set the ceiling to the gas profile** — The profile above gives the band; start at its top and lower it once a week of paper shows wins.

## Questions

**Q: Is OP Mainnet worth a bot on its own?**

A: Only for flashloan arbitrage in Velodrome pairs, and usually alongside Base.

**Q: What is the bridge latency to Base?**

A: Minutes, sometimes longer — too long for an atomic route, fine for a pre-positioned one.

[All networks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/) — Compare this chain against the others before committing.
