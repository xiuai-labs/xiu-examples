#!/usr/bin/env bash
set -euo pipefail

: "${XIUAI_API_KEY:?Set XIUAI_API_KEY before running}"
MODEL="${XIUAI_MODEL:-gemini-3.5-flash-lite}"

curl -sS "https://router-api.xiu.ai/v1beta/models/${MODEL}:generateContent" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: ${XIUAI_API_KEY}" \
  -d '{
    "contents": [{ "role": "user", "parts": [{ "text": "Reply with OK." }] }]
  }'
