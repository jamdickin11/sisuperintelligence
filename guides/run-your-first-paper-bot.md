# Run your first paper bot

Paper mode runs a strategy against real blocks and records what it would have done without broadcasting anything. It is the cheapest way to find out whether a pool, a chain and a gas band are worth a real bot.

## Procedure

1. **Pick one chain and one pair** — Start on BSC, Polygon or Base and a pair with steady traffic. Write the pair address down; you will compare it later.
2. **Create the bot in paper mode** — Leave the paper switch on. Set the gas ceiling to the chain's median and the slippage guard to 50 bps on a V2 pool.
3. **Let it run for seven days** — Do not tune it every hour — a week of real blocks is the sample. The bot tries, reverts and gets outbid while you sleep.
4. **Export the ledger** — CSV: attempts, landed, outbid, reverted, gross, gas and net.
5. **Read the three numbers** — Outbid rate, revert rate and net per landed hit. If outbid is above 50% the pool is too contested; if revert is above 60% on Ethereum, gas is too high.
6. **Only then go live** — Turn paper off with a profit floor above gas plus fees.

## What paper mode actually does

It replays the last 2,000 blocks, re-quotes every candidate at the state of that block and records a hypothetical execution. It does not use a testnet, so the prices, depths and gas are what really happened.

## Why a week

A day gives you one market regime. A week spans a weekday, a weekend, a gas spike and a quiet night. The rate you measure over a week is the rate you will get, and tuning inside the first day makes it a self-fulfilling sample.

## What to watch for

- A bot that attempts 2,000 times and lands 12 is chasing marginal victims — raise the profit floor.
- A bot that never reverts on a volatile pool is probably not quoting the pool deeply enough.
- Outbid rate climbing week over week means new competition arrived; the pool is getting efficient.

## The mistake that wastes the week

Changing the strategy halfway. If you switch from sandwich to arb on day three, the ledger mixes two businesses and no ratio is meaningful. Run one strategy for one week.

## Questions

**Q: Does paper mode cost anything?**

A: No. It runs on the host, uses reads only and broadcasts nothing.

**Q: Can I paper on a testnet?**

A: Yes on Sepolia and Base Sepolia, but prices there are meaningless — use mainnet state for a real sample.

**Q: How many paper bots can I run?**

A: Unlimited.

[Guide index](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/) — All eight guides, in reading order.
