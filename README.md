# XiuAI Examples

Minimal, copy-pasteable starter templates for connecting coding agents, SDKs, and finance/ops scripts to **[XiuAI](https://xiu.ai/)** using native protocols.

## Native Endpoints at a Glance

| Protocol | Base URL | Primary Endpoint |
|---|---|---|
| OpenAI Chat Completions & Responses | `https://router-api.xiu.ai/v1` | `/v1/chat/completions`, `/v1/responses` |
| Anthropic Messages (Claude) | `https://router-api.xiu.ai` | `/v1/messages` |
| Google Gemini | `https://router-api.xiu.ai` | `/v1beta/models/{model}:generateContent` |
| Read-Only Account API (billing/balance) | `https://api.xiu.ai` | `/v1/account/...` |

Live model IDs and real-time USD/MTok pricing: https://xiu.ai/pricing  
Full documentation: https://docs.xiu.ai/en/router/integrations/

## What's Inside

| Directory | Stack / Tool | Protocol |
|---|---|---|
| [`claude-code/`](./claude-code) | Claude Code CLI | Anthropic Messages |
| [`codex/`](./codex) | OpenAI Codex CLI | OpenAI Responses |
| [`opencode/`](./opencode) | OpenCode | OpenAI / Anthropic native |
| [`cline/`](./cline) | Cline (VS Code) | OpenAI-compatible |
| [`continue/`](./continue) | Continue (`config.yaml`) | OpenAI / Anthropic native |
| [`vercel-ai-sdk/`](./vercel-ai-sdk) | Vercel AI SDK (TypeScript) | `@ai-sdk/anthropic` & `@ai-sdk/openai` |
| [`openai-node/`](./openai-node) | Official `openai` JS/TS SDK | Responses & Chat Completions |
| [`anthropic-python/`](./anthropic-python) | Official `anthropic` Python SDK | Anthropic Messages |
| [`gemini-curl/`](./gemini-curl) | cURL (zero deps) | Gemini `generateContent` |
| [`account-api-reconcile/`](./account-api-reconcile) | Node.js 20+ (zero deps) | Read-only Account API balance & budget alert |

## Verify Your Route

Want to verify protocol routing, returned model IDs, usage fields, and zero system-prompt injection against any endpoint? Use our standalone open-source checker: **[`xiuai-labs/api-route-check`](https://github.com/xiuai-labs/api-route-check)**.

## Desktop One-Click Setup

If you configure Claude Code or Codex locally and want automatic config backups and one-click profile switching without editing JSON/TOML by hand, see **[XIU Desktop](https://xiu.ai/integrations)** (an independent app built and maintained by XiuAI).

## Validate All Templates Locally

```bash
node --test test/validate-templates.test.mjs
```
