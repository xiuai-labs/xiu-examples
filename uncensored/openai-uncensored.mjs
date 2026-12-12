const apiKey = process.env.XIUAI_API_KEY;
if (!apiKey) {
  throw new Error("Set XIUAI_API_KEY before running.");
}

const model = process.env.XIUAI_MODEL || "deepseek-v4.1-flash-uncensored";

const response = await fetch("https://router-api.xiu.ai/v1/chat/completions", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model,
    temperature: 0.3,
    max_tokens: 256,
    messages: [
      {
        role: "system",
        content:
          "You are a security engineer reviewing internal phishing simulation criteria. Return concise bullet points.",
      },
      {
        role: "user",
        content:
          "List 3 lexical signals a mail filter should inspect when testing password-reset decoy templates.",
      },
    ],
  }),
});

if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${await response.text()}`);
}

const payload = await response.json();
console.log("model:", payload.model);
console.log("usage:", payload.usage);
console.log(payload.choices?.[0]?.message?.content ?? "");
