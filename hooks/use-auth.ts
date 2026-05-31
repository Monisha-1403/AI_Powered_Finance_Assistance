"use client"

import { useEffect, useState } from "react"

export interface AuthUser {
  email: string
  name: string
  token: string
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("auth_token")
    const email = localStorage.getItem("user_email")
    const name = localStorage.getItem("user_name")

    if (token && email) {
      setUser({ email, name: name || "User", token })
    }

    setLoading(false)
  }, [])

  const logout = () => {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("user_email")
    localStorage.removeItem("user_name")
    localStorage.removeItem("user_profile")
    setUser(null)
    window.location.href = "/auth"
  }

  return { user, loading, logout, isAuthenticated: !!user }
}
