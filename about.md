# About ArbAI

ArbAI is a landing page and a dashboard for four bot strategies — sandwich, flashloan arbitrage, liquidation and agents — across seven EVM chains. It is a demo build: the structure is real, the figures are simulated unless labelled.

## What it does

- Builds a bot from six controls, no code.
- Runs it in paper mode against real blocks.
- Broadcasts on Pro and above with your wallet.
- Keeps a per-bot ledger of every attempt and cost.

## What it is not

- Not a fund — no pooled capital, no ArbAI deposit address.
- Not an exchange — every swap goes to a DEX.
- Not a node provider — RPC is yours or a public one.
- Not a promise — the demo numbers are simulated.

## How the numbers are made

| Number | Source |
|---|---|
| Feed price, volume, txns | DexScreener public API, real |
| PnL, MEV, flashloan, liquidation panels | Deterministic simulation, labelled |
| Gas bands | Route length × current gas oracle |
| Ledger | Real events once a bot is live |

## Chains

Seven EVM chains, each with its own gas model and venue list. Start on a cheap chain; the networks hub explains why.

## The three plans

Simulate is free forever. Pro is live execution on three chains. Scale is unlimited bots, agents and an SLA. The pricing page has the detail.

## Editorial stance

Every claim that names a cost, a rate or a risk is sourced on the page that makes it. Where a number is a range, it is a range because the underlying variable moves — not because it is unknown.

## Where to go next

- [The four strategies](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/strategies/)
- [Setup guides](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/guides/)
- [Editorial policy](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/editorial/)
- [Contact](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/contact/)
