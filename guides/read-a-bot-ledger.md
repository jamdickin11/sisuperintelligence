# Read a bot ledger honestly

A ledger with a positive net can still be a losing bot. The ratios underneath tell you whether the net came from an edge or a lucky block.

## Procedure

1. **Read gross and gas before net** — A net of $40 with $38 of gas is a $2 edge. That bot dies on the next spike.
2. **Check the attempt count** — Attempts per landed hit is the selectivity measure. Fewer attempts per hit means a better profit floor.
3. **Check the outbid rate** — Outbid divided by attempts. Over 50% on a sandwich bot means the pool is too contested.
4. **Check the revert rate** — Reverts divided by attempts. On Ethereum above 60% means the route is too thin for the gas.
5. **Look for drawdown clusters** — Three losing blocks in a row is normal. Ten is a regime change.
6. **Compare against the profit floor** — If landed hits are mostly at the floor, the bot is finding marginal value only.

## The columns

| Column | Meaning | Good direction |
|---|---|---|
| Attempts | Candidate routes quoted | Context for every other column |
| Landed | Bundles that included | Up |
| Outbid | Lost to another searcher | Down |
| Reverted | Simulated and rejected | Down on expensive chains |
| Gross | Extracted value before cost | Up |
| Gas | Spent on landed hits | Down relative to gross |
| Net | Gross minus gas minus fees | Up |
| Drawdown | Longest run of negative blocks | Short |

## Lucky weeks

A single large victim can carry a week's net on a sandwich bot. Two checks expose it: net per landed hit without the largest hit, and whether the bot still nets when you exclude the top block. If it does not, the edge is one whale, not the bot.

## What a good week looks like

On a cheap chain, a flashloan bot with 300 attempts, 40 landed, a 3% revert rate and a net roughly ten times gas is a reasonable week. On Ethereum, fewer attempts, higher gross per hit, and net at least double gas — otherwise the bot is working for the block builder.

## Questions

**Q: Is a 100% win rate good?**

A: Only if the win rate is measured on landed hits. 100% landed with 5,000 attempts is not selectivity, it is a loose floor.

**Q: How often should I review?**

A: Weekly. Daily review invites tuning inside noise.

[Guide index](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/) — All eight guides, in reading order.
