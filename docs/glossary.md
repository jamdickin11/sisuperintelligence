# Glossary

Terms as ArbAI uses them, defined once so a page can refer here instead of redefining them.

- **AMM**: Automated market maker. A pool that prices swaps by formula rather than by order book. Version matters: V2 prices linearly with reserves, V3 prices per tick.
- **Back-run**: The third leg of a sandwich: selling after the victim's swap has moved the price.
- **Basis point (bps)**: One hundredth of a percent. 50 bps = 0.5%.
- **Bundle**: An ordered group of transactions that must land together in one block or not at all.
- **Close factor**: The maximum share of a borrower's debt a single liquidation can repay, typically 50%.
- **Flashloan**: A loan opened and repaid inside one transaction. Uncollateralised because it cannot exist across blocks.
- **Front-run**: The first leg of a sandwich: buying before a pending victim swap.
- **Gas ceiling**: The highest bid a bot will place, in gwei. A hard stop, not a target.
- **Health factor**: Collateral value weighted by liquidation thresholds, divided by debt. At or below 1.0 a position is liquidatable.
- **Liquidation bonus**: The discount at which a liquidator receives collateral, typically 5–15%.
- **MEV**: Maximal extractable value. Value obtainable by choosing transaction order inside a block.
- **Private relay**: A service that holds a bundle hidden from the public mempool until a block is built.
- **Profit floor**: The minimum USD value below which a bot skips an opportunity.
- **Revert breaker**: A guard that pauses a bot after N consecutive reverts.
- **Slippage guard**: The largest price move a bot will accept on a leg, in bps, checked against the AMM's own model.
- **Slippage tolerance**: The limit a swapper signs on their own transaction; the ceiling on what can be extracted from them.
- **Tick**: A discrete price step in a concentrated-liquidity AMM. Slippage jumps at tick boundaries.
- **Triangle**: A three-token route that closes back at the starting asset inside one chain.

## Terms ArbAI does not use

- "Guaranteed profit" — every strategy loses sometimes.
- "Passive income" — a bot needs tuning and a gas budget.
- "Risk-free" — atomic revert bounds loss, it does not remove it.

[Strategies](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/strategies/) — Read the strategy hub with these terms in hand.
