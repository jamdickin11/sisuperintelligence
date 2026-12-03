# Set a gas ceiling

The gas ceiling is the bid above which the bot stops. It has to be high enough to win races and low enough that a losing hit does not cost more than the win is worth.

## Procedure

1. **Read the chain's median** — From the gas oracle, not from a friend's screenshot. Take the trailing hour's median.
2. **Start at median × 1.2** — A bid 20% above median wins against unmotivated bots and stays affordable.
3. **Cap at a fifth of expected value** — If expected extraction is $50, a $10 bid is the ceiling. Above that a win is a loss.
4. **Raise it only if outbid is high** — If the outbid rate is above 50% and the net is positive, raise by 0.1× median per week.
5. **Lower it when gas spikes** — During a spike, the median is not a fair price — the ceiling should track the spike or the bot should park.

## Ceilings by chain

| Chain | Median (typical) | Start ceiling |
|---|---|---|
| Ethereum | 8–60 gwei | 35–50 gwei |
| BSC | 0–1 gwei | 3–5 gwei |
| Polygon PoS | 30–80 gwei | 50–60 gwei |
| Arbitrum One | 0.01–0.05 gwei | 0.2 gwei |
| OP Mainnet | 0.01–0.05 gwei | 0.2 gwei |
| Base | 0.005–0.03 gwei | 0.15 gwei |
| Avalanche C | 25–60 nAVAX | 60 nAVAX |

## The ceiling is not a bid

The bot bids under the ceiling according to the value at stake; the ceiling is only a stop. A bot that always bids at the ceiling overpays on small victims.

## A ceiling that is too low

A low ceiling is not free: the bot loses races and its outbid rate rises. A ceiling of 10 gwei on Ethereum in a 60 gwei hour means the bot submits into a block with no reason to include it.

> Never set a ceiling you cannot afford. A ceiling applies to every attempt that lands. Check it against the wallet balance, not against the profit forecast.

## Questions

**Q: Can the bot exceed the ceiling?**

A: No. It skips the hit instead.

**Q: Should the ceiling differ per strategy?**

A: Yes — a liquidation bonus is fixed, so its ceiling can be a fraction of the bonus; an arb needs a fraction of the spread.

[Guide index](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/) — All eight guides, in reading order.
