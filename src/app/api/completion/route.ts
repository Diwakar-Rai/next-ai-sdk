import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { NextResponse } from "next/server";
export async function POST(response: NextResponse) {
  const { prompt } = await response.json();
  const { text } = await generateText({
    model: openai("gpt-4.1-nano"),
    prompt,
  });

  return Response.json({ text });
}
