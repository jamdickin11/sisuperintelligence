# What a bot costs

A bot's cost is gas per landed hit multiplied by hits attempted. The units below are typical per strategy; the USD figure depends entirely on the chain and the hour.

| Operation | Gas units | Note |
|---|---|---|
| Sandwich bot, 1 pool, Ethereum | 180k–260k | Two swaps against the victim's route. Most hits are outbid. |
| Triangular flashloan arb, 3 hops | 320k–520k | Three swaps plus loan open/close. Reverts are free on-chain but cost RPC calls. |
| Liquidation call, Aave V3 | 220k–400k | Depends on collateral assets seized and debt repaid. |

## USD by chain

| Chain | Native cost | USD at mid-2026 prices | Verdict |
|---|---|---|---|
| Ethereum | 0.007–0.011 ETH | $25–$38 | Only above ~$200 extracted |
| BSC | 0.00005–0.0001 BNB | $0.03–$0.07 | Small hits viable |
| Polygon PoS | 0.01–0.03 POL | $0.02–$0.07 | Small hits viable |
| Arbitrum One | 0.0002–0.0006 ETH | $0.70–$2.20 | L1 data fee dominates |
| OP Mainnet | 0.0002–0.0006 ETH | $0.70–$2.20 | Same as Arbitrum |
| Base | 0.0002–0.0006 ETH | $0.70–$2.20 | Cheap, competitive |
| Avalanche C | 0.005–0.02 AVAX | $0.15–$0.60 | Mid-range |

## What moves the number

- Route length — every extra hop is roughly +80k gas.
- Collateral assets seized in a liquidation — more assets, more transfers.
- Approvals — 21k each if the bot re-approves per execution.
- Chain congestion — the same units cost far more in a spike.
- Calldata size on the rollups — the L1 data fee is charged per byte.

## Failed hits

A reverting bundle usually costs nothing on-chain because no leg lands: a sandwich bundle is atomic and an arb route reverts the whole call. The cost is RPC work and the block you missed, not gas.

> The ceiling is the control. Gas units are fixed by the route; the price is not. Set the ceiling against the value at stake, never against the median alone.

**Q: Is there a per-bot fee?**

A: No. You pay the plan, gas, and on Scale the profit fee.

**Q: Why is Ethereum 500× BSC?**

A: Gas price, not units. The same route costs the same units on both.

**Q: Can I cap total daily gas?**

A: Yes, as a wallet-level guard above the per-bot ceiling.

[Gas ceiling guide](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/set-a-gas-ceiling/) — Set a ceiling that fits your chain.
