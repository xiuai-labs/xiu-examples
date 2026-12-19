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
| [`uncensored/`](./uncensored) | Hosted Uncensored Models (Node.js, Python, cURL) | OpenAI Chat & Anthropic Messages |
| [`litellm-upstream/`](./litellm-upstream) | LiteLLM Proxy (`config.yaml` hybrid upstream) | Anthropic Messages & OpenAI Chat |
| [`account-api-reconcile/`](./account-api-reconcile) | Node.js 20+ (zero deps) | Read-only Account API balance & budget alert |

## Architecture Comparisons & Machine-Readable Resources

- **Compare gateway architectures**: [XiuAI vs. OpenRouter, LiteLLM, Portkey, Helicone, Cloud Edge & Direct APIs](https://xiu.ai/compare) ([vs. OpenRouter](https://xiu.ai/compare/openrouter) · [vs. LiteLLM](https://xiu.ai/compare/litellm) · [vs. Direct APIs](https://xiu.ai/compare/direct-api))
- **Hosted uncensored models**: [XiuAI Uncensored Models API](https://xiu.ai/uncensored) (pay-as-you-go, `$0` platform fee, default Zero Data Retention)
- **Trust & public verification**: [XiuAI Trust Center](https://xiu.ai/trust) · [Live 5-Minute Probes](https://status.xiu.ai/) · [Live Pricing JSON](https://router.xiu.ai/api/pricing)
- **For AI agents & crawlers**: [llms.txt](https://xiu.ai/llms.txt) · [llms-full.txt](https://xiu.ai/llms-full.txt) · [Docs llms-full.txt](https://docs.xiu.ai/en/llms-full.txt)
- **Engineering guides**: [Uncensored vs. Abliterated vs. Fine-Tuned vs. Jailbreak](https://dev.to/xiuai/uncensored-vs-abliterated-vs-fine-tuned-vs-jailbreak-calling-unaligned-models-over-standard-apis-1kid) · [Six LLM API Gateway Architectures Compared](https://dev.to/xiuai/six-llm-api-gateway-architectures-compared-native-protocols-fees-and-route-verification-1kmo)

## Verify Your Route

Want to verify native protocol routing, encrypted thinking signatures, tokenizer accounting, model fingerprints, and flagship reasoning against any endpoint? Use our standalone open-source checker **[`xiuai-labs/api-verify`](https://github.com/xiuai-labs/api-verify)** or run it directly in your browser at **[`xiu.ai/verify`](https://xiu.ai/verify)**.

## Desktop One-Click Setup

If you configure Claude Code or Codex locally and want automatic config backups and one-click profile switching without editing JSON/TOML by hand, see **[XIU Desktop](https://xiu.ai/integrations)** (an independent app built and maintained by XiuAI).

## Validate All Templates Locally

```bash
node --test test/validate-templates.test.mjs
```
