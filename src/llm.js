import OpenAI from "openai";
import dotenv from "dotenv";
import { buildPrompt } from "./prompt.js";

dotenv.config({ path: "./.env" });

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function summarizeText(text) {
  const prompt = buildPrompt(text);

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
  });

  const content = response.choices[0].message.content;

  try {
    return JSON.parse(content);
  } catch (err) {
    console.log("Raw:", content);
    throw new Error("Invalid JSON from model");
  }
}