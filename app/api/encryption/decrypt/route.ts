import crypto from "crypto"

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "default-key-32-chars-long!!!!!!"

export async function POST(request: Request) {
  try {
    const { encryptedData } = await request.json()

    if (!encryptedData) {
      return Response.json({ error: "Encrypted data is required" }, { status: 400 })
    }

    const parts = encryptedData.split(":")
    const iv = Buffer.from(parts[0], "hex")
    const decipher = crypto.createDecipheriv("aes-256-cbc", Buffer.from(ENCRYPTION_KEY.padEnd(32, "0")), iv)

    let decrypted = decipher.update(parts[1], "hex", "utf8")
    decrypted += decipher.final("utf8")

    return Response.json({ decrypted })
  } catch (error) {
    console.error("[v0] Decryption error:", error)
    return Response.json({ error: "Decryption failed" }, { status: 500 })
  }
}
