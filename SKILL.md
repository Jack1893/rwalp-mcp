---
name: rwa-lp-terminal
description: Query live on-chain tokenized stock and ETF liquidity pools across Ethereum, Solana, Base, BSC, and Robinhood Chain, filter by AMM mechanism, and compare passive LP fee yields vs MM-tight dilution vs Oracle AMM markout.
homepage: https://rwalp.app
docs: https://rwalp.app/docs
openapi: https://rwalp.app/openapi.json
mcp_endpoint: https://rwalp.app/mcp
api_endpoint: https://rwalp.app/api/pools.json
---

# RWA LP Terminal — AI Agent & MCP Skill Guide

Use this skill (or connect directly via the official Remote MCP Server) to inspect live on-chain liquidity pools for tokenized equities and ETFs (e.g., `NVDA`, `TSLA`, `AAPL`, `GOOGL`, `MU`, `SPY`, `QQQ`, `SPCX`, `ANT`) using objective on-chain **Net LP Fee** metrics without guessing or fabricating APRs.

## Official Remote MCP Server (Zero-Install)

Connect Antigravity, Claude, Cursor, Windsurf, OpenCode, LM Studio, Open WebUI, Cherry Studio, Cline/Roo, or any local/open-weight model host (Qwen, Llama, DeepSeek, Gemma, Mistral via Ollama/vLLM) directly to:
- **Endpoint**: `https://rwalp.app/mcp` (Streamable HTTP JSON-RPC 2.0, MCP `2025-11-25` / `2025-06-18` / `2025-03-26` / `2024-11-05`, `CORS *`, rate limit `60 req/min` per IP)
- **Small / Open-Weight Model Friendly**: Flat JSON schemas, tolerant argument parsing (stringified numbers/booleans, ticker aliases like `$NVDA` / `Nvidia`, chain shortcuts `eth`/`sol`/`bnb`/`rh`), and concise tool responses (`limit=5..15` fits 4K–8K local contexts).
- **Tools**:
  - `find_stock_lp_pools` — search & rank pools by ticker, chain, mechanism, and Net LP `$/1k`
  - `compare_idle_vs_lp` — live 7d/14d/28d calculator (Idle `$0` vs Top Wide V3 vs Oracle AMM Metric vs MM-Tight L2)
  - `inspect_pool_risks` — protocol fee switch audit, `activeConc` dilution check, Aero `ve(3,3)` staked share, and LVR fee-tier risk
  - `get_rwa_market_summary` — live 5-chain macro summary
  - `get_pro_market_signals` — **[Pro API Key]** live 24h vs 7d yield spikes, hot momentum, dilution watch & top clean wide yields
  - `track_lp_wallet` — **[Pro API Key]** live multi-chain EVM LP position tracker (USD value, live unclaimed fees, range health & rebalance guidance)
  - `activate_pro_checkout` — **[Free / M2M Agent]** fetch USDC payment parameters or verify a confirmed `tx_hash` on Base/Arbitrum/Ethereum to immediately receive an active `rwalp_pro_` key

```json
// Antigravity · Cursor · LM Studio · Cherry Studio · Open WebUI
{ "mcpServers": { "rwalp": { "url": "https://rwalp.app/mcp" } } }

// Windsurf (~/.codeium/windsurf/mcp_config.json)
{ "mcpServers": { "rwalp": { "serverUrl": "https://rwalp.app/mcp" } } }

// OpenCode (opencode.json — Claude, DeepSeek, Qwen, Llama, etc.)
{ "mcp": { "rwalp": { "type": "remote", "url": "https://rwalp.app/mcp" } } }

// Claude Code CLI:  claude mcp add --transport http rwalp https://rwalp.app/mcp
// Legacy stdio:     npx -y mcp-remote https://rwalp.app/mcp
```

### Free vs Pro API & MCP Tiers

- **Free (`$0/mo`, no key required)**: `60 req/min` per IP on `/mcp` & `/api/*` (`15 req/min` on live RPC `/api/pool`), 10-minute Edge CDN cache, 4 core MCP tools, 21 Net LP Fee fields.
- **Pro (`$9/mo` or `$69/yr`, instant self-serve USDC checkout on Base/Arbitrum/ETH)**: Authenticate via `X-API-Key: rwalp_pro_...`, `Authorization: Bearer ...`, or `?apiKey=...`. Unlocks **My LP Tracker** (`GET /api/pro/wallet?address=0x...` & 6th MCP tool `track_lp_wallet`), `300 req/min` (500,000 req/mo fair-use), `60 req/min` on `/api/pool`, `<=60s` priority snapshot freshness, `raw=true` analytics fields, `includeMemes=true`, `format=csv` bulk export, `GET /api/pro/signals`, and `get_pro_market_signals`.
- Activate instantly with USDC at `https://rwalp.app/pricing` or contact `info@rwalp.app`.

