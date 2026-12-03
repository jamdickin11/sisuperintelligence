# Protocols

Every lending protocol has its own bonus, close factor, oracle and asset model. A bot tuned for one will not behave the same on another, and the parameters decide whether a call is worth the gas.

## What differs

| Protocol | Model | Bot impact |
|---|---|---|
| Aave V3 | Multi-collateral, eMode, 5–15% bonus | eMode positions liquidate with a different threshold |
| Compound V3 | One borrow asset, 100% close factor | Full-position calls, cheaper per position |
| Venus | Forked Aave, 10% bonus on BSC | Thicker BSC books, cheaper gas |
| Euler V2 | Vault-based, variable close factor | Vault-specific parameters, more reading |

## Oracles

Aave and Venus use Chainlink aggregators with heartbeat and deviation guards. Compound uses its own feeds. The index detail matters: an aggregator can be pinned to a single DEX price and lag a wider move, which shifts when a call is valid.

## Collateral you receive

On Aave, up to eight collaterals can back one position and the seized asset is chosen by the borrower's debt mix and the close factor. A bot can be pinned to one collateral to keep the received asset predictable — smaller opportunities, cleaner accounting.

## Which market to start on

Venus on BSC: cheap gas, a high bonus, one collateral per position and a chain with enough flow to see calls weekly. Aave V3 on Arbitrum second — real volume, low gas. Aave on Ethereum only for positions large enough to carry $50 of gas.

[Health factor](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/liquidation-bots/health-factor/) — Read health factor bands and bot behaviour.
