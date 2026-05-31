export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { transaction, userProfile } = body

    // Run fraud detection algorithms
    const anomalyScore = calculateAnomalyScore(transaction, userProfile)
    const phishingRisk = checkPhishingRisk(transaction)
    const fraudRisk = Math.max(anomalyScore, phishingRisk)

    const result = {
      transactionId: transaction.id,
      fraudRisk: fraudRisk > 70 ? "high" : fraudRisk > 40 ? "medium" : "low",
      score: fraudRisk,
      flagged: fraudRisk > 70,
      reasons: generateReasons(fraudRisk, transaction),
      timestamp: new Date().toISOString(),
    }

    return Response.json({
      success: true,
      data: result,
    })
  } catch (error) {
    console.error("[v0] Fraud detection error:", error)
    return Response.json({ success: false, error: "Fraud detection failed" }, { status: 400 })
  }
}

function calculateAnomalyScore(transaction: any, userProfile: any): number {
  let score = 0

  // Amount anomaly
  if (transaction.amount > userProfile.avgTransaction * 3) score += 40
  // Location anomaly
  if (!userProfile.usualLocations?.includes(transaction.location)) score += 30
  // Time anomaly
  const hour = new Date().getHours()
  if (hour < 6 || hour > 23) score += 20

  return Math.min(score, 100)
}

function checkPhishingRisk(transaction: any): number {
  const phishingKeywords = ["verify", "confirm", "urgent", "click here"]
  let risk = 0

  phishingKeywords.forEach((kw) => {
    if (transaction.description?.toLowerCase().includes(kw)) risk += 25
  })

  return Math.min(risk, 100)
}

function generateReasons(score: number, transaction: any): string[] {
  const reasons = []
  if (score > 70) reasons.push("High-risk transaction pattern detected")
  if (score > 50) reasons.push("Unusual transaction characteristics")
  return reasons
}
