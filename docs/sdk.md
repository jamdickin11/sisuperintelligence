# SDK

The SDK is a thin typed client over the same REST API. It adds retries with jitter, idempotency keys by default and the strategy interface used by agents.

## Install

```
npm i @arbai/sdk
```
## Authenticate

```
import { ArbAI } from '@arbai/sdk';
const ai = new ArbAI({ key: process.env.ARBAI_KEY });
```
## Lifecycle

```
const bot = await ai.bots.create({
  chain: 'bsc', dex: 'pancakeswap-v2', amm: 'v2', strategy: 'sandwich',
  gasCeilingGwei: 4, slippageGuardBps: 50, profitFloorUsd: 1, paper: true
});

const sim = await ai.bots.simulate(bot.id, { blocks: 2000 });
const ledger = await ai.bots.ledger(bot.id);
console.log(ledger.summary);
```
## Retries

The client retries 429 and 5xx with exponential backoff and honours Retry-After. Retries reuse the idempotency key, so a duplicated create is not a duplicated bot.

## Errors

```
try {
  await ai.bots.patch(bot.id, { gasCeilingGwei: 40 });
} catch (e) {
  if (e.code === 'guard_raise_unacknowledged') {
    await ai.bots.patch(bot.id, { gasCeilingGwei: 40, acknowledgeGuardRaise: true });
  }
}
```
## Types

Chain and DEX names are unions of the supported values, so a typo fails at compile time. AMB version is tied to the DEX in the type, so a V2-only venue cannot be given a V3 guard silently.

[Agent SDK](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/arbitrage-agents/agent-sdk/) — Write a custom strategy with the strategy interface.
