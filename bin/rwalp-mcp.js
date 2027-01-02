#!/usr/bin/env node
/**
 * RWA LP Terminal — Zero-Dependency MCP stdio-to-Streamable-HTTP Bridge (v1.1.0)
 * Connects local stdio-only MCP clients (Claude Desktop, Glama, Smithery, Cline, Codex)
 * directly to the live production Remote MCP Server at https://rwalp.app/mcp.
 *
 * Optional environment variables:
 *   RWALP_MCP_URL  - Override remote endpoint (default: https://rwalp.app/mcp)
 *   RWALP_API_KEY  - Optional Pro API key (rwalp_pro_...) for Pro tools & 300 req/min
 */
import readline from 'node:readline';

const MCP_URL = (process.env.RWALP_MCP_URL || 'https://rwalp.app/mcp').trim();
const API_KEY = (process.env.RWALP_API_KEY || '').trim();
const VERSION = '1.1.0';

if (process.argv.includes('--version') || process.argv.includes('-v')) {
  process.stdout.write(`rwalp-mcp v${VERSION}\n`);
  process.exit(0);
}
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  process.stdout.write(
    `rwalp-mcp v${VERSION} — stdio-to-HTTP MCP bridge for ${MCP_URL}\n` +
    `Env: RWALP_API_KEY (optional Pro key), RWALP_MCP_URL (optional endpoint override)\n`
  );
  process.exit(0);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
let pending = Promise.resolve();

async function forwardLine(rawLine) {
  const line = rawLine.trim();
  if (!line) return;
  let parsed = null;
  try {
    parsed = JSON.parse(line);
  } catch {
    process.stdout.write(JSON.stringify({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error: invalid JSON on stdin' },
    }) + '\n');
    return;
  }

  const headers = {
    'content-type': 'application/json',
    accept: 'application/json, text/event-stream',
    'user-agent': `rwalp-mcp-stdio/${VERSION}`,
  };
  if (API_KEY) headers['x-api-key'] = API_KEY;

  try {
    const res = await fetch(MCP_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(parsed),
    });
    if (res.status === 202 || res.status === 204) return;
    const text = (await res.text()).trim();
    if (!text) return;
    if (text.startsWith('event:') || text.startsWith('data:')) {
      for (const l of text.split(/\r?\n/)) {
        if (l.startsWith('data:')) {
          const payload = l.slice(5).trim();
          if (payload) process.stdout.write(payload + '\n');
        }
      }
      return;
    }
    process.stdout.write(text + '\n');
  } catch (err) {
    if (parsed && !Array.isArray(parsed) && parsed.id !== undefined) {
      process.stdout.write(JSON.stringify({
        jsonrpc: '2.0',
        id: parsed.id,
        error: { code: -32603, message: `Upstream MCP bridge error: ${err?.message || err}` },
      }) + '\n');
    }
  }
}

rl.on('line', (line) => {
  pending = pending.then(() => forwardLine(line));
});
rl.on('close', () => {
  pending.finally(() => process.exit(0));
});
