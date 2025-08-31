export class APIClient {
  private baseURL: string
  private apiKey: string

  constructor(baseURL: string, apiKey: string) {
    this.baseURL = baseURL
    this.apiKey = apiKey
  }

  async post(endpoint: string, data: any) {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.statusText}`)
    }

    return response.json()
  }
}

export const openaiClient = new APIClient("https://api.openai.com/v1", process.env.OPENAI_API_KEY!)

export const geminiClient = new APIClient(
  "https://generativelanguage.googleapis.com/v1beta",
  process.env.GOOGLE_AI_API_KEY!,
)

export const deepseekClient = new APIClient("https://api.deepseek.com/v1", process.env.DEEPSEEK_API_KEY!)
