# Arbitrage and flashloan bots on Polygon PoS

Polygon PoS has gas under a cent, which changes what counts as an opportunity. A $3 triangle becomes worth taking, and a $20 liquidation call is viable. The constraint moves from gas to liquidity depth.

## Gas profile

- **Base fee, typical**: 30–80 gwei
- **Cost per sandwich hit**: 0.01–0.03 POL
- **Cost per arb route**: 0.02–0.05 POL
- **Effective USD cost per hit**: $0.02–$0.10

## Strategy fit on this chain

| Strategy | Verdict | Note |
|---|---|---|
| MEV sandwich | Works | Works at small sizes; retail flow is thinner than BSC. |
| Flashloan arbitrage | Works | The strongest fit on Polygon: cheap gas makes triangles viable. |
| Liquidation | Marginal | Venus and Aave-v3-Polygon depth is concentrated; positions are smaller. |
| Agents | Works | Cheapest chain for triangular agents after BSC. |

## Venues available

| Venue | AMM | Depth note |
|---|---|---|
| QuickSwap V3 | V3 | Dominant venue; concentrated liquidity |
| QuickSwap V2 | V2 | Legacy pairs |
| Uniswap V3 | V3 | Secondary depth |
| Balancer | Weighted | Multi-asset, zero-fee loans on some pools |

## Lending markets

| Protocol | Parameters |
|---|---|
| Aave V3 | 5–15% bonus, eMode |
| Venus (Polygon) | 10% bonus |

## Cheap gas, thin depth

The failure mode on Polygon is not gas, it is size. A triangle that looks profitable at $2,000 is often wiped out by slippage at $20,000, because the pools are shallow. Size the route to the depth, not to the loan cap.

## Chain-specific quirks

- Gas is denominated in POL; a wallet needs POL even for a bot that trades stablecoins.
- Pool depth per pair is lower than Ethereum or BSC, so slippage models matter more than gas.
- The MATIC→POL migration changed the gas token; older tooling still refers to MATIC.

## Setting up on this chain

1. **Fund the native token** — Gas is paid in the chain's native token. A bot cannot run from a wallet holding only stablecoins.
2. **Pick a venue and pair** — Use the venue list above; pairs outside it are not modelled correctly.
3. **Paper for a week** — The ledger will show whether gas or competition is the limit on this chain.
4. **Set the ceiling to the gas profile** — The profile above gives the band; start at its top and lower it once a week of paper shows wins.

## Questions

**Q: Is Polygon cheap enough for a first bot?**

A: Yes, for flashloan arbitrage and agents. Gas is a fraction of a cent, so a learning bot does not burn capital.

**Q: Which depth should I look for?**

A: At least 10× your intended route size on the exit venue, ideally 20×.

[All networks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/) — Compare this chain against the others before committing.
