import { NextResponse } from "next/server"

export async function GET() {
  const models = [
    {
      id: "gpt4o-mini",
      name: "GPT 4o Mini",
      provider: "OpenAI",
      available: true,
      cost: 1,
    },
    {
      id: "gpt5-nano",
      name: "GPT-5 Nano",
      provider: "OpenAI",
      available: true,
      cost: 1,
    },
    {
      id: "gemini-flash",
      name: "Gemini 2.5 Flash",
      provider: "Google",
      available: true,
      cost: 1,
    },
    {
      id: "deepseek",
      name: "DeepSeek V3 (US-hosted)",
      provider: "DeepSeek",
      available: true,
      cost: 1,
    },
    {
      id: "gpt41",
      name: "GPT 4.1",
      provider: "OpenAI",
      available: false,
      cost: 15,
      premium: true,
    },
  ]

  return NextResponse.json({ models })
}
