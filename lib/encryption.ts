// This file should only contain type definitions for client use

export type EncryptionMethod = "aes-256-cbc"

// Client-side utility to request encryption/decryption from server
export async function requestEncryption(data: string): Promise<string> {
  const response = await fetch("/api/encryption/encrypt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data }),
  })

  if (!response.ok) throw new Error("Encryption failed")
  const result = await response.json()
  return result.encrypted
}

export async function requestDecryption(encryptedData: string): Promise<string> {
  const response = await fetch("/api/encryption/decrypt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ encryptedData }),
  })

  if (!response.ok) throw new Error("Decryption failed")
  const result = await response.json()
  return result.decrypted
}
