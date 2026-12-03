# Loan sources compared

Flashloans are not free money. Each source has a fee, a cap and a callback signature, and the fee decides whether a route clears. ArbAI models the fee per source; leaving it at zero makes routes look profitable when they are not.

## The sources

| Source | Fee | Cap | Chains |
|---|---|---|---|
| Aave V3 | 0.05% | Pool liquidity per asset | Ethereum, Polygon, Arbitrum, OP, Base, Avalanche |
| Balancer V2 | 0% (weighted pools) | Pool balance | Ethereum, Polygon, Arbitrum |
| Uniswap V3 | Pool fee tier (5–100 bps) | Pool balance | All supported chains |
| dYdX Solo | 0% | Market liquidity | Ethereum mainnet only |

## Zero-fee is not free

Balancer and dYdX charge no fee but still cost gas to open and close, and Balancer pools can be thin. A route that clears by $2 on a zero-fee loan can still lose money once the two swaps' gas is counted.

## The callback matters

Each source calls back into the borrower contract with a different signature and a different repayment expectation. A bot bound to Aave's interface will not open a Balancer loan. ArbAI compiles the callback per source per bot, so the source is a bot setting, not a code decision.

## Which to choose

- Aave V3 — the default when liquidity is deepest and 5 bps is inside the spread.
- Balancer — worth it when the route margin is under 5 bps and the pool has depth.
- Uniswap V3 — when the route already trades that pool, so the loan and the swap are one action.
- dYdX — Ethereum only, for routes that need a very large single-asset loan.

## A note on approvals

Every source needs an exact-amount approval on the token. Approve per asset once and reuse the allowance, or let the bot re-approve per execution at extra gas.

[Atomic revert](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/flashloan-arbitrage/atomic-revert/) — Read why a failed route costs nothing on-chain.
