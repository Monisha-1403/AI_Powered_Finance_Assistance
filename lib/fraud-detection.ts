import { generateText } from "ai"

export interface AnomalyScore {
  isAnomaly: boolean
  score: number
  reason: string
  severity: "critical" | "high" | "medium" | "low"
}

// Detect transaction anomalies using statistical analysis
export function detectTransactionAnomaly(
  transaction: { amount: number; category: string; location: string },
  userProfile: { avgTransactionAmount: number; usualLocations: string[]; avgCategorySpend: Record<string, number> },
): AnomalyScore {
  try {
    let anomalyScore = 0
    const reasons: string[] = []

    // Check amount anomaly (Z-score)
    const amountDeviation =
      Math.abs(transaction.amount - userProfile.avgTransactionAmount) / (userProfile.avgTransactionAmount * 0.2)
    if (amountDeviation > 3) {
      anomalyScore += 30
      reasons.push(
        `Transaction amount (${transaction.amount}) is ${amountDeviation.toFixed(1)}x standard deviations from average`,
      )
    }

    // Check location anomaly
    if (!userProfile.usualLocations.includes(transaction.location)) {
      anomalyScore += 25
      reasons.push(`Unusual location detected: ${transaction.location}`)
    }

    // Check category spending anomaly
    const categoryAvg = userProfile.avgCategorySpend[transaction.category] || 100
    if (transaction.amount > categoryAvg * 2) {
      anomalyScore += 20
      reasons.push(`Category overspend: ${transaction.amount} vs average ${categoryAvg}`)
    }

    // Time-based anomaly (late night transactions)
    const hour = new Date().getHours()
    if (hour < 6 || hour > 23) {
      anomalyScore += 15
      reasons.push(`Transaction at unusual time: ${hour}:00`)
    }

    const isAnomaly = anomalyScore > 50
    const severity =
      anomalyScore >= 80 ? "critical" : anomalyScore >= 60 ? "high" : anomalyScore >= 40 ? "medium" : "low"

    return {
      isAnomaly,
      score: anomalyScore,
      reason: reasons.join(". "),
      severity,
    }
  } catch (error) {
    console.error("[v0] Anomaly detection error:", error)
    return { isAnomaly: false, score: 0, reason: "Detection error", severity: "low" }
  }
}

// Phishing detection using NLP and pattern matching
export async function detectPhishingEmail(email: {
  subject: string
  sender: string
  body: string
  links: string[]
}): Promise<{ isPhishing: boolean; score: number; reasons: string[] }> {
  try {
    const phishingKeywords = [
      "verify",
      "confirm",
      "urgent",
      "act now",
      "click here",
      "update information",
      "suspicious activity",
      "re-activate",
      "unusual activity",
    ]

    let score = 0
    const reasons: string[] = []

    // Check subject line
    const subjectLower = email.subject.toLowerCase()
    const keywordMatches = phishingKeywords.filter((kw) => subjectLower.includes(kw))
    if (keywordMatches.length > 0) {
      score += keywordMatches.length * 10
      reasons.push(`Contains phishing keywords: ${keywordMatches.join(", ")}`)
    }

    // Check sender reputation (simplified)
    if (!email.sender.includes("@bankname.com") && email.sender.includes("bankname")) {
      score += 30
      reasons.push(`Suspicious sender domain: ${email.sender}`)
    }

    // Check for links
    if (email.links.length > 3) {
      score += 20
      reasons.push(`Multiple suspicious links detected (${email.links.length})`)
    }

    // Use AI for deeper analysis
    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: `Analyze this email for phishing indicators. Email: Subject: "${email.subject}", Body snippet: "${email.body.substring(0, 100)}". Rate phishing risk 0-100.`,
    })

    const aiScore = Number.parseInt(text) || 0
    score = Math.max(score, aiScore * 0.5) // Combine with pattern matching

    return {
      isPhishing: score > 50,
      score: Math.min(score, 100),
      reasons,
    }
  } catch (error) {
    console.error("[v0] Phishing detection error:", error)
    return { isPhishing: false, score: 0, reasons: [] }
  }
}

// Detect scam links and URLs
export function detectScamLink(url: string): { isScam: boolean; score: number; reason: string } {
  try {
    const knownScamDomains = ["bankofamerica-secure.com", "paypa1.com", "amaz0n.com", "go0gle.com", "app1ecare.com"]

    let score = 0
    let reason = ""

    // Check against known scam domains
    for (const scamDomain of knownScamDomains) {
      if (url.toLowerCase().includes(scamDomain)) {
        score = 95
        reason = `URL matches known scam domain: ${scamDomain}`
        break
      }
    }

    // Check for URL obfuscation
    if (url.includes("@") || url.includes("://")) {
      const parts = url.split("://")[1]?.split("@") || []
      if (parts.length > 1) {
        score += 30
        reason = "URL obfuscation detected (@ character)"
      }
    }

    // Check for suspicious TLDs
    const suspiciousTLDs = [".tk", ".ml", ".ga", ".cf"]
    for (const tld of suspiciousTLDs) {
      if (url.endsWith(tld)) {
        score += 25
        reason = `Suspicious TLD detected: ${tld}`
        break
      }
    }

    // Check for shortened URLs
    if (url.includes("bit.ly") || url.includes("tinyurl") || url.includes("short.link")) {
      score += 20
      reason = "Shortened URL detected (potential scam vector)"
    }

    return {
      isScam: score > 50,
      score: Math.min(score, 100),
      reason: reason || "URL appears safe",
    }
  } catch (error) {
    console.error("[v0] Scam detection error:", error)
    return { isScam: false, score: 0, reason: "Detection error" }
  }
}

// Device fingerprinting for login security
export function generateDeviceFingerprint(): string {
  try {
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.textBaseline = "top"
      ctx.font = "14px Arial"
      ctx.textBaseline = "alphabetic"
      ctx.fillStyle = "#f60"
      ctx.fillRect(125, 1, 62, 20)
      ctx.fillStyle = "#069"
      ctx.fillText("Browser Fingerprint", 2, 15)
    }

    const fingerprint = {
      canvas: canvas.toDataURL(),
      userAgent: navigator.userAgent,
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screen: `${window.screen.width}x${window.screen.height}`,
      timestamp: Date.now(),
    }

    return btoa(JSON.stringify(fingerprint))
  } catch (error) {
    console.error("[v0] Fingerprint generation error:", error)
    return ""
  }
}

// Rate limiting for security
export class RateLimiter {
  private attempts: Map<string, { count: number; resetTime: number }> = new Map()
  private maxAttempts: number
  private windowMs: number

  constructor(maxAttempts = 5, windowMs: number = 15 * 60 * 1000) {
    this.maxAttempts = maxAttempts
    this.windowMs = windowMs
  }

  isAllowed(key: string): boolean {
    const now = Date.now()
    const attempt = this.attempts.get(key)

    if (!attempt || now > attempt.resetTime) {
      this.attempts.set(key, { count: 1, resetTime: now + this.windowMs })
      return true
    }

    if (attempt.count >= this.maxAttempts) {
      return false
    }

    attempt.count++
    return true
  }

  getRemainingAttempts(key: string): number {
    const attempt = this.attempts.get(key)
    if (!attempt) return this.maxAttempts

    const now = Date.now()
    if (now > attempt.resetTime) {
      this.attempts.delete(key)
      return this.maxAttempts
    }

    return Math.max(0, this.maxAttempts - attempt.count)
  }
}