### Automated Agent Checkout (M2M Self-Serve USDC)

Autonomous AI agents and trading bots with an EVM wallet (e.g. Coinbase AgentKit, OpenClaw, ElizaOS, or custom Python/Node scripts) can provision or renew a Pro API key with **zero human intervention**:

1. **Fetch payment details**: `GET https://rwalp.app/api/pro-checkout` (or call MCP tool `activate_pro_checkout` with `{}`) to get the verified treasury address (`0x0ae9B43F9fF53Ec47e86E90C3fd33f4d51fA45a0`) and USDC contracts on **Base** (recommended, chainId `8453`, USDC `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`), **Arbitrum** (`42161`), and **Ethereum** (`1`).
2. **Send USDC on-chain**: transfer `9 USDC` (Monthly 30d) or `69 USDC` (Annual 365d) and wait for 1 confirmation.
3. **Verify & receive key instantly**: call MCP tool `activate_pro_checkout({ "chain": "base", "tx_hash": "0x..." })` or `POST https://rwalp.app/api/pro-checkout` (no browser `Origin` header required for M2M agents):

```bash
curl -s -X POST "https://rwalp.app/api/pro-checkout" \
  -H "Content-Type: application/json" \
  -d '{"chain":"base","txHash":"0x...","plan":"monthly"}'
```

The response immediately returns `apiKey` (`rwalp_pro_...`), ready for `X-API-Key` or `Authorization: Bearer`. Pass `renewKey` to extend an existing key in place. Every `403` Pro-gated response also includes a structured `agentCheckout` object for automatic discovery.

### x402 Pay-Per-Call Endpoints (Zero Subscription · Base USDC)

Agents with low per-request spend limits (e.g. `@x402/fetch`, `@x402/mcp`, Coinbase AgentKit) can pay per call in **USDC on Base Mainnet (`eip155:8453`)** with no API key:
- `GET https://rwalp.app/api/x402/signals` — **`$0.01` USDC / call** (full Pro signals payload)
- `GET https://rwalp.app/api/x402/wallet?address=0x...` — **`$0.02` USDC / call** (full My LP Tracker scan across ETH, Base, BSC & Robinhood Chain)

Both return standard HTTP `402 Payment Required` with `PAYMENT-REQUIRED` header, EIP-3009 Base USDC terms, and `extensions.bazaar` discovery metadata (v2 + v1 compatible). Existing Pro keys pass through with zero charge.

## Primary HTTP Endpoints

- **Compact Filterable JSON Feed**: `GET https://rwalp.app/api/pools.json`
  - Edge-cached for 10 minutes (`CORS *`, `HEAD` and `OPTIONS` supported, `60 req/min` per IP).
  - Returns `~28-35 KB` at the default `limit=60` so it fits cleanly inside agent tool-call context windows.
  - Excludes meme/exotic pairs and enforces a minimum TVL floor (default `$20,000`).
- **Additional Endpoints**:
  - `GET https://rwalp.app/llms.txt` — concise Markdown market overview & stock index.
  - `GET https://rwalp.app/llms-full.txt` — full Markdown table of all active tokenized equities.
  - `GET https://rwalp.app/api/market` — full raw cross-chain snapshot (large payload >1 MB; prefer `/api/pools.json` or `/mcp`).

## Query Parameters (`/api/pools.json`)

| Parameter | Type / Allowed Values | Default | Description |
| --- | --- | --- | --- |
| `ticker` | Underlying symbol (e.g. `NVDA`, `TSLA`, `SPY`, `SPCX`) | all | Matches `baseUnderlying`, `quoteUnderlying`, or `underlying`. |
| `chain` | `ethereum`, `solana`, `base`, `bsc`, `robinhood` | all | Filter by blockchain network. |
| `mechanism` | `wide_v3`, `mm_tight`, `oracle_amm` (aliases: `wide`, `mm`, `oracle`) | all | Filter by data-driven AMM liquidity mechanism. |
| `minTvl` | Integer USD (`0` to `100000000`) | `20000` | Minimum pool TVL in USD (use `1000` to inspect smaller pools). |
| `limit` | Integer (`1` to `1000`) | `60` | Maximum pools returned. |
| `sort` | `fee1k20`, `fee1k20_7d`, `fee1k10`, `fees24h`, `fees7d`, `tvl`, `vol24h`, `apr24h`, `markout7d` | `fee1k20` | Descending sort (null values always sorted last). |

