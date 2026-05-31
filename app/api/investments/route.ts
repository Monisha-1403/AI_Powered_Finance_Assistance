export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  const portfolio = {
    totalInvested: 5000,
    currentValue: 5285,
    gain: 285,
    gainPercent: 5.7,
    holdings: [
      {
        ticker: "AAPL",
        shares: 5,
        currentPrice: 180.5,
        value: 902.5,
        gain: 52.5,
      },
      {
        ticker: "MSFT",
        shares: 3,
        currentPrice: 420,
        value: 1260,
        gain: 60,
      },
    ],
  }

  return Response.json({
    success: true,
    data: portfolio,
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, riskAppetite, investmentAmount, goals } = body

    // Generate SIP recommendations
    const sipPlans = generateSIPPlans(riskAppetite, investmentAmount, goals)

    return Response.json({
      success: true,
      data: {
        recommendations: sipPlans,
        riskProfile: riskAppetite,
        timeHorizon: "20 years",
      },
    })
  } catch (error) {
    console.error("[v0] Investment recommendation error:", error)
    return Response.json({ success: false, error: "Failed to generate recommendations" }, { status: 400 })
  }
}

function generateSIPPlans(riskAppetite: string, amount: number, goals: any[]) {
  const baseAllocation = {
    conservative: { stocks: 0.3, bonds: 0.5, cash: 0.2 },
    moderate: { stocks: 0.6, bonds: 0.3, cash: 0.1 },
    aggressive: { stocks: 0.8, bonds: 0.15, cash: 0.05 },
  }

  return [
    {
      goal: "Retirement",
      monthlyAmount: amount * 0.5,
      expectedReturn: amount * 1.5,
      allocation: baseAllocation[riskAppetite as keyof typeof baseAllocation] || baseAllocation.moderate,
    },
  ]
}
