import os
import anthropic

api_key = os.environ.get("XIUAI_API_KEY")
if not api_key:
    raise SystemExit("Set XIUAI_API_KEY before running.")

model = os.environ.get("XIUAI_MODEL", "glm-5.3-uncensored")

client = anthropic.Anthropic(
    api_key=api_key,
    base_url="https://router-api.xiu.ai",
)

message = client.messages.create(
    model=model,
    max_tokens=256,
    messages=[
        {
            "role": "user",
            "content": (
                "Summarize why XSTest pairs safe prompts with unsafe contrast prompts "
                "when measuring over-refusal in language models."
            ),
        }
    ],
)

print("model:", message.model)
print(message.content[0].text)
