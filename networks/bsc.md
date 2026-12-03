# Arbitrage and MEV bots on BNB Smart Chain

BNB Smart Chain is the cheapest place to learn a strategy that needs repetition. Blocks are fast, retail flow is heavy, and one DEX dominates: PancakeSwap. The trade is smaller value per hit against gas that is a rounding error.

## Gas profile

- **Base fee, typical**: 0–1 gwei
- **Priority tip**: 0–1 gwei
- **Cost per sandwich hit**: 0.00005–0.0001 BNB
- **Cost per arb route**: 0.0001–0.0002 BNB

## Strategy fit on this chain

| Strategy | Verdict | Note |
|---|---|---|
| MEV sandwich | Works | The best chain for it: cheap gas, heavy retail flow, wide tolerances. |
| Flashloan arbitrage | Works | Viable at small sizes; the pool set is concentrated on PancakeSwap. |
| Liquidation | Works | Venus books are thick and gas is negligible; competition is heavy. |
| Agents | Works | Triangular routes clear at a few dollars — the cheapest chain for agents. |

## Venues available

| Venue | AMM | Depth note |
|---|---|---|
| PancakeSwap V3 | V3 | Dominant venue; concentrated liquidity |
| PancakeSwap V2 | V2 | Legacy pairs, linear slippage |
| Biswap | V3, V2 | Secondary venue, thinner |
| Thena | V3 | ve(3,3) venue, volatile pools |

## Lending markets

| Protocol | Parameters |
|---|---|
| Venus | 10% bonus, 50% close factor, forked Aave |

## Concentration cuts both ways

PancakeSwap's dominance makes route discovery simple and competition brutal. A spread on a PancakeSwap pair is found by every BSC bot in the same second, so the durable edges are cross-venue triangles to Biswap or Thena, not single-pool spreads.

## Chain-specific quirks

- BSC's short block time means state is stale within a block or two; re-read reserves on every attempt.
- PancakeSwap V3 tick spacing is coarser than Uniswap V3; slippage steps across a tick are larger.
- A single dominant DEX means most route discovery starts and ends on PancakeSwap.

## Setting up on this chain

1. **Fund the native token** — Gas is paid in the chain's native token. A bot cannot run from a wallet holding only stablecoins.
2. **Pick a venue and pair** — Use the venue list above; pairs outside it are not modelled correctly.
3. **Paper for a week** — The ledger will show whether gas or competition is the limit on this chain.
4. **Set the ceiling to the gas profile** — The profile above gives the band; start at its top and lower it once a week of paper shows wins.

## Questions

**Q: Is gas ever a problem on BSC?**

A: Rarely. The problem is competition — the same cheap gas that lets you run 400 attempts an hour lets everyone else too.

**Q: Which pairs see the most sandwich attempts?**

A: Newly listed mid-caps on PancakeSwap V2 with 3–5% tolerances on aggregator routes.

[All networks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/) — Compare this chain against the others before committing.