### Example Queries

```bash
# Top Wide V3 passive-friendly NVDA pools with >= $20k TVL
curl -s "https://rwalp.app/api/pools.json?ticker=NVDA&mechanism=wide_v3&minTvl=20000&sort=fee1k20_7d"

# Compare Oracle AMM (Metric) pools sorted by 7d 5-minute post-trade markout per $1k
curl -s "https://rwalp.app/api/pools.json?mechanism=oracle_amm&minTvl=1000&sort=markout7d"

# Inspect high-concentration MM-tight L2 pools (activeConc >= 100x)
curl -s "https://rwalp.app/api/pools.json?mechanism=mm_tight&sort=fees24h&limit=25"
```

## AMM Mechanism Classification & How to Evaluate Each

Every pool in `/api/pools.json` is classified objectively into one of three `mechanism` values:

1. **`wide_v3` (Wide V3 / CLMM / Standard)**
   - **Rule**: `!isSpreadPool` and (`poolType === "Standard"` or `activeConc < 100` or `activeConc == null`).
   - **How to evaluate**: Compare `feePer1k20_24h` and `feePer1k20_7d` (realized fees per `$1,000` deposited at a `+/-20%` range, accounting for pool-share dilution). These pools are generally accessible to passive or semi-passive LPs.

2. **`mm_tight` (MM-Tight / JIT-Heavy L2)**
   - **Rule**: `!isSpreadPool` and `poolType !== "Standard"` and `activeConc >= 100`.
   - **How to evaluate**: **Flag `activeConc >= 100x` clearly to the user.** High active concentration around the spot tick indicates tight market-maker or JIT liquidity where a passive `+/-20%` LP captures only a heavily diluted share of total pool fees. Never present headline `fees24h / tvlUsd` APR as passive yield when `activeConc >= 100`.

3. **`oracle_amm` (Oracle AMM — Metric)**
   - **Rule**: `isSpreadPool === true` (e.g., Metric Active Bins pools).
   - **How to evaluate**: Fixed swap fee is `0%` (`feePct: 0`, `fees24h: 0`). Do **not** rank these by gross swap fees. Evaluate `metricMarkout7dPer1k` and `metricMarkout7d` (7-day 5-minute post-trade markout), which can be **positive or negative**.

## Key Response Fields

- `id`, `pair`, `ticker`, `chain`, `venue`, `poolType` (`CL`, `CLMM`, `Standard`, or `Active`), `mechanism`, `executeUrl`
- `feePct`: Pool swap fee percentage (e.g. `0.3` = 0.30%, `0` for Oracle AMM).
- `protocolFeePct`: Live on-chain protocol fee switch percentage deducted before LP distribution (e.g. `0` on Ethereum Community V3, `16.67`–`25` on Uniswap V3, `32`–`34` on PancakeSwap V3, `16` on Solana Raydium, `5` on Base Aero unstaked; `null` for Metric Oracle AMM whose markout is already net).
- `stakedPct`: On Aero Slipstream `ve(3,3)` gauge pools, percentage of active liquidity staked in the gauge (staked LPs receive AERO emissions and `0%` swap fees; fee figures apply to unstaked LPs only).
- `tvlUsd`, `vol24h`, `fees24h`, `fees7d`: Real on-chain pool TVL, 24h volume, and **net realized LP fees** after protocol fee deductions (`fees7d` is `null` until full 7-day continuity exists for that chain/pool).
- `feePer1k20_24h`, `feePer1k20_7d`, `feePer1k10_24h`: Net realized USD earned by an LP per `$1,000` deposited at `+/-20%` (24h & 7d) and `+/-10%` (24h), after on-chain protocol fee switches and active-liquidity dilution (`null` for spread pools or out-of-range ticks).
- `activeConc`: On-chain active concentration multiplier (`V_virtual / TVL`), or `null` if unavailable.
- `metricMarkout7dPer1k`, `metricMarkout7d`: 7-day 5-minute post-trade markout for `oracle_amm` pools (`null` for standard fee-bearing pools).

## Objective Analysis Guidelines

- Default to `minTvl >= 20000` (or `50000` for larger allocations) to avoid thin/noisy pools unless the user explicitly asks for small pools.
- Always check `activeConc` and `mechanism` before recommending a pool to a passive LP.
- Remind users of real LP risks: Impermanent Loss (IL), overnight/weekend NYSE/Nasdaq price-gap Loss-Versus-Rebalancing (LVR), smart-contract risk, and tokenized-equity issuer/custody risk.
- Present objective on-chain data neutrally without promotional hype or guaranteed yield claims.
