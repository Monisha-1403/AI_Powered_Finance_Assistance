export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, income, expenses, goals } = body

    // Generate optimized budget allocation
    const budget = {
      id: Date.now().toString(),
      userId,
      income,
      allocations: {
        essentials: income * 0.5,
        savings: income * 0.2,
        investments: income * 0.15,
        discretionary: income * 0.15,
      },
      goals,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    console.log("[v0] Budget generated:", budget)

    return Response.json({
      success: true,
      data: budget,
    })
  } catch (error) {
    console.error("[v0] Budget generation error:", error)
    return Response.json({ success: false, error: "Failed to generate budget" }, { status: 400 })
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  // Mock budget data
  const budget = {
    id: "1",
    userId,
    income: 5000,
    allocations: {
      essentials: 2500,
      savings: 1000,
      investments: 750,
      discretionary: 750,
    },
  }

  return Response.json({
    success: true,
    data: budget,
  })
}
