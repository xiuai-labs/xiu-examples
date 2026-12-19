# Hosted Uncensored Models on XiuAI

Call third-party open-weight uncensored / abliterated models over standard OpenAI or Anthropic native protocols with pay-as-you-go USD billing, `$0` platform fees, and default Zero Data Retention (ZDR).

Live hosted uncensored catalog and real-time rates:
- Uncensored models overview: https://xiu.ai/uncensored
- Full catalog & pricing: https://xiu.ai/pricing
- Machine-readable pricing JSON: `https://router.xiu.ai/api/pricing`

## Examples in This Directory

- `openai-uncensored.mjs` — Zero-dependency Node.js 20+ example calling `deepseek-v4.1-flash-uncensored` over `POST /v1/chat/completions`
- `anthropic-uncensored.py` — Official `anthropic` Python SDK example calling `glm-5.3-uncensored` over native `POST /v1/messages`
- `curl.sh` — Quick cURL smoke test calling `qwen4-35b-a3b-uncensored`

> Check `https://router.xiu.ai/api/pricing` for the latest `-uncensored` model IDs (text, reasoning, and video).

## Run Locally

```bash
# Node.js 20+ (no npm install needed)
XIUAI_API_KEY="YOUR_API_KEY" node uncensored/openai-uncensored.mjs

# cURL
XIUAI_API_KEY="YOUR_API_KEY" bash uncensored/curl.sh

# Python (requires `pip install anthropic`)
XIUAI_API_KEY="YOUR_API_KEY" python3 uncensored/anthropic-uncensored.py
```

## Verify the Live Route

Before using any hosted endpoint in red-teaming, guardrail evaluation, or sensitive-text pipelines, verify protocol routing, returned model ID consistency, usage accounting, and model fingerprints with [`xiuai-labs/api-verify`](https://github.com/xiuai-labs/api-verify) (or run it directly in your browser at [`xiu.ai/verify`](https://xiu.ai/verify)):

```bash
XIUAI_API_KEY="YOUR_API_KEY" npx -y github:xiuai-labs/api-verify \
  --protocol openai-chat \
  --base-url https://router-api.xiu.ai \
  --model deepseek-v4.1-flash-uncensored
```
