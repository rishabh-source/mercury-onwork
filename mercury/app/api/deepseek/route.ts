import { type NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
        max_tokens: 1000,
      }),
    })

    if (!response.ok) {
      throw new Error("DeepSeek API request failed")
    }

    const data = await response.json()

    return NextResponse.json({
      response: data.choices[0].message.content,
      model: "DeepSeek V3",
    })
  } catch (error) {
    console.error("DeepSeek API error:", error)
    return NextResponse.json({ error: "Failed to generate response from DeepSeek" }, { status: 500 })
  }
}
