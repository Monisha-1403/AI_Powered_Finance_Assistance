export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  const goals = [
    {
      id: "1",
      title: "Emergency Fund",
      target: 15000,
      current: 12450,
      deadline: "2025-12-31",
      progress: 83,
    },
    {
      id: "2",
      title: "Home Down Payment",
      target: 50000,
      current: 18500,
      deadline: "2027-06-30",
      progress: 37,
    },
  ]

  return Response.json({
    success: true,
    data: goals,
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, title, targetAmount, deadline, category } = body

    const goal = {
      id: Date.now().toString(),
      userId,
      title,
      targetAmount,
      currentAmount: 0,
      deadline,
      category,
      createdAt: new Date().toISOString(),
    }

    return Response.json({
      success: true,
      data: goal,
    })
  } catch (error) {
    console.error("[v0] Goal creation error:", error)
    return Response.json({ success: false, error: "Failed to create goal" }, { status: 400 })
  }
}
