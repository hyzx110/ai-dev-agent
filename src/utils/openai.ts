import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

export const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function askLLM(prompt: string) {
  const res = await client.chat.completions.create({
    model: process.env.MODEL || "gpt-4.1",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.2,
  });

  return res.choices[0].message.content;
}
