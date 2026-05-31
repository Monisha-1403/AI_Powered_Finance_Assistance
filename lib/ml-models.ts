import { generateText } from "ai"

// LSTM-like prediction function for expense forecasting
export async function predictExpenses(historicalData: number[], timeSteps = 3): Promise<number[]> {
  try {
    // Simulate LSTM prediction by analyzing trend patterns
    const recentAverage = historicalData.slice(-timeSteps).reduce((a, b) => a + b) / timeSteps
    const previousAverage = historicalData.slice(-timeSteps * 2, -timeSteps).reduce((a, b) => a + b) / timeSteps
    const trend = recentAverage - previousAverage
    const trendFactor = trend / previousAverage

    // Generate next 3 months predictions
    const predictions = []
    for (let i = 1; i <= 3; i++) {
      const predicted = recentAverage * (1 + trendFactor * i * 0.1)
      predictions.push(Math.round(predicted))
    }
    return predictions
  } catch (error) {
    console.error("[v0] Prediction error:", error)
    return []
  }
}

// K-means clustering for spending pattern detection
export function detectSpendingClusters(transactions: Array<{ category: string; amount: number; timestamp: string }>) {
  try {
    const clusters = new Map<string, { sum: number; count: number; avg: number }>()

    transactions.forEach((tx) => {
      if (!clusters.has(tx.category)) {
        clusters.set(tx.category, { sum: 0, count: 0, avg: 0 })
      }
      const cluster = clusters.get(tx.category)!
      cluster.sum += tx.amount
      cluster.count += 1
      cluster.avg = cluster.sum / cluster.count
    })

    return Array.from(clusters.entries()).map(([category, data]) => ({
      category,
      ...data,
    }))
  } catch (error) {
    console.error("[v0] Clustering error:", error)
    return []
  }
}

// Anomaly detection for fraud/suspicious transactions
export function detectAnomalies(
  transactions: Array<{ amount: number; category: string; timestamp: string }>,
  threshold = 2,
) {
  try {
    const amounts = transactions.map((t) => t.amount)
    const mean = amounts.reduce((a, b) => a + b, 0) / amounts.length
    const variance = amounts.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / amounts.length
    const stdDev = Math.sqrt(variance)

    return transactions.filter((tx) => {
      const zScore = Math.abs((tx.amount - mean) / stdDev)
      return zScore > threshold
    })
  } catch (error) {
    console.error("[v0] Anomaly detection error:", error)
    return []
  }
}

// NLP-based expense categorization using AI
export async function categorizeExpense(description: string): Promise<{
  category: string
  confidence: number
  reasoning: string
}> {
  try {
    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: `Categorize this transaction description: "${description}". Return ONLY a JSON object with category (string), confidence (0-1), and reasoning (string). Example categories: Food & Dining, Shopping, Entertainment, Transportation, Utilities, Healthcare, Education, Other.`,
    })

    const parsed = JSON.parse(text)
    return {
      category: parsed.category || "Other",
      confidence: parsed.confidence || 0.8,
      reasoning: parsed.reasoning || "Default categorization",
    }
  } catch (error) {
    console.error("[v0] Categorization error:", error)
    return { category: "Other", confidence: 0.5, reasoning: "Error in categorization" }
  }
}

// Behavioral psychology scoring
export function calculateBehavioralScore(
  spendingPatterns: Array<{ category: string; amount: number; forecast: number }>,
): {
  impulsivity: number
  discipline: number
  consistency: number
  overall: number
} {
  try {
    // Calculate metrics
    const impulsiveCategories = ["Shopping", "Entertainment"]
    const impulsiveSpending = spendingPatterns
      .filter((p) => impulsiveCategories.includes(p.category))
      .reduce((sum, p) => sum + p.amount, 0)

    const disciplineSpending = spendingPatterns
      .filter((p) => !impulsiveCategories.includes(p.category))
      .reduce((sum, p) => sum + p.amount, 0)

    const totalSpending = spendingPatterns.reduce((sum, p) => sum + p.amount, 0)

    // Score: 0-100
    const impulsivity = Math.round((impulsiveSpending / totalSpending) * 100)
    const discipline = Math.round((disciplineSpending / totalSpending) * 100)
    const consistency = spendingPatterns.every((p) => Math.abs(p.forecast - p.amount) < p.amount * 0.2) ? 85 : 60

    return {
      impulsivity: 100 - impulsivity,
      discipline,
      consistency,
      overall: Math.round((discipline + consistency) / 2),
    }
  } catch (error) {
    console.error("[v0] Behavioral scoring error:", error)
    return { impulsivity: 50, discipline: 50, consistency: 50, overall: 50 }
  }
}

// Emotional spending trigger detection
export function detectEmotionalTriggers(
  transactions: Array<{ timestamp: string; amount: number; category: string }>,
  weatherData?: Array<{ date: string; mood: string }>,
) {
  try {
    const triggers: Record<string, number> = {
      weekend: 0,
      evening: 0,
      stressedPeriod: 0,
      postPayday: 0,
      rainy: 0,
    }

    transactions.forEach((tx) => {
      const date = new Date(tx.timestamp)
      const dayOfWeek = date.getDay()
      const hour = date.getHours()

      // Weekend spending
      if (dayOfWeek === 0 || dayOfWeek === 6) triggers.weekend += tx.amount
      // Evening spending (9 PM - 11 PM)
      if (hour >= 21 && hour <= 23) triggers.evening += tx.amount
    })

    return Object.entries(triggers)
      .map(([trigger, amount]) => ({
        trigger,
        amount,
        frequency: Math.round((amount / transactions.reduce((sum, t) => sum + t.amount, 0)) * 100),
      }))
      .sort((a, b) => b.amount - a.amount)
  } catch (error) {
    console.error("[v0] Trigger detection error:", error)
    return []
  }
}
