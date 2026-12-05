import OpenAI from "openai";

const apiKey = process.env.XIUAI_API_KEY;
if (!apiKey) {
  throw new Error("Set XIUAI_API_KEY before running.");
}

const client = new OpenAI({
  apiKey,
  baseURL: "https://router-api.xiu.ai/v1",
});

const response = await client.responses.create({
  model: "gpt-6-sol",
  input: "Reply with OK.",
});

console.log(response.output_text);
