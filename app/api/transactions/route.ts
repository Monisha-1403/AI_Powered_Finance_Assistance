import { generateText } from "ai"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")
  const month = searchParams.get("month")

  // Mock data - in production, query database
  const transactions = [
    {
      id: "1",
      userId,
      description: "Grocery Store",
      amount: 45.5,
      category: "Food & Dining",
      date: new Date().toISOString(),
      method: "card",
    },
    {
      id: "2",
      userId,
      description: "Netflix Subscription",
      amount: 15.99,
      category: "Entertainment",
      date: new Date().toISOString(),
      method: "card",
    },
  ]

  return Response.json({
    success: true,
    data: transactions,
    total: transactions.reduce((sum, t) => sum + t.amount, 0),
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { description, amount, date, method, userId } = body

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: `Categorize this transaction in one word: "${description} - $${amount}". Only respond with category name.`,
    })

    const transaction = {
      id: Date.now().toString(),
      userId,
      description,
      amount,
      category: text.trim(),
      date,
      method,
      createdAt: new Date().toISOString(),
    }

    // In production: Save to database
    console.log("[v0] Transaction created:", transaction)

    return Response.json({
      success: true,
      data: transaction,
    })
  } catch (error) {
    console.error("[v0] Transaction creation error:", error)
    return Response.json({ success: false, error: "Failed to create transaction" }, { status: 400 })
  }
}
