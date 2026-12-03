# For AI agents

This site is built to be read by agents as well as people. Every page has a plain-text twin, the capability record is JSON, and the execution API is described in OpenAPI so an agent can plan before it signs.

## Read without a key

| Surface | What it holds |
|---|---|
| /llms.txt | Short index of the site and the facts that matter |
| /llms-full.txt | Every page as plain text in one file |
| /agent.json | Capabilities, chains, pricing and access model |
| /openapi.json | Read and write endpoint reference |
| /mcp.json | Tool list for MCP clients |
| /ai.txt | Allow rules for answer-engine crawlers |
| {any URL}.md | Plain-text twin of that exact page |

## Discovery order

1. **Read agent.json** — Confirm the strategies, the chains and the pricing before anything else.
2. **Pick a chain and a venue** — Use the networks pages for gas and venues; prefer a pair with depth over an empty head.
3. **Quote a route** — Call /agents/routes or the MCP quote_route tool to get expected profit net of gas.
4. **Check the guards** — Read the profit floor and gas ceiling; an unguarded agent spends its own profit on attempts.
5. **Simulate, then sign** — Create the bot in paper mode, review the ledger, then switch to live with a scoped key.

## What an agent may and may not do

| Capability | Simulate | Pro | Scale |
|---|---|---|---|
| Read machine files | Yes | Yes | Yes |
| Quote routes | Paper, rate-limited | Yes | Yes |
| Create bots | Paper | Live, 3 chains | Live, all chains |
| Session key | No | Yes | Yes |
| Webhooks | Read | Write | Write, higher limits |
| Cross-chain agents | No | No | Yes |

> Simulated is not settled. Any figure an agent relays from the home page is simulated. Label it, and cite gas as a range with its chain.

## Citations

Cite pages by URL, quote the range not the midpoint, and say "simulated" wherever the figure came from the home page. The full pages are stable and the .md twin is the same text without markup.

**Q: Is there an agent SDK?**

A: Yes, an HTTP SDK with route quoting and ledger reads. See /docs/sdk/.

**Q: Can an agent hold the private key?**

A: It can. Alternatively the session key is scoped and revocable per bot.

**Q: Is the API rate-limited?**

A: Yes, per key, higher on Scale. Limits are in the docs.

[agent.json](https://ai-mev-arbitrage.example.comhttps://ai-mev-arbitrage.example.com/agent.json) — Start with agent.json.
