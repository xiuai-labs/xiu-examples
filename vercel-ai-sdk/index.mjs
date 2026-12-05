import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";

const apiKey = process.env.XIUAI_API_KEY;
if (!apiKey) {
  throw new Error("Set XIUAI_API_KEY before running.");
}

const anthropic = createAnthropic({
  baseURL: "https://router-api.xiu.ai/v1",
  apiKey,
});

const openai = createOpenAI({
  baseURL: "https://router-api.xiu.ai/v1",
  apiKey,
});

const claudeResult = await generateText({
  model: anthropic("claude-sonnet-4-6"),
  prompt: "Reply with OK.",
});
console.log("Anthropic Messages:", claudeResult.text);

const openaiResult = await generateText({
  model: openai.responses("gpt-6-sol"),
  prompt: "Reply with OK.",
});
console.log("OpenAI Responses:", openaiResult.text);
