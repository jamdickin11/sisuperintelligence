# Arbitrage and MEV bots on Arbitrum One

Arbitrum One is fast and cheap, but the sequencer orders transactions first-come and the L1 data fee is priced on calldata size. Both compress the sandwich window and make gas estimation a first-class concern rather than a rounding error.

## Gas profile

- **L2 execution gas**: 0.01–0.05 gwei
- **L1 data fee**: Dominated by calldata bytes
- **Cost per sandwich hit**: 0.0002–0.0006 ETH
- **Data fee share of cost**: 60–80%
- **Cheap window**: Always — the L1 fee is the variable

## Strategy fit on this chain

| Strategy | Verdict | Note |
|---|---|---|
| MEV sandwich | Marginal | Harder: first-come ordering means the victim's own arrival is the deadline. |
| Flashloan arbitrage | Works | Good fit at mid-size routes; the L1 fee is the limit. |
| Liquidation | Works | Good on Aave and Compound books; positions are large. |
| Agents | Works | Strong for cross-rollup routes against Base and OP. |

## Venues available

| Venue | AMM | Depth note |
|---|---|---|
| Uniswap V3 | V3 | Deepest venue |
| Camelot V3 | V3 | Native venue, volatile pairs |
| SushiSwap | V2 | Secondary liquidity |
| Balancer | Weighted | Multi-asset, zero-fee loans on some pools |

## Lending markets

| Protocol | Parameters |
|---|---|
| Aave V3 | 5–15% bonus, eMode |
| Compound V3 | Single-asset books |

## The data fee is the real gas

On Arbitrum, compute is nearly free and calldata is not. Three hops with verbose calldata can cost more than ten on-chain operations with short ones. Route length trades against gas in the opposite direction to Ethereum.

## Chain-specific quirks

- The L1 data fee is charged per byte of calldata; a route with long calldata costs more than the compute suggests.
- Sequencer ordering is first-come, so the sandwich race becomes an arrival race, not a bid race.
- A sequencer outage means no blocks — park the bot rather than revert into a queue.

## Setting up on this chain

1. **Fund the native token** — Gas is paid in the chain's native token. A bot cannot run from a wallet holding only stablecoins.
2. **Pick a venue and pair** — Use the venue list above; pairs outside it are not modelled correctly.
3. **Paper for a week** — The ledger will show whether gas or competition is the limit on this chain.
4. **Set the ceiling to the gas profile** — The profile above gives the band; start at its top and lower it once a week of paper shows wins.

## Questions

**Q: Can I sandwich on Arbitrum?**

A: Yes, but the victim's transaction usually lands in arrival order. The window is one block, not a mempool.

**Q: Why is my gas estimate so high?**

A: The L1 data fee. Calldata length drives it; shorten the route or use fewer hops.

[All networks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/) — Compare this chain against the others before committing.
