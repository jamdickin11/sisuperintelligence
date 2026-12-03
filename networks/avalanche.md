# Arbitrage and liquidation bots on Avalanche C-Chain

Avalanche C-Chain has fast finality and cheap gas, with liquidity concentrated in AVAX and stablecoin pairs. Trader Joe's bin architecture changes how slippage is modelled: the price moves in steps as bins are consumed, not smoothly.

## Gas profile

- **Base fee, typical**: 25–60 nAVAX
- **Cost per sandwich hit**: 0.005–0.02 AVAX
- **Cost per arb route**: 0.008–0.03 AVAX
- **Note**: Denominated in nAVAX on-chain

## Strategy fit on this chain

| Strategy | Verdict | Note |
|---|---|---|
| MEV sandwich | Marginal | Limited — flow is concentrated in a few pairs. |
| Flashloan arbitrage | Works | Works on AVAX-stable triangles with real depth. |
| Liquidation | Works | Aave and Benqi books exist; positions are few but large. |
| Agents | Works | Good for bin-aware routes on Trader Joe. |

## Venues available

| Venue | AMM | Depth note |
|---|---|---|
| Trader Joe V2 | V2 (bins) | Step-function slippage |
| Uniswap V3 | V3 | Secondary depth |
| Pangolin | V2 | Legacy pairs |

## Lending markets

| Protocol | Parameters |
|---|---|
| Aave V3 | 5–15% bonus |
| Benqi | Native lending market |

## Bins are not a curve

A constant-product model understates the cost of a swap that crosses bins: price steps up as each bin empties. The AMM field in the creator models this, so a slippage guard set for V2 means something different on Trader Joe — the guard checks bin boundaries, not the mid price.

## Chain-specific quirks

- Trader Joe bins move price in discrete steps — model slippage per bin boundary, not per reserve.
- nAVAX denomination trips gas estimators built for wei; use the chain's own units.
- Liquidity is concentrated: the top ten pairs carry most of the volume.

## Setting up on this chain

1. **Fund the native token** — Gas is paid in the chain's native token. A bot cannot run from a wallet holding only stablecoins.
2. **Pick a venue and pair** — Use the venue list above; pairs outside it are not modelled correctly.
3. **Paper for a week** — The ledger will show whether gas or competition is the limit on this chain.
4. **Set the ceiling to the gas profile** — The profile above gives the band; start at its top and lower it once a week of paper shows wins.

## Questions

**Q: Can a V2-slippage bot trade Trader Joe?**

A: It can, but the guard will be too loose. Set the AMM field to bins so the model matches the venue.

**Q: Which pairs are worth it?**

A: AVAX-stable triangles with depth above $200k, and liquidations on Aave or Benqi above $30k of debt.

[All networks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/) — Compare this chain against the others before committing.
