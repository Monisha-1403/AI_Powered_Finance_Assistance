// Use this only in Server Components and Server Actions
import crypto from "crypto"

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "default-key-32-chars-long!!!!!!"

export function encryptData(data: string): string {
  try {
    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv("aes-256-cbc", Buffer.from(ENCRYPTION_KEY.padEnd(32, "0")), iv)

    let encrypted = cipher.update(data, "utf8", "hex")
    encrypted += cipher.final("hex")

    return iv.toString("hex") + ":" + encrypted
  } catch (error) {
    console.error("[v0] Server encryption error:", error)
    throw error
  }
}

export function decryptData(encryptedData: string): string {
  try {
    const parts = encryptedData.split(":")
    const iv = Buffer.from(parts[0], "hex")
    const decipher = crypto.createDecipheriv("aes-256-cbc", Buffer.from(ENCRYPTION_KEY.padEnd(32, "0")), iv)

    let decrypted = decipher.update(parts[1], "hex", "utf8")
    decrypted += decipher.final("utf8")

    return decrypted
  } catch (error) {
    console.error("[v0] Server decryption error:", error)
    throw error
  }
}
