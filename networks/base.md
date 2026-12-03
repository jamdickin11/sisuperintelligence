# Arbitrage and agent bots on Base

Base combines cheap gas with heavy retail flow and one dominant ve(3,3) venue, Aerodrome. Its volatile pools throw off wide spreads that close within seconds, which is a good fit for agents and flashloan routes and a poor fit for slow parameterised bots.

## Gas profile

- **L2 execution gas**: 0.005–0.03 gwei
- **L1 data fee**: Dominated by calldata bytes
- **Cost per arb route**: 0.0002–0.0005 ETH
- **Cost per agent route**: 0.0003–0.0008 ETH

## Strategy fit on this chain

| Strategy | Verdict | Note |
|---|---|---|
| MEV sandwich | Works | Good — retail-heavy flow with wide tolerances. |
| Flashloan arbitrage | Works | Strong: cheap gas and Aerodrome spread. |
| Liquidation | Marginal | Aave on Base is smaller than on Arbitrum. |
| Agents | Works | Best chain on the platform for triangular agents. |

## Venues available

| Venue | AMM | Depth note |
|---|---|---|
| Aerodrome | V2 (volatile, stable) | Dominant ve(3,3) venue; wide spreads |
| Uniswap V3 | V3 | Secondary depth |
| SushiSwap | V2 | Legacy pairs |

## Lending markets

| Protocol | Parameters |
|---|---|
| Aave V3 | 5–15% bonus, eMode |
| Compound V3 | Single-asset books |

## Spread, then convergence

Aerodrome spreads are wide and short-lived. A bot does not need to find them — they are visible — it needs to land before other agents close them. That makes Base a throughput business: many attempts, cheap gas, small wins.

## Chain-specific quirks

- Aerodrome's volatile pools rebalance violently; slippage at size is the main risk.
- The sequencer is Coinbase-operated; a pause stalls the chain.
- Base has a high share of aggregator traffic, so tolerance on routed swaps is often wide.

## Setting up on this chain

1. **Fund the native token** — Gas is paid in the chain's native token. A bot cannot run from a wallet holding only stablecoins.
2. **Pick a venue and pair** — Use the venue list above; pairs outside it are not modelled correctly.
3. **Paper for a week** — The ledger will show whether gas or competition is the limit on this chain.
4. **Set the ceiling to the gas profile** — The profile above gives the band; start at its top and lower it once a week of paper shows wins.

## Questions

**Q: Is Aerodrome safe for a bot?**

A: It is established and audited, but its volatile pairs rebalance hard. Use a tight slippage guard per route.

**Q: Why agents instead of a bot?**

A: Because the spreads are found by many agents at once and the winner is whoever lands first with the best score, not whoever tuned a parameter.

[All networks](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/networks/) — Compare this chain against the others before committing.
