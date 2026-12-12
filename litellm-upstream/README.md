# LiteLLM Proxy with XiuAI as a Discounted Upstream

Run self-hosted [LiteLLM Proxy](https://docs.litellm.ai/) inside your own VPC for internal virtual keys, team budgets, and private logging while routing external frontier, open-weight, and uncensored traffic through **[XiuAI](https://xiu.ai/)** under one USD balance with `$0` platform fees and public catalog discounts.

Architecture comparison and trade-offs:
- XiuAI vs. Self-Hosted LiteLLM Proxy: https://xiu.ai/compare/litellm
- Compare all six gateway architectures: https://xiu.ai/compare
- Live model IDs & pricing JSON: https://xiu.ai/pricing (`https://router.xiu.ai/api/pricing`)

## Quick Start

1. Copy `config.example.yaml` to `config.yaml` and adjust model aliases to match your team's routes.
2. Export your XiuAI API key and start LiteLLM Proxy:

```bash
export XIUAI_API_KEY="YOUR_XIUAI_API_KEY"
litellm --config litellm-upstream/config.example.yaml --port 4000
```

Note the native upstream `api_base` paths:
- Anthropic models (`anthropic/...`): `https://router-api.xiu.ai`
- OpenAI and OpenAI-compatible models (`openai/...`): `https://router-api.xiu.ai/v1`
