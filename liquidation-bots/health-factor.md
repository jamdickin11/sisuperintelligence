# Health factor

Health factor is the collateral value adjusted for each asset's liquidation threshold, divided by the debt. At 1.0 or below, a position can be liquidated. The bot watches it per position and fires only when the call is valid at execution.

## The formula

Health factor = Σ(collateral × liquidation threshold) ÷ debt. A 1.5 health factor means the collateral could fall 33% before the position is liquidatable. The threshold per asset is set by the protocol's risk parameters, not by the borrower.

## Why the bot uses a margin

Waiting for exactly 1.0 means competing with every other bot at the same instant. A watcher set at 1.05 finds positions a minute or two early, which is enough to prepare the call and price the gas, but not to fire — firing early burns gas on a call that will revert.

## Oracle lag is the trap

The health factor a bot reads comes from an oracle price, and the oracle can lag the market. A position at 1.02 on a stale oracle can already be liquidatable at the true price, so a call lands while the position still looks healthy to every other bot. Equally, a position at 0.98 can revert if the market bounced before the block.

## Reading it in the dashboard

| Band | Meaning | Bot behaviour |
|---|---|---|
| Above 1.5 | Safe | Watch only |
| 1.2–1.5 | At risk | Alert |
| 1.05–1.2 | Near threshold | Prepare and price the call |
| Below 1.05 | Imminent | Fire with the current gas bid |
| Below 1.0 | Liquidatable | Fire now or the race is lost |

## Close factor and partial liquidations

A liquidation does not have to close the whole position. The close factor caps how much of the debt can be repaid in one call — 50% on Aave. A bot can repay the maximum and leave the borrower with a remainder, or repay less to keep the position liquidatable for a second call.

[Protocols](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/liquidation-bots/protocols/) — Compare protocol parameters before you pick a market.
