# The bot creator, field by field

The creator takes six inputs and turns them into a bot: chain, DEX, AMM version, strategy, gas ceiling and slippage guard. Nothing is broadcast until you press Create Bot, and new bots start in paper mode.

## The six fields

| Field | Values | What it changes |
|---|---|---|
| Chain | 7 EVM chains | Which RPC, which gas model, which lending markets are in scope |
| DEX | Uniswap, PancakeSwap, QuickSwap and others | Which pool set the bot can quote against |
| AMM version | V3, V2, StableSwap | How slippage is modelled — concentrated liquidity needs a tighter guard |
| Strategy | Arb, sandwich, liquidation, agent | What the bot looks for and how it bids |
| Gas ceiling | gwei | The highest bid the bot will place, per hit |
| Slippage guard | basis points | The largest price move the bot will accept on a leg |

## Why AMM version is a separate field

V3 concentrated liquidity and V2 constant product pools fail differently. A V2 pool slides linearly with size; a V3 pool can slide almost not at all until it crosses a tick, then violently. The creator uses the AMM field to pick the slippage model, so the guard means the same thing on both.

## Safe starting values

- **Ethereum gas ceiling**: 35–50 gwei
- **BSC gas ceiling**: 3–5 gwei
- **Polygon / Base gas ceiling**: 30–60 gwei
- **Arbitrum / OP gas ceiling**: 0.05–0.2 gwei
- **Slippage guard, V2**: 50 bps
- **Slippage guard, V3**: 20 bps
- **Profit floor**: $1.00 while learning

> Paper first. Leave paper mode on for at least a week. The simulator replays real blocks, so you see which hits you would have won, which you would have lost to gas and which you would have been outbid on.

## What Create Bot does

- Validates the pair set against the DEX and AMM you chose.
- Quotes the route at your size and shows expected gas, slippage and break-even.
- Writes the bot, starts it in paper mode and puts it on the dashboard with an empty ledger.
- Holds it there until you flip the paper switch off.

## Deep links

A creator link carries the selection in the query string, so you can bookmark or share a configuration. For example /bot-creator/?dex=pancakeswap&amp;amm=v3&amp;strategy=sandwich opens the creator ready to go on BSC.

**Q: Can a bot trade two DEXs at once?**

A: A bot has one primary DEX, but an arbitrage or agent bot quotes a second venue for the exit leg. The second venue is chosen by the route scorer, not by you, and is shown before deployment.

**Q: How many bots can I run?**

A: Unlimited in paper mode. Pro allows 10 live bots; Scale is unlimited.

**Q: Can I copy a bot from another wallet?**

A: Yes, as JSON. Keys never travel — only the configuration does.

[Open the creator](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/#cross-slot) — Build your first bot against the live feed.
