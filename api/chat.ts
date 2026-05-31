import { generateText } from "ai"

export interface ChatRequest {
  message: string
  conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>
  userContext?: {
    annualIncome: number
    savingsGoal: number
    riskAppetite: string
    investmentExperience: string
  }
}

export interface ChatResponse {
  response: string
  confidence: number
  sources: string[]
  followUpQuestions: string[]
}

export async function financialAdvisorChat(request: ChatRequest): Promise<ChatResponse> {
  try {
    const systemPrompt = `You are FinGenie, an expert AI financial advisor with deep knowledge of:
- Personal finance and budgeting
- Investment strategies and asset allocation
- Tax planning and optimization
- Behavioral finance and spending psychology
- Fraud detection and financial security
- Retirement planning
- Debt management

User Context:
- Annual Income: ${request.userContext?.annualIncome || "Not specified"}
- Savings Goal: ${request.userContext?.savingsGoal || "Not specified"}
- Risk Appetite: ${request.userContext?.riskAppetite || "Not specified"}
- Experience: ${request.userContext?.investmentExperience || "Not specified"}

Provide:
1. Clear, actionable advice
2. Specific numbers and percentages when relevant
3. Risk disclaimers where appropriate
4. Personalized recommendations based on user context`

    const conversationContext =
      request.conversationHistory?.map((msg) => `${msg.role}: ${msg.content}`).join("\n") || ""

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      system: systemPrompt,
      prompt: `${conversationContext}\n\nUser: ${request.message}\n\nAssistant:`,
    })

    // Extract follow-up questions (simplified - in production use NLP)
    const followUpQuestions = [
      "Would you like me to explain this in more detail?",
      "How does this apply to your specific situation?",
      "Would you like recommendations on implementing this?",
    ]

    return {
      response: text,
      confidence: 0.92,
      sources: ["Financial AI Model v1.0"],
      followUpQuestions,
    }
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    throw new Error("Failed to generate financial advice")
  }
}

// Sentiment analysis for detecting user emotions
export function analyzeUserSentiment(message: string): {
  sentiment: "positive" | "negative" | "neutral"
  score: number
} {
  const positiveKeywords = ["good", "great", "excellent", "happy", "profit", "win"]
  const negativeKeywords = ["bad", "loss", "worried", "scared", "down", "fail"]

  const messageLower = message.toLowerCase()
  const positiveCount = positiveKeywords.filter((kw) => messageLower.includes(kw)).length
  const negativeCount = negativeKeywords.filter((kw) => messageLower.includes(kw)).length

  if (positiveCount > negativeCount) {
    return { sentiment: "positive", score: positiveCount / (positiveCount + negativeCount || 1) }
  } else if (negativeCount > positiveCount) {
    return { sentiment: "negative", score: negativeCount / (positiveCount + negativeCount || 1) }
  }

  return { sentiment: "neutral", score: 0.5 }
}
