export const config = {
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    models: {
      "gpt-4o-mini": "gpt-4o-mini",
      "gpt-4o": "gpt-4o",
      "gpt-4": "gpt-4",
    },
  },
  google: {
    apiKey: process.env.GOOGLE_AI_API_KEY,
    models: {
      "gemini-1.5-flash": "gemini-1.5-flash",
      "gemini-1.5-pro": "gemini-1.5-pro",
    },
  },
  deepseek: {
    apiKey: process.env.DEEPSEEK_API_KEY,
    baseUrl: "https://api.deepseek.com/v1",
  },
}

export const isConfigured = {
  openai: !!config.openai.apiKey,
  google: !!config.google.apiKey,
  deepseek: !!config.deepseek.apiKey,
}
