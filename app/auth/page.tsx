"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function AuthPage() {
  const [step, setStep] = useState<"login" | "signup" | "profile">("login")
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    income: "",
    savingsGoal: "",
    riskAppetite: "moderate",
    investmentExperience: "beginner",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Login attempt:", formData.email)
    // TODO: Integrate with JWT authentication
    localStorage.setItem("auth_token", "mock_token_" + Date.now())
    localStorage.setItem("user_email", formData.email)
    window.location.href = "/dashboard"
  }

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Signup attempt:", formData.name, formData.email)
    setStep("profile")
  }

  const handleProfileComplete = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Profile setup complete:", formData)
    localStorage.setItem("user_profile", JSON.stringify(formData))
    localStorage.setItem("auth_token", "mock_token_" + Date.now())
    localStorage.setItem("user_email", formData.email)
    localStorage.setItem("user_name", formData.name)
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {step === "login" && (
          <Card className="p-8 border-blue-500/20 bg-slate-900/50 backdrop-blur-xl">
            <h2 className="text-3xl font-bold mb-2 text-white">Welcome Back</h2>
            <p className="text-slate-400 mb-6">Sign in to your FinGenie account</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
              >
                Sign In
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-slate-400">
                Don't have an account?{" "}
                <button onClick={() => setStep("signup")} className="text-blue-400 hover:text-blue-300 font-semibold">
                  Sign up here
                </button>
              </p>
            </div>
          </Card>
        )}

        {step === "signup" && (
          <Card className="p-8 border-blue-500/20 bg-slate-900/50 backdrop-blur-xl">
            <h2 className="text-3xl font-bold mb-2 text-white">Create Account</h2>
            <p className="text-slate-400 mb-6">Join FinGenie to manage your finances intelligently</p>

            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
              >
                Continue to Profile Setup
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-slate-400">
                Already have an account?{" "}
                <button onClick={() => setStep("login")} className="text-blue-400 hover:text-blue-300 font-semibold">
                  Sign in here
                </button>
              </p>
            </div>
          </Card>
        )}

        {step === "profile" && (
          <Card className="p-8 border-blue-500/20 bg-slate-900/50 backdrop-blur-xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-3xl font-bold mb-2 text-white">Financial Profile Setup</h2>
            <p className="text-slate-400 mb-6">Help us understand your financial goals</p>

            <form onSubmit={handleProfileComplete} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Annual Income (USD)</label>
                <input
                  type="number"
                  name="income"
                  value={formData.income}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="50000"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Savings Goal (USD)</label>
                <input
                  type="number"
                  name="savingsGoal"
                  value={formData.savingsGoal}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="100000"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Risk Appetite</label>
                <select
                  name="riskAppetite"
                  value={formData.riskAppetite}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="conservative">Conservative (Low Risk)</option>
                  <option value="moderate">Moderate (Balanced)</option>
                  <option value="aggressive">Aggressive (High Risk)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">Investment Experience</label>
                <select
                  name="investmentExperience"
                  value={formData.investmentExperience}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
              >
                Complete Setup
              </Button>
            </form>
          </Card>
        )}
      </div>
    </div>
  )
}
