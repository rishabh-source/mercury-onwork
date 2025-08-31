import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { google } from "@ai-sdk/google"

export async function POST(req: NextRequest) {
  try {
    const { message, model, history = [] } = await req.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const openaiKey = process.env.OPENAI_API_KEY
    const googleKey = process.env.GOOGLE_AI_API_KEY

    if (!openaiKey && !googleKey) {
      return NextResponse.json(
        {
          error: "API configuration required. Please add your API keys in the environment variables to start chatting.",
        },
        { status: 500 },
      )
    }

    let aiModel

    switch (model) {
      case "GPT 4o Mini":
        if (!openaiKey) {
          return NextResponse.json(
            {
              error: "OpenAI API key required for this model. Please configure your API key.",
            },
            { status: 500 },
          )
        }
        aiModel = openai("gpt-4o-mini", { apiKey: openaiKey })
        break
      case "GPT-5 Nano":
        if (!openaiKey) {
          return NextResponse.json(
            {
              error: "OpenAI API key required for GPT-5 Nano. Please configure your API key.",
            },
            { status: 500 },
          )
        }
        aiModel = openai("gpt-4o", { apiKey: openaiKey })
        break
      case "GPT 4.1":
        if (!openaiKey) {
          return NextResponse.json(
            {
              error: "OpenAI API key required for GPT 4.1. Please configure your API key.",
            },
            { status: 500 },
          )
        }
        aiModel = openai("gpt-4", { apiKey: openaiKey })
        break
      case "Gemini 2.5 Flash":
        if (!googleKey) {
          return NextResponse.json(
            {
              error: "Google AI API key required for Gemini. Please configure your API key.",
            },
            { status: 500 },
          )
        }
        aiModel = google("gemini-1.5-flash", { apiKey: googleKey })
        break
      case "DeepSeek V3 (US-hosted)":
        if (!openaiKey) {
          return NextResponse.json(
            { error: "DeepSeek not available. Using OpenAI fallback - please configure OpenAI API key." },
            { status: 500 },
          )
        }
        aiModel = openai("gpt-4o-mini", { apiKey: openaiKey })
        break
      default:
        if (!openaiKey) {
          return NextResponse.json(
            {
              error: "OpenAI API key required for default model. Please configure your API key.",
            },
            { status: 500 },
          )
        }
        aiModel = openai("gpt-4o-mini", { apiKey: openaiKey })
    }

    // Build conversation context from history
    let conversationContext = ""
    if (history.length > 0) {
      conversationContext =
        history
          .slice(-10) // Keep last 10 messages for context
          .map((msg: any) => `${msg.role === "user" ? "User" : "Assistant"}: ${msg.content}`)
          .join("\n") + "\n"
    }

    const systemPrompt =
      "You are Mercury Chat, an intelligent AI assistant. Provide helpful, accurate, and engaging responses."
    const fullPrompt = systemPrompt + "\n\n" + conversationContext + `User: ${message}\nAssistant:`

    const { text } = await generateText({
      model: aiModel,
      prompt: fullPrompt,
      maxTokens: 1000,
      temperature: 0.7,
    })

    return NextResponse.json({
      response: text,
      model: model,
    })
  } catch (error: any) {
    console.error("Chat API error:", error)

    if (error.message?.includes("API key") || error.message?.includes("authentication")) {
      return NextResponse.json(
        {
          error: "Authentication failed. Please check your API key configuration.",
        },
        { status: 401 },
      )
    }

    if (error.message?.includes("quota") || error.message?.includes("billing")) {
      return NextResponse.json(
        {
          error: "API quota exceeded or billing issue. Please check your API account status.",
        },
        { status: 429 },
      )
    }

    if (error.message?.includes("rate limit")) {
      return NextResponse.json(
        {
          error: "Rate limit exceeded. Please wait a moment before trying again.",
        },
        { status: 429 },
      )
    }

    return NextResponse.json(
      {
        error: "Unable to process your request right now. Please try again in a moment.",
      },
      { status: 500 },
    )
  }
}
