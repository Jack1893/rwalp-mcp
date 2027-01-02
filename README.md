# RWA LP Pools API & Remote MCP Server (`app.rwalp/rwalp-mcp`)

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-app.rwalp%2Frwalp--mcp-7460ff)](https://registry.modelcontextprotocol.io/v0/servers?search=rwalp)
[![Jack1893/rwalp-mcp MCP server](https://glama.ai/mcp/servers/Jack1893/rwalp-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Jack1893/rwalp-mcp)
[![Glama MCP Connector](https://glama.ai/mcp/connectors/app.rwalp/rwalp-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/app.rwalp/rwalp-mcp)
[![mcptry](https://mcptry.com/badge/app.rwalp/rwalp-mcp)](https://mcptry.com/servers/app.rwalp/rwalp-mcp)
[![Live Market Snapshot](https://rwalp.app/badge/market.svg)](https://rwalp.app)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1-10b981)](https://rwalp.app/openapi.json)
[![x402 Base USDC](https://img.shields.io/badge/x402-USDC%20on%20Base-0052ff)](https://rwalp.app/api/x402/signals)
[![Live Docs](https://img.shields.io/badge/Docs-rwalp.app%2Fdocs-3b82f6)](https://rwalp.app/docs)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate)](./LICENSE)

**Free REST JSON API + zero-install Remote MCP Server (7 tools) + x402 Base USDC pay-per-call endpoints for live on-chain RWA (Real-World Asset) liquidity pools — tokenized US stocks & ETFs across Ethereum, Solana, Base, BNB Smart Chain (BSC), and Robinhood Chain.**

Built for AI agents (Antigravity, ChatGPT, Codex, Claude, Cursor, Windsurf, OpenCode, LM Studio, Ollama, Grok, Coinbase AgentKit, OpenClaw), quant researchers, and DeFi liquidity providers who want **real on-chain Net LP Fees**, **My LP Tracker** (live multi-chain V3/CL position monitoring), and **autonomous USDC self-serve checkout**.

- **Web Terminal & My LP Tracker:** https://rwalp.app
- **Ultra-Light Live AI Markdown Briefs (~5 KB, zero-setup for Grok / `@grok` / ChatGPT / Perplexity / Claude web):** `https://rwalp.app/ai` · `https://rwalp.app/ai/NVDA` · `https://rwalp.app/ai/NVDA?capital=50000&days=14`
- **API & MCP Developer Docs:** https://rwalp.app/docs
- **Remote MCP Endpoint (Streamable HTTP):** `https://rwalp.app/mcp` ([1-Click Install in Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=rwalp&config=eyJ1cmwiOiJodHRwczovL3J3YWxwLmFwcC9tY3AifQ==))
- **Compact Pools REST API:** `https://rwalp.app/api/pools.json`
- **x402 Pay-Per-Call (Base USDC, zero subscription):** `https://rwalp.app/api/x402/signals` (`$0.01`) · `https://rwalp.app/api/x402/wallet?address=0x...` (`$0.02`)
- **Automated M2M USDC Pro Checkout:** `GET / POST https://rwalp.app/api/pro-checkout` (`$9/mo` or `$69/yr` on Base, Arbitrum, or Ethereum)
- **OpenAPI 3.1 & ChatGPT Actions Specs:** `https://rwalp.app/openapi.json` · `https://rwalp.app/openapi-gpt.json`
- **Live RSS Feed & Embeddable SVG Badges:** `https://rwalp.app/feed.xml` · `https://rwalp.app/badge/NVDA.svg`
- **Agent Skill Guide:** `https://rwalp.app/skill.md`
- **Glama Live Directory & Score (Grade A):** https://glama.ai/mcp/connectors/app.rwalp/rwalp-mcp
- **AI Catalog / Server Card:** `https://rwalp.app/.well-known/ai-catalog.json` · `https://rwalp.app/.well-known/mcp/server-card.json`
- **Free vs Pro Plans & Instant USDC Checkout:** https://rwalp.app/pricing

### Live Daily RWA LP Leaderboard (Auto-Updated via GitHub Actions)

<!-- LIVE-POOLS-START -->
> Last auto-sync: **2027-01-02 16:07 UTC** · Source: [`https://rwalp.app/ai`](https://rwalp.app/ai) & [`https://rwalp.app/api/pools.json`](https://rwalp.app/api/pools.json) (all fees are Net LP Fees after live protocol fee switches).

**Top 5 Wide V3 Pools (TVL >= $20K · Passive ±20% Net `$/1k`)**

| Pair | Chain | Venue | TVL | 24h $/1k | 7d $/1k | Conc | Proto Cut | AI Brief |
| --- | --- | --- | ---: | ---: | ---: | --- | ---: | --- |
| [TSLAB/USDT](https://rwalp.app/stock/tsla) | bsc | PancakeSwap V3 | $48.4K | $0.44 | **$22.22** | 85.4x | 32% | [Brief](https://rwalp.app/ai/tsla) |
| [SPCXon/USDC](https://rwalp.app/stock/spcx) | ethereum | Uniswap V3 | $28.2K | $5.23 | **$21.97** | 7.3x | 16.67% | [Brief](https://rwalp.app/ai/spcx) |
| [MUon/TSLAon](https://rwalp.app/stock/mu) | ethereum | Community V3 | $134.4K | $3.72 | **$18.04** | 18.1x | 0% | [Brief](https://rwalp.app/ai/mu) |
| [BNCB/USDT](https://rwalp.app/stock/bnc) | bsc | PancakeSwap V3 | $65.1K | $0.51 | **$16.15** | 0.8x | 34% | [Brief](https://rwalp.app/ai/bnc) |
| [SPCXon/WETH](https://rwalp.app/stock/spcx) | ethereum | Uniswap V3 | $1.17M | $1.43 | **$15.66** | 1x | 16.67% | [Brief](https://rwalp.app/ai/spcx) |

**Top 3 Metric Oracle AMM Pools (0% Fixed Fee · 7d 5m Post-Trade Markout)**

| Pair | Chain | TVL | 24h Vol | 7d Markout $/1k | 7d Total Markout |
| --- | --- | ---: | ---: | ---: | ---: |
| [BNCB/USDT](https://rwalp.app/stock/bnc) | bsc | $7.6K | $37.5K | **+$30.93** | +$267.04 |
| [BNCB/USDT](https://rwalp.app/stock/bnc) | bsc | $3.7K | $11.8K | **+$27.23** | +$126.99 |
| [GOOGL/USDG](https://rwalp.app/stock/googl) | robinhood | $7.0K | $96.1K | **+$21.79** | +$174.01 |
<!-- LIVE-POOLS-END -->

### Embeddable Live Yield Badges (SVG)

[![NVDA LP](https://rwalp.app/badge/NVDA.svg)](https://rwalp.app/stock/nvda)
[![TSLA LP](https://rwalp.app/badge/TSLA.svg)](https://rwalp.app/stock/tsla)
[![QQQ LP](https://rwalp.app/badge/QQQ.svg)](https://rwalp.app/stock/qqq)
[![GOOGL LP](https://rwalp.app/badge/GOOGL.svg)](https://rwalp.app/stock/googl)

Embed any stock ticker in Markdown: `[![NVDA LP](https://rwalp.app/badge/NVDA.svg)](https://rwalp.app/stock/nvda)` (or macro badge `https://rwalp.app/badge/market.svg`).

### Inspect & Test Online on Glama

[![RWA LP Terminal MCP connector](https://glama.ai/mcp/connectors/app.rwalp/rwalp-mcp/badges/card.svg)](https://glama.ai/mcp/connectors/app.rwalp/rwalp-mcp)

---

## Why This API Exists

Most DeFi aggregators report gross headline APR (`grossFees / totalTVL`), which breaks on tokenized stocks:

1. **Live On-Chain Protocol Fee Switches:** Uniswap V3 takes 16.67%–25%, PancakeSwap V3 takes 32%–34%, Raydium takes 16%, Base Aero unstaked takes 5%, while Ethereum Community V3 takes 0%. Every fee figure here is **Net LP Fee** after live on-chain protocol fee deductions.
2. **Active Liquidity / JIT Dilution (`activeConc`):** On L2 pools where market makers concentrate liquidity at `100×–1,000×` around spot, passive ±20% LPs capture only a tiny fraction of total fees. We compute **swap-exact active-liquidity diluted `$/1k` (±20% and ±10%)** and classify every pool into `wide_v3`, `mm_tight`, or `oracle_amm`.
3. **Aero `ve(3,3)` Gauge Staking:** Tracks live on-chain `stakedPct` (staked LPs earn AERO emissions and 0% swap fees).
4. **Metric Oracle AMM:** Active-bin pools with 0% fixed swap fee are evaluated via live **5-minute post-trade markout** (`metricMarkout7dPer1k`) rather than zero swap fees.
5. **My LP Tracker:** Scans any EVM wallet's live unstaked V3 & Slipstream NFTs across Ethereum, Base, BSC & Robinhood Chain with exact `collect()` unclaimed fees, range health, pool share, and benchmark vs ±20%.

---

## Coverage (5 Chains · 700+ Pools · 120+ Tokenized Equities & ETFs)

| Chain | DEX / Venues Indexed | Tokenized Stock Issuers |
| --- | --- | --- |
| **Ethereum** | Community V3, Uniswap V3/V4, Metric | Ondo (`*on`), xStocks (`*x`) |
| **Solana** | Raydium CLMM & Standard | xStocks (`*x`), Ondo (`*on`), Backpack |
| **Base** | Aerodrome Slipstream, Uniswap V3/V4, PancakeSwap V3, Metric | Coinbase (`*c`), Ondo (`*on`) |
| **BNB Smart Chain** | PancakeSwap V3, Uniswap V3/V4, Metric | bStocks (`*B`), Ondo (`*on`) |
| **Robinhood Chain** | Uniswap V3/V4, Aero Slipstream, Metric | Robinhood Native (`NVDA`, `TSLA`, `SPACEX`, `ANTHROPIC`, ...) |

---

## Quickstart: Connect Remote MCP Server (Zero Install, No API Key Required)

Endpoint: **`https://rwalp.app/mcp`** (Streamable HTTP JSON-RPC 2.0, MCP `2025-11-25` / `2025-06-18` / `2025-03-26` / `2024-11-05`, `CORS *`).

### Antigravity · Cursor · LM Studio · Cherry Studio · Open WebUI
```json
{
  "mcpServers": {
    "rwalp": {
      "url": "https://rwalp.app/mcp"
    }
  }
}
```

### Windsurf (`~/.codeium/windsurf/mcp_config.json`)
```json
{
  "mcpServers": {
    "rwalp": {
      "serverUrl": "https://rwalp.app/mcp"
    }
  }
}
```

### OpenCode (`opencode.json` — Claude, DeepSeek, Qwen, Llama, Gemini, GPT)
```json
{
  "mcp": {
    "rwalp": {
      "type": "remote",
      "url": "https://rwalp.app/mcp"
    }
  }
}
```

### Claude Code CLI
```bash
claude mcp add --transport http rwalp https://rwalp.app/mcp
```

### Local stdio Bridge (Zero Dependencies — Node 18+ or Docker)
This repository includes a lightweight zero-dependency stdio-to-Streamable-HTTP bridge ([bin/rwalp-mcp.js](./bin/rwalp-mcp.js)) and [Dockerfile](./Dockerfile) for stdio-only MCP hosts:

```bash
# Run directly from GitHub via npx (no install)
npx -y github:Jack1893/rwalp-mcp

# Or via standard mcp-remote
npx -y mcp-remote https://rwalp.app/mcp
```

Pass `RWALP_API_KEY=rwalp_pro_...` in the environment to unlock Pro tools automatically.

### Exposed MCP Tools (7)

| Tool | Tier | Description |
| --- | --- | --- |
| `find_stock_lp_pools` | **Free** | Search & rank RWA tokenized stock LP pools by `ticker`, `chain`, `mechanism`, `min_tvl`, and Net LP `$/1k` |
| `compare_idle_vs_lp` | **Free** | Simulate 7d / 14d / 28d Net LP fees vs holding idle stock (`$0`) across Wide V3, Oracle AMM & MM-Tight L2 |
| `inspect_pool_risks` | **Free** | Audit protocol fee switches, `activeConc` JIT dilution, Aero `ve(3,3)` `stakedPct`, LVR fee tier & Metric markout |
| `get_rwa_market_summary` | **Free** | Live 5-chain TVL, 24h volume, 24h/7d Net LP fees, mechanism counts & top equities |
| `activate_pro_checkout` | **Free / M2M** | Autonomous USDC checkout (`$9/mo` · `$69/yr` on Base/Arbitrum/ETH): omit `tx_hash` for treasury/USDC contracts, or pass confirmed `tx_hash` to receive an active `rwalp_pro_` key immediately |
| `get_pro_market_signals` | **Pro** | Live 24h vs 7d yield spikes, hot Vol/TVL momentum, dilution/gauge watch, top wide yields & meme-stock spikes |
| `track_lp_wallet` | **Pro** | **My LP Tracker**: live multi-chain EVM V3/CL positions across ETH, Base, BSC & Robinhood with exact USD value, live `collect()` unclaimed fees, range health & rebalance guidance |

---

## Quickstart: Free REST API, Automated USDC Checkout & x402 Pay-Per-Call

```bash
# 1. Top Wide V3 NVDA tokenized stock LP pools (>= $20k TVL, sorted by 7d Net $/1k)
curl -s "https://rwalp.app/api/pools.json?ticker=NVDA&mechanism=wide_v3&minTvl=20000&sort=fee1k20_7d"

# 2. Free preview of My LP Tracker for any EVM wallet
curl -s "https://rwalp.app/api/pro/wallet?address=0xffff64cdd154cced29d4e1d6f269bcbf775e0675&preview=1"

# 3. Inspect x402 Pay-Per-Call terms ($0.01 signals / $0.02 wallet scan in USDC on Base Mainnet)
curl -i "https://rwalp.app/api/x402/signals"

# 4. Autonomous M2M Pro key activation after sending $9 or $69 USDC on Base/Arbitrum/ETH
curl -s -X POST "https://rwalp.app/api/pro-checkout" \
  -H "Content-Type: application/json" \
  -d '{"chain":"base","txHash":"0x...","plan":"monthly"}'
```

See runnable zero-dependency scripts in [`examples/python_rwa_lp.py`](./examples/python_rwa_lp.py) and [`examples/node_mcp_client.mjs`](./examples/node_mcp_client.mjs), or import [`openapi.json`](./openapi.json) into ChatGPT Actions, Swagger, or Postman.

---

## Free vs Pro vs x402 Pay-Per-Call

| Feature | Free (`$0` · No Key) | x402 Pay-Per-Call (Base USDC) | Pro (`$9/mo` · `$69/yr` USDC) |
| --- | --- | --- | --- |
| Authentication | None | HTTP `402` `PAYMENT-SIGNATURE` / `X-PAYMENT` | `X-API-Key` / `Bearer` / `?apiKey=` |
| Rate Limit (`/mcp` & `/api/*`) | **60 req/min** per IP | Per-call micro-payment | **300 req/min** (500,000 req/mo fair-use) |
| Snapshot Freshness | 10 min Edge CDN | **≤60s priority cache** | **≤60s priority cache** |
| My LP Tracker (4 EVM Chains) | Teaser (`?preview=1`) | `/api/x402/wallet` (**`$0.02`**) | Unlimited + `track_lp_wallet` MCP + 5 saved wallets |
| Pro Market Signals | — | `/api/x402/signals` (**`$0.01`**) | Unlimited + `get_pro_market_signals` MCP |
| Raw Analytics Fields & CSV | 21 Net LP fields (JSON) | — | **38 raw fields**, meme pairs & direct **CSV** |

Instant self-serve USDC checkout (human wallet or autonomous AI agent) on **Base**, **Arbitrum**, and **Ethereum**: **https://rwalp.app/pricing** · Contact: **info@rwalp.app**.

---

## Disclaimer

Informational on-chain analytics only; not financial, investment, tax, or legal advice. See [Terms](https://rwalp.app/terms) and [Privacy](https://rwalp.app/privacy).
