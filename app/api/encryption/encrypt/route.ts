import crypto from "crypto"

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "default-key-32-chars-long!!!!!!"

export async function POST(request: Request) {
  try {
    const { data } = await request.json()

    if (!data) {
      return Response.json({ error: "Data is required" }, { status: 400 })
    }

    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv("aes-256-cbc", Buffer.from(ENCRYPTION_KEY.padEnd(32, "0")), iv)

    let encrypted = cipher.update(data, "utf8", "hex")
    encrypted += cipher.final("hex")

    const result = iv.toString("hex") + ":" + encrypted

    return Response.json({ encrypted: result })
  } catch (error) {
    console.error("[v0] Encryption error:", error)
    return Response.json({ error: "Encryption failed" }, { status: 500 })
  }
}
