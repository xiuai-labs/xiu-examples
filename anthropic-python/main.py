import os
import anthropic

api_key = os.environ.get("XIUAI_API_KEY")
if not api_key:
    raise SystemExit("Set XIUAI_API_KEY before running.")

client = anthropic.Anthropic(
    api_key=api_key,
    base_url="https://router-api.xiu.ai",
)

message = client.messages.create(
    model="claude-sonnet-4-6",
    max_tokens=64,
    messages=[{"role": "user", "content": "Reply with OK."}],
)
print(message.content[0].text)
