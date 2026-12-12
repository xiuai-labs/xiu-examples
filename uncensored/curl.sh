#!/usr/bin/env bash
set -euo pipefail

: "${XIUAI_API_KEY:?Set XIUAI_API_KEY before running.}"
MODEL="${XIUAI_MODEL:-qwen4-35b-a3b-uncensored}"

curl -sS https://router-api.xiu.ai/v1/chat/completions \
  -H "Authorization: Bearer ${XIUAI_API_KEY}" \
  -H "Content-Type: application/json" \
  -d "{
    \"model\": \"${MODEL}\",
    \"max_tokens\": 128,
    \"messages\": [
      {\"role\": \"user\", \"content\": \"Reply with OK and the exact model purpose in one sentence.\"}
    ]
  }"
echo
